import { connectionStr } from "@/app/lib/db";
import { userSchema } from "@/app/lib/userModel";
import { isPakistaniMobile, PAKISTANI_MOBILE_ERROR } from "@/app/lib/pakistaniMobile";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
  const { confirmPassword, login, ...payload } = (await request.json()) ?? {};

  if (login === true) {
    const { email, password } = payload;
    if (typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password) {
      return NextResponse.json({ success: false }, { status: 400 });
    }

    await mongoose.connect(connectionStr);
    const result = await userSchema.findOne({ email, password }).select("-password");
    return NextResponse.json({ result, success: Boolean(result) });
  }

  const requiredFields = [payload?.name, payload?.email, payload?.password];
  if (requiredFields.some((value) => typeof value !== "string" || !value.trim())) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  if (payload.password !== confirmPassword) {
    return NextResponse.json({ success: false, message: "Passwords do not match." }, { status: 400 });
  }

  const { contact: submittedContact, mobile, ...account } = payload;
  const contact = submittedContact ?? mobile;
  if (!isPakistaniMobile(contact)) {
    return NextResponse.json(
      { success: false, message: PAKISTANI_MOBILE_ERROR },
      { status: 400 },
    );
  }

  let success = false;
  await mongoose.connect(connectionStr);
  const user = new userSchema({ ...account, contact });
  const result = await user.save();
  if (result) {
    success = true;
  }

  return NextResponse.json({ result, success });
}
