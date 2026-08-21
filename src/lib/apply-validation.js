import { employmentStatuses } from "@/data/apply";

export const LOAN_MIN = 1000;
export const LOAN_MAX = 15000;
export const LOAN_STEP = 500;

// 0% interest, repaid fortnightly over five years.
export const REPAYMENT_FORTNIGHTS = 130;

const INCOME_MAX = 2000000;
const MIN_AGE = 18;
const MAX_AGE = 100;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
// Australian mobile or landline, with or without +61 and separators.
const PHONE_PATTERN = /^(?:\+?61|0)[2-478](?:[ -]?\d){8}$/;

export const initialApplication = {
  loanAmount: 5000,
  purpose: "",
  purposeDetail: "",
  fullName: "",
  dob: "",
  email: "",
  phone: "",
  address: "",
  employmentStatus: "",
  employerName: "",
  annualIncome: "",
  isHomeowner: "",
  propertySameAsResidential: true,
  propertyAddress: "",
  mortgageStatus: "",
  agreeTerms: false,
  agreePrivacy: false,
};

export function formatCurrency(value, options = {}) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "";
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
    ...options,
  }).format(amount);
}

export function fortnightlyRepayment(loanAmount) {
  const amount = Number(loanAmount);
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  return amount / REPAYMENT_FORTNIGHTS;
}

export function requiresEmployer(statusId) {
  return Boolean(
    employmentStatuses.find((status) => status.id === statusId)?.requiresEmployer
  );
}

export function parseIncome(value) {
  const digits = String(value).replace(/[^\d.]/g, "");
  return digits === "" ? NaN : Number(digits);
}

function ageOnDate(dobValue) {
  const dob = new Date(dobValue);
  if (Number.isNaN(dob.getTime())) return NaN;

  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

function validateLoanStep(data) {
  const errors = {};
  const amount = Number(data.loanAmount);

  if (!Number.isFinite(amount)) {
    errors.loanAmount = "Enter how much you'd like to borrow.";
  } else if (amount < LOAN_MIN || amount > LOAN_MAX) {
    errors.loanAmount = `Enter an amount between ${formatCurrency(
      LOAN_MIN
    )} and ${formatCurrency(LOAN_MAX)}.`;
  }

  if (!data.purpose) {
    errors.purpose = "Select what you'd like to use the loan for.";
  }

  if (data.purpose === "other" && data.purposeDetail.trim().length < 3) {
    errors.purposeDetail = "Tell us briefly which upgrade you're planning.";
  }

  return errors;
}

function validatePersonalStep(data) {
  const errors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name.";
  }

  if (!data.dob) {
    errors.dob = "Enter your date of birth.";
  } else {
    const age = ageOnDate(data.dob);
    if (Number.isNaN(age)) {
      errors.dob = "Enter a valid date of birth.";
    } else if (age < MIN_AGE) {
      errors.dob = "You must be at least 18 to apply.";
    } else if (age > MAX_AGE) {
      errors.dob = "Enter a valid date of birth.";
    }
  }

  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = "Enter a valid email address, e.g. name@example.com.";
  }

  if (!PHONE_PATTERN.test(data.phone.trim())) {
    errors.phone = "Enter a valid Australian phone number, e.g. 0412 345 678.";
  }

  if (data.address.trim().length < 8) {
    errors.address = "Enter your full residential address.";
  }

  return errors;
}

function validateEmploymentStep(data) {
  const errors = {};

  if (!data.employmentStatus) {
    errors.employmentStatus = "Select your employment status.";
  }

  if (requiresEmployer(data.employmentStatus) && data.employerName.trim().length < 2) {
    errors.employerName = "Enter your employer's name.";
  }

  const income = parseIncome(data.annualIncome);
  if (Number.isNaN(income)) {
    errors.annualIncome = "Enter your annual income before tax.";
  } else if (income < 0 || income > INCOME_MAX) {
    errors.annualIncome = "Enter an annual income between $0 and $2,000,000.";
  }

  return errors;
}

function validatePropertyStep(data) {
  const errors = {};

  if (!data.isHomeowner) {
    errors.isHomeowner = "Let us know if you own the property.";
  } else if (data.isHomeowner === "no") {
    errors.isHomeowner =
      "The Home Energy Saver Loan is only available to property owners.";
  }

  if (!data.propertySameAsResidential && data.propertyAddress.trim().length < 8) {
    errors.propertyAddress = "Enter the full address of the property.";
  }

  if (!data.mortgageStatus) {
    errors.mortgageStatus = "Select the mortgage status of the property.";
  }

  return errors;
}

function validateReviewStep(data) {
  const errors = {};

  if (!data.agreeTerms) {
    errors.agreeTerms = "Please accept the terms and conditions to continue.";
  }

  if (!data.agreePrivacy) {
    errors.agreePrivacy = "Please consent to the privacy collection statement.";
  }

  return errors;
}

const validators = {
  loan: validateLoanStep,
  personal: validatePersonalStep,
  employment: validateEmploymentStep,
  property: validatePropertyStep,
  review: validateReviewStep,
};

export function validateStep(stepId, data) {
  const validator = validators[stepId];
  return validator ? validator(data) : {};
}

export function isStepValid(stepId, data) {
  return Object.keys(validateStep(stepId, data)).length === 0;
}

// Mock reference, e.g. HESL-2026-4821. No backend is involved.
export function createReferenceNumber() {
  const year = new Date().getFullYear();
  const sequence = Math.floor(1000 + Math.random() * 9000);
  return `HESL-${year}-${sequence}`;
}
