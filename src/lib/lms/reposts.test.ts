import { describe, expect, it } from "vitest";
import { repostedCopies, type StoredMark } from "./reposts";

const row = (id: string, over: Partial<StoredMark> = {}): StoredMark => ({ assessmentId: `row-${id}`, assignmentId: id, courseId: "data-102", mark: 86, rawMark: 8.6, rawMax: 10, feedback: "Clear pivots.", ownWork: false, ...over });

describe("assignments posted again on Nexus", () => {
  it("removes the old copy when the current entry has the same mark and feedback, whatever its title", () => {
    const stored = [row("old-2"), row("old-3", { mark: 80, rawMark: 8, feedback: "Check totals." }), row("new-3"), row("new-4", { mark: 80, rawMark: 8, feedback: "Check totals." })];
    expect(repostedCopies(stored, new Set(["new-3", "new-4"]))).toEqual(["row-old-2", "row-old-3"]);
  });
  it("keeps everything Nexus still lists, even identical results", () => {
    expect(repostedCopies([row("a"), row("b")], new Set(["a", "b"]))).toEqual([]);
  });
  it("keeps a removed entry with no current match", () => {
    expect(repostedCopies([row("old"), row("new", { feedback: "Different." })], new Set(["new"]))).toEqual([]);
    expect(repostedCopies([row("old"), row("new", { courseId: "sql" })], new Set(["new"]))).toEqual([]);
    expect(repostedCopies([row("old"), row("new", { rawMark: 86, rawMax: 100 })], new Set(["new"]))).toEqual([]);
  });
  it("never matches on a mark alone, or when the member's own work is attached", () => {
    expect(repostedCopies([row("old", { feedback: "" }), row("new", { feedback: "" })], new Set(["new"]))).toEqual([]);
    expect(repostedCopies([row("old", { ownWork: true }), row("new")], new Set(["new"]))).toEqual([]);
  });
  it("lets one current entry account for one old copy only", () => {
    expect(repostedCopies([row("old-1"), row("old-2"), row("new")], new Set(["new"]))).toEqual(["row-old-1"]);
  });
});
