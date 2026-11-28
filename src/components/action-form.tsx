"use client";

import { createContext, startTransition, useActionState, useContext, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/lib/forms";
import { buttonStyles } from "@/components/ui";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

const PendingContext = createContext<boolean | null>(null);

export function ActionForm({
  action,
  children,
  className,
}: {
  action: Action;
  children: ReactNode;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  return (
    <PendingContext value={pending}>
    <form
      // Used only if someone submits before the page has finished loading:
      // the server still handles it, privately (never via the web address).
      action={formAction}
      className={className}
      noValidate
      // Submitting this way (instead of <form action>) stops React from clearing
      // what the parent typed when we need to show them an error.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
    >
      {children}
      {state?.error && (
        <p role="alert" className="mt-3 rounded-2xl bg-amber-soft px-4 py-3 font-semibold text-ink">
          ⚠︎ {state.error}
        </p>
      )}
      {state?.ok && (
        <p role="status" className="mt-3 rounded-2xl bg-teal-soft px-4 py-3 font-semibold text-teal">
          ✓ {state.ok}
        </p>
      )}
    </form>
    </PendingContext>
  );
}

export function SubmitButton({
  children,
  pendingText = "Please wait…",
  variant = "primary",
}: {
  children: ReactNode;
  pendingText?: string;
  variant?: keyof typeof buttonStyles;
}) {
  const fromActionForm = useContext(PendingContext);
  const { pending: fromPlainForm } = useFormStatus();
  const pending = fromActionForm ?? fromPlainForm;
  return (
    <button type="submit" disabled={pending} className={buttonStyles[variant]}>
      {pending ? pendingText : children}
    </button>
  );
}
