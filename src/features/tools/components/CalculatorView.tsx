"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Check, Copy, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { NumberField, SelectField } from "@/components/Input";
import { useDict, useI18n } from "@/lib/i18n/DictionaryProvider";
import { localize, localePath } from "@/lib/i18n/types";
import { calculatorById } from "../lib/registry";
import { formatCell, formatValue } from "../lib/format";
import type { Calculator } from "../types";

function defaultValues(calculator: Calculator) {
  return Object.fromEntries(
    calculator.inputs.map((input) => [input.key, input.default]),
  );
}

export function CalculatorView({ id }: { id: string }) {
  const calculator = calculatorById[id];
  if (!calculator) return null;
  return <CalculatorViewInner calculator={calculator} />;
}

function CalculatorViewInner({ calculator }: { calculator: Calculator }) {
  const { locale } = useI18n();
  const dict = useDict();
  const [values, setValues] = useState(() => defaultValues(calculator));
  const [result, setResult] = useState<Record<string, number> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const scheduleRows = useMemo(() => {
    if (!calculator.schedule || !result) return [];
    try {
      return calculator.schedule.build(values);
    } catch {
      return [];
    }
  }, [calculator, values, result]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setResult(calculator.compute(values));
      setError(null);
    } catch {
      setResult(null);
      setError(dict.tools.invalid);
    }
  }

  function handleReset() {
    setValues(defaultValues(calculator));
    setResult(null);
    setError(null);
  }

  async function handleCopy() {
    if (!result) return;
    const text = calculator.outputs
      .map((output) => `${localize(output.label, locale)}: ${formatValue(result[output.key], locale, output.format)}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access can be blocked; ignore silently.
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <Link
        href={localePath(locale, "dashboard/tools")}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={16} /> {dict.common.back}
      </Link>

      <div className="mb-10 max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          {dict.common.tools}
        </p>
        <h1 className="font-display text-4xl text-ink-strong sm:text-5xl">
          {localize(calculator.title, locale)}
        </h1>
        <p className="mt-4 text-lg leading-7 text-muted">
          {localize(calculator.description, locale)}
        </p>
        <p className="mt-4 inline-flex rounded-lg border border-line bg-surface-muted px-3 py-2 font-mono text-sm text-emphasis">
          {localize(calculator.formula, locale)}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="p-6 sm:p-8">
          <h2 className="mb-6 text-lg font-semibold text-ink">
            {dict.tools.input}
          </h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              {calculator.inputs.map((input) =>
                input.options ? (
                  <SelectField
                    key={input.key}
                    label={localize(input.label, locale)}
                    helpText={input.help ? localize(input.help, locale) : undefined}
                    value={values[input.key]}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, [input.key]: event.target.value }))
                    }
                  >
                    {input.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {localize(option.label, locale)}
                      </option>
                    ))}
                  </SelectField>
                ) : (
                  <NumberField
                    key={input.key}
                    label={localize(input.label, locale)}
                    helpText={input.help ? localize(input.help, locale) : undefined}
                    suffix={input.suffix}
                    min={input.min}
                    max={input.max}
                    step={input.step}
                    value={values[input.key]}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, [input.key]: event.target.value }))
                    }
                  />
                ),
              )}
            </div>

            {error && (
              <p role="alert" className="mt-5 text-sm text-[#ab6400]">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Button type="submit">{dict.common.calculate}</Button>
              <Button type="button" variant="secondary" onClick={handleReset}>
                <RotateCcw size={16} /> {dict.common.reset}
              </Button>
            </div>
          </form>
          <p className="mt-5 text-xs text-faint">{dict.tools.unitHint}</p>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-ink">{dict.tools.output}</h2>
              {result && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? dict.common.copied : dict.tools.copyResult}
                </button>
              )}
            </div>

            {result ? (
              <dl className="flex flex-col divide-y divide-line">
                {calculator.outputs.map((output) => (
                  <div
                    key={output.key}
                    className="flex items-baseline justify-between gap-4 py-4"
                  >
                    <dt className="text-sm text-muted">
                      {localize(output.label, locale)}
                    </dt>
                    <dd
                      className={`font-mono tabular-nums ${
                        output.emphasis
                          ? "text-xl font-semibold text-ink-strong"
                          : "text-base text-ink"
                      }`}
                    >
                      {formatValue(result[output.key], locale, output.format)}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="py-10 text-center text-sm text-faint">
                {dict.common.result}
              </p>
            )}
          </Card>
        </div>
      </div>

      {calculator.schedule && scheduleRows.length > 0 && (
        <Card className="mt-6 overflow-hidden">
          <div className="border-b border-line p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-ink">
              {dict.tools.schedule}
            </h2>
            <p className="mt-2 text-sm text-muted">{dict.tools.scheduleHint}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-line text-start text-xs uppercase tracking-wide text-muted">
                  {calculator.schedule.columns.map((column) => (
                    <th
                      key={column.key}
                      scope="col"
                      className="px-4 py-3 text-start font-medium"
                    >
                      {localize(column.label, locale)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {scheduleRows.map((row, index) => (
                  <tr key={index} className="border-b border-line last:border-0">
                    {calculator.schedule!.columns.map((column) => (
                      <td
                        key={column.key}
                        className="px-4 py-3 text-end font-mono text-xs tabular-nums text-ink first:text-start"
                      >
                        {formatCell(row[column.key], locale)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
