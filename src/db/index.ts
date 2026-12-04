import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

/** The app's database (the DB binding), through Drizzle. Call it where it's used: it needs the request's Worker. */
export const db = () => drizzle(env.DB, { schema });
export { schema };
