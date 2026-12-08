import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateExclusionWindowsErrorSchema,
  type BatchUpdateExclusionWindowsError,
} from "./batch-update-exclusion-windows-error.js";

export type BatchUpdateExclusionWindowsOutput = {
  /** The list of SLO IDs that were successfully processed. */
  sloIds: string[];
  /** A list of errors that occurred while processing the request. */
  errors: BatchUpdateExclusionWindowsError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateExclusionWindowsOutputSchema: Schema<BatchUpdateExclusionWindowsOutput> =
  s.object<BatchUpdateExclusionWindowsOutput>(
    {
      sloIds: s.array(s.string()),
      errors: s.array(s.lazy(() => batchUpdateExclusionWindowsErrorSchema)),
      _keysMap: {
        sloIds: "SloIds",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
