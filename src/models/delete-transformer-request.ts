import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTransformerRequest = {
  /**
   * Specify either the name or ARN of the log group to delete the transformer for. If the log group
   * is in a source account and you are using a monitoring account, you must use the log group ARN.
   */
  logGroupIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransformerRequestSchema: Schema<DeleteTransformerRequest> =
  s.object<DeleteTransformerRequest>(
    {
      logGroupIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
