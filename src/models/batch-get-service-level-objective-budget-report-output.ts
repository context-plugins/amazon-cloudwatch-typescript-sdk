import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceLevelObjectiveBudgetReportErrorSchema,
  type ServiceLevelObjectiveBudgetReportError,
} from "./service-level-objective-budget-report-error.js";
import {
  serviceLevelObjectiveBudgetReportSchema,
  type ServiceLevelObjectiveBudgetReport,
} from "./service-level-objective-budget-report.js";

export type BatchGetServiceLevelObjectiveBudgetReportOutput = {
  /**
   * The date and time that the report is for. It is expressed as the number of milliseconds since
   * Jan 1, 1970 00:00:00 UTC.
   */
  timestamp: string;
  /** An array of structures, where each structure is one budget report. */
  reports: ServiceLevelObjectiveBudgetReport[];
  /**
   * An array of structures, where each structure includes an error indicating that one of the
   * requests in the array was not valid.
   */
  errors: ServiceLevelObjectiveBudgetReportError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetServiceLevelObjectiveBudgetReportOutputSchema: Schema<BatchGetServiceLevelObjectiveBudgetReportOutput> =
  s.object<BatchGetServiceLevelObjectiveBudgetReportOutput>(
    {
      timestamp: s.string(),
      reports: s.array(s.lazy(() => serviceLevelObjectiveBudgetReportSchema)),
      errors: s.array(s.lazy(() => serviceLevelObjectiveBudgetReportErrorSchema)),
      _keysMap: {
        timestamp: "Timestamp",
        reports: "Reports",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
