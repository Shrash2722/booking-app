import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";

const allowedSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
];

function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsedDate = new Date(`${date}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === date
  );
}

export async function POST(request: Request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON request body",
      },
      { status: 400 },
    );
  }
  try {
    const { name, email, date, timeSlot } = body;

    if (!name || !email || !date || !timeSlot) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        { status: 400 },
      );
    }

    if (typeof timeSlot !== "string" || !allowedSlots.includes(timeSlot)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter valid time slot",
        },
        { status: 400 },
      );
    }

    if (typeof name !== "string" || name.trim() === "") {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter valid name",
        },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address",
        },
        { status: 400 },
      );
    }

    if (typeof date !== "string" || !isValidDate(date)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid date in YYYY-MM-DD format",
        },
        { status: 400 },
      );
    }

    const booking = await prisma.booking.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        date: new Date(`${date}T00:00:00.000Z`),
        timeSlot,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking created successfully",
        booking: booking,
      },
      { status: 201 },
    );
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "This time slot is already booked.",
        },
        { status: 409 },
      );
    }

    console.error("Booking creation failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create booking. Please try again.",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany();

    return NextResponse.json(
      {
        success: true,
        message: "Bookings fetched successfully",
        data: bookings,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Failed to fetch bookings:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch bookings",
      },
      { status: 500 },
    );
  }
}
