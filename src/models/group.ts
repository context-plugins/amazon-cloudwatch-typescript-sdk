import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Group = {
  /** The unique ID of the group. */
  id?: string;
  /** The name of the group. */
  name?: string;
  /** The ARN of the group. */
  arn?: string;
  /** The list of key-value pairs that are associated with the canary. */
  tags?: Record<string, string>;
  /** The date and time that the group was created. */
  createdTime?: Date;
  /** The date and time that the group was most recently updated. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSchema: Schema<Group> = s.object<Group>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    _keysMap: {
      id: "Id",
      name: "Name",
      arn: "Arn",
      tags: "Tags",
      createdTime: "CreatedTime",
      lastModifiedTime: "LastModifiedTime",
    },
  },
  { additionalProperties: s.json() },
);
