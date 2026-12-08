import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of browser to use for the canary run. */
export const BrowserTypeCanariesLastRunRequest = {
  Chrome: "CHROME",
  Firefox: "FIREFOX",
} as const;
export type BrowserTypeCanariesLastRunRequest =
  | (typeof BrowserTypeCanariesLastRunRequest)[keyof typeof BrowserTypeCanariesLastRunRequest]
  | (string & {});

export const browserTypeCanariesLastRunRequestSchema: EnumSchema<BrowserTypeCanariesLastRunRequest> =
  s.enumOf<BrowserTypeCanariesLastRunRequest>(BrowserTypeCanariesLastRunRequest);
