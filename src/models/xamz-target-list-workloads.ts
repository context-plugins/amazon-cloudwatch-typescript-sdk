import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWorkloads = {
  Ec2WindowsBarleyServiceListWorkloads: "EC2WindowsBarleyService.ListWorkloads",
} as const;
export type XAmzTargetListWorkloads =
  | (typeof XAmzTargetListWorkloads)[keyof typeof XAmzTargetListWorkloads]
  | (string & {});

export const xAmzTargetListWorkloadsSchema: EnumSchema<XAmzTargetListWorkloads> =
  s.enumOf<XAmzTargetListWorkloads>(XAmzTargetListWorkloads);
