import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

// Lets the page build even if the project uses newer Next.js caching options
export function generateStaticParams() {
  return initialCourses.map((c) => ({ code: c.code.replace(" ", "-") }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <h1>
        {course.code} - {course.name}
      </h1>

      <div className="reg-card">
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p>
          Seats: {course.enrolled} / {MAX_SEATS}{" "}
          {course.enrolled === MAX_SEATS ? (
            <span className="reg-full">FULL</span>
          ) : (
            <span className="reg-ok">({MAX_SEATS - course.enrolled} seats left)</span>
          )}
        </p>
        <p>
          {missing === undefined ? (
            <span className="reg-ok">Eligible</span>
          ) : (
            <span className="reg-full">Not eligible: missing {missing}</span>
          )}
        </p>
      </div>

      <Link href="/registration/courses">Back to courses</Link>
    </div>
  );
}