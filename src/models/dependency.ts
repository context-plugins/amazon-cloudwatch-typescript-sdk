import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type Dependency = {
  /** The type of dependency. Valid value is LambdaLayer. */
  type?: Type;
  /**
   * The dependency reference. For Lambda layers, this is the ARN of the Lambda layer. For more
   * information about Lambda ARN format, see Lambda.
   */
  reference: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dependencySchema: Schema<Dependency> = s.object<Dependency>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    reference: s.string(),
    _keysMap: {
      type: "Type",
      reference: "Reference",
    },
  },
  { additionalProperties: s.json() },
);
