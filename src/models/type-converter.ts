import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeConverterEntrySchema, type TypeConverterEntry } from "./type-converter-entry.js";

export type TypeConverter = {
  /**
   * An array of TypeConverterEntry objects, where each object contains the information about one
   * field to change the type of.
   */
  entries: TypeConverterEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typeConverterSchema: Schema<TypeConverter> = s.object<TypeConverter>(
  {
    entries: s.array(s.lazy(() => typeConverterEntrySchema)),
  },
  { additionalProperties: s.json() },
);
