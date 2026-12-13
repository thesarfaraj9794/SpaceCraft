import { cn } from "@/lib/utils";

/** Label + control + error message wrapper used by every form field. */
export default function Field({ id, label, required = false, error, hint, className, children }) {
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && (
          <span className="ml-1 text-gold" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-[#a4553f]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-stone/80">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Accessibility props linking a control to its error or hint text. */
export function fieldA11y(id, error, hint) {
  return {
    id,
    name: id,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  };
}
