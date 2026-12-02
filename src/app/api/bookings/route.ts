
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, date, timeSlot } = body;

    if (!name || !email || !date || !timeSlot) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        { status: 400 }
      );
    }

    const booking = await prisma.booking.create({
      data: {
        name,
        email,
        date: new Date(date),
        timeSlot,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking created successfully",
        booking: booking,
      },
      { status: 201 }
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
        { status: 409 }
      );
    }

    console.error("Booking creation failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create booking. Please try again.",
      },
      { status: 500 }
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
      { status: 200 }
    );

  } catch (error) {
    console.error("Failed to fetch bookings:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch bookings",
      },
      { status: 500 }
    );
  }
}
