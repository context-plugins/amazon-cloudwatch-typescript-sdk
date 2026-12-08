import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { javaScriptSourceMapsSchema, type JavaScriptSourceMaps } from "./java-script-source-maps.js";

export type DeobfuscationConfiguration = {
  javaScriptSourceMaps?: JavaScriptSourceMaps;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deobfuscationConfigurationSchema: Schema<DeobfuscationConfiguration> =
  s.object<DeobfuscationConfiguration>(
    {
      javaScriptSourceMaps: s.optional(s.lazy(() => javaScriptSourceMapsSchema)),
      _keysMap: {
        javaScriptSourceMaps: "JavaScriptSourceMaps",
      },
    },
    { additionalProperties: s.json() },
  );
