export type SyncRun = { status: string; started_at: string; finished_at: string | null; message: string | null };

export type SyncHealth = {
  level: "ok" | "warning" | "error" | "never";
  latest: SyncRun | null;
  lastCompletedAt: string | null;
  warnings: string[];
  // Data that is incomplete although the sync worked, e.g. assignments waiting for a course mapping.
  notices: string[];
};

// The cron runs every 24 hours; allow two hours of slack before calling the data stale.
export const STALE_AFTER_HOURS = 26;
const STUCK_AFTER_MINUTES = 15;

// Runs must be ordered newest first. "partial" counts as completed: records were read and kept, with skips reported in its message.
export function describeSyncHealth(runs: SyncRun[], now: Date = new Date()): SyncHealth {
  const latest = runs[0] ?? null;
  if (!latest) return { level: "never", latest: null, lastCompletedAt: null, warnings: ["The LMS has never been synced. Marks shown here were entered manually, if any."], notices: [] };

  const completed = runs.find((run) => (run.status === "succeeded" || run.status === "partial") && run.finished_at);
  const lastCompletedAt = completed?.finished_at ?? null;
  const warnings: string[] = [];
  let level: SyncHealth["level"] = "ok";

  if (latest.status === "failed") {
    level = "error";
    warnings.push("The most recent LMS sync failed. Existing records were kept; nothing was overwritten.");
  } else if (latest.status === "running" && minutesSince(latest.started_at, now) > STUCK_AFTER_MINUTES) {
    level = "warning";
    warnings.push(`An LMS sync started ${Math.round(minutesSince(latest.started_at, now))} minutes ago and has not finished.`);
  } else if (latest.status === "partial" && !readsAllSucceeded(latest.message)) {
    level = "warning";
    warnings.push("The most recent LMS sync was partial. Some LMS records were unreadable; see the sync message.");
  }
  // Every read can succeed and still miss marks, when Nexus changes the shape of its reply (as on 2026-11-13).
  if (latest.status === "partial" && /could not read|No marks were read although/.test(latest.message ?? "") && level !== "error") {
    level = "warning";
    warnings.push(`The most recent LMS sync may be missing marks: ${/No marks were read although[^.]*/.exec(latest.message ?? "")?.[0] ?? "Nexus returned data in a shape the sync could not read"}. Stored marks were kept.`);
  }
  // Earlier runs were labelled partial when only course mapping was outstanding; every read succeeded in those.
  const notices: string[] = [];
  const needsMapping = Number(/(\d+) (?:assignment\(s\) need course mapping|record\(s\) without a course are held for review)/.exec(latest.message ?? "")?.[1] ?? 0);
  if (needsMapping > 0 && level !== "error") notices.push(`Sync successful · ${needsMapping} assignment${needsMapping === 1 ? "" : "s"} need${needsMapping === 1 ? "s" : ""} a course mapping before ${needsMapping === 1 ? "it counts" : "they count"}.`);

  if (!lastCompletedAt) {
    level = "error";
    warnings.push("No LMS sync has completed yet.");
  } else {
    const hours = minutesSince(lastCompletedAt, now) / 60;
    if (hours > STALE_AFTER_HOURS) {
      if (level === "ok") level = "warning";
      warnings.push(`No LMS sync has completed in ${Math.floor(hours)} hours. The daily automatic sync may not be running, so recent marks or feedback may be missing.`);
    }
  }

  return { level, latest, lastCompletedAt, warnings, notices };
}

function readsAllSucceeded(message: string | null) {
  return /\b0 read operation\(s\) failed/.test(message ?? "");
}

function minutesSince(iso: string, now: Date) {
  return (now.getTime() - new Date(iso).getTime()) / 60000;
}

// What a failed sync records: the connector's own reason (it never contains the token), with what to do about it.
export function describeSyncFailure(error: unknown): string {
  const reason = error instanceof Error ? error.message.slice(0, 200).replace(/\.$/, "") : "";
  const status = Number(/HTTP (\d{3})/.exec(reason)?.[1] ?? 0);
  if (status === 401 || status === 403) return `LMS sync failed: Nexus refused the access token (HTTP ${status}). It has probably expired or been revoked — create a new token in Nexus and update NEXUS_MCP_TOKEN in Vercel. Existing records were kept.`;
  if (status === 429) return "LMS sync failed: Nexus asked the sync to slow down (HTTP 429). It will retry tomorrow; existing records were kept.";
  if (status >= 500) return `LMS sync failed: Nexus had a server error (HTTP ${status}). It will retry tomorrow; existing records were kept.`;
  if (/not configured/i.test(reason)) return "LMS sync failed: NEXUS_MCP_TOKEN is not set in Vercel. Existing records were kept.";
  return `LMS sync failed${reason ? `: ${reason}` : ""}. Existing records were kept; check the connector and try again.`;
}
