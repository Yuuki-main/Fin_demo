"use client";

import { useId } from "react";

const baseControl =
  "w-full px-4 py-3 text-sm text-brighte-dark border rounded-md placeholder:text-brighte-grey/70 focus:outline-none focus:ring-1 transition-colors";

function controlClass(hasError) {
  return `${baseControl} ${
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
      : "border-gray-300 focus:border-brighte-blue focus:ring-brighte-blue"
  }`;
}

export function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-[13px] font-medium text-red-600">
      {message}
    </p>
  );
}

function FieldShell({ htmlFor, label, hint, error, errorId, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-sm font-semibold text-brighte-navy mb-1.5"
      >
        {label}
      </label>
      {hint && <p className="text-xs text-brighte-grey mb-2 leading-relaxed">{hint}</p>}
      {children}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  value,
  onChange,
  onBlur,
  type = "text",
  ...props
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <FieldShell htmlFor={id} label={label} hint={hint} error={error} errorId={errorId}>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={controlClass(Boolean(error))}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  error,
  value,
  onChange,
  onBlur,
  placeholder = "Please select",
  options,
  ...props
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <FieldShell htmlFor={id} label={label} hint={hint} error={error} errorId={errorId}>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${controlClass(Boolean(error))} bg-white ${
          value ? "" : "text-brighte-grey/70"
        }`}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id} className="text-brighte-dark">
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function TextAreaField({ label, hint, error, value, onChange, onBlur, ...props }) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <FieldShell htmlFor={id} label={label} hint={hint} error={error} errorId={errorId}>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${controlClass(Boolean(error))} resize-y min-h-[92px]`}
        {...props}
      />
    </FieldShell>
  );
}

export function CheckboxField({ label, error, checked, onChange, ...props }) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 w-[18px] h-[18px] shrink-0 rounded border-gray-300 accent-brighte-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-brighte-blue focus-visible:ring-offset-2"
          {...props}
        />
        <label htmlFor={id} className="text-sm text-brighte-charcoal leading-relaxed">
          {label}
        </label>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function RadioCardGroup({
  legend,
  hint,
  error,
  name,
  value,
  onChange,
  options,
  columns = "sm:grid-cols-2",
  renderIcon,
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <fieldset aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined}>
      <legend className="block text-sm font-semibold text-brighte-navy mb-1.5">
        {legend}
      </legend>
      {hint && <p className="text-xs text-brighte-grey mb-3 leading-relaxed">{hint}</p>}

      <div className={`grid grid-cols-1 ${columns} gap-3`}>
        {options.map((option) => {
          const isSelected = value === option.id;
          return (
            <label
              key={option.id}
              className={`group relative flex items-start gap-3 rounded-xl border px-4 py-3.5 cursor-pointer transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brighte-blue has-[:focus-visible]:ring-offset-2 ${
                isSelected
                  ? "border-brighte-blue bg-brighte-light shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.id}
                checked={isSelected}
                onChange={() => onChange(option.id)}
                className="sr-only"
              />
              {renderIcon && (
                <span
                  className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    isSelected
                      ? "bg-brighte-blue text-white"
                      : "bg-brighte-light text-brighte-blue"
                  }`}
                >
                  {renderIcon(option)}
                </span>
              )}
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-semibold text-brighte-navy leading-snug">
                  {option.label}
                </span>
                {option.description && (
                  <span className="block text-xs text-brighte-grey mt-0.5 leading-snug">
                    {option.description}
                  </span>
                )}
              </span>
              <span
                aria-hidden="true"
                className={`shrink-0 mt-0.5 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-colors ${
                  isSelected ? "border-brighte-blue" : "border-gray-300"
                }`}
              >
                {isSelected && <span className="w-2 h-2 rounded-full bg-brighte-blue" />}
              </span>
            </label>
          );
        })}
      </div>

      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}
