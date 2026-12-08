import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The browser type associated with this browser configuration. */
export const BrowserType = {
  Chrome: "CHROME",
  Firefox: "FIREFOX",
} as const;
export type BrowserType = (typeof BrowserType)[keyof typeof BrowserType] | (string & {});

export const browserTypeSchema: EnumSchema<BrowserType> = s.enumOf<BrowserType>(BrowserType);
