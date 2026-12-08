import type { Factor } from "./personality";

// The published research the personality readings rest on. Each finding is a population-level association
// from a peer-reviewed meta-analysis or validation study: it describes averages across many people and is
// never a prediction about one person. Effect sizes in this literature are small to moderate.
export type Study = { key: string; citation: string; url: string };
export const STUDIES: Study[] = [
  { key: "goldberg1992", citation: "Goldberg, L. R. (1992). The development of markers for the Big-Five factor structure. Psychological Assessment, 4(1), 26–42.", url: "https://doi.org/10.1037/1040-3590.4.1.26" },
  { key: "donnellan2006", citation: "Donnellan, M. B., Oswald, F. L., Baird, B. M., & Lucas, R. E. (2006). The Mini-IPIP scales. Psychological Assessment, 18(2), 192–203.", url: "https://doi.org/10.1037/1040-3590.18.2.192" },
  { key: "barrick1991", citation: "Barrick, M. R., & Mount, M. K. (1991). The Big Five personality dimensions and job performance: A meta-analysis. Personnel Psychology, 44(1), 1–26.", url: "https://doi.org/10.1111/j.1744-6570.1991.tb00688.x" },
  { key: "judge2002", citation: "Judge, T. A., Bono, J. E., Ilies, R., & Gerhardt, M. W. (2002). Personality and leadership: A qualitative and quantitative review. Journal of Applied Psychology, 87(4), 765–780.", url: "https://doi.org/10.1037/0021-9010.87.4.765" },
  { key: "poropat2009", citation: "Poropat, A. E. (2009). A meta-analysis of the five-factor model of personality and academic performance. Psychological Bulletin, 135(2), 322–338.", url: "https://doi.org/10.1037/a0014996" },
  { key: "mount1998", citation: "Mount, M. K., Barrick, M. R., & Stewart, G. L. (1998). Five-factor model of personality and performance in jobs involving interpersonal interactions. Human Performance, 11(2–3), 145–165.", url: "https://doi.org/10.1080/08959285.1998.9668029" },
  { key: "soto2019", citation: "Soto, C. J. (2019). How replicable are links between personality traits and consequential life outcomes? Psychological Science, 30(5), 711–727.", url: "https://doi.org/10.1177/0956797619831612" },
  { key: "vazire2010", citation: "Vazire, S. (2010). Who knows what about a person? The self–other knowledge asymmetry (SOKA) model. Journal of Personality and Social Psychology, 98(2), 281–300.", url: "https://doi.org/10.1037/a0017908" },
  { key: "mislevy1986", citation: "Mislevy, R. J. (1986). Bayes modal estimation in item response models. Psychometrika, 51(2), 177–195.", url: "https://doi.org/10.1007/BF02293979" },
  { key: "kahneman1973", citation: "Kahneman, D., & Tversky, A. (1973). On the psychology of prediction. Psychological Review, 80(4), 237–251.", url: "https://doi.org/10.1037/h0034747" },
  { key: "simpson1951", citation: "Simpson, E. H. (1951). The interpretation of interaction in contingency tables. Journal of the Royal Statistical Society: Series B, 13(2), 238–241.", url: "https://doi.org/10.1111/j.2517-6161.1951.tb00088.x" },
  { key: "ipip", citation: "International Personality Item Pool: a scientific collaboratory for personality measures (public-domain items and scoring keys).", url: "https://ipip.ori.org/" },
  { key: "mccrae1989", citation: "McCrae, R. R., & Costa, P. T. (1989). Reinterpreting the Myers-Briggs Type Indicator from the perspective of the five-factor model of personality. Journal of Personality, 57(1), 17–40.", url: "https://doi.org/10.1111/j.1467-6494.1989.tb00759.x" },
  { key: "park2015", citation: "Park, G., Schwartz, H. A., Eichstaedt, J. C., et al. (2015). Automatic personality assessment through social media language. Journal of Personality and Social Psychology, 108(6), 934–952.", url: "https://doi.org/10.1037/pspp0000020" },
  { key: "roberts2006", citation: "Roberts, B. W., Walton, K. E., & Viechtbauer, W. (2006). Patterns of mean-level change in personality traits across the life course: A meta-analysis of longitudinal studies. Psychological Bulletin, 132(1), 1–25.", url: "https://doi.org/10.1037/0033-2909.132.1.1" },
  { key: "hudson2015", citation: "Hudson, N. W., & Fraley, R. C. (2015). Volitional personality trait change: Can people choose to change their personality traits? Journal of Personality and Social Psychology, 109(3), 490–507.", url: "https://doi.org/10.1037/pspp0000021" },
  { key: "fleeson2001", citation: "Fleeson, W. (2001). Toward a structure- and process-integrated view of personality: Traits as density distributions of states. Journal of Personality and Social Psychology, 80(6), 1011–1027.", url: "https://doi.org/10.1037/0022-3514.80.6.1011" },
  { key: "fleeson2002", citation: "Fleeson, W., Malanos, A. B., & Achille, N. M. (2002). An intraindividual process approach to the relationship between extraversion and positive affect: Is acting extraverted as \"good\" as being extraverted? Journal of Personality and Social Psychology, 83(6), 1409–1422.", url: "https://doi.org/10.1037/0022-3514.83.6.1409" },
  { key: "grant2011", citation: "Grant, A. M., Gino, F., & Hofmann, D. A. (2011). Reversing the extraverted leadership advantage: The role of employee proactivity. Academy of Management Journal, 54(3), 528–550.", url: "https://doi.org/10.5465/amj.2011.61968043" },
  { key: "grant2013", citation: "Grant, A. M. (2013). Rethinking the extraverted sales ideal: The ambivert advantage. Psychological Science, 24(6), 1024–1030.", url: "https://doi.org/10.1177/0956797612463706" },
  { key: "gollwitzer1999", citation: "Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503.", url: "https://doi.org/10.1037/0003-066X.54.7.493" },
  { key: "gollwitzer2006", citation: "Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38, 69–119.", url: "https://doi.org/10.1016/S0065-2601(06)38002-1" },
  { key: "barry1998", citation: "Barry, B., & Friedman, R. A. (1998). Bargainer characteristics in distributive and integrative negotiation. Journal of Personality and Social Psychology, 74(2), 345–359.", url: "https://doi.org/10.1037/0022-3514.74.2.345" },
  { key: "judge2012", citation: "Judge, T. A., Livingston, B. A., & Hurst, C. (2012). Do nice guys—and gals—really finish last? The joint effects of sex and agreeableness on income. Journal of Personality and Social Psychology, 102(2), 390–407.", url: "https://doi.org/10.1037/a0026021" },
  { key: "galinsky2001", citation: "Galinsky, A. D., & Mussweiler, T. (2001). First offers as anchors: The role of perspective-taking and negotiator focus. Journal of Personality and Social Psychology, 81(4), 657–669.", url: "https://doi.org/10.1037/0022-3514.81.4.657" },
  { key: "steel2007", citation: "Steel, P. (2007). The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure. Psychological Bulletin, 133(1), 65–94.", url: "https://doi.org/10.1037/0033-2909.133.1.65" },
  { key: "le2011", citation: "Le, H., Oh, I.-S., Robbins, S. B., Ilies, R., Holland, E., & Westrick, P. (2011). Too much of a good thing: Curvilinear relationships between personality traits and job performance. Journal of Applied Psychology, 96(1), 113–133.", url: "https://doi.org/10.1037/a0021016" },
  { key: "carver2010", citation: "Carver, C. S., & Connor-Smith, J. (2010). Personality and coping. Annual Review of Psychology, 61, 679–704.", url: "https://doi.org/10.1146/annurev.psych.093008.100352" },
  { key: "lahey2009", citation: "Lahey, B. B. (2009). Public health significance of neuroticism. American Psychologist, 64(4), 241–256.", url: "https://doi.org/10.1037/a0015309" },
  { key: "norem1986", citation: "Norem, J. K., & Cantor, N. (1986). Defensive pessimism: Harnessing anxiety as motivation. Journal of Personality and Social Psychology, 51(6), 1208–1217.", url: "https://doi.org/10.1037/0022-3514.51.6.1208" },
  { key: "mitchell1989", citation: "Mitchell, D. J., Russo, J. E., & Pennington, N. (1989). Back to the future: Temporal perspective in the explanation of events. Journal of Behavioral Decision Making, 2(1), 25–38.", url: "https://doi.org/10.1002/bdm.3960020103" },
  { key: "gross2003", citation: "Gross, J. J., & John, O. P. (2003). Individual differences in two emotion regulation processes: Implications for affect, relationships, and well-being. Journal of Personality and Social Psychology, 85(2), 348–362.", url: "https://doi.org/10.1037/0022-3514.85.2.348" },
  { key: "brooks2014", citation: "Brooks, A. W. (2014). Get excited: Reappraising pre-performance anxiety as excitement. Journal of Experimental Psychology: General, 143(3), 1144–1158.", url: "https://doi.org/10.1037/a0035325" },
  { key: "feist1998", citation: "Feist, G. J. (1998). A meta-analysis of personality in scientific and artistic creativity. Personality and Social Psychology Review, 2(4), 290–309.", url: "https://doi.org/10.1207/s15327957pspr0204_5" },
];

// What the research associates with each trait, in plain words, with the studies it comes from.
export const FACTOR_RESEARCH: Record<Factor, { strengths: string; watch: string; studies: string[] }> = {
  conscientiousness: {
    strengths: "The most consistent trait correlate of job performance across occupations, and of academic performance independent of intelligence.",
    watch: "Very high scores can come with rigidity when plans need to change quickly.",
    studies: ["barrick1991", "poropat2009"],
  },
  extraversion: {
    strengths: "The strongest trait correlate of leadership emergence, and linked to performance in sales and management roles.",
    watch: "Unrelated to the quality of analytical work; lower scorers are not less capable, they prefer different settings.",
    studies: ["judge2002", "barrick1991"],
  },
  intellect: {
    strengths: "Linked to training proficiency and learning new material, and to leadership; a modest correlate of academic performance.",
    watch: "Reflects interest in ideas, not ability — reasoning and coursework measure ability.",
    studies: ["barrick1991", "judge2002", "poropat2009"],
  },
  agreeableness: {
    strengths: "Predicts performance mainly where cooperation and teamwork are central; weakly related to leadership.",
    watch: "Mixes warmth with going along with others, so it cannot tell evidence-led objectivity apart from low empathy.",
    studies: ["mount1998", "judge2002"],
  },
  neuroticism: {
    strengths: "Lower scores (emotional stability) relate to leadership and steadier performance under pressure.",
    watch: "Self-reports are relatively accurate for this trait, because it is mostly internal and others see less of it.",
    studies: ["judge2002", "vazire2010"],
  },
};

// Why the self-report and the context reading can differ, and why neither is the "true" score.
export const READING_CAVEAT = "Self-reports and readings from what you write measure the same traits only partly: language-based estimates agree with self-reports at a moderate level (Park et al., 2015), and other people are often more accurate than the self on visible, evaluative traits such as intellect, while the self knows internal traits such as anxiety better (Vazire, 2010). Treat a difference as a question worth asking, not an error in either.";

export const citationOf = (key: string) => STUDIES.find((study) => study.key === key)?.citation ?? key;

// What on the page rests on published research, and what is this dashboard's own rule. Shown on the page so no
// reading claims more authority than it has.
export const BASIS: { claim: string; basis: "research" | "own_rule"; detail: string; studies: string[] }[] = [
  { claim: "Questionnaire statements and how they are scored", basis: "research", detail: "Public-domain IPIP Big-Five Factor Markers, with their published scoring keys; reverse-keyed items are reversed.", studies: ["goldberg1992", "ipip", "donnellan2006"] },
  { claim: "What each trait is linked to (job, academic and leadership outcomes)", basis: "research", detail: "Peer-reviewed meta-analyses; population averages with small-to-moderate effects, and a large replication of trait–outcome links.", studies: ["barrick1991", "judge2002", "poropat2009", "mount1998", "soto2019"] },
  { claim: "Why your answers and your written context can differ", basis: "research", detail: "Self and others know different traits best; personality can be estimated from language at a moderate level of agreement with self-report.", studies: ["vazire2010", "park2015"] },
  { claim: "Difficulty-adjusted reasoning score", basis: "research", detail: "A Rasch-type item response model with Bayes modal (prior-weighted) estimation, so perfect or zero scores stay finite.", studies: ["mislevy1986"] },
  { claim: "Base-rate and Simpson's-paradox questions", basis: "research", detail: "Item types follow well-documented reasoning errors: neglecting base rates, and aggregation reversing a within-group comparison.", studies: ["kahneman1973", "simpson1951"] },
  { claim: "How 16Personalities letters line up with the Big Five", basis: "research", detail: "The four type dimensions correspond to extraversion, openness/intellect, agreeableness and conscientiousness; 16Personalities adds identity, which lines up with neuroticism.", studies: ["mccrae1989"] },
  { claim: "16Personalities and CliftonStrengths results", basis: "own_rule", detail: "Both are proprietary, self-reported tools; the dashboard shows your results as context and maps them approximately (a letter alone sits at a moderate lean), never as a measured score.", studies: [] },
  { claim: "Bands such as “high” (4+) and “low” (2 or under)", basis: "own_rule", detail: "For the in-app questionnaire: positions on the 1–5 answer scale (agree vs disagree), not norms, so it makes no comparison with other people. An imported long-form result (e.g. IPIP-NEO) brings its own percentiles, shown as the test site printed them.", studies: [] },
  { claim: "The reading from your written context", basis: "own_rule", detail: "An AI reads your note, assistant profiles and coursework patterns, and every score must quote a source. The idea follows language-based assessment research, but this specific method has not been validated.", studies: [] },
  { claim: "Reasoning item difficulties and the 0–100 scale", basis: "own_rule", detail: "Difficulties are set by design, not calibrated on test-takers, and there are no cohort norms yet; the scale is anchored to the questions, not to people.", studies: [] },
  { claim: "Thinking & behaviour patterns and evidence strength", basis: "own_rule", detail: "A working framework of observable behaviours; strength counts independent sources (1 limited, 2 moderate, 3+ substantial). Not a validated instrument.", studies: [] },
  { claim: "The summary sentences and the agreement threshold (0.75 points)", basis: "own_rule", detail: "Fixed wording built from the figures above; the threshold for “agrees” is a convention chosen for this page.", studies: [] },
];
