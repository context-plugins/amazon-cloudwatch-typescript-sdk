import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveWorkload = {
  Ec2WindowsBarleyServiceRemoveWorkload: "EC2WindowsBarleyService.RemoveWorkload",
} as const;
export type XAmzTargetRemoveWorkload =
  | (typeof XAmzTargetRemoveWorkload)[keyof typeof XAmzTargetRemoveWorkload]
  | (string & {});

export const xAmzTargetRemoveWorkloadSchema: EnumSchema<XAmzTargetRemoveWorkload> =
  s.enumOf<XAmzTargetRemoveWorkload>(XAmzTargetRemoveWorkload);
