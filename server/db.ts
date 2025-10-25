import { drizzle as drizzleNeon } from "drizzle-orm/neon-serverless";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import ws from "ws";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
}

// Use Neon driver for Neon connections, pg for local PostgreSQL
const isNeonConnection = process.env.DATABASE_URL.includes('neon.tech');

export const db = isNeonConnection
  ? drizzleNeon({
      connection: process.env.DATABASE_URL,
      ws: ws,
    })
  : drizzlePg(new Pool({
      connectionString: process.env.DATABASE_URL,
    }));
