import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAnomaly = {
  Logs20140328UpdateAnomaly: "Logs_20140328.UpdateAnomaly",
} as const;
export type XAmzTargetUpdateAnomaly =
  | (typeof XAmzTargetUpdateAnomaly)[keyof typeof XAmzTargetUpdateAnomaly]
  | (string & {});

export const xAmzTargetUpdateAnomalySchema: EnumSchema<XAmzTargetUpdateAnomaly> =
  s.enumOf<XAmzTargetUpdateAnomaly>(XAmzTargetUpdateAnomaly);
