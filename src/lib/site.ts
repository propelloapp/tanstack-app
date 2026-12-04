import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";

export const getOrigin = createServerFn({ method: "GET" }).handler(() => getRequestUrl().origin);
