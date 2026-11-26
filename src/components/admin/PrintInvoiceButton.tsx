"use client";

interface PrintInvoiceButtonProps {
  className?: string;
  label?: string;
}

export function PrintInvoiceButton({ className, label = "Print Invoice" }: PrintInvoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={
        className ??
        "px-4 py-2 border border-charcoal text-xs uppercase tracking-wider hover:bg-charcoal hover:text-ivory transition-colors print:hidden"
      }
    >
      {label}
    </button>
  );
}
