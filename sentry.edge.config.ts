// Error tracking for edge code (middleware, edge routes), reported to Watch
// (see lib/errorTracking.ts). Required when running locally too.
import * as Sentry from '@sentry/nextjs'
import { BUGSINK_DSN, errorTrackingEnvironment } from '@/lib/errorTracking'

const environment = errorTrackingEnvironment(
  process.env.VERCEL_ENV,
  process.env.VERCEL_GIT_COMMIT_REF,
)

if (environment) {
  Sentry.init({ dsn: BUGSINK_DSN, environment })
}
