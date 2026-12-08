import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSinksItem = {
  /** The ARN of the sink. */
  arn?: string;
  /** The random ID string that Amazon Web Services generated as part of the sink ARN. */
  id?: string;
  /** The name of the sink. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSinksItemSchema: Schema<ListSinksItem> = s.object<ListSinksItem>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
