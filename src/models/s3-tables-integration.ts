import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3TablesIntegration = {
  /** The name of the S3 Tables datasource. */
  datasourceName?: string;
  /** The type of the S3 Tables datasource. */
  datasourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3TablesIntegrationSchema: Schema<S3TablesIntegration> = s.object<S3TablesIntegration>(
  {
    datasourceName: s.optional(s.string()),
    datasourceType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
