"use client"

import { useState } from "react";

const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
];


export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  async function handleBooking(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const bookingData = {
    name,
    email,
    date,
    timeSlot: selectedSlot,
  };

  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingData),
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Booking failed");
      return;
    }

    alert(result.message);
  } catch (error) {
    console.error("Booking request failed:", error);
    alert("Unable to connect to the server. Please try again.");
  }
}

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Appointment Booking
        </h1>

        <p className="mb-8 text-gray-600">
          Select your preferred date and time to book an appointment.
        </p>

        <form  onSubmit={handleBooking} className="space-y-5">
          <div>
            <label className="mb-2 block font-medium text-gray-400">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(event)=> setName(event.target.value)}
              placeholder="Enter your name"
              required
              className="w-full rounded-lg border p-3 text-gray-400"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-400">Email</label>
            <input
              type="email"
              value={email}
              onChange={(event)=>setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border p-3 text-gray-400"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-400">Booking Date</label>
            <input
              type="date"
              value={date}
              onChange={(event)=>setDate(event.target.value)}
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full rounded-lg border p-3 text-gray-400"
            />
          </div>

           <div>
            <label className="mb-3 block font-medium text-gray-400">
              Available Time Slots
            </label>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`rounded-lg border p-3 transition text-gray-400 ${
                    selectedSlot === slot
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-gray-300 hover:border-blue-500"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <button
             type="submit"
            disabled={!selectedSlot}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
          >
            Book Appointment
          </button>
        </form>
      </div>
    </main>
  );
}
