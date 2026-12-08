import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserTypeSchema, type BrowserType } from "./browser-type.js";

export type BrowserConfig = {
  /** The browser type associated with this browser configuration. */
  browserType?: BrowserType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserConfigSchema: Schema<BrowserConfig> = s.object<BrowserConfig>(
  {
    browserType: s.optional(s.lazy(() => browserTypeSchema)),
    _keysMap: {
      browserType: "BrowserType",
    },
  },
  { additionalProperties: s.json() },
);
