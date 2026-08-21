"use client";

import { employmentStatuses } from "@/data/apply";
import { SelectField, TextField } from "@/components/apply/FormField";
import { requiresEmployer } from "@/lib/apply-validation";

export default function EmploymentStep({ data, errors, setField, markTouched }) {
  const showEmployer = requiresEmployer(data.employmentStatus);

  const handleIncome = (value) => {
    const digits = value.replace(/[^\d]/g, "");
    setField("annualIncome", digits);
  };

  const incomeDisplay =
    data.annualIncome === ""
      ? ""
      : `$${Number(data.annualIncome).toLocaleString("en-AU")}`;

  return (
    <div className="space-y-5">
      <SelectField
        label="Employment status"
        value={data.employmentStatus}
        onChange={(value) => {
          setField("employmentStatus", value);
          markTouched("employmentStatus");
        }}
        onBlur={() => markTouched("employmentStatus")}
        error={errors.employmentStatus}
        options={employmentStatuses}
        placeholder="Select your employment status"
      />

      {showEmployer && (
        <TextField
          label={
            data.employmentStatus === "self-employed"
              ? "Business name"
              : "Employer name"
          }
          autoComplete="organization"
          value={data.employerName}
          onChange={(value) => setField("employerName", value)}
          onBlur={() => markTouched("employerName")}
          error={errors.employerName}
          placeholder="Acme Pty Ltd"
        />
      )}

      <TextField
        label="Annual income before tax"
        inputMode="numeric"
        value={incomeDisplay}
        onChange={handleIncome}
        onBlur={() => markTouched("annualIncome")}
        error={errors.annualIncome}
        hint="Include any regular income such as pensions or government payments."
        placeholder="$85,000"
      />

      <p className="text-xs text-brighte-grey leading-relaxed">
        We use these details to check the loan is affordable for you. Nothing is shared
        with your installer.
      </p>
    </div>
  );
}
