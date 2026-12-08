import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfigOutput = {
  /** The IDs of the VPC where this canary is to run. */
  vpcId?: string;
  /** The IDs of the subnets where this canary is to run. */
  subnetIds?: string[];
  /** The IDs of the security groups for this canary. */
  securityGroupIds?: string[];
  /**
   * Indicates whether this canary allows outbound IPv6 traffic if it is connected to dual-stack
   * subnets.
   */
  ipv6AllowedForDualStack?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigOutputSchema: Schema<VpcConfigOutput> = s.object<VpcConfigOutput>(
  {
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    ipv6AllowedForDualStack: s.optional(s.boolean()),
    _keysMap: {
      vpcId: "VpcId",
      subnetIds: "SubnetIds",
      securityGroupIds: "SecurityGroupIds",
      ipv6AllowedForDualStack: "Ipv6AllowedForDualStack",
    },
  },
  { additionalProperties: s.json() },
);
