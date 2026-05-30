"use client";

import { FormEvent } from "react";
import { cn } from "@/lib/cn";
import { useInvoiceLateFeeForm } from "@/hooks/use-invoice-late-fee-form";
import { FormField, getFieldAriaDescribedBy } from "./FormField";
import { InvoiceSummary } from "./InvoiceSummary";
import { LateFeeSchedule } from "./LateFeeSchedule";

const inputClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

const inputErrorClassName =
  "border-red-400 focus:border-red-500 focus:ring-red-500/20";

export function InvoiceLateFeeCalculator() {
  const { values, result, setField, submit, getFieldError } =
    useInvoiceLateFeeForm();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit();
  };

  const amountError = getFieldError("invoiceAmount");
  const dueDateError = getFieldError("dueDate");
  const paymentDateError = getFieldError("paymentDate");

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <header className="border-b border-slate-100 bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-8 text-white">
          <h1 className="text-2xl font-bold tracking-tight">
            Invoice Late Fee Calculator
          </h1>
          <p className="mt-2 text-sm text-indigo-100">
            Late fees increase with how long payment is overdue. See the
            schedule below.
          </p>
          <LateFeeSchedule />
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 px-6 py-6"
          noValidate
        >
          <FormField
            id="invoice-amount"
            label="Invoice Amount"
            error={amountError}
          >
            <div className="relative">
              <span
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              >
                $
              </span>
              <input
                id="invoice-amount"
                name="invoiceAmount"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="0.00"
                value={values.invoiceAmount}
                onChange={(event) =>
                  setField("invoiceAmount", event.target.value)
                }
                aria-invalid={Boolean(amountError)}
                aria-describedby={getFieldAriaDescribedBy(
                  "invoice-amount",
                  amountError,
                )}
                className={cn(
                  inputClassName,
                  "pl-7",
                  amountError && inputErrorClassName,
                )}
              />
            </div>
          </FormField>

          <FormField id="due-date" label="Due Date" error={dueDateError}>
            <input
              id="due-date"
              name="dueDate"
              type="date"
              value={values.dueDate}
              onChange={(event) => setField("dueDate", event.target.value)}
              aria-invalid={Boolean(dueDateError)}
              aria-describedby={getFieldAriaDescribedBy(
                "due-date",
                dueDateError,
              )}
              className={cn(inputClassName, dueDateError && inputErrorClassName)}
            />
          </FormField>

          <FormField
            id="payment-date"
            label="Payment Date"
            error={paymentDateError}
          >
            <input
              id="payment-date"
              name="paymentDate"
              type="date"
              value={values.paymentDate}
              onChange={(event) =>
                setField("paymentDate", event.target.value)
              }
              aria-invalid={Boolean(paymentDateError)}
              aria-describedby={getFieldAriaDescribedBy(
                "payment-date",
                paymentDateError,
              )}
              className={cn(
                inputClassName,
                paymentDateError && inputErrorClassName,
              )}
            />
          </FormField>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:bg-indigo-800"
          >
            Calculate Late Fee
          </button>
        </form>

        {result ? <InvoiceSummary result={result} /> : null}
      </div>
    </div>
  );
}
