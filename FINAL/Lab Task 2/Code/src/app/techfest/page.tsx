import Link from "next/link";
import EventCard from "./components/EventCard";
import { events } from "./data";

export default function HomePage() {
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  return (
    <div>
      {/* Hero banner */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">
        <h1 className="text-4xl font-bold md:text-5xl">AIUB Tech Fest 2026</h1>
        <p className="mt-4 max-w-2xl text-lg text-sky-100">
          Three days of coding contests, workshops and project showcases.
          Join us and build something amazing.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-sky-100"
        >
          Register now
        </Link>
      </section>

      {/* Stats row */}
      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-blue-600">{events.length}</p>
          <p className="mt-1 text-gray-600">Events</p>
        </div>
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-blue-600">{totalSeats}</p>
          <p className="mt-1 text-gray-600">Total seats</p>
        </div>
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-blue-600">{totalBooked}</p>
          <p className="mt-1 text-gray-600">Seats booked</p>
        </div>
      </section>

      {/* Featured events: first 3 */}
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Featured Events</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}