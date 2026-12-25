import type { Config, Context } from "@netlify/functions";

export default async (_req: Request, context: Context) => {
  const isProd = context.deploy?.context === "production";
  return Response.json({
    ok: true,
    service: "spoorthi-portfolio-netlify-api",
    storage: isProd ? "netlify-blobs" : "netlify-blobs-deploy",
    context: context.deploy?.context ?? "unknown",
    timestamp: new Date().toISOString(),
  });
};

export const config: Config = {
  path: "/api/health",
  method: "GET",
};
