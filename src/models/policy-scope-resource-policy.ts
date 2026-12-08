import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies scope of the resource policy. Valid values are ACCOUNT or RESOURCE. */
export const PolicyScopeResourcePolicy = {
  Account: "ACCOUNT",
  Resource: "RESOURCE",
} as const;
export type PolicyScopeResourcePolicy =
  | (typeof PolicyScopeResourcePolicy)[keyof typeof PolicyScopeResourcePolicy]
  | (string & {});

export const policyScopeResourcePolicySchema: EnumSchema<PolicyScopeResourcePolicy> =
  s.enumOf<PolicyScopeResourcePolicy>(PolicyScopeResourcePolicy);
