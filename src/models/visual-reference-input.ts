import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseScreenshotSchema, type BaseScreenshot } from "./base-screenshot.js";
import {
  browserTypeVariantIstchrSchema,
  type BrowserTypeVariantIstchr,
} from "./browser-type-variant-istchr.js";

export type VisualReferenceInput = {
  /**
   * An array of screenshots that will be used as the baseline for visual monitoring in future runs
   * of this canary. If there is a screenshot that you don't want to be used for visual monitoring,
   * remove it from this array.
   */
  baseScreenshots?: BaseScreenshot[];
  /**
   * Specifies which canary run to use the screenshots from as the baseline for future visual
   * monitoring with this canary. Valid values are nextrun to use the screenshots from the next run
   * after this update is made, lastrun to use the screenshots from the most recent run before this
   * update was made, or the value of Id in the CanaryRun from a run of this a canary in the past 31
   * days. If you specify the Id of a canary run older than 31 days, the operation returns a 400
   * validation exception error..
   */
  baseCanaryRunId: string;
  /** The browser type associated with this visual reference. */
  browserType?: BrowserTypeVariantIstchr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const visualReferenceInputSchema: Schema<VisualReferenceInput> = s.object<VisualReferenceInput>(
  {
    baseScreenshots: s.optional(s.array(s.lazy(() => baseScreenshotSchema))),
    baseCanaryRunId: s.string(),
    browserType: s.optional(s.lazy(() => browserTypeVariantIstchrSchema)),
    _keysMap: {
      baseScreenshots: "BaseScreenshots",
      baseCanaryRunId: "BaseCanaryRunId",
      browserType: "BrowserType",
    },
  },
  { additionalProperties: s.json() },
);
