import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Application Insights can create applications based on a resource group or on an account. To
 * create an account-based application using all of the resources in the account, set this parameter
 * to ACCOUNT_BASED.
 */
export const GroupingType = {
  AccountBased: "ACCOUNT_BASED",
} as const;
export type GroupingType = (typeof GroupingType)[keyof typeof GroupingType] | (string & {});

export const groupingTypeSchema: EnumSchema<GroupingType> = s.enumOf<GroupingType>(GroupingType);
