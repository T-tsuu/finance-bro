import { describe, expect, it, vi } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

import { DictionaryProvider } from "@/lib/i18n/DictionaryProvider";
import { PreferencesProvider } from "./PreferencesProvider";
import en from "@/lib/i18n/dictionaries/en.json";
import { AppHeader } from "./AppHeader";

async function renderHeader() {
  let result!: ReturnType<typeof render>;
  await act(async () => {
    result = render(
      <DictionaryProvider dict={en} locale="en">
        <PreferencesProvider>
          <AppHeader />
        </PreferencesProvider>
      </DictionaryProvider>,
    );
  });
  return result;
}

describe("AppHeader", () => {
  it("renders a rising chart mark instead of a letter badge", async () => {
    const { container } = await renderHeader();
    expect(container.querySelector('[data-testid="brand-mark"]')).toBeInTheDocument();
    expect(screen.queryByText("F")).not.toBeInTheDocument();
  });

  it("uses a floating pill container", async () => {
    await renderHeader();
    const pill = document.querySelector("header > div")!;
    expect(pill).toHaveClass("rounded-full");
    expect(pill).toHaveClass("backdrop-blur-xl");
  });

  it("moves Settings out of the main nav into the control cluster", async () => {
    await renderHeader();
    const mainNav = screen.getByRole("navigation", { name: "Main" });
    expect(within(mainNav).queryByRole("link", { name: en.nav.settings })).not.toBeInTheDocument();

    const settings = screen.getByRole("link", { name: en.nav.settings });
    expect(settings).toHaveAttribute("href", "/en/dashboard/settings");
    expect(settings.querySelector("svg")).toBeInTheDocument();
    expect(settings.parentElement!.className).toContain("gap-2");
  });

  it("keeps the three section links and the mobile menu", async () => {
    const user = userEvent.setup();
    await renderHeader();

    const mainNav = screen.getByRole("navigation", { name: "Main" });
    expect(within(mainNav).getAllByRole("link")).toHaveLength(3);

    await user.click(screen.getByRole("button", { name: en.nav.openMenu }));
    const mobileNav = screen.getByRole("navigation", { name: "Mobile" });
    expect(within(mobileNav).getAllByRole("link")).toHaveLength(3);
  });

  it("moves the controls into the mobile menu on small screens", async () => {
    const user = userEvent.setup();
    const { container } = await renderHeader();

    expect(container.querySelector('[data-testid="desktop-controls"]')).toHaveClass(
      "hidden",
      "md:flex",
    );
    expect(container.querySelector('[data-testid="mobile-controls"]')).toBeNull();

    await user.click(screen.getByRole("button", { name: en.nav.openMenu }));
    const mobileControls = container.querySelector('[data-testid="mobile-controls"]')!;

    expect(
      within(mobileControls as HTMLElement).getByRole("button", {
        name: en.nav.toggleTheme,
      }),
    ).toBeInTheDocument();
    expect(
      within(mobileControls as HTMLElement).getByRole("combobox", {
        name: en.nav.changeLanguage,
      }),
    ).toBeInTheDocument();
    expect(
      within(mobileControls as HTMLElement).getByRole("link", {
        name: en.nav.settings,
      }),
    ).toHaveAttribute("href", "/en/dashboard/settings");
  });
});
