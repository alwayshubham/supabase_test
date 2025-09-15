import prisma from "@/lib/prisma";



export async function GET() {
  const allNews = await prisma.newsroom.findMany();
  return Response.json(allNews);
}
