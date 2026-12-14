import Link from "next/link";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";
import type { TechEvent } from "../data";

export default function EventCard({ event }: { event: TechEvent }) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border bg-white p-5 shadow transition-shadow hover:shadow-xl">
      <CategoryBadge category={event.category} />

      <h3 className="mt-3 text-lg font-bold text-slate-900">{event.title}</h3>
      <p className="mt-1 text-sm text-gray-600">Date: {event.date}</p>
      <p className="text-sm text-gray-600">Venue: {event.venue}</p>

      <div className="mt-4">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      {isFull ? (
        <button
          disabled
          className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Sold out
        </button>
      ) : (
        <Link
          href="/techfest/register"
          className="mt-4 block w-full rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white hover:bg-blue-700"
        >
          Book
        </Link>
      )}
    </div>
  );
}