import { connectionStr } from "@/app/lib/db";
import { userSchema } from "@/app/lib/userModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
  const payload = await request.json().catch(() => null);
  const { email, password } = payload ?? {};

  if (typeof email !== "string" || !email || typeof password !== "string" || !password) {
    return NextResponse.json({ result: null, success: false }, { status: 400 });
  }

  await mongoose.connect(connectionStr);
  const result = await userSchema.findOne({ email, password }).select("-password");

  if (!result) {
    return NextResponse.json({ result: null, success: false }, { status: 401 });
  }

  return NextResponse.json({ result, success: true });
}
