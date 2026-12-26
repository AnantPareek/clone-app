import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

import env from "../config/env.js";

const globalForPrisma = globalThis;

const isLocalDatabase = ["localhost", "127.0.0.1"].includes(new URL(env.databaseUrl).hostname);

const pool = new pg.Pool({
  connectionString: env.databaseUrl,
  // Hosted databases need SSL (Render uses self-signed certificates); a local one usually has none.
  ssl: isLocalDatabase ? false : { rejectUnauthorized: false },
});

const adapter = globalForPrisma.__prismaAdapter ?? new PrismaPg(pool);

const prisma =
  globalForPrisma.__prisma ??
  new PrismaClient({
    adapter,
    log: ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__prismaAdapter = adapter;
  globalForPrisma.__prisma = prisma;
}

export default prisma;
