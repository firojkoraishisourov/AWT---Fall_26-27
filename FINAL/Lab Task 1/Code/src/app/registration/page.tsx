import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>AIUB Course Registration</h1>

      <div className="reg-card">
        <h2>Welcome, {student.name}</h2>
        <p>Student ID: {student.id}</p>
        <p>Completed courses: {student.completed.join(", ")}</p>
      </div>

      <div className="reg-card">
        <h2>Registration rules (checked in this order)</h2>
        <ol>
          <li>No duplicate: you cannot take the same course twice.</li>
          <li>Prerequisite: every prerequisite must be in your completed courses.</li>
          <li>Seat limit: the course must have fewer than {MAX_SEATS} students.</li>
          <li>Credit limit: total registered credits must be {MAX_CREDITS} or less.</li>
        </ol>
      </div>

      <Link href="/registration/register" className="reg-btn">
        Start Registration
      </Link>
    </div>
  );
}