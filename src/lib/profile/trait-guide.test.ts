import { describe, expect, it } from "vitest";
import { GUIDE, traitCards } from "./trait-guide";
import { STUDIES } from "@/lib/tests/research";
import { shortCite } from "@/components/trait-guide";

describe("trait guide", () => {
  it("cites only studies in the reference list", () => {
    const keys = Object.values(GUIDE).flatMap((levels) => Object.values(levels)).flatMap((guide) => [...guide.helps, ...guide.watch, guide.tryThis]).flatMap((point) => point.studies);
    for (const key of keys) expect(STUDIES.some((study) => study.key === key), key).toBe(true);
  });

  it("uses percentiles first, and marks a short questionnaire alone as tentative", () => {
    const neo = { form: "IPIP-NEO-300", traits: { openness: { percentile: 98 }, conscientiousness: { percentile: 50 }, extraversion: { percentile: 10 }, agreeableness: { percentile: 88 }, neuroticism: { percentile: 1 } }, facets: [{ name: "Assertiveness", trait: "extraversion", percentile: 5 }] } as never;
    const cards = traitCards({ self: null, context: null, external: { neo } });
    expect(cards.map((card) => [card.factor, card.level])).toEqual([["extraversion", "low"], ["agreeableness", "high"], ["conscientiousness", "middle"], ["neuroticism", "low"], ["intellect", "high"]]);
    expect(cards.find((card) => card.factor === "neuroticism")!.heading).toBe("High emotional stability");
    expect(cards[0].facets).toEqual(["Assertiveness (5th)"]);
    const short = traitCards({ self: { extraversion: 4.2, agreeableness: 3, conscientiousness: 2, neuroticism: 3, intellect: 4 }, context: null });
    expect(short.every((card) => card.tentative)).toBe(true);
    expect(short[0].level).toBe("high");
  });

  it("writes short in-text citations", () => {
    expect(shortCite("Grant, A. M., Gino, F., & Hofmann, D. A. (2011). Reversing.")).toBe("Grant et al., 2011");
    expect(shortCite("Gollwitzer, P. M., & Sheeran, P. (2006). Implementation.")).toBe("Gollwitzer & Sheeran, 2006");
    expect(shortCite("Steel, P. (2007). The nature.")).toBe("Steel, 2007");
  });
});
