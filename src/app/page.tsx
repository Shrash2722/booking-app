"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingFormData } from "@/lib/booking.schema";
import { toast } from "sonner";

const timeSlots = ["10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM"];

export default function Home() {
  const {
    register,
    handleSubmit: handleFormSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const selectedSlot = useWatch({
    control,
    name: "timeSlot",
  });

  async function handleBooking(data: BookingFormData) {
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Booking failed");
        return;
      }
      toast.success(result.message);
      reset();
    } catch (error) {
      console.error("Booking request failed:", error);
      toast.error("Unable to connect to the server. Please try again.");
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

        <form
          onSubmit={handleFormSubmit(handleBooking)}
          className="space-y-5"
          noValidate
        >
          <div>
            <label className="mb-2 block font-medium text-gray-400">
              Your Name
            </label>
            <input
              type="text"
              {...register("name")}
              placeholder="Enter your name"
              className="w-full rounded-lg border p-3 text-gray-400"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-400">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="Enter your email"
              className="w-full rounded-lg border p-3 text-gray-400"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-400">
              Booking Date
            </label>
            <input
              type="date"
              {...register("date")}
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full rounded-lg border p-3 text-gray-400"
            />
            {errors.date && (
              <p className="mt-1 text-sm text-red-500">{errors.date.message}</p>
            )}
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
                  onClick={() =>
                    setValue("timeSlot", slot, { shouldValidate: true })
                  }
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
            {errors.timeSlot && (
              <p className="mt-1 text-sm text-red-500">
                {errors.timeSlot.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
          >
            Book Appointment
          </button>
        </form>
      </div>
    </main>
  );
}
