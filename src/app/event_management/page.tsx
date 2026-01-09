"use client";

import { useEffect, useState } from "react";

interface Event {
  id: number;
  name: string;
  date: string;
  venue: string;
}

const EventManagement = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    venue: "",
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const fetchEvents = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/events");
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (editingId) {
        await fetch(`http://localhost:8080/api/events/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        setEditingId(null); 
      } else {
        await fetch("http://localhost:8080/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }

      fetchEvents(); 
      setFormData({ name: "", date: "", venue: "" });
    } catch (error) {
      console.error("Error submitting event:", error);
    }
  };

  const deleteEvent = async (id: number) => {
    try {
      await fetch(`http://localhost:8080/api/events/${id}`, {
        method: "DELETE",
      });
      setEvents(events.filter((event) => event.id !== id));
    } catch (error) {
      console.error("Error deleting event:", error);
    }
  };
  

  const handleEdit = (event: Event) => {
    setFormData({ name: event.name, date: event.date, venue: event.venue });
    setEditingId(event.id);
  };

  const cancelEdit = () => {
    setFormData({ name: "", date: "", venue: "" });
    setEditingId(null);
  };

  return (
    <div className="flex justify-center items-center min-h-full bg-white-900 font-Poppins">
      <div className="bg-white shadow-2xl rounded-lg p-8 w-11/12 max-w-6xl relative mt-4">
        <a
          href="/dashboard"
          className="absolute top-6 right-6 bg-gray-500 hover:bg-green-800 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Back to Dashboard
        </a>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Event Management</h1>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="bg-white shadow-md rounded-lg border border-gray-100 p-6 md:col-span-2 self-start">
            <div className="bg-gradient-to-r from-lime-600 to-green-900 text-white font-semibold text-lg px-4 py-2 rounded-t-md -mx-6 -mt-6 mb-4">
              {editingId ? "Edit Event" : "Create New Event"}
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-800">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-800">
                  Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="venue" className="block text-sm font-medium text-gray-800">
                  Venue
                </label>
                <input
                  type="text"
                  id="venue"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="cursor-pointer w-full bg-gradient-to-r from-lime-600 to-green-900 text-white py-2 rounded-md"
                >
                  {editingId ? "Update Event" : "Create Event"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="cursor-pointer w-full bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-md"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="bg-white shadow-md rounded-lg border border-gray-100 p-6 md:col-span-3 flex flex-col max-h-[520px]">
            <div className="bg-gradient-to-r from-lime-600 to-green-900 text-white font-semibold text-lg px-4 py-2 rounded-t-md -mx-6 -mt-6 mb-4">
              Existing Event
            </div>

            <div className="overflow-y-auto max-h-[256px]">
              <table className="w-full border-collapse text-sm">
                <thead className="sticky top-0 bg-green-600 z-10">
                  <tr className="bg-green-600 rounded-tl-sm rounded-tr-sm">
                    <th className="text-left px-3 py-2 font-semibold text-gray-800">Name</th>
                    <th className="text-left px-3 py-2 font-semibold text-gray-800">Date</th>
                    <th className="text-left px-3 py-2 font-semibold text-gray-800">Venue</th>
                    <th className="text-center px-3 py-2 font-semibold text-gray-800">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {events.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-4 text-gray-500">
                        No events available.
                      </td>
                    </tr>
                  ) : (
                    events.map((event) => (
                      <tr key={event.id} className="border-b bg-gray-100 hover:bg-gray-200">
                        <td className="px-3 py-2">{event.name}</td>
                        <td className="px-3 py-2">{event.date}</td>
                        <td className="px-3 py-2">{event.venue}</td>
                        <td className="px-3 py-2 text-center">
                          <button
                            onClick={() => handleEdit(event)}
                            className="cursor-pointer text-green-600 hover:underline mr-4"
                          >
                            EDIT
                          </button>
                          <button
                            onClick={() => deleteEvent(event.id)}
                            className="cursor-pointer text-red-600 hover:underline"
                          >
                            DELETE
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventManagement;
