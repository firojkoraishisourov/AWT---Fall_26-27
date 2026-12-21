import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold text-slate-900">AWT Final Lab Tasks</h1>
      <ul className="mt-6 list-disc space-y-2 pl-6 text-blue-600">
        <li>
          <Link href="/registration" className="hover:underline">
            Lab Task 1: Course Registration
          </Link>
        </li>
        <li>
          <Link href="/techfest" className="hover:underline">
            Lab Task 2: Tech Fest Portal
          </Link>
        </li>
        <li>
          <Link href="/transport" className="hover:underline">
            Lab Task 3: Transport Pass
          </Link>
        </li>
      </ul>
    </main>
  );
}