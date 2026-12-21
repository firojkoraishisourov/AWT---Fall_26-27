"use client";

import { useEffect, useState } from "react";
import FormField, { getInputClass } from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import type { Application } from "./components/PassCard";
import { validate, emptyValues, routes, slots } from "./validate";
import type { FormValues } from "./validate";

const STORAGE_KEY = "transport-last-application";

type Touched = Partial<Record<keyof FormValues, boolean>>;

const allTouched: Record<keyof FormValues, boolean> = {
  fullName: true,
  studentId: true,
  email: true,
  mobile: true,
  route: true,
  slot: true,
  months: true,
  password: true,
  confirmPassword: true,
  terms: true,
};

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Touched>({});
  const [application, setApplication] = useState<Application | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Bonus: show the last saved application when the page reloads
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setApplication(JSON.parse(saved));
    } catch {
      // ignore broken saved data
    }
  }, []);

  // Current errors (recalculated on every render)
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  const anyTouched = Object.keys(touched).length > 0;

  // An error is visible only after the field was touched
  function fieldError(name: keyof FormValues) {
    return touched[name] ? errors[name] : undefined;
  }
  function isValid(name: keyof FormValues) {
    return touched[name] === true && !errors[name];
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const target = e.target as HTMLInputElement;
    const value = target.type === "checkbox" ? target.checked : target.value;
    setValues({ ...values, [target.name]: value });
  }

  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setTouched(allTouched);

    // validate again before accepting
    if (Object.keys(validate(values)).length > 0) return;

    const newApplication: Application = {
      fullName: values.fullName.trim(),
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: Number(values.months),
    };
    setApplication(newApplication);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newApplication));
    } catch {
      // storage not available: ignore
    }
  }

  function handleReset() {
    setApplication(null);
    setValues(emptyValues);
    setTouched({});
    setShowPassword(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">
        AIUB Transport Pass
      </h1>

      {application ? (
        <PassCard application={application} onReset={handleReset} />
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-lg md:p-8"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <FormField label="Full Name" htmlFor="fullName" error={fieldError("fullName")}>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Rahim Ahmed"
                className={getInputClass(fieldError("fullName"), isValid("fullName"))}
              />
            </FormField>

            <FormField label="Student ID" htmlFor="studentId" error={fieldError("studentId")}>
              <input
                id="studentId"
                name="studentId"
                type="text"
                value={values.studentId}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="23-51234-1"
                className={getInputClass(fieldError("studentId"), isValid("studentId"))}
              />
            </FormField>

            <FormField label="AIUB Email" htmlFor="email" error={fieldError("email")}>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="rahim@student.aiub.edu"
                className={getInputClass(fieldError("email"), isValid("email"))}
              />
            </FormField>

            <FormField label="Mobile" htmlFor="mobile" error={fieldError("mobile")}>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                value={values.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="01712345678"
                className={getInputClass(fieldError("mobile"), isValid("mobile"))}
              />
            </FormField>

            <FormField label="Route" htmlFor="route" error={fieldError("route")}>
              <select
                id="route"
                name="route"
                value={values.route}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClass(fieldError("route"), isValid("route"))}
              >
                <option value="">Select a route</option>
                {routes.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Months" htmlFor="months" error={fieldError("months")}>
              <input
                id="months"
                name="months"
                type="number"
                min={1}
                max={6}
                value={values.months}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="1 to 6"
                className={getInputClass(fieldError("months"), isValid("months"))}
              />
            </FormField>

            <FormField
              label="Pickup Slot"
              htmlFor="slot-0"
              error={fieldError("slot")}
              className="md:col-span-2"
            >
              <div className="flex flex-wrap gap-4">
                {slots.map((s, index) => (
                  <label key={s} htmlFor={`slot-${index}`} className="flex items-center gap-2">
                    <input
                      id={`slot-${index}`}
                      name="slot"
                      type="radio"
                      value={s}
                      checked={values.slot === s}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="h-4 w-4 accent-blue-600"
                    />
                    {s}
                  </label>
                ))}
              </div>
            </FormField>

            <FormField label="Password" htmlFor="password" error={fieldError("password")}>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="At least 8 characters"
                  className={getInputClass(fieldError("password"), isValid("password"))}
                />
                {/* Bonus: show / hide password */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-2 text-lg"
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
              <StrengthMeter password={values.password} />
            </FormField>

            <FormField
              label="Confirm Password"
              htmlFor="confirmPassword"
              error={fieldError("confirmPassword")}
            >
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                value={values.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Re-enter password"
                className={getInputClass(
                  fieldError("confirmPassword"),
                  isValid("confirmPassword")
                )}
              />
            </FormField>

            <FormField error={fieldError("terms")} className="md:col-span-2">
              <label htmlFor="terms" className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  checked={values.terms}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="h-4 w-4 accent-blue-600"
                />
                I accept the transport rules
              </label>
            </FormField>
          </div>

          {anyTouched && errorCount > 0 && (
            <p className="mt-6 text-sm font-medium text-red-600">
              {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
            </p>
          )}

          <button
            type="submit"
            disabled={errorCount > 0}
            className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Apply
          </button>
        </form>
      )}
    </div>
  );
}