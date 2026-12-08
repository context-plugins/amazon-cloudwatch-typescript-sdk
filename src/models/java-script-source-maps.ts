import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JavaScriptSourceMaps = {
  /**
   * Specifies whether JavaScript error stack traces should be unminified for this app monitor. The
   * default is for JavaScript error stack trace unminification to be DISABLED.
   */
  status: string;
  /**
   * The S3Uri of the bucket or folder that stores the source map files. It is required if status is
   * ENABLED.
   */
  s3Uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const javaScriptSourceMapsSchema: Schema<JavaScriptSourceMaps> = s.object<JavaScriptSourceMaps>(
  {
    status: s.string(),
    s3Uri: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      s3Uri: "S3Uri",
    },
  },
  { additionalProperties: s.json() },
);
