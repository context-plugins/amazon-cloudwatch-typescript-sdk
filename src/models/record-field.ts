import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordField = {
  /**
   * The name to use when specifying this record field in a CreateDelivery or
   * UpdateDeliveryConfiguration operation.
   */
  name?: string;
  /**
   * If this is true, the record field must be present in the recordFields parameter provided to a
   * CreateDelivery or UpdateDeliveryConfiguration operation.
   */
  mandatory?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordFieldSchema: Schema<RecordField> = s.object<RecordField>(
  {
    name: s.optional(s.string()),
    mandatory: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
