// Error tracking in the browser, reported to Watch (see lib/errorTracking.ts).
// Next.js 15.1 has no instrumentation-client.ts (added in 15.3), so the Sentry
// build plugin injects this file into the client bundle. Uses the NEXT_PUBLIC_
// copies of the Vercel system variables: VERCEL_ENV is not inlined into client
// bundles.
import * as Sentry from '@sentry/nextjs'
import { BUGSINK_DSN, errorTrackingEnvironment } from '@/lib/errorTracking'

const environment = errorTrackingEnvironment(
  process.env.NEXT_PUBLIC_VERCEL_ENV,
  process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF,
)

if (environment) {
  Sentry.init({ dsn: BUGSINK_DSN, environment })
}
