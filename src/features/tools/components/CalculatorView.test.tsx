import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DictionaryProvider } from "@/lib/i18n/DictionaryProvider";
import en from "@/lib/i18n/dictionaries/en.json";
import { CalculatorView } from "./CalculatorView";

function renderCalculator(id: string) {
  return render(
    <DictionaryProvider dict={en} locale="en">
      <CalculatorView id={id} />
    </DictionaryProvider>,
  );
}

describe("CalculatorView", () => {
  it("calculates a result and shows the formula", async () => {
    const user = userEvent.setup();
    renderCalculator("simple-interest");

    expect(screen.getByText(/I = C₀ × t × n/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: en.common.calculate }));

    expect(screen.getByText("11,830.50")).toBeInTheDocument();
    expect(screen.getByText("47,680.50")).toBeInTheDocument();
  });

  it("reports invalid input instead of crashing", async () => {
    const user = userEvent.setup();
    renderCalculator("simple-interest");

    const principal = screen.getByLabelText("Principal (C₀)");
    await user.clear(principal);
    await user.click(screen.getByRole("button", { name: en.common.calculate }));

    expect(screen.getByRole("alert")).toHaveTextContent(en.tools.invalid);
  });

  it("resets the form and renders an amortization schedule", async () => {
    const user = userEvent.setup();
    renderCalculator("loan-constant-annuity");

    await user.click(screen.getByRole("button", { name: en.common.calculate }));
    expect(screen.getAllByText("23,097.48").length).toBeGreaterThan(0);

    const schedule = screen.getByRole("heading", { name: en.tools.schedule }).parentElement!;
    expect(within(schedule).getByText(en.tools.scheduleHint)).toBeInTheDocument();
    expect(screen.getAllByRole("row")).toHaveLength(6);

    await user.click(screen.getByRole("button", { name: en.common.reset }));
    expect(screen.queryByText("23,097.48")).not.toBeInTheDocument();
  });
});
