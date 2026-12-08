import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportStatistics = {
  /** The total number of bytes that have been imported to the managed log group. */
  bytesImported?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importStatisticsSchema: Schema<ImportStatistics> = s.object<ImportStatistics>(
  {
    bytesImported: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
