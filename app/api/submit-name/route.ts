import { redis } from "@/lib/redis";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { name } = await request.json();

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return NextResponse.json({ error: "请输入名字" }, { status: 400 });
  }

  const id = Date.now().toString();
  await redis.hset(`user:${id}`, { name: name.trim(), createdAt: new Date().toISOString() });

  return NextResponse.json({ success: true });
}
