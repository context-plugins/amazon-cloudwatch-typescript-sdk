import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateComponentConfiguration = {
  Ec2WindowsBarleyServiceUpdateComponentConfiguration: "EC2WindowsBarleyService.UpdateComponentConfiguration",
} as const;
export type XAmzTargetUpdateComponentConfiguration =
  | (typeof XAmzTargetUpdateComponentConfiguration)[keyof typeof XAmzTargetUpdateComponentConfiguration]
  | (string & {});

export const xAmzTargetUpdateComponentConfigurationSchema: EnumSchema<XAmzTargetUpdateComponentConfiguration> =
  s.enumOf<XAmzTargetUpdateComponentConfiguration>(XAmzTargetUpdateComponentConfiguration);
