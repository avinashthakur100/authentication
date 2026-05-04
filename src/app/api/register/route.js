import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

/**
 * API Route for User Registration
 * Path: /api/register
 */
export async function POST(req) {
  try {
    // 1. Get data from the request body
    const { name, email, password } = await req.json();

    // 2. Connect to the database
    await dbConnect();

    // 3. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return NextResponse.json(
        { message: "User already exists with this email" },
        { status: 400 }
      );
    }

    // 4. Hash the password before saving
    // Salt rounds = 10 is standard for security and performance
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5. Create the new user in MongoDB
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 6. Return success message
    return NextResponse.json({ message: "User registered successfully" }, { status: 201 });

  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "An error occurred during registration" },
      { status: 500 }
    );
  }
}
