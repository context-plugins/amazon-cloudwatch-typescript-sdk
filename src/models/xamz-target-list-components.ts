import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListComponents = {
  Ec2WindowsBarleyServiceListComponents: "EC2WindowsBarleyService.ListComponents",
} as const;
export type XAmzTargetListComponents =
  | (typeof XAmzTargetListComponents)[keyof typeof XAmzTargetListComponents]
  | (string & {});

export const xAmzTargetListComponentsSchema: EnumSchema<XAmzTargetListComponents> =
  s.enumOf<XAmzTargetListComponents>(XAmzTargetListComponents);
