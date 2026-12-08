import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeProblemObservations = {
  Ec2WindowsBarleyServiceDescribeProblemObservations: "EC2WindowsBarleyService.DescribeProblemObservations",
} as const;
export type XAmzTargetDescribeProblemObservations =
  | (typeof XAmzTargetDescribeProblemObservations)[keyof typeof XAmzTargetDescribeProblemObservations]
  | (string & {});

export const xAmzTargetDescribeProblemObservationsSchema: EnumSchema<XAmzTargetDescribeProblemObservations> =
  s.enumOf<XAmzTargetDescribeProblemObservations>(XAmzTargetDescribeProblemObservations);
