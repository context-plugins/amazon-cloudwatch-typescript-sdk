import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captureLimitsConfigSchema, type CaptureLimitsConfig } from "./capture-limits-config.js";

export type CodeCaptureConfiguration = {
  /**
   * The function arguments to capture. Omit to capture defaults, use an empty list to capture none,
   * use ["*"] to capture all arguments, or specify argument names to capture selectively (up to 10
   * entries).
   */
  captureArguments?: string[];
  /** Whether to capture the return value. Defaults to false. */
  captureReturn?: boolean;
  /** Whether to capture a stack trace when the instrumentation point is hit. Defaults to true. */
  captureStackTrace?: boolean;
  /**
   * The local variables to capture by name. Omit or pass an empty list to capture none. You can
   * specify up to 20 names.
   */
  captureLocals?: string[];
  captureLimits: CaptureLimitsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeCaptureConfigurationSchema: Schema<CodeCaptureConfiguration> =
  s.object<CodeCaptureConfiguration>(
    {
      captureArguments: s.optional(s.array(s.string())),
      captureReturn: s.optional(s.boolean()),
      captureStackTrace: s.optional(s.boolean()),
      captureLocals: s.optional(s.array(s.string())),
      captureLimits: captureLimitsConfigSchema,
      _keysMap: {
        captureArguments: "CaptureArguments",
        captureReturn: "CaptureReturn",
        captureStackTrace: "CaptureStackTrace",
        captureLocals: "CaptureLocals",
        captureLimits: "CaptureLimits",
      },
    },
    { additionalProperties: s.json() },
  );
