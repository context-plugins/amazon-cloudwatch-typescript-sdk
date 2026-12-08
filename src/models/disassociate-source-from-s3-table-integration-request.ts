import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateSourceFromS3TableIntegrationRequest = {
  /**
   * The unique identifier of the association to remove between the data source and S3 Table
   * Integration.
   */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateSourceFromS3TableIntegrationRequestSchema: Schema<DisassociateSourceFromS3TableIntegrationRequest> =
  s.object<DisassociateSourceFromS3TableIntegrationRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
