import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dependencySchema, type Dependency } from "./dependency.js";

export type CanaryCodeOutput = {
  /** The ARN of the Lambda layer where Synthetics stores the canary script code. */
  sourceLocationArn?: string;
  /**
   * The entry point to use for the source code when running the canary. This field is required when
   * you don't specify BlueprintTypes and is not allowed when you specify BlueprintTypes.
   */
  handler?: string;
  /**
   * BlueprintTypes is a list of templates that enable simplified canary creation. You can create
   * canaries for common monitoring scenarios by providing only a JSON configuration file instead of
   * writing custom scripts. The only supported value is multi-checks. Multi-checks monitors
   * HTTP/DNS/SSL/TCP endpoints with built-in authentication schemes (Basic, API Key, OAuth, SigV4)
   * and assertion capabilities. When you specify BlueprintTypes, the Handler field cannot be
   * specified since the blueprint provides a pre-defined entry point. BlueprintTypes is supported
   * only on canaries for syn-nodejs-3.0 runtime o
   */
  blueprintTypes?: string[];
  /**
   * A list of dependencies that are used for running this canary. The dependencies are specified as
   * a key-value pair, where the key is the type of dependency and the value is the dependency
   * reference.
   */
  dependencies?: Dependency[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryCodeOutputSchema: Schema<CanaryCodeOutput> = s.object<CanaryCodeOutput>(
  {
    sourceLocationArn: s.optional(s.string()),
    handler: s.optional(s.string()),
    blueprintTypes: s.optional(s.array(s.string())),
    dependencies: s.optional(s.array(s.lazy(() => dependencySchema))),
    _keysMap: {
      sourceLocationArn: "SourceLocationArn",
      handler: "Handler",
      blueprintTypes: "BlueprintTypes",
      dependencies: "Dependencies",
    },
  },
  { additionalProperties: s.json() },
);
