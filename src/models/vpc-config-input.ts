import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfigInput = {
  /** The IDs of the subnets where this canary is to run. */
  subnetIds?: string[];
  /** The IDs of the security groups for this canary. */
  securityGroupIds?: string[];
  /**
   * Set this to true to allow outbound IPv6 traffic on VPC canaries that are connected to
   * dual-stack subnets. The default is false
   */
  ipv6AllowedForDualStack?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigInputSchema: Schema<VpcConfigInput> = s.object<VpcConfigInput>(
  {
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    ipv6AllowedForDualStack: s.optional(s.boolean()),
    _keysMap: {
      subnetIds: "SubnetIds",
      securityGroupIds: "SecurityGroupIds",
      ipv6AllowedForDualStack: "Ipv6AllowedForDualStack",
    },
  },
  { additionalProperties: s.json() },
);
