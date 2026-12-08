import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateApplication = {
  Ec2WindowsBarleyServiceUpdateApplication: "EC2WindowsBarleyService.UpdateApplication",
} as const;
export type XAmzTargetUpdateApplication =
  | (typeof XAmzTargetUpdateApplication)[keyof typeof XAmzTargetUpdateApplication]
  | (string & {});

export const xAmzTargetUpdateApplicationSchema: EnumSchema<XAmzTargetUpdateApplication> =
  s.enumOf<XAmzTargetUpdateApplication>(XAmzTargetUpdateApplication);
