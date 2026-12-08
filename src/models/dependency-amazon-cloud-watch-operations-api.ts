import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeDependencySchema, type TypeDependency } from "./type-dependency.js";

export type DependencyAmazonCloudWatchOperationsApi = {
  /** The type of dependency. Valid value is LambdaLayer. */
  type?: TypeDependency;
  /**
   * The dependency reference. For Lambda layers, this is the ARN of the Lambda layer. For more
   * information about Lambda ARN format, see Lambda.
   */
  reference: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dependencyAmazonCloudWatchOperationsApiSchema: Schema<DependencyAmazonCloudWatchOperationsApi> =
  s.object<DependencyAmazonCloudWatchOperationsApi>(
    {
      type: s.optional(s.lazy(() => typeDependencySchema)),
      reference: s.string(),
      _keysMap: {
        type: "Type",
        reference: "Reference",
      },
    },
    { additionalProperties: s.json() },
  );
