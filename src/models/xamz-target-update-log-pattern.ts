import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLogPattern = {
  Ec2WindowsBarleyServiceUpdateLogPattern: "EC2WindowsBarleyService.UpdateLogPattern",
} as const;
export type XAmzTargetUpdateLogPattern =
  | (typeof XAmzTargetUpdateLogPattern)[keyof typeof XAmzTargetUpdateLogPattern]
  | (string & {});

export const xAmzTargetUpdateLogPatternSchema: EnumSchema<XAmzTargetUpdateLogPattern> =
  s.enumOf<XAmzTargetUpdateLogPattern>(XAmzTargetUpdateLogPattern);
