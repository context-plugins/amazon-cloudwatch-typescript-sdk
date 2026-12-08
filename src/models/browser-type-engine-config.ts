import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The browser type associated with this engine configuration. */
export const BrowserTypeEngineConfig = {
  Chrome: "CHROME",
  Firefox: "FIREFOX",
} as const;
export type BrowserTypeEngineConfig =
  | (typeof BrowserTypeEngineConfig)[keyof typeof BrowserTypeEngineConfig]
  | (string & {});

export const browserTypeEngineConfigSchema: EnumSchema<BrowserTypeEngineConfig> =
  s.enumOf<BrowserTypeEngineConfig>(BrowserTypeEngineConfig);
