import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeCaptureConfigurationSchema,
  type CodeCaptureConfiguration,
} from "./code-capture-configuration.js";

/** Exactly one member is set. */
export type CaptureConfiguration = {
  codeCapture?: CodeCaptureConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captureConfigurationSchema: Schema<CaptureConfiguration> = s.object<CaptureConfiguration>(
  {
    codeCapture: s.optional(s.lazy(() => codeCaptureConfigurationSchema)),
    _keysMap: {
      codeCapture: "CodeCapture",
    },
  },
  { additionalProperties: s.json() },
);
