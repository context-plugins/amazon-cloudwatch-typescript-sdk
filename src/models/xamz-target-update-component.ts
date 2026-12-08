import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateComponent = {
  Ec2WindowsBarleyServiceUpdateComponent: "EC2WindowsBarleyService.UpdateComponent",
} as const;
export type XAmzTargetUpdateComponent =
  | (typeof XAmzTargetUpdateComponent)[keyof typeof XAmzTargetUpdateComponent]
  | (string & {});

export const xAmzTargetUpdateComponentSchema: EnumSchema<XAmzTargetUpdateComponent> =
  s.enumOf<XAmzTargetUpdateComponent>(XAmzTargetUpdateComponent);
