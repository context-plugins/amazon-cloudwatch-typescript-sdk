import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLogAnomalyDetectors = {
  Logs20140328ListLogAnomalyDetectors: "Logs_20140328.ListLogAnomalyDetectors",
} as const;
export type XAmzTargetListLogAnomalyDetectors =
  | (typeof XAmzTargetListLogAnomalyDetectors)[keyof typeof XAmzTargetListLogAnomalyDetectors]
  | (string & {});

export const xAmzTargetListLogAnomalyDetectorsSchema: EnumSchema<XAmzTargetListLogAnomalyDetectors> =
  s.enumOf<XAmzTargetListLogAnomalyDetectors>(XAmzTargetListLogAnomalyDetectors);
