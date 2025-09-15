import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma"; // your prisma client

// GET all news
export async function GET() {
  try {
    const news = await prisma.newsroom.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(news);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}

// POST new news
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, content, author } = body;

    if (!title || !content || !author) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const news = await prisma.newsroom.create({
      data: { title, content, author },
    });

    return NextResponse.json(news, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create news" }, { status: 500 });
  }
}
