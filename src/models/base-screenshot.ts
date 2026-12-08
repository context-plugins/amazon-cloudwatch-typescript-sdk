import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BaseScreenshot = {
  /**
   * The name of the screenshot. This is generated the first time the canary is run after the
   * UpdateCanary operation that specified for this canary to perform visual monitoring.
   */
  screenshotName: string;
  /**
   * Coordinates that define the part of a screen to ignore during screenshot comparisons. To obtain
   * the coordinates to use here, use the CloudWatch console to draw the boundaries on the screen.
   * For more information, see Editing or deleting a canary
   */
  ignoreCoordinates?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baseScreenshotSchema: Schema<BaseScreenshot> = s.object<BaseScreenshot>(
  {
    screenshotName: s.string(),
    ignoreCoordinates: s.optional(s.array(s.string())),
    _keysMap: {
      screenshotName: "ScreenshotName",
      ignoreCoordinates: "IgnoreCoordinates",
    },
  },
  { additionalProperties: s.json() },
);
