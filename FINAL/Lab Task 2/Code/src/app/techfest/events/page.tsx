"use client";

import { useState } from "react";
import EventCard from "../components/EventCard";
import { events, categories } from "../data";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const filteredEvents =
    selected === "All" ? events : events.filter((e) => e.category === selected);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900">Events</h1>

      {/* Category filter buttons */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={
              selected === cat
                ? "rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                : "rounded-full border border-blue-600 bg-white px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Responsive grid: 1 column phone, 2 tablet, 3 laptop */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}