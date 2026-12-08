import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of this SLO, as it relates to the error budget for the entire time interval. OK means
 * that the SLO had remaining budget above the warning threshold, as of the time that you specified
 * in TimeStamp. WARNING means that the SLO's remaining budget was below the warning threshold, as
 * of the time that you specified in TimeStamp. BREACHED means that the SLO's budget was exhausted,
 * as of the time that you specified in TimeStamp. INSUFFICIENT_DATA means that the specified start
 * and end times were before the SLO was created, or that attainment data is missing.
 */
export const BudgetStatus = {
  Ok: "OK",
  Warning: "WARNING",
  Breached: "BREACHED",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type BudgetStatus = (typeof BudgetStatus)[keyof typeof BudgetStatus] | (string & {});

export const budgetStatusSchema: EnumSchema<BudgetStatus> = s.enumOf<BudgetStatus>(BudgetStatus);
