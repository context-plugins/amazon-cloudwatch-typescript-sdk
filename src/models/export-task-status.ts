import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type ExportTaskStatus = {
  /** The status code of the export task. */
  code?: Code;
  /** The status message related to the status code. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskStatusSchema: Schema<ExportTaskStatus> = s.object<ExportTaskStatus>(
  {
    code: s.optional(s.lazy(() => codeSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
