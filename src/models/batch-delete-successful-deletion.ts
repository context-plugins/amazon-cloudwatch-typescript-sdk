import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteSuccessfulDeletion = {
  /** ARN of the deleted configuration (populated only when deleting by ARN list). */
  resourceArn?: string;
  /** Signal type of the deleted configuration (populated only when deleting by scope). */
  signalType?: string;
  /** Location hash of the deleted configuration (populated only when deleting by scope). */
  locationHash?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteSuccessfulDeletionSchema: Schema<BatchDeleteSuccessfulDeletion> =
  s.object<BatchDeleteSuccessfulDeletion>(
    {
      resourceArn: s.optional(s.string()),
      signalType: s.optional(s.string()),
      locationHash: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        signalType: "SignalType",
        locationHash: "LocationHash",
      },
    },
    { additionalProperties: s.json() },
  );
