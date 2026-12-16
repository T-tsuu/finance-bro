import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));
import userEvent from "@testing-library/user-event";
import { DictionaryProvider } from "@/lib/i18n/DictionaryProvider";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import en from "@/lib/i18n/dictionaries/en.json";
import { SettingsForm } from "./SettingsForm";

function renderSettings() {
  return render(
    <DictionaryProvider dict={en} locale="en">
      <PreferencesProvider>
        <SettingsForm />
      </PreferencesProvider>
    </DictionaryProvider>,
  );
}

describe("SettingsForm", () => {
  it("switches theme and persists it", async () => {
    const user = userEvent.setup();
    renderSettings();

    await user.click(screen.getByRole("button", { name: en.common.dark }));
    expect(document.documentElement).toHaveClass("dark");
    expect(window.localStorage.getItem("financebro:theme")).toBe('"dark"');
  });

  it("toggles the glossary widget", async () => {
    const user = userEvent.setup();
    renderSettings();

    const toggle = screen.getByRole("switch", { name: en.settings.glossaryWidget });
    expect(toggle).toHaveAttribute("aria-checked", "true");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(window.localStorage.getItem("financebro:glossary")).toBe("false");
  });

  it("resets preferences to defaults", async () => {
    const user = userEvent.setup();
    window.localStorage.setItem("financebro:theme", '"dark"');
    renderSettings();

    await user.click(screen.getByRole("button", { name: en.settings.reset }));
    expect(document.documentElement).not.toHaveClass("dark");
    expect(window.localStorage.getItem("financebro:theme")).toBe('"light"');
  });
});
