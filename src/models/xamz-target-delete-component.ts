import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteComponent = {
  Ec2WindowsBarleyServiceDeleteComponent: "EC2WindowsBarleyService.DeleteComponent",
} as const;
export type XAmzTargetDeleteComponent =
  | (typeof XAmzTargetDeleteComponent)[keyof typeof XAmzTargetDeleteComponent]
  | (string & {});

export const xAmzTargetDeleteComponentSchema: EnumSchema<XAmzTargetDeleteComponent> =
  s.enumOf<XAmzTargetDeleteComponent>(XAmzTargetDeleteComponent);
