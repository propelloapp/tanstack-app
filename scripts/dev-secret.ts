import { randomBytes } from "node:crypto";
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";

const file = ".dev.vars";
if (!existsSync(file) || !parseEnv(readFileSync(file, "utf8")).AUTH_SECRET) {
  appendFileSync(file, `\nAUTH_SECRET=${randomBytes(32).toString("hex")}\n`, { mode: 0o600 });
}
