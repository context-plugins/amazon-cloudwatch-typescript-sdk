import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeObservation = {
  Ec2WindowsBarleyServiceDescribeObservation: "EC2WindowsBarleyService.DescribeObservation",
} as const;
export type XAmzTargetDescribeObservation =
  | (typeof XAmzTargetDescribeObservation)[keyof typeof XAmzTargetDescribeObservation]
  | (string & {});

export const xAmzTargetDescribeObservationSchema: EnumSchema<XAmzTargetDescribeObservation> =
  s.enumOf<XAmzTargetDescribeObservation>(XAmzTargetDescribeObservation);
