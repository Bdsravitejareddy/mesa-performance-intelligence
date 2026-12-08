import "server-only";
import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadCompetencyInputs } from "@/lib/competency/load";
import { buildCompetencyMap } from "@/lib/competency/map";
import { hiddenCriterionGaps, parseCriterionScores } from "@/lib/feedback/criteria";
import { buildSwotStory, type Finding } from "@/lib/insights/swot-story";
import { generateNarrative } from "@/lib/insights/swot-narrative";
import { describeSyncHealth, type SyncRun } from "@/lib/lms/sync-health";
import { buildLibrary } from "@/lib/roles/library";
import { roleReadiness } from "@/lib/roles/readiness";
import { summarisePortfolio, type PortfolioRow } from "@/lib/portfolio/summary";

// The SWOT findings, built from the same evidence the SWOT page shows. Used by the page and the daily refresh.
export async function computeSwotStory(supabase: SupabaseClient) {
  const [inputs, profClaims, evidence, runs, held, entries, portfolio] = await Promise.all([
    loadCompetencyInputs(supabase),
    supabase.from("professional_claims").select("claim, competency_id, status, claim_type, evidence_id, supporting_evidence_id").neq("status", "withdrawn"),
    supabase.from("professional_evidence").select("id, kind"),
    supabase.from("sync_runs").select("status, started_at, finished_at, message").eq("source_name", "Mesa Nexus MCP").order("started_at", { ascending: false }).limit(20),
    supabase.from("lms_unassigned_assignments").select("id").is("resolved_course_id", null),
    supabase.from("swot_entries").select("category, title, evidence, source_reference").order("created_at", { ascending: false }),
    supabase.from("portfolio_items").select("source, account, external_id, name, url, data"),
  ]);
  const domains = buildCompetencyMap(inputs);
  const competencies = domains.flatMap((domain) => domain.competencies.map((entry) => ({ id: entry.id, name: entry.name, domain: domain.name, assessment: entry.assessment, mappedAssessments: entry.mappedAssessments })));
  const stateMap = new Map(competencies.map((item) => [item.id, { state: item.assessment.state, name: item.name }]));
  const claimRows = (profClaims.data ?? []).filter((row) => row.competency_id).map((row) => ({ competencyId: row.competency_id as string, status: row.status as string }));
  const kinds = new Map((evidence.data ?? []).map((row) => [row.id as string, row.kind as string]));
  const assessments = new Map(inputs.assessments.map((row) => [row.id, row]));
  const courses = new Map(inputs.courses.map((row) => [row.id, row.title]));
  const criterionGaps = inputs.submissions.flatMap((row) => {
    const overall = row.official_mark === null ? null : Number(row.official_mark);
    const assessment = assessments.get(row.assessment_id);
    return hiddenCriterionGaps(parseCriterionScores(row.official_feedback ?? ""), overall).map((gap) => ({ assessment: assessment?.title ?? "Assessment", course: courses.get(assessment?.course_id ?? "") ?? "Course", label: gap.label, score: gap.score, max: gap.max, overall: gap.overall }));
  });
  const health = describeSyncHealth((runs.data ?? []) as SyncRun[]);
  const findings = buildSwotStory({
    competencies,
    readiness: buildLibrary().map((role) => roleReadiness(role, stateMap, claimRows)),
    claims: (profClaims.data ?? []).map((row) => ({ claim: row.claim as string, competencyId: (row.competency_id as string | null) ?? null, claimType: row.claim_type as string, status: row.status as string, fromKind: kinds.get(row.evidence_id as string) ?? "resume", supportedByKind: row.supporting_evidence_id ? kinds.get(row.supporting_evidence_id as string) ?? null : null })),
    criterionGaps,
    coverage: { assessments: inputs.assessments.length, officialMarks: new Set(inputs.submissions.filter((row) => row.official_mark !== null).map((row) => row.assessment_id)).size, finishedTerms: ((await supabase.from("lms_report_cards").select("term")).data ?? []).map((row) => row.term as string) },
    dataQuality: { syncWarning: health.level === "ok" ? null : health.warnings[0] ?? null, heldAssignments: (held.data ?? []).length },
    projectLanguages: summarisePortfolio((portfolio.data ?? []) as PortfolioRow[]).languages,
  });
  return { findings, entries: entries.data ?? [] };
}

// Keeps a version whenever the findings change, so their history is preserved.
export async function recordSwotSnapshot(client: SupabaseClient, userId: string, findings: Finding[], latestHash?: string) {
  const summary = findings.map(({ key, headline }) => ({ key, title: headline }));
  const hash = createHash("sha256").update(JSON.stringify(summary)).digest("hex");
  if (latestHash !== hash) await client.from("swot_snapshots").insert({ user_id: userId, items: summary, items_hash: hash });
}

// Daily refresh: rebuild the findings from the latest data, record a version if they changed, and write their
// narrative (reused without an AI call when the findings are unchanged), so the SWOT page is current before it is opened.
export async function refreshSwot(admin: SupabaseClient, userId: string): Promise<boolean> {
  const { findings } = await computeSwotStory(admin);
  const { data: latest } = await admin.from("swot_snapshots").select("items_hash").order("created_at", { ascending: false }).limit(1).maybeSingle();
  await recordSwotSnapshot(admin, userId, findings, latest?.items_hash as string | undefined);
  return Boolean(await generateNarrative(admin, userId, findings));
}
