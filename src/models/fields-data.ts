import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldsData = {
  /**
   * The actual log data content returned in the streaming response. This contains the fields and
   * values of the log event in a structured format that can be parsed and processed by the client.
   */
  data?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldsDataSchema: Schema<FieldsData> = s.object<FieldsData>(
  {
    data: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
