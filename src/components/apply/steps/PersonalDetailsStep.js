"use client";

import { TextAreaField, TextField } from "@/components/apply/FormField";

export default function PersonalDetailsStep({ data, errors, setField, markTouched }) {
  return (
    <div className="space-y-5">
      <TextField
        label="Full name"
        autoComplete="name"
        value={data.fullName}
        onChange={(value) => setField("fullName", value)}
        onBlur={() => markTouched("fullName")}
        error={errors.fullName}
        placeholder="Jane Citizen"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <TextField
          label="Date of birth"
          type="date"
          autoComplete="bday"
          value={data.dob}
          onChange={(value) => setField("dob", value)}
          onBlur={() => markTouched("dob")}
          error={errors.dob}
          hint="You must be 18 or over to apply."
        />

        <TextField
          label="Phone number"
          type="tel"
          autoComplete="tel"
          value={data.phone}
          onChange={(value) => setField("phone", value)}
          onBlur={() => markTouched("phone")}
          error={errors.phone}
          hint="Australian mobile or landline."
          placeholder="0412 345 678"
        />
      </div>

      <TextField
        label="Email address"
        type="email"
        autoComplete="email"
        value={data.email}
        onChange={(value) => setField("email", value)}
        onBlur={() => markTouched("email")}
        error={errors.email}
        placeholder="jane@example.com"
      />

      <TextAreaField
        label="Residential address"
        autoComplete="street-address"
        value={data.address}
        onChange={(value) => setField("address", value)}
        onBlur={() => markTouched("address")}
        error={errors.address}
        hint="Where you currently live — street, suburb, state and postcode."
        placeholder="12 Solar Street, Newcastle NSW 2300"
      />
    </div>
  );
}
