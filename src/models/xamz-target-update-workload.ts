import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateWorkload = {
  Ec2WindowsBarleyServiceUpdateWorkload: "EC2WindowsBarleyService.UpdateWorkload",
} as const;
export type XAmzTargetUpdateWorkload =
  | (typeof XAmzTargetUpdateWorkload)[keyof typeof XAmzTargetUpdateWorkload]
  | (string & {});

export const xAmzTargetUpdateWorkloadSchema: EnumSchema<XAmzTargetUpdateWorkload> =
  s.enumOf<XAmzTargetUpdateWorkload>(XAmzTargetUpdateWorkload);
