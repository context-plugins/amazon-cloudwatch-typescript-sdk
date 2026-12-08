import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Currently the only valid value for this parameter is ALL, which specifies that the data
 * protection policy applies to all log groups in the account. If you omit this parameter, the
 * default of ALL is used.
 */
export const ScopePutAccountPolicyRequest = {
  All: "ALL",
} as const;
export type ScopePutAccountPolicyRequest =
  | (typeof ScopePutAccountPolicyRequest)[keyof typeof ScopePutAccountPolicyRequest]
  | (string & {});

export const scopePutAccountPolicyRequestSchema: EnumSchema<ScopePutAccountPolicyRequest> =
  s.enumOf<ScopePutAccountPolicyRequest>(ScopePutAccountPolicyRequest);
