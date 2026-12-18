import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";
import { BUGSINK_UPLOAD_URL } from "./lib/errorTracking";

const nextConfig: NextConfig = {
  /* config options here */
};

// The Sentry wrapper uploads source maps to Watch (Bugsink), which implements
// Sentry's upload API (see lib/errorTracking.ts). Bugsink has no organizations;
// its docs use this fixed org name. Without BUGSINK_AUTH_TOKEN the upload is
// skipped.
export default withSentryConfig(nextConfig, {
  sentryUrl: BUGSINK_UPLOAD_URL,
  org: "bugsinkhasnoorgs",
  project: "riomar-info",
  authToken: process.env.BUGSINK_AUTH_TOKEN,
  sourcemaps: { disable: !process.env.BUGSINK_AUTH_TOKEN },
  // Bugsink matches source maps by debug ID and has no release endpoints.
  release: { create: false },
  telemetry: false,

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,
});
