import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserTypeEngineConfigSchema, type BrowserTypeEngineConfig } from "./browser-type-engine-config.js";

export type EngineConfig = {
  /**
   * Each engine configuration contains the ARN of the Lambda function that is used as the canary's
   * engine for a specific browser type.
   */
  engineArn?: string;
  /** The browser type associated with this engine configuration. */
  browserType?: BrowserTypeEngineConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engineConfigSchema: Schema<EngineConfig> = s.object<EngineConfig>(
  {
    engineArn: s.optional(s.string()),
    browserType: s.optional(s.lazy(() => browserTypeEngineConfigSchema)),
    _keysMap: {
      engineArn: "EngineArn",
      browserType: "BrowserType",
    },
  },
  { additionalProperties: s.json() },
);
