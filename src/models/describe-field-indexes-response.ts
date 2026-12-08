import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldIndexSchema, type FieldIndex } from "./field-index.js";

export type DescribeFieldIndexesResponse = {
  /** An array containing the field index information. */
  fieldIndexes?: FieldIndex[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFieldIndexesResponseSchema: Schema<DescribeFieldIndexesResponse> =
  s.object<DescribeFieldIndexesResponse>(
    {
      fieldIndexes: s.optional(s.array(s.lazy(() => fieldIndexSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
