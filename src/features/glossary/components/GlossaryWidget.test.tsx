import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DictionaryProvider } from "@/lib/i18n/DictionaryProvider";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import en from "@/lib/i18n/dictionaries/en.json";
import { GlossaryWidget } from "./GlossaryWidget";

function renderWidget() {
  return render(
    <DictionaryProvider dict={en} locale="en">
      <PreferencesProvider>
        <GlossaryWidget />
      </PreferencesProvider>
    </DictionaryProvider>,
  );
}

describe("GlossaryWidget", () => {
  it("opens the sidebar and searches terms", async () => {
    const user = userEvent.setup();
    renderWidget();

    await user.click(screen.getByRole("button", { name: en.nav.toggleGlossary }));
    expect(screen.getByRole("complementary", { name: en.glossary.title })).toBeInTheDocument();
    expect(screen.getByText("Arbitrage")).toBeInTheDocument();

    await user.type(screen.getByRole("searchbox", { name: en.common.search }), "arbitrage");
    expect(screen.getByText("Arbitrage")).toBeInTheDocument();
    expect(screen.queryByText("Volatility")).not.toBeInTheDocument();
  });

  it("uses viewport-anchored positioning classes", async () => {
    const user = userEvent.setup();
    renderWidget();

    const button = screen.getByRole("button", { name: en.nav.toggleGlossary });
    expect(button).toHaveClass("glossary-fab");
    expect(button).not.toHaveClass("fixed");

    await user.click(button);
    expect(screen.getByRole("complementary", { name: en.glossary.title })).toHaveClass(
      "glossary-panel",
    );
  });

  it("shows an empty state for unknown terms", async () => {
    const user = userEvent.setup();
    renderWidget();
    await user.click(screen.getByRole("button", { name: en.nav.toggleGlossary }));
    await user.type(screen.getByRole("searchbox", { name: en.common.search }), "zzzznotaterm");
    expect(screen.getByText(en.glossary.empty)).toBeInTheDocument();
  });

  it("hides the widget when the preference is disabled", async () => {
    window.localStorage.setItem("financebro:glossary", "false");
    renderWidget();
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: en.nav.toggleGlossary }),
      ).not.toBeInTheDocument(),
    );
    window.localStorage.clear();
  });
});
