import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import { signToken, setAuthCookie } from "@/lib/auth";
import { validateSignup } from "@/lib/validators";
import { serializeUser } from "@/utils/serialize";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const error = validateSignup(body);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    await connectDB();

    const existing = await User.findOne({ email: body.email.toLowerCase() });
    if (existing) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    const hashed = await bcrypt.hash(body.password, 12);
    const user = await User.create({
      name: body.name.trim(),
      email: body.email.toLowerCase().trim(),
      password: hashed,
    });

    const token = await signToken({
      userId: user._id.toString(),
      email: user.email,
    });
    await setAuthCookie(token);

    return NextResponse.json({
      message: "Account created successfully",
      user: serializeUser(user),
    });
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
