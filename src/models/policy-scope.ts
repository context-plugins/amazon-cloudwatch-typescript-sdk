import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the scope of the resource policy. Valid values are ACCOUNT or RESOURCE. When not
 * specified, defaults to ACCOUNT.
 */
export const PolicyScope = {
  Account: "ACCOUNT",
  Resource: "RESOURCE",
} as const;
export type PolicyScope = (typeof PolicyScope)[keyof typeof PolicyScope] | (string & {});

export const policyScopeSchema: EnumSchema<PolicyScope> = s.enumOf<PolicyScope>(PolicyScope);
