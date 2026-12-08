import type { Factor } from "@/lib/tests/personality";
import { NEO_TRAITS, type IpipNeo, type NeoTrait } from "@/lib/tests/ipip-neo";
import type { Glance } from "./glance";

// What each Big Five trait looks like in everyday behaviour, where it helps, what to watch for and one technique to try,
// written from published research (keys in research.ts; every DOI was checked). Each statement describes a pattern
// across many people, with modest effect sizes, so it is phrased as a tendency, never a prediction about this person.
export type Level = "high" | "middle" | "low";
export type Point = { text: string; studies: string[] };
export type TraitGuide = { looksLike: string; helps: Point[]; watch: Point[]; tryThis: Point };

export const GUIDE: Record<Factor, Record<Level, TraitGuide>> = {
  extraversion: {
    high: {
      looksLike: "You get energy from people. You think out loud, speak early in a discussion and are happy to take the floor; long stretches of solo work tire you sooner than they tire most people.",
      helps: [
        { text: "Groups tend to see you as a leader: extraversion is the trait most strongly linked to emerging as one.", studies: ["judge2002"] },
        { text: "Being with people lifts your mood, and in studies that sample people's days, moments of acting outgoing come with more positive feeling.", studies: ["fleeson2002"] },
      ],
      watch: [
        { text: "Talking first can crowd out other people's ideas. With proactive teams, more extraverted leaders got worse results because they took up fewer of their team's suggestions.", studies: ["grant2011"] },
        { text: "In selling and persuasion the most extraverted do not do best: people in the middle sold more, partly because they listen as much as they talk.", studies: ["grant2013"] },
      ],
      tryThis: { text: "Set an if–then rule for meetings: “If a discussion opens, I ask one question and let two people answer before giving my view.” Plans written as if–then rules have a medium-to-large effect on follow-through across 94 studies.", studies: ["gollwitzer2006"] },
    },
    middle: {
      looksLike: "You are comfortable both in a group and on your own, and you shift between speaking up and listening depending on what the setting needs.",
      helps: [{ text: "That flexibility is an advantage in persuasion: in a sales study, people in the middle of the scale sold more than strong extraverts or introverts.", studies: ["grant2013"] }],
      watch: [{ text: "Groups often pick the most talkative person as leader, so you may need to step forward on purpose when a visible role matters.", studies: ["judge2002"] }],
      tryThis: { text: "Decide in advance which meetings you will lead and which you will listen in. Behaviour varies a lot within each person from one situation to the next, so you can choose the mode that fits.", studies: ["fleeson2001"] },
    },
    low: {
      looksLike: "You think before you speak, do your best work in focused solo time and find large groups draining. You would rather have one deep conversation than many short ones.",
      helps: [
        { text: "With proactive teams, less extraverted leaders got better results, because they listened to and acted on their team's ideas.", studies: ["grant2011"] },
        { text: "Extraversion matters mainly in sales and management; it is not linked to performance in most other work, including analysis.", studies: ["barrick1991"] },
      ],
      watch: [{ text: "Groups often pick the most talkative person as leader, so good ideas you hold back can go unnoticed.", studies: ["judge2002"] }],
      tryThis: { text: "Prepare one point before a meeting and make it in the first ten minutes. Short spells of acting outgoing come with more positive feeling even for introverts, so it costs less than it seems.", studies: ["fleeson2002"] },
    },
  },
  agreeableness: {
    high: {
      looksLike: "You notice how others feel, give people the benefit of the doubt and would rather find common ground than win an argument.",
      helps: [{ text: "You tend to do well in work built on cooperation: agreeableness predicts performance mainly in teamwork and client-facing roles.", studies: ["mount1998"] }],
      watch: [
        { text: "In hard bargaining, more agreeable negotiators were more swayed by the other side's opening number and reached worse deals.", studies: ["barry1998"] },
        { text: "On average, more agreeable people earn less, a gap that was larger for men.", studies: ["judge2012"] },
      ],
      tryThis: { text: "Before a negotiation or a disagreement, write down your target and your walk-away point. Focusing on your own target and the other side's alternatives cancels much of the pull of their first offer.", studies: ["galinsky2001"] },
    },
    middle: {
      looksLike: "You cooperate easily but will push back when something matters to you. You can be warm without simply going along.",
      helps: [{ text: "You can work well in teams while still holding a position: agreeableness helps most in cooperative work, and you have enough of it there.", studies: ["mount1998"] }],
      watch: [{ text: "Under pressure to keep the peace, you may still give way on the first number put to you in a negotiation.", studies: ["barry1998"] }],
      tryThis: { text: "Write your target and walk-away point before any negotiation, so the other side's opening offer does not set the range.", studies: ["galinsky2001"] },
    },
    low: {
      looksLike: "You put the evidence and the outcome ahead of keeping everyone happy, and you are comfortable disagreeing openly.",
      helps: [
        { text: "Less agreeable negotiators held their ground better in hard bargaining.", studies: ["barry1998"] },
        { text: "On average, less agreeable people earn more.", studies: ["judge2012"] },
      ],
      watch: [{ text: "Agreeableness predicts performance in teamwork-heavy roles, so directness that reads as coldness can cost you there.", studies: ["mount1998"] }],
      tryThis: { text: "Set an if–then rule for disagreements: “If I disagree, I first say what I agree with, then what I would change.” If–then plans have a medium-to-large effect on follow-through.", studies: ["gollwitzer2006"] },
    },
  },
  conscientiousness: {
    high: {
      looksLike: "You plan ahead, keep your commitments, finish what you start and notice details other people miss.",
      helps: [
        { text: "It is the trait most consistently linked to job performance across occupations.", studies: ["barrick1991"] },
        { text: "It predicts academic results about as well as intelligence does, and largely independently of it.", studies: ["poropat2009"] },
        { text: "You are less prone to procrastination, whose strongest correlate is low conscientiousness.", studies: ["steel2007"] },
      ],
      watch: [{ text: "Very high levels can stop helping: performance levels off, or dips, at the top of the scale, especially in routine work, where over-checking and rigid plans cost time.", studies: ["le2011"] }],
      tryThis: { text: "Set a “good enough” standard for low-stakes tasks before starting, and build one review point into each plan to change course if the evidence shifts.", studies: ["le2011"] },
    },
    middle: {
      looksLike: "You are organised when it matters, but you don't plan everything, and you can leave things loose when the stakes are low.",
      helps: [{ text: "You have room to adapt: very high conscientiousness can turn rigid, which the middle of the scale avoids.", studies: ["le2011"] }],
      watch: [{ text: "Deadlines that are far away are where you are most likely to put things off; procrastination rises as conscientiousness falls.", studies: ["steel2007"] }],
      tryThis: { text: "For each assignment, write when and where you will start it: “On Tuesday at 9, in the library, I open the brief.” Simple if–then plans like this have strong effects on getting started.", studies: ["gollwitzer1999"] },
    },
    low: {
      looksLike: "You work in bursts, keep your options open, and find starting things easier than finishing them.",
      helps: [{ text: "Research finds few performance advantages at this end of the scale; its upside is mainly flexibility, and the evidence for that is thin.", studies: ["barrick1991"] }],
      watch: [
        { text: "Procrastination is most strongly linked to low conscientiousness.", studies: ["steel2007"] },
        { text: "Conscientiousness predicts academic results about as well as intelligence does.", studies: ["poropat2009"] },
      ],
      tryThis: { text: "Write if–then plans for when and where you will start each task. They have strong effects on follow-through, and people who set out to become more conscientious this way do change, modestly, over months.", studies: ["gollwitzer1999", "hudson2015"] },
    },
  },
  neuroticism: {
    low: {
      looksLike: "Setbacks don't stay with you for long. You stay calm under deadlines and criticism, and you recover quickly from bad news.",
      helps: [
        { text: "Emotional stability is linked to being seen as, and acting as, a leader.", studies: ["judge2002"] },
        { text: "You tend to tackle problems directly rather than avoid them.", studies: ["carver2010"] },
        { text: "It is linked to better mental and physical health over time.", studies: ["lahey2009"] },
      ],
      watch: [{ text: "You get less of the push that worry gives some people: anxious people often use their worry to prepare for what could go wrong.", studies: ["norem1986"] }],
      tryThis: { text: "Before a big deadline, run a pre-mortem: imagine it has failed and list why. Imagining that an outcome has already happened produced more, and more specific, reasons than imagining it might happen.", studies: ["mitchell1989"] },
    },
    middle: {
      looksLike: "You feel pressure but usually keep it in proportion, and a bad day doesn't often turn into a bad week.",
      helps: [{ text: "A moderate level of concern can drive preparation: some people turn anxiety into motivation to plan.", studies: ["norem1986"] }],
      watch: [{ text: "Bottling stress up (suppressing it) is linked to worse mood and relationships than reframing it.", studies: ["gross2003"] }],
      tryThis: { text: "Before presenting or an exam, tell yourself “I am excited” rather than “I am calm”. That reframe improved performance in public speaking, singing and maths tests.", studies: ["brooks2014"] },
    },
    high: {
      looksLike: "Stress, criticism and uncertainty hit you hard, and worries can keep looping after the moment has passed.",
      helps: [{ text: "Anxiety can be harnessed: some anxious people prepare more thoroughly and perform as well as optimists.", studies: ["norem1986"] }],
      watch: [
        { text: "People higher in this trait tend to cope by avoiding the problem, which keeps stress going.", studies: ["carver2010"] },
        { text: "Over time it is linked to more mental and physical health problems.", studies: ["lahey2009"] },
      ],
      tryThis: { text: "Reframe the feeling instead of suppressing it: say “I am excited” before a stressful task. Reappraisal beats suppression for mood and wellbeing, and this reframe improved performance.", studies: ["brooks2014", "gross2003"] },
    },
  },
  intellect: {
    high: {
      looksLike: "You are drawn to new ideas, abstract problems and unfamiliar experiences. You ask why, and you connect ideas from different fields.",
      helps: [
        { text: "You tend to learn new material well: openness predicts success in training.", studies: ["barrick1991"] },
        { text: "It is the trait most linked to creativity in science and the arts.", studies: ["feist1998"] },
      ],
      watch: [{ text: "Openness predicts learning far more than it predicts job performance, so ideas count when you turn them into finished, tested work.", studies: ["barrick1991"] }],
      tryThis: { text: "Pick one idea a week and write an if–then plan to turn it into an output (a model, a prototype, a memo with numbers) before starting the next.", studies: ["gollwitzer2006"] },
    },
    middle: {
      looksLike: "You are open to new ideas when they are useful, but you stay grounded in what works in practice.",
      helps: [{ text: "Openness is not linked to performance in most jobs, so being practical is no handicap.", studies: ["barrick1991"] }],
      watch: [{ text: "Unfamiliar areas may feel less inviting, though openness is what most predicts picking up new material in training.", studies: ["barrick1991"] }],
      tryThis: { text: "Schedule one unfamiliar topic a month, with a set time and place to start it, so learning doesn't depend on whether it appeals.", studies: ["gollwitzer1999"] },
    },
    low: {
      looksLike: "You prefer the concrete, the proven and the practical over the abstract or speculative.",
      helps: [{ text: "Openness is not linked to performance in most jobs, so a practical focus is no handicap.", studies: ["barrick1991"] }],
      watch: [{ text: "Openness predicts learning new material in training, so unfamiliar subjects may take deliberate effort.", studies: ["barrick1991"] }],
      tryThis: { text: "Schedule one unfamiliar topic a month, with a set time and place to start it.", studies: ["gollwitzer1999"] },
    },
  },
};

// Traits are averages over many situations, change with age, and can be changed on purpose: shown above the guide.
export const GUIDE_FRAME: Point[] = [
  { text: "A trait is your average across many situations; how you act still varies a lot from one moment to the next.", studies: ["fleeson2001"] },
  { text: "Traits change through adulthood, and people who set out to change one can do so, modestly, over months.", studies: ["roberts2006", "hudson2015"] },
  { text: "The links below are real but modest: patterns across many people, not predictions about you.", studies: ["soto2019"] },
];

const NEO_OF: Record<Factor, NeoTrait> = { extraversion: "extraversion", agreeableness: "agreeableness", conscientiousness: "conscientiousness", neuroticism: "neuroticism", intellect: "openness" };
const LABEL: Record<Factor, string> = { extraversion: "Extraversion", agreeableness: "Agreeableness", conscientiousness: "Conscientiousness", neuroticism: "Emotional stability", intellect: "Openness / intellect" };
const ordinal = (value: number) => `${value}${value % 100 >= 11 && value % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][value % 10] ?? "th"}`;

export type TraitCard = { factor: Factor; label: string; level: Level; heading: string; basis: string; tentative: boolean; facets: string[]; guide: TraitGuide };

// Picks each trait's level from the strongest measure available: the long IPIP-NEO (percentiles), else the short
// questionnaire, marked tentative unless the written-context reading agrees. Nothing is shown for an unmeasured trait.
export function traitCards(glance: Pick<Glance, "self" | "context"> & { external?: { neo: IpipNeo | null } }): TraitCard[] {
  const neo = glance.external?.neo ?? null;
  const band = (score: number): Level => (score >= 3.67 ? "high" : score <= 2.33 ? "low" : "middle");
  return (Object.keys(GUIDE) as Factor[]).flatMap((factor) => {
    const percentile = neo?.traits[NEO_OF[factor]]?.percentile ?? null;
    let level: Level; let basis: string; let tentative = false;
    if (percentile !== null) {
      level = percentile >= 70 ? "high" : percentile <= 30 ? "low" : "middle";
      basis = factor === "neuroticism" ? `${neo!.form}: steadier under stress than ${100 - percentile}% of the comparison group` : `${neo!.form}: ${ordinal(percentile)} percentile`;
    } else {
      const self = glance.self?.[factor];
      if (self === undefined) return [];
      level = band(self);
      const context = glance.context?.factors[factor]?.score;
      const agrees = context !== null && context !== undefined && band(context) === level;
      tentative = !agrees;
      basis = agrees ? "Your questionnaire answers and your written context agree" : "Short questionnaire only, so treat this as tentative";
    }
    const steady = factor === "neuroticism";
    const word = steady ? (level === "low" ? "High" : level === "high" ? "Lower" : "Moderate") : level === "high" ? "High" : level === "low" ? "Low" : "Moderate";
    const trait = NEO_TRAITS.find((row) => row.key === NEO_OF[factor]);
    // Facets far from the middle (top or bottom tenth) say which part of the trait drives the result.
    const facets = (neo?.facets ?? []).filter((row) => row.trait === trait?.key && row.percentile !== null && (row.percentile >= 90 || row.percentile <= 10))
      .map((row) => `${row.name} (${ordinal(row.percentile!)})`);
    return [{ factor, label: LABEL[factor], level, heading: `${word} ${LABEL[factor].toLowerCase()}`, basis, tentative, facets, guide: GUIDE[factor][level] }];
  });
}
