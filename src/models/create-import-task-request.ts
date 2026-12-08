import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importFilterSchema, type ImportFilter } from "./import-filter.js";

export type CreateImportTaskRequest = {
  /** The ARN of the source to import from. */
  importSourceArn: string;
  /**
   * The ARN of the IAM role that grants CloudWatch Logs permission to import from the CloudTrail
   * Lake Event Data Store.
   */
  importRoleArn: string;
  importFilter?: ImportFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createImportTaskRequestSchema: Schema<CreateImportTaskRequest> =
  s.object<CreateImportTaskRequest>(
    {
      importSourceArn: s.string(),
      importRoleArn: s.string(),
      importFilter: s.optional(s.lazy(() => importFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
