// Next.js server instrumentation: every unexpected error while rendering a page or running an API route is logged as
// one structured line (lib/server/log.ts) and, if ALERT_WEBHOOK_URL is set, sent as a throttled alert.
// Only the path (no query string, which could hold personal data), the route type and Next's error digest are recorded.
import type { Instrumentation } from "next";

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { alert, errCode } = await import("@/lib/server/log");
  await alert("request_error", {
    path: request.path.split("?")[0].slice(0, 120),
    method: request.method,
    route: context.routePath,
    type: context.routeType,
    digest: (err as { digest?: string }).digest,
    code: errCode(err),
  });
};
