import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";
import { restorePreviewRequest } from "./lib/preview-request.server";

const handle = createStartHandler(defaultStreamHandler);

export default {
  fetch(request: Request) {
    // The preview gateway authenticates access to the dev server and replaces these headers.
    // Published Workers use the request URL supplied by Cloudflare dispatch.
    return handle(import.meta.env.DEV ? restorePreviewRequest(request) : request);
  },
};
