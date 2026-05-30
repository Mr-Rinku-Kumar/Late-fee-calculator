"use client";

import { useReducer } from "react";
import { calculateInvoiceLateFee } from "@/lib/calculate-late-fee";
import { validateInvoiceForm } from "@/lib/validate-invoice-form";
import type {
  InvoiceFormErrors,
  InvoiceFormValues,
  LateFeeCalculationResult,
} from "@/lib/types";

interface FormState {
  values: InvoiceFormValues;
  errors: InvoiceFormErrors;
  submitted: boolean;
  result: LateFeeCalculationResult | null;
}

type FormAction =
  | { type: "SET_FIELD"; field: keyof InvoiceFormValues; value: string }
  | { type: "SUBMIT" };

const initialValues: InvoiceFormValues = {
  invoiceAmount: "",
  dueDate: "",
  paymentDate: "",
};

const initialState: FormState = {
  values: initialValues,
  errors: {},
  submitted: false,
  result: null,
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_FIELD": {
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
        // Clear stale summary when the user edits after a prior calculation
        result: null,
        errors: state.submitted
          ? { ...state.errors, [action.field]: undefined }
          : state.errors,
      };
    }

    case "SUBMIT": {
      const validation = validateInvoiceForm(state.values);

      if (!validation.success) {
        return {
          ...state,
          submitted: true,
          errors: validation.errors,
          result: null,
        };
      }

      const { data } = validation;
      return {
        ...state,
        submitted: true,
        errors: {},
        result: calculateInvoiceLateFee(
          data.invoiceAmount,
          data.dueDate,
          data.paymentDate,
        ),
      };
    }

    default:
      return state;
  }
}

export function useInvoiceLateFeeForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const setField = (field: keyof InvoiceFormValues, value: string) => {
    dispatch({ type: "SET_FIELD", field, value });
  };

  const submit = () => {
    dispatch({ type: "SUBMIT" });
  };

  const getFieldError = (field: keyof InvoiceFormValues) =>
    state.submitted ? state.errors[field] : undefined;

  return {
    values: state.values,
    result: state.result,
    setField,
    submit,
    getFieldError,
  };
}
