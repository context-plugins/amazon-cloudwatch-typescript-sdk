import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLogPatterns = {
  Ec2WindowsBarleyServiceListLogPatterns: "EC2WindowsBarleyService.ListLogPatterns",
} as const;
export type XAmzTargetListLogPatterns =
  | (typeof XAmzTargetListLogPatterns)[keyof typeof XAmzTargetListLogPatterns]
  | (string & {});

export const xAmzTargetListLogPatternsSchema: EnumSchema<XAmzTargetListLogPatterns> =
  s.enumOf<XAmzTargetListLogPatterns>(XAmzTargetListLogPatterns);
