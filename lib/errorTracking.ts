// Errors go to Watch (watch.upcoming.studio), the studio's self-hosted Bugsink
// on the studio Mac mini (upcoming.server), reached through the Vercel project
// watch-proxy and Tailscale Funnel. Bugsink speaks the Sentry protocol, so the
// app uses the @sentry/nextjs SDK. Watch only does error tracking: no tracing,
// no session replay.
export const BUGSINK_URL = 'https://watch.upcoming.studio'

// Source map uploads skip the Vercel proxy and go straight to Funnel
// (Bugsink's UPLOAD_BASE_URL; it refuses uploads sent to any other address).
export const BUGSINK_UPLOAD_URL = 'https://studio.tail50ef03.ts.net:8443'
export const BUGSINK_DSN = `https://9c63913471bc46679a4e0748b805c1e0@${new URL(BUGSINK_URL).host}/18`

/**
 * The environment errors are reported under, or null to report nothing
 * (local dev and preview deployments).
 *
 * Pass the values in from the caller: in the browser only literal
 * `process.env.NEXT_PUBLIC_*` reads are inlined at build time.
 */
export function errorTrackingEnvironment(
  vercelEnv: string | undefined,
  gitBranch: string | undefined,
): 'production' | 'staging' | null {
  // The staging branch is named `staging` in some repos and `develop` in others.
  if (gitBranch === 'staging' || gitBranch === 'develop') return 'staging'
  if (vercelEnv === 'production') return 'production'
  return null
}
