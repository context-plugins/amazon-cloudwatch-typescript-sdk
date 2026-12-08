import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The browser type associated with this visual reference. */
export const BrowserTypeVariantIstchr = {
  Chrome: "CHROME",
  Firefox: "FIREFOX",
} as const;
export type BrowserTypeVariantIstchr =
  | (typeof BrowserTypeVariantIstchr)[keyof typeof BrowserTypeVariantIstchr]
  | (string & {});

export const browserTypeVariantIstchrSchema: EnumSchema<BrowserTypeVariantIstchr> =
  s.enumOf<BrowserTypeVariantIstchr>(BrowserTypeVariantIstchr);
