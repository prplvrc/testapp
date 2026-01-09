"use client";
import { useEffect, useState } from "react";

interface Event {
  id: number;
  name: string;
  date: string;
  venue: string;
}

const EventsPage = () => {
  const [events, setEvents] = useState<Event[]>([]);

  const fetchEvents = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/events");
      if (!res.ok) {
        throw new Error("Failed to fetch events");
      }
      const data: Event[] = await res.json();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-center p-5 text-2xl font-bold">
        <h1>EVENTS</h1>
      </div>

      <div className="grid grid-cols-4 flex flex-row items-center justify-center gap-10 p-10">
        {events.length === 0 ? (
          <div className="col-span-4 flex justify-center items-center h-80">
            <p className="text-gray-500 text-lg font-medium">
              No events available.
            </p>
          </div>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="bg-gray-100 rounded-xl shadow-2xl p-6 flex flex-col justify-between items-center h-52">
              <h1 className="font-poppins text-xl font-bold">{event.name}</h1>
              <h3 className="text-xs text-gray-400">{event.date}</h3>
              <h3 className="text-xs text-gray-400 mb-3">{event.venue}</h3>

              <a
                href={`/participant_registration/${event.id}`}
                className="mt-4 py-3 px-4 bg-green-900 text-xs text-white rounded-lg">
                Register
              </a>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EventsPage;
