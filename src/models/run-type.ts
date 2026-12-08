import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you provide RunType=CANARY_RUN and dryRunId, you will get an exception When a value is not
 * provided for RunType, the default value is CANARY_RUN When CANARY_RUN is provided, all canary
 * runs excluding dry runs are returned When DRY_RUN is provided, all dry runs excluding canary runs
 * are returned
 */
export const RunType = {
  CanaryRun: "CANARY_RUN",
  DryRun: "DRY_RUN",
} as const;
export type RunType = (typeof RunType)[keyof typeof RunType] | (string & {});

export const runTypeSchema: EnumSchema<RunType> = s.enumOf<RunType>(RunType);
