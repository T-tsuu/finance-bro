import { notFound } from "next/navigation";
import { CalculatorView } from "@/features/tools/components/CalculatorView";
import { calculatorById, calculators } from "@/features/tools/lib/registry";

export function generateStaticParams() {
  return calculators.map((calculator) => ({ id: calculator.id }));
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!calculatorById[id]) notFound();

  // Only the id crosses the server/client boundary — the registry itself is
  // imported inside the client component so function props never leak.
  return <CalculatorView id={id} />;
}
