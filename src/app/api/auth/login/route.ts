import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import { signToken, setAuthCookie } from "@/lib/auth";
import { validateLogin } from "@/lib/validators";
import { serializeUser } from "@/utils/serialize";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const error = validateLogin(body);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    await connectDB();

    const user = await User.findOne({
      email: body.email.toLowerCase().trim(),
    });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(body.password, user.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const token = await signToken({
      userId: user._id.toString(),
      email: user.email,
    });
    await setAuthCookie(token);

    return NextResponse.json({
      message: "Logged in successfully",
      user: serializeUser(user),
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
