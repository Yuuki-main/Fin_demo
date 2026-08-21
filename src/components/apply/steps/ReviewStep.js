"use client";

import {
  employmentStatuses,
  loanPurposes,
  mortgageStatuses,
} from "@/data/apply";
import { CheckboxField } from "@/components/apply/FormField";
import {
  formatCurrency,
  fortnightlyRepayment,
  requiresEmployer,
} from "@/lib/apply-validation";

function labelFor(options, id) {
  return options.find((option) => option.id === id)?.label ?? "—";
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-AU", { dateStyle: "long" }).format(date);
}

function fallback(value) {
  return value && String(value).trim() !== "" ? value : "—";
}

export function buildSummary(data) {
  const purposeLabel =
    data.purpose === "other" && data.purposeDetail.trim()
      ? `Other — ${data.purposeDetail.trim()}`
      : labelFor(loanPurposes, data.purpose);

  return [
    {
      id: "loan",
      title: "Loan details",
      stepIndex: 0,
      rows: [
        { label: "Loan amount", value: formatCurrency(data.loanAmount) },
        {
          label: "Fortnightly repayment",
          value: `${formatCurrency(fortnightlyRepayment(data.loanAmount), {
            maximumFractionDigits: 2,
          })} over 5 years`,
        },
        { label: "Purpose", value: purposeLabel },
      ],
    },
    {
      id: "personal",
      title: "Personal details",
      stepIndex: 1,
      rows: [
        { label: "Full name", value: fallback(data.fullName) },
        { label: "Date of birth", value: formatDate(data.dob) },
        { label: "Email", value: fallback(data.email) },
        { label: "Phone", value: fallback(data.phone) },
        { label: "Residential address", value: fallback(data.address) },
      ],
    },
    {
      id: "employment",
      title: "Employment & income",
      stepIndex: 2,
      rows: [
        {
          label: "Employment status",
          value: labelFor(employmentStatuses, data.employmentStatus),
        },
        ...(requiresEmployer(data.employmentStatus)
          ? [{ label: "Employer", value: fallback(data.employerName) }]
          : []),
        {
          label: "Annual income",
          value:
            data.annualIncome === "" ? "—" : formatCurrency(data.annualIncome),
        },
      ],
    },
    {
      id: "property",
      title: "Property details",
      stepIndex: 3,
      rows: [
        {
          label: "Property owner",
          value: data.isHomeowner === "yes" ? "Yes" : data.isHomeowner === "no" ? "No" : "—",
        },
        {
          label: "Property address",
          value: data.propertySameAsResidential
            ? fallback(data.address)
            : fallback(data.propertyAddress),
        },
        {
          label: "Mortgage status",
          value: labelFor(mortgageStatuses, data.mortgageStatus),
        },
      ],
    },
  ];
}

export default function ReviewStep({ data, errors, setField, markTouched, onEditStep }) {
  const summary = buildSummary(data);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {summary.map((section) => (
          <section
            key={section.id}
            className="border border-gray-200/80 rounded-xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 bg-brighte-light/60 px-4 py-3 border-b border-gray-200/80">
              <h3 className="text-sm font-bold text-brighte-navy">{section.title}</h3>
              <button
                type="button"
                onClick={() => onEditStep(section.stepIndex)}
                className="text-xs font-semibold text-brighte-blue hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brighte-blue focus-visible:ring-offset-2"
              >
                Edit
                <span className="sr-only"> {section.title}</span>
              </button>
            </div>

            <dl className="divide-y divide-gray-100">
              {section.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 px-4 py-3"
                >
                  <dt className="text-xs text-brighte-grey sm:w-[42%] shrink-0">
                    {row.label}
                  </dt>
                  <dd className="text-sm text-brighte-navy font-medium break-words min-w-0">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <div className="bg-brighte-cream/60 border border-brighte-accent/40 rounded-xl p-5 space-y-4">
        <CheckboxField
          label={
            <>
              I confirm the information above is true and correct, and I accept the{" "}
              <a
                href="#"
                className="font-semibold text-brighte-blue hover:underline"
                onClick={(event) => event.preventDefault()}
              >
                terms and conditions
              </a>{" "}
              of the Home Energy Saver Loan.
            </>
          }
          checked={data.agreeTerms}
          onChange={(checked) => {
            setField("agreeTerms", checked);
            markTouched("agreeTerms");
          }}
          error={errors.agreeTerms}
        />

        <CheckboxField
          label={
            <>
              I consent to Solvanta collecting and handling my personal information in
              line with the{" "}
              <a
                href="#"
                className="font-semibold text-brighte-blue hover:underline"
                onClick={(event) => event.preventDefault()}
              >
                privacy collection statement
              </a>
              .
            </>
          }
          checked={data.agreePrivacy}
          onChange={(checked) => {
            setField("agreePrivacy", checked);
            markTouched("agreePrivacy");
          }}
          error={errors.agreePrivacy}
        />
      </div>

      <p className="text-xs text-brighte-grey leading-relaxed">
        This is a demonstration form. Submitting it won&apos;t create a real application
        or run a credit check.
      </p>
    </div>
  );
}
