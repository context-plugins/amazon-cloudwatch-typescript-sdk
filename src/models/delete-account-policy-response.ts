import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dryRunResultSchema, type DryRunResult } from "./dry-run-result.js";

export type DeleteAccountPolicyResponse = {
  dryRunResult?: DryRunResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAccountPolicyResponseSchema: Schema<DeleteAccountPolicyResponse> =
  s.object<DeleteAccountPolicyResponse>(
    {
      dryRunResult: s.optional(s.lazy(() => dryRunResultSchema)),
    },
    { additionalProperties: s.json() },
  );
