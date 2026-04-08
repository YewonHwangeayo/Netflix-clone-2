import { NextApiRequest, NextApiResponse } from "next";
import prismadb from '@/lib/prismadb';
import serverAuth from "@/lib/serverAuth";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'GET') {
      res.status(405).end();
      return;
    }

    await serverAuth(req);

    const movies = await prismadb.movie.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        videoUrl: true,
        thumbnailUrl: true,
      },
    });

    res.status(200).json(movies);
    return;
  } catch (error) {
    if (error instanceof Error && error.message === "Not Signed In") {
      res.status(401).json({ error: "Not Signed In" });
      return;
    }
    console.log({ error });
    res.status(500).end();
    return;
  }
}