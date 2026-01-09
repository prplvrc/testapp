"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";

const ParticipantRegistration = () => {
  const { eventId } = useParams();

  const [participant, setParticipant] = useState({
    student_no: "",
    first_name: "",
    last_name: "",
    course: "",
    section: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setParticipant({
      ...participant,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:8080/api/events/${eventId}/participants`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentNo: Number(participant.student_no),
          firstName: participant.first_name,
          lastName: participant.last_name,
          course: participant.course,
          section: participant.section,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to register participant");
      }

      alert("Participant registered successfully");

      setParticipant({
        student_no: "",
        first_name: "",
        last_name: "",
        course: "",
        section: "",
      });

    } catch (error: any) {
      console.error("Error registering participant:", error);
      alert(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-full bg-white font-Poppins">
      <div className="bg-white shadow-2xl rounded-lg p-8 w-11/12 max-w-6xl relative mt-8">
        <a
          href="/dashboard"
          className="absolute top-6 right-6 bg-gray-500 hover:bg-lime-600 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Back to Events
        </a>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Participant Registration (Event #{eventId})
        </h1>

        <div className="shadow-2xl w-md mx-auto py-6 rounded-md flex flex-col items-center justify-center">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-800">
                Student No.
              </label>
              <input
                type="number"
                name="student_no"
                value={participant.student_no}
                onChange={handleChange}
                className="w-sm border border-gray-300 rounded-md px-3 py-2 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800">
                First Name
              </label>
              <input
                type="text"
                name="first_name"
                value={participant.first_name}
                onChange={handleChange}
                className="w-sm border border-gray-300 rounded-md px-3 py-2 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800">
                Last Name
              </label>
              <input
                type="text"
                name="last_name"
                value={participant.last_name}
                onChange={handleChange}
                className="w-sm border border-gray-300 rounded-md px-3 py-2 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800">
                Course
              </label>
              <input
                type="text"
                name="course"
                value={participant.course}
                onChange={handleChange}
                placeholder="Ex. BSCS"
                className="w-sm border border-gray-300 rounded-md px-3 py-2 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800">
                Section
              </label>
              <input
                type="text"
                name="section"
                value={participant.section}
                onChange={handleChange}
                placeholder="Ex. 3-4"
                className="w-sm border border-gray-300 rounded-md px-3 py-2 text-sm"
                required
              />
            </div>

            <button
              type="submit"
              className="cursor-pointer w-sm bg-gradient-to-r from-lime-600 to-green-900 text-white py-2 rounded-md font-semibold mt-4"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ParticipantRegistration;
