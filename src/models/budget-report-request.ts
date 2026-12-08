import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BudgetReportRequest = {
  /**
   * The date and time that you want the report to be for. It is expressed as the number of
   * milliseconds since Jan 1, 1970 00:00:00 UTC.
   */
  timestamp: string;
  /**
   * An array containing the IDs of the service level objectives that you want to include in the
   * report.
   */
  sloIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetReportRequestSchema: Schema<BudgetReportRequest> = s.object<BudgetReportRequest>(
  {
    timestamp: s.string(),
    sloIds: s.array(s.string()),
    _keysMap: {
      timestamp: "Timestamp",
      sloIds: "SloIds",
    },
  },
  { additionalProperties: s.json() },
);
