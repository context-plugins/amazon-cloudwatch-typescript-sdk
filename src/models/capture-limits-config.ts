import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaptureLimitsConfig = {
  /**
   * The maximum number of times the instrumentation point can be hit before it is automatically
   * disabled. Defaults to 100.
   */
  maxHits?: number;
  /**
   * The maximum length of captured string values in characters. Strings longer than this are
   * truncated. Defaults to 128.
   */
  maxStringLength?: number;
  /**
   * The maximum number of items to capture from any collection to prevent large payloads. Defaults
   * to 10.
   */
  maxCollectionWidth?: number;
  /** The maximum nesting depth to traverse inside collections. Defaults to 3. */
  maxCollectionDepth?: number;
  /** The maximum number of stack frames to capture in stack traces. Defaults to 2. */
  maxStackFrames?: number;
  /** The maximum total size, in bytes, of a captured stack trace. Defaults to 1000. */
  maxStackTraceSize?: number;
  /**
   * The maximum depth for nested object traversal when capturing structured data. Defaults to 3.
   */
  maxObjectDepth?: number;
  /** The maximum number of fields to capture for any object. Defaults to 10. */
  maxFieldsPerObject?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captureLimitsConfigSchema: Schema<CaptureLimitsConfig> = s.object<CaptureLimitsConfig>(
  {
    maxHits: s.optional(s.int()),
    maxStringLength: s.optional(s.int()),
    maxCollectionWidth: s.optional(s.int()),
    maxCollectionDepth: s.optional(s.int()),
    maxStackFrames: s.optional(s.int()),
    maxStackTraceSize: s.optional(s.int()),
    maxObjectDepth: s.optional(s.int()),
    maxFieldsPerObject: s.optional(s.int()),
    _keysMap: {
      maxHits: "MaxHits",
      maxStringLength: "MaxStringLength",
      maxCollectionWidth: "MaxCollectionWidth",
      maxCollectionDepth: "MaxCollectionDepth",
      maxStackFrames: "MaxStackFrames",
      maxStackTraceSize: "MaxStackTraceSize",
      maxObjectDepth: "MaxObjectDepth",
      maxFieldsPerObject: "MaxFieldsPerObject",
    },
  },
  { additionalProperties: s.json() },
);
