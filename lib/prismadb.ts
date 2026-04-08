import { PrismaClient } from "@prisma/client";

const cachedClient = global.prismadb;
// In dev, HMR can keep an older cached PrismaClient instance.
// Recreate it if the cached client does not have the latest delegates.
const client =
     cachedClient && "movie" in cachedClient ? cachedClient : new PrismaClient();

if (process.env.NODE_ENV !== "production") {
     global.prismadb = client;
}

export default client;