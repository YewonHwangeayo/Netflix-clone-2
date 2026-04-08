import {NextApiRequest, NextApiResponse} from "next";

import prismadb from "@/lib/prismadb";
import serverAuth from "@/lib/serverAuth";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
     if (req.method !== "GET") {
          res.status(405).end();
          return;
     }

     try {
          await serverAuth(req);

          const randomCount = await prismadb.movie.count();
          if (randomCount === 0) {
          res.status(200).json(null);
          return;
          }

          const randomIndex = Math.floor(Math.random() * randomCount);
          const randomMovie = await prismadb.movie.findFirst({
               skip: randomIndex,
               select: {
                    id: true,
                    title: true,
                    description: true,
                    videoUrl: true,
                    thumbnailUrl: true,
               },
          });
          res.status(200).json(randomMovie ?? null);
          return;

     }catch (error) {
          if (error instanceof Error && error.message === "Not Signed In") {
               res.status(401).json({ error: "Not Signed In" });
               return;
          }
          console.log(error);
          res.status(200).json([]);
          return;
     }
}