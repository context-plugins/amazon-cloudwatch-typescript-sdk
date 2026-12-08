import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchUpdateExclusionWindowsError = {
  /** The SLO ID in the error. */
  sloId: string;
  /** The error code. */
  errorCode: string;
  /** The error message. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateExclusionWindowsErrorSchema: Schema<BatchUpdateExclusionWindowsError> =
  s.object<BatchUpdateExclusionWindowsError>(
    {
      sloId: s.string(),
      errorCode: s.string(),
      errorMessage: s.string(),
      _keysMap: {
        sloId: "SloId",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
