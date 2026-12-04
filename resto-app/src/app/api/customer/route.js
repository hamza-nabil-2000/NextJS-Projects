import { connectionStr } from "@/app/lib/db";
import { restaurantSchema } from "@/app/lib/restaurantsModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

function literalSearch(value) {
  return new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
}

export async function GET(request) {
  const { searchParams } = request.nextUrl;
  const city = searchParams.get("location")?.trim();
  const name = searchParams.get("restaurant")?.trim();
  const filter = {};

  if (city) filter.city = { $regex: literalSearch(city) };
  if (name) filter.name = { $regex: literalSearch(name) };

  await mongoose.connect(connectionStr);
  let result = await restaurantSchema.find(filter);
  return NextResponse.json({ success: true, result });
}
