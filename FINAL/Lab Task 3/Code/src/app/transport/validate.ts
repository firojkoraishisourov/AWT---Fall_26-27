// All validation rules live here. No JSX in this file.

export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];
export const FEE_PER_MONTH = 1500;

export const emptyValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

// Takes all form values and returns an object of error messages.
// A field with no problem has no key in the returned object.
export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  // Full name: letters and spaces only, at least 3 characters
  const name = values.fullName.trim();
  if (!/^[A-Za-z ]+$/.test(name) || name.length < 3) {
    errors.fullName = "Enter your full name (letters only)";
  }

  // Student ID: XX-XXXXX-X (digits)
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  // Email: must end with @student.aiub.edu
  if (!/^[^\s@]+@student\.aiub\.edu$/i.test(values.email)) {
    errors.email = "Use your AIUB student email";
  }

  // Mobile: 11 digits, starts with 013 to 019
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  // Route: must choose one
  if (values.route === "") {
    errors.route = "Select a route";
  }

  // Pickup slot: one required
  if (values.slot === "") {
    errors.slot = "Choose a pickup slot";
  }

  // Months: whole number from 1 to 6
  const months = Number(values.months);
  if (values.months === "" || !Number.isInteger(months) || months < 1 || months > 6) {
    errors.months = "Months must be 1 to 6";
  }

  // Password: 8+ characters, 1 uppercase letter, 1 digit
  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[0-9]/.test(values.password)
  ) {
    errors.password = "Weak password";
  }

  // Confirm password: must match password
  if (values.confirmPassword === "" || values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  // Terms: must be ticked
  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}

// Used by the strength meter: none / weak / medium / strong
export type Strength = "none" | "weak" | "medium" | "strong";

export function getPasswordStrength(password: string): Strength {
  if (password === "") return "none";

  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;

  if (score === 3) return "strong";
  if (score === 2) return "medium";
  return "weak";
}