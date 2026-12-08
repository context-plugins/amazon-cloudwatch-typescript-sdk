import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The browser type associated with this canary run. */
export const BrowserTypeCanaryRun = {
  Chrome: "CHROME",
  Firefox: "FIREFOX",
} as const;
export type BrowserTypeCanaryRun =
  | (typeof BrowserTypeCanaryRun)[keyof typeof BrowserTypeCanaryRun]
  | (string & {});

export const browserTypeCanaryRunSchema: EnumSchema<BrowserTypeCanaryRun> =
  s.enumOf<BrowserTypeCanaryRun>(BrowserTypeCanaryRun);
