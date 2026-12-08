import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListProblems = {
  Ec2WindowsBarleyServiceListProblems: "EC2WindowsBarleyService.ListProblems",
} as const;
export type XAmzTargetListProblems =
  | (typeof XAmzTargetListProblems)[keyof typeof XAmzTargetListProblems]
  | (string & {});

export const xAmzTargetListProblemsSchema: EnumSchema<XAmzTargetListProblems> =
  s.enumOf<XAmzTargetListProblems>(XAmzTargetListProblems);
