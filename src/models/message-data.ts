import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageData = {
  /** The error code or status code associated with the message. */
  code?: string;
  /** The message text. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageDataSchema: Schema<MessageData> = s.object<MessageData>(
  {
    code: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
