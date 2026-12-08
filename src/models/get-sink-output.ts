import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSinkOutput = {
  /** The ARN of the sink. */
  arn?: string;
  /** The random ID string that Amazon Web Services generated as part of the sink ARN. */
  id?: string;
  /** The name of the sink. */
  name?: string;
  /** The tags assigned to the sink. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSinkOutputSchema: Schema<GetSinkOutput> = s.object<GetSinkOutput>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      name: "Name",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
