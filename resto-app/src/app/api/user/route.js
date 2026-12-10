import { connectionStr } from "@/app/lib/db";
import { userSchema } from "@/app/lib/userModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
  const payload = await request.json();

  const requiredFields = [payload?.name, payload?.email, payload?.password];
  if (requiredFields.some((value) => typeof value !== "string" || !value.trim())) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  let success = false;
  await mongoose.connect(connectionStr);
  const user = new userSchema(payload);
  const result = await user.save();
  if (result) {
    success = true;
  }

  return NextResponse.json({ result, success });
}
