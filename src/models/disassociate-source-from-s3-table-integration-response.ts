import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateSourceFromS3TableIntegrationResponse = {
  /** The unique identifier of the association that was removed. */
  identifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateSourceFromS3TableIntegrationResponseSchema: Schema<DisassociateSourceFromS3TableIntegrationResponse> =
  s.object<DisassociateSourceFromS3TableIntegrationResponse>(
    {
      identifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
