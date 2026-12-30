import type { SupabaseClient } from "@supabase/supabase-js";
import type { MesaAssignmentRecord } from "./normalize";

// Mesa sometimes posts an assignment again under a new id (e.g. with a corrected session number) and removes the
// first one. The sync never deletes, so the old copy stayed and its mark counted twice. A stored copy is a repost
// only when all of this holds: this run's complete reply no longer lists it; an entry it does list, in the same
// course, has the same raw mark, maximum and word-for-word feedback; and nothing of the member's is attached.
// Each current entry accounts for at most one old copy. A mark without feedback is never enough to match.
export type StoredMark = { assessmentId: string; assignmentId: string; courseId: string; mark: number | null; rawMark: number | null; rawMax: number | null; feedback: string; ownWork: boolean };

const signature = (row: StoredMark) => [row.courseId, row.mark, row.rawMark, row.rawMax, row.feedback.trim()].join("\u0000");

export function repostedCopies(stored: StoredMark[], listed: Set<string>): string[] {
  const current = new Map<string, number>();
  for (const row of stored) if (listed.has(row.assignmentId)) current.set(signature(row), (current.get(signature(row)) ?? 0) + 1);
  return stored.flatMap((row) => {
    if (listed.has(row.assignmentId) || row.mark === null || !row.feedback.trim() || row.ownWork) return [];
    const left = current.get(signature(row)) ?? 0;
    if (!left) return [];
    current.set(signature(row), left - 1);
    return [row.assessmentId];
  });
}

const PREFIX = "mesa-lms:assignment:";
const number = (value: unknown) => (value === null || value === undefined ? null : Number(value));

// Call only after a run in which every read succeeded: a missing entry must mean "removed", not "not read".
export async function retireReposts(client: SupabaseClient, records: MesaAssignmentRecord[]): Promise<number> {
  const { data, error } = await client.from("assessments")
    .select("id, course_id, source_record_id, submissions(answer_text, storage_path, page_capture, official_mark, source_original_mark, source_original_max_mark, official_feedback, submission_documents(id), submission_links(id)), course_materials(id), assessment_competencies(mapping_source)")
    .like("source_record_id", `${PREFIX}%`);
  if (error || !data) return 0;
  type Row = { id: string; course_id: string; source_record_id: string; submissions: Record<string, unknown>[] | null; course_materials: unknown[] | null; assessment_competencies: { mapping_source: string }[] | null };
  const stored = (data as unknown as Row[]).flatMap((row): StoredMark[] => {
    const submissions = row.submissions ?? [];
    if (submissions.length !== 1) return [];
    const [submission] = submissions;
    const has = (value: unknown) => Array.isArray(value) && value.length > 0;
    return [{ assessmentId: row.id, assignmentId: row.source_record_id.slice(PREFIX.length), courseId: row.course_id,
      mark: number(submission.official_mark), rawMark: number(submission.source_original_mark), rawMax: number(submission.source_original_max_mark), feedback: String(submission.official_feedback ?? ""),
      ownWork: Boolean(submission.answer_text || submission.storage_path || submission.page_capture) || has(submission.submission_documents) || has(submission.submission_links) || has(row.course_materials) || (row.assessment_competencies ?? []).some((tag) => tag.mapping_source === "user_tagged") }];
  });
  const copies = repostedCopies(stored, new Set(records.map((record) => record.assignmentId)));
  if (!copies.length) return 0;
  const { data: removed } = await client.from("assessments").delete().in("id", copies).select("id");
  return removed?.length ?? 0;
}
