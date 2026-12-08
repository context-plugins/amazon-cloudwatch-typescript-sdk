import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAnomalyDetector = {
  GraniteServiceVersion20100801PutAnomalyDetector: "GraniteServiceVersion20100801.PutAnomalyDetector",
} as const;
export type XAmzTargetPutAnomalyDetector =
  | (typeof XAmzTargetPutAnomalyDetector)[keyof typeof XAmzTargetPutAnomalyDetector]
  | (string & {});

export const xAmzTargetPutAnomalyDetectorSchema: EnumSchema<XAmzTargetPutAnomalyDetector> =
  s.enumOf<XAmzTargetPutAnomalyDetector>(XAmzTargetPutAnomalyDetector);
