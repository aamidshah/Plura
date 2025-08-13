import { createRouteHandler } from "uploadthing/next"; // ✅ correct in v5+


import { ourFileRouter } from "./core";

export const { GET, POST } = createRouteHandler({
    router: ourFileRouter,
});