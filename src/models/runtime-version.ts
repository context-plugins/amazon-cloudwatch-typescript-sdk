import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuntimeVersion = {
  /**
   * The name of the runtime version. For a list of valid runtime versions, see Canary Runtime
   * Versions.
   */
  versionName?: string;
  /** A description of the runtime version, created by Amazon. */
  description?: string;
  /** The date that the runtime version was released. */
  releaseDate?: Date;
  /** If this runtime version is deprecated, this value is the date of deprecation. */
  deprecationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeVersionSchema: Schema<RuntimeVersion> = s.object<RuntimeVersion>(
  {
    versionName: s.optional(s.string()),
    description: s.optional(s.string()),
    releaseDate: s.optional(s.dateTime()),
    deprecationDate: s.optional(s.dateTime()),
    _keysMap: {
      versionName: "VersionName",
      description: "Description",
      releaseDate: "ReleaseDate",
      deprecationDate: "DeprecationDate",
    },
  },
  { additionalProperties: s.json() },
);
