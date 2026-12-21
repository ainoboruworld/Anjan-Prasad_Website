/**
 * Centralised environment access — the single place the app reads config.
 *
 * Next.js inlines only `NEXT_PUBLIC_*` variables into the browser bundle, so
 * anything the client needs uses that prefix. Secrets are server-only and are
 * read exclusively inside route handlers / server modules.
 */

function normalizeSupabaseUrl(raw: string): string {
  return raw
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/(rest|auth|storage|realtime)\/v1$/i, "")
    .replace(/\/+$/, "");
}

/** Public (browser-safe) configuration. */
export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.anjanprasad.com",
  supabase: {
    url: normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""),
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  },
  sanity: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-01-01",
  },
} as const;

/**
 * Server-only secrets. These are empty in the browser bundle by design — use
 * only in route handlers, server components and server modules.
 */
export const serverEnv = {
  supabaseServiceRole: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  resendApiKey: process.env.RESEND_API_KEY ?? "",
  sanityApiToken: process.env.SANITY_API_TOKEN ?? "",
  /** Gmail (or any) SMTP — preferred mail transport when set. */
  smtpHost: process.env.SMTP_HOST ?? "smtp.gmail.com",
  smtpPort: Number(process.env.SMTP_PORT ?? 465),
  smtpUser: process.env.SMTP_USER ?? "",
  smtpPass: process.env.SMTP_PASS ?? "",
  /** Verified "from" address for outbound mail. */
  resendFrom: process.env.RESEND_FROM_EMAIL ?? "Anjan Prasad <onboarding@resend.dev>",
  /** Default Reply-To on outbound mail (the inbox Anjan actually reads). */
  replyTo: process.env.REPLY_TO_EMAIL ?? "",
  /** Where internal notifications (applications, requests, contact) are sent. */
  notifyAdminEmail: process.env.NOTIFY_ADMIN_EMAIL ?? "performance@noboruworld.com",
  /** Vercel Cron sends this as a Bearer token to /api/cron/journey. */
  cronSecret: process.env.CRON_SECRET ?? "",
  /** Signs one-click unsubscribe links (falls back to CRON_SECRET). */
  journeySecret: process.env.JOURNEY_SECRET ?? "",
} as const;

/** All admin notification recipients (NOTIFY_ADMIN_EMAIL is comma-separated). */
export const notifyAdminEmails = serverEnv.notifyAdminEmail
  .split(",")
  .map((e) => e.trim())
  .filter(Boolean);

/** Feature flags derived from configuration — drive graceful degradation. */
export const flags = {
  supabase: Boolean(env.supabase.url && (env.supabase.anonKey || serverEnv.supabaseServiceRole)),
  sanity: Boolean(env.sanity.projectId),
  resend: Boolean(serverEnv.resendApiKey),
  smtp: Boolean(serverEnv.smtpUser && serverEnv.smtpPass),
} as const;
