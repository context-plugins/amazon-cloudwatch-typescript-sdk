import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeObservationRequest = {
  /** The ID of the observation. */
  observationId: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeObservationRequestSchema: Schema<DescribeObservationRequest> =
  s.object<DescribeObservationRequest>(
    {
      observationId: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        observationId: "ObservationId",
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
