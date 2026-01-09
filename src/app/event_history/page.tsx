"use client";

import { useEffect, useState } from "react";

interface Event {
  id: number;
  name: string;
  date: string;
  venue: string;
  createdAt: string;
}

const EventHistory = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    const fetchEvents = async () => {
        try {
        const res = await fetch("http://localhost:8080/api/events");
        if (!res.ok) throw new Error("Failed to fetch events");
        const data = await res.json();
        setEvents(data);
        } catch (err) {
        console.error("Fetch error:", err);
        } finally {
        setLoading(false);
        }
    };
    fetchEvents();
    }, []);

  return (
    <div className="flex justify-center items-center min-h-full bg-white-900 font-Poppins">
      <div className="bg-white shadow-2xl rounded-lg p-8 w-11/12 max-w-6xl relative mt-8">
        <a
          href="/dashboard"
          className="absolute top-6 right-6 bg-gray-500 hover:bg-green-800 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Back to Dashboard
        </a>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Event History
        </h1>

        <div className="w-full p-2">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-lime-100 rounded-tl-sm rounded-tr-sm">
                <th className="text-left px-3 py-2 font-semibold text-gray-800">
                  Event
                </th>
                <th className="text-left px-3 py-2 font-semibold text-gray-800">
                  Date
                </th>
                <th className="text-left px-3 py-2 font-semibold text-gray-800">
                  Venue
                </th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan={4} className="text-center py-4">
                    Loading events...
                  </td>
                </tr>
              )}

              {!loading && events.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-4">
                    No events found
                  </td>
                </tr>
              )}

              {!loading &&
                events.map((event) => (
                  <tr key={event.id} className="border-t">
                    <td className="px-3 py-2">{event.name}</td>
                    <td className="px-3 py-2">{event.date}</td>
                    <td className="px-3 py-2">{event.venue}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EventHistory;
