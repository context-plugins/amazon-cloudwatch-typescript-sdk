import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLogPatternSets = {
  Ec2WindowsBarleyServiceListLogPatternSets: "EC2WindowsBarleyService.ListLogPatternSets",
} as const;
export type XAmzTargetListLogPatternSets =
  | (typeof XAmzTargetListLogPatternSets)[keyof typeof XAmzTargetListLogPatternSets]
  | (string & {});

export const xAmzTargetListLogPatternSetsSchema: EnumSchema<XAmzTargetListLogPatternSets> =
  s.enumOf<XAmzTargetListLogPatternSets>(XAmzTargetListLogPatternSets);
