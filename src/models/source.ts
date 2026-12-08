import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This field indicates whether this is an account-level index policy or an index policy that
 * applies only to a single log group.
 */
export const Source = {
  Account: "ACCOUNT",
  LogGroup: "LOG_GROUP",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
