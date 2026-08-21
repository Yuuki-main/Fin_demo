"use client";

import { mortgageStatuses } from "@/data/apply";
import {
  CheckboxField,
  RadioCardGroup,
  SelectField,
  TextAreaField,
} from "@/components/apply/FormField";

const ownershipOptions = [
  {
    id: "yes",
    label: "Yes, I own this property",
    description: "Sole or joint owner on the title",
  },
  {
    id: "no",
    label: "No, I rent or live with family",
    description: "Owners only for this program",
  },
];

export default function PropertyStep({ data, errors, setField, markTouched }) {
  return (
    <div className="space-y-6">
      <RadioCardGroup
        legend="Do you own the property being upgraded?"
        hint="The NSW Home Energy Saver Loan is available to NSW property owners."
        name="isHomeowner"
        value={data.isHomeowner}
        onChange={(value) => {
          setField("isHomeowner", value);
          markTouched("isHomeowner");
        }}
        options={ownershipOptions}
        error={errors.isHomeowner}
      />

      <div className="space-y-4">
        <CheckboxField
          label="The upgrade is at my residential address"
          checked={data.propertySameAsResidential}
          onChange={(checked) => setField("propertySameAsResidential", checked)}
        />

        {!data.propertySameAsResidential && (
          <TextAreaField
            label="Property address"
            autoComplete="street-address"
            value={data.propertyAddress}
            onChange={(value) => setField("propertyAddress", value)}
            onBlur={() => markTouched("propertyAddress")}
            error={errors.propertyAddress}
            hint="Where the solar, battery or heat pump will be installed."
            placeholder="88 Beach Road, Wollongong NSW 2500"
          />
        )}
      </div>

      <SelectField
        label="Mortgage status"
        value={data.mortgageStatus}
        onChange={(value) => {
          setField("mortgageStatus", value);
          markTouched("mortgageStatus");
        }}
        onBlur={() => markTouched("mortgageStatus")}
        error={errors.mortgageStatus}
        options={mortgageStatuses}
        placeholder="Select mortgage status"
      />
    </div>
  );
}
