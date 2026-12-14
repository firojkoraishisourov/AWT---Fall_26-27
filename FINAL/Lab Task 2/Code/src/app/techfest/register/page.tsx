"use client";

import { useState } from "react";
import { events } from "../data";

type FormData = {
  fullName: string;
  studentId: string;
  email: string;
  eventId: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const emptyForm: FormData = { fullName: "", studentId: "", email: "", eventId: "" };

// Full class names only (no ${ } inside className)
function inputClass(hasError: boolean) {
  return hasError
    ? "w-full rounded-lg border border-red-500 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
    : "w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500";
}

export default function RegisterPage() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: FormErrors = {};
    if (form.fullName.trim() === "") newErrors.fullName = "Full name is required";
    if (form.studentId.trim() === "") newErrors.studentId = "Student ID is required";
    if (form.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!form.email.includes("@")) {
      newErrors.email = "Enter a valid email address";
    }
    if (form.eventId === "") newErrors.eventId = "Please select an event";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSuccessMessage("");
      return;
    }

    const chosen = events.find((ev) => String(ev.id) === form.eventId);
    setSuccessMessage(
      `Thank you, ${form.fullName}! You are registered for ${chosen?.title}.`
    );
    setForm(emptyForm);
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-slate-900">Register for an Event</h1>

      {successMessage && (
        <div className="mt-4 rounded-xl border border-green-300 bg-green-50 p-4 font-medium text-green-800">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-gray-700">
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Rahim Ahmed"
            className={inputClass(!!errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="studentId" className="mb-1 block text-sm font-medium text-gray-700">
            Student ID
          </label>
          <input
            id="studentId"
            name="studentId"
            type="text"
            value={form.studentId}
            onChange={handleChange}
            placeholder="23-50001-1"
            className={inputClass(!!errors.studentId)}
          />
          {errors.studentId && (
            <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="text"
            value={form.email}
            onChange={handleChange}
            placeholder="rahim@student.aiub.edu"
            className={inputClass(!!errors.email)}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="eventId" className="mb-1 block text-sm font-medium text-gray-700">
            Event
          </label>
          <select
            id="eventId"
            name="eventId"
            value={form.eventId}
            onChange={handleChange}
            className={inputClass(!!errors.eventId)}
          >
            <option value="">Select an event</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id} disabled={ev.booked >= ev.seats}>
                {ev.title}
                {ev.booked >= ev.seats ? " (Sold out)" : ""}
              </option>
            ))}
          </select>
          {errors.eventId && (
            <p className="mt-1 text-sm text-red-600">{errors.eventId}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}