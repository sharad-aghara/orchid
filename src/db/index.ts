import { drizzle } from "drizzle-orm/neon-http";

export const dv = drizzle(process.env.DATABASE_URL!);