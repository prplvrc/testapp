"use client";

import { useEffect, useState } from "react";

interface EditForm {
  studentNo: number;
  firstName: string;
  lastName: string;
  course: string;
  section: string;
}

interface Registration {
  id: number;
  participant: {
    id: number;
    studentNo: number;
    firstName: string;
    lastName: string;
    course: string;
    section: string;
  };
  event: {
    id: number;
    name: string;
  };
  status: string;
}

const ParticipantManagement = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editing, setEditing] = useState<Registration | null>(null);
  const [form, setForm] = useState<EditForm | null>(null);
  const [saving, setSaving] = useState(false);

  // Fetch registrations
  const fetchRegistrations = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:8080/api/registrations");
      if (!res.ok) throw new Error("Failed to fetch registrations");
      const data: Registration[] = await res.json();
      setRegistrations(data);
    } catch (err: any) {
      console.error("Fetch error:", err);
      setError(err.message || "Error fetching registrations");
      setRegistrations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  // Delete registration
  const handleDelete = async (id: number) => {
    if (!confirm("Delete this registration?")) return;
    try {
      const res = await fetch(`http://localhost:8080/api/registrations/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setRegistrations((prev) => prev.filter((r) => r.id !== id));
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to delete registration");
    }
  };

  const handleSave = async () => {
    if (!editing || !form) return;
    setSaving(true);

    try {
      const res = await fetch(
        `http://localhost:8080/api/participants/${editing.participant.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Update failed");
      }

      await fetchRegistrations();
      setEditing(null);
      setForm(null);
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to save participant");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex justify-center min-h-full font-Poppins">
      <div className="bg-white shadow-2xl rounded-lg p-8 w-11/12 max-w-6xl mt-8">
        <h1 className="text-2xl font-bold mb-6">Participant Management</h1>

        {error && (
          <div className="text-red-600 mb-4 text-center">{error}</div>
        )}

        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-lime-100">
              <th className="text-left px-3 py-2">Student No.</th>
              <th className="text-left px-3 py-2">First Name</th>
              <th className="text-left px-3 py-2">Last Name</th>
              <th className="text-left px-3 py-2">Course</th>
              <th className="text-left px-3 py-2">Section</th>
              <th className="text-left px-3 py-2">Event</th>
              <th className="text-left px-3 py-2">Status</th>
              <th className="text-center px-3 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan={8} className="text-center py-4">
                  Loading registrations...
                </td>
              </tr>
            )}

            {!loading && registrations.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-4 text-gray-500">
                  No registrations found
                </td>
              </tr>
            )}

            {!loading &&
              registrations.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="px-3 py-2">{r.participant.studentNo}</td>
                  <td className="px-3 py-2">{r.participant.firstName}</td>
                  <td className="px-3 py-2">{r.participant.lastName}</td>
                  <td className="px-3 py-2">{r.participant.course}</td>
                  <td className="px-3 py-2">{r.participant.section}</td>
                  <td className="px-3 py-2">{r.event.name}</td>
                  <td className="px-3 py-2">{r.status}</td>
                  <td className="px-3 py-2 text-center">
                    <button
                      onClick={() => {
                        setEditing(r);
                        setForm({
                          studentNo: r.participant.studentNo,
                          firstName: r.participant.firstName,
                          lastName: r.participant.lastName,
                          course: r.participant.course,
                          section: r.participant.section,
                        });
                      }}
                      className="cursor-pointer text-green-600 hover:underline mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="cursor-pointer text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {/* Edit Modal */}
        {editing && form && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-lg">
              <h2 className="font-bold mb-4">Edit Participant</h2>

              <label className="block text-sm font-medium mb-1">Student No.</label>
              <input
                type="number"
                value={form.studentNo}
                onChange={(e) =>
                  setForm({ ...form, studentNo: Number(e.target.value) })
                }
                className="border p-2 w-full mb-2"
              />

              <label className="block text-sm font-medium mb-1">First Name</label>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className="border p-2 w-full mb-2"
              />

              <label className="block text-sm font-medium mb-1">Last Name</label>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className="border p-2 w-full mb-2"
              />

              <label className="block text-sm font-medium mb-1">Course</label>
              <input
                type="text"
                value={form.course}
                onChange={(e) => setForm({ ...form, course: e.target.value })}
                className="border p-2 w-full mb-2"
              />

              <label className="block text-sm font-medium mb-1">Section</label>
              <input
                type="text"
                value={form.section}
                onChange={(e) => setForm({ ...form, section: e.target.value })}
                className="border p-2 w-full mb-4"
              />

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setEditing(null);
                    setForm(null);
                  }}
                  className="cursor-pointer px-4 py-2 bg-gray-400 text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="cursor-pointer px-4 py-2 bg-green-600 text-white disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ParticipantManagement;
