import { InvoiceLateFeeCalculator } from "@/components/InvoiceLateFeeCalculator";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-slate-100 px-4 py-10 sm:px-6 sm:py-16">
      <InvoiceLateFeeCalculator />
      <p className="mt-8 max-w-md text-center text-xs text-slate-500">
        Late fees are calculated for demonstration purposes. Confirm rates and
        grace periods with your billing policy before use in production.
      </p>
    </div>
  );
}
