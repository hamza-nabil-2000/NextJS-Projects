import { connectionStr } from "@/app/lib/db";
import { restaurantSchema } from "@/app/lib/restaurantsModel";
import { isPakistaniMobile, PAKISTANI_MOBILE_ERROR } from "@/app/lib/pakistaniMobile";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET() {
  await mongoose.connect(connectionStr);
  ``;
  const data = await restaurantSchema.find();
  console.log(data);

  return NextResponse.json({ result: data });
}

export async function POST(request) {
  const { confirmPassword, ...payload } = (await request.json()) ?? {};
  if (!payload.login && (
    typeof payload.password !== "string" ||
    !payload.password ||
    payload.password !== confirmPassword
  )) {
    return NextResponse.json({ success: false, message: "Passwords do not match." }, { status: 400 });
  }

  if (!payload.login && !isPakistaniMobile(payload.contact)) {
    return NextResponse.json(
      { success: false, message: PAKISTANI_MOBILE_ERROR },
      { status: 400 },
    );
  }

  let result;
  let success = false;
  await mongoose.connect(connectionStr);

  if (payload.login) {
    result = await restaurantSchema.findOne({
      email: payload.email,
      password: payload.password,
    });
    if (result) {
      success = true;
    }
  } else {
    const restaurant = new restaurantSchema(payload);
    result = await restaurant.save();
    if (result) {
      success = true;
    }
  }

  return NextResponse.json({ result, success });
}
