export const applySteps = [
  { id: "loan", label: "Loan details" },
  { id: "personal", label: "Personal details" },
  { id: "employment", label: "Employment & income" },
  { id: "property", label: "Property details" },
  { id: "review", label: "Review & consent" },
];

export const loanPurposes = [
  {
    id: "solar",
    label: "Solar panels",
    description: "Rooftop system and inverter",
    icon: "sun",
  },
  {
    id: "battery",
    label: "Home battery",
    description: "Store what your panels generate",
    icon: "battery",
  },
  {
    id: "heat-pump",
    label: "Heat pump",
    description: "Hot water or reverse-cycle heating",
    icon: "heat",
  },
  {
    id: "other",
    label: "Other energy upgrade",
    description: "Insulation, EV charger, appliances",
    icon: "wrench",
  },
];

export const employmentStatuses = [
  { id: "full-time", label: "Full-time employee", requiresEmployer: true },
  { id: "part-time", label: "Part-time employee", requiresEmployer: true },
  { id: "casual", label: "Casual employee", requiresEmployer: true },
  { id: "self-employed", label: "Self-employed", requiresEmployer: true },
  { id: "retired", label: "Retired", requiresEmployer: false },
  { id: "not-employed", label: "Not currently employed", requiresEmployer: false },
];

export const mortgageStatuses = [
  { id: "owned-outright", label: "Owned outright" },
  { id: "mortgaged", label: "Mortgaged with a lender" },
  { id: "refinancing", label: "Currently refinancing" },
];

export const trustSignals = [
  {
    id: "interest",
    title: "0% interest",
    description: "Funded by the NSW Government — no interest for the life of the loan.",
  },
  {
    id: "fees",
    title: "No fees",
    description: "No application, establishment or early repayment fees.",
  },
  {
    id: "credit",
    title: "No impact to apply",
    description: "Checking your eligibility won't affect your credit score.",
  },
];

export const whatYouWillNeed = [
  "Around 5 minutes",
  "Your residential address",
  "Employment and income details",
  "A quote from your installer (optional)",
];

export const nextSteps = [
  {
    id: "review",
    title: "We review your application",
    description:
      "Our NSW Home Energy Saver team checks your details. Most applications are reviewed within one business day.",
  },
  {
    id: "quote",
    title: "Connect with an accredited installer",
    description:
      "We'll match you with trusted tradies in your area to quote on the upgrade you selected.",
  },
  {
    id: "install",
    title: "Install and start saving",
    description:
      "Once the work is complete, Solvanta pays your installer in full and your fortnightly repayments begin.",
  },
];
