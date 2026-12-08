import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method used by Application Insights to onboard your resources. */
export const DiscoveryType = {
  ResourceGroupBased: "RESOURCE_GROUP_BASED",
  AccountBased: "ACCOUNT_BASED",
} as const;
export type DiscoveryType = (typeof DiscoveryType)[keyof typeof DiscoveryType] | (string & {});

export const discoveryTypeSchema: EnumSchema<DiscoveryType> = s.enumOf<DiscoveryType>(DiscoveryType);
