import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateSourceToS3TableIntegrationResponse = {
  /** The unique identifier for the association between the data source and S3 Table Integration. */
  identifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSourceToS3TableIntegrationResponseSchema: Schema<AssociateSourceToS3TableIntegrationResponse> =
  s.object<AssociateSourceToS3TableIntegrationResponse>(
    {
      identifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
