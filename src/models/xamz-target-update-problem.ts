import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProblem = {
  Ec2WindowsBarleyServiceUpdateProblem: "EC2WindowsBarleyService.UpdateProblem",
} as const;
export type XAmzTargetUpdateProblem =
  | (typeof XAmzTargetUpdateProblem)[keyof typeof XAmzTargetUpdateProblem]
  | (string & {});

export const xAmzTargetUpdateProblemSchema: EnumSchema<XAmzTargetUpdateProblem> =
  s.enumOf<XAmzTargetUpdateProblem>(XAmzTargetUpdateProblem);
