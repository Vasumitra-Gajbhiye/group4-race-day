import raw from "@/data/fitness.json";

export type TestKey = "mbt" | "sr" | "sbj" | "pu" | "beep";

export type TestResult = {
  base: number;
  end: number;
  diff: number;
  pct: number;
  zBase: number;
  zEnd: number;
  flag: string | null;
};

export type Athlete = {
  bib: string;
  tests: Record<TestKey, TestResult>;
  sheetAvgPct: number;
  zBase: number;
  zEnd: number;
  zGain: number;
  zGainClean: number;
};

export type TestStat = {
  key: TestKey;
  label: string;
  unit: string;
  baseMean: number;
  endMean: number;
  baseSd: number;
  endSd: number;
  meanDiff: number;
  medianDiff: number;
  improved: number;
  declined: number;
  cleanMedianDiff: number;
  cleanImproved: number;
  cleanN: number;
  groupPct: number;
};

export type Group = {
  n: number;
  compBaseMean: number;
  compEndMean: number;
  compBaseSd: number;
  compEndSd: number;
  meanGain: number;
  medianGain: number;
  improvedCount: number;
  meanGainClean: number;
  improvedClean: number;
  corrBaseGain: number;
  topBibs: string[];
  bottomBibs: string[];
  topMeanGain: number;
  bottomMeanGain: number;
  sheetAvgRange: [number, number];
  biggestGainer: string;
  endSdWithoutBiggest: number;
  baseSdWithoutBiggest: number;
};

const data = raw as unknown as { group: Group; tests: TestStat[]; athletes: Athlete[] };

export const group = data.group;
export const tests = data.tests;
export const athletes = data.athletes;

export const TEST_ORDER: TestKey[] = ["mbt", "sr", "sbj", "pu", "beep"];
export const SHORT: Record<TestKey, string> = { mbt: "MB", sr: "SR", sbj: "BJ", pu: "PU", beep: "BT" };

export const testByKey = Object.fromEntries(tests.map((t) => [t.key, t])) as Record<TestKey, TestStat>;

export const flagged = athletes.flatMap((a) =>
  TEST_ORDER.filter((k) => a.tests[k].flag).map((k) => ({ bib: a.bib, key: k, ...a.tests[k] }))
);

export const sd = (xs: number[]) => {
  const m = xs.reduce((s, x) => s + x, 0) / xs.length;
  return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1));
};
export const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;

export const fmtSigned = (x: number, d = 2) => `${x > 0 ? "+" : x < 0 ? "−" : "±"}${Math.abs(x).toFixed(d)}`;
export const fmt = (x: number, d = 2) => (x < 0 ? `−${Math.abs(x).toFixed(d)}` : x.toFixed(d));
export const trim = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/0$/, ""));
