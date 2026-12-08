import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLogPattern = {
  Ec2WindowsBarleyServiceDeleteLogPattern: "EC2WindowsBarleyService.DeleteLogPattern",
} as const;
export type XAmzTargetDeleteLogPattern =
  | (typeof XAmzTargetDeleteLogPattern)[keyof typeof XAmzTargetDeleteLogPattern]
  | (string & {});

export const xAmzTargetDeleteLogPatternSchema: EnumSchema<XAmzTargetDeleteLogPattern> =
  s.enumOf<XAmzTargetDeleteLogPattern>(XAmzTargetDeleteLogPattern);
