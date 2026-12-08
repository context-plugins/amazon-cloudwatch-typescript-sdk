import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseScreenshotSchema, type BaseScreenshot } from "./base-screenshot.js";
import {
  browserTypeVariantIstchrSchema,
  type BrowserTypeVariantIstchr,
} from "./browser-type-variant-istchr.js";

export type VisualReferenceOutput = {
  /**
   * An array of screenshots that are used as the baseline for comparisons during visual monitoring.
   */
  baseScreenshots?: BaseScreenshot[];
  /**
   * The ID of the canary run that produced the baseline screenshots that are used for visual
   * monitoring comparisons by this canary.
   */
  baseCanaryRunId?: string;
  /** The browser type associated with this visual reference. */
  browserType?: BrowserTypeVariantIstchr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const visualReferenceOutputSchema: Schema<VisualReferenceOutput> = s.object<VisualReferenceOutput>(
  {
    baseScreenshots: s.optional(s.array(s.lazy(() => baseScreenshotSchema))),
    baseCanaryRunId: s.optional(s.string()),
    browserType: s.optional(s.lazy(() => browserTypeVariantIstchrSchema)),
    _keysMap: {
      baseScreenshots: "BaseScreenshots",
      baseCanaryRunId: "BaseCanaryRunId",
      browserType: "BrowserType",
    },
  },
  { additionalProperties: s.json() },
);
