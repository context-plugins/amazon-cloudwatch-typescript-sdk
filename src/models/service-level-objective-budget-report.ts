import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetStatusSchema, type BudgetStatus } from "./budget-status.js";
import { evaluationTypeSchema, type EvaluationType } from "./evaluation-type.js";
import { goalSchema, type Goal } from "./goal.js";
import {
  requestBasedServiceLevelIndicatorSchema,
  type RequestBasedServiceLevelIndicator,
} from "./request-based-service-level-indicator.js";
import { serviceLevelIndicatorSchema, type ServiceLevelIndicator } from "./service-level-indicator.js";

export type ServiceLevelObjectiveBudgetReport = {
  /** The ARN of the SLO that this report is for. */
  arn: string;
  /** The name of the SLO that this report is for. */
  name: string;
  /** Displays whether this budget report is for a period-based SLO or a request-based SLO. */
  evaluationType?: EvaluationType;
  /**
   * The status of this SLO, as it relates to the error budget for the entire time interval. OK
   * means that the SLO had remaining budget above the warning threshold, as of the time that you
   * specified in TimeStamp. WARNING means that the SLO's remaining budget was below the warning
   * threshold, as of the time that you specified in TimeStamp. BREACHED means that the SLO's budget
   * was exhausted, as of the time that you specified in TimeStamp. INSUFFICIENT_DATA means that the
   * specified start and end times were before the SLO was created, or that attainment data is
   * missing.
   */
  budgetStatus: BudgetStatus;
  /**
   * A number between 0 and 100 that represents the success percentage of your application compared
   * to the goal set by the SLO. If this is a period-based SLO, the number is the percentage of time
   * periods that the service has attained the SLO's attainment goal, as of the time of the request.
   * If this is a request-based SLO, the number is the number of successful requests divided by the
   * number of total requests, multiplied by 100, during the time range that you specified in your
   * request.
   */
  attainment?: number;
  /**
   * The total number of seconds in the error budget for the interval. This field is included only
   * if the SLO is a period-based SLO.
   */
  totalBudgetSeconds?: number;
  /**
   * The budget amount remaining before the SLO status becomes BREACHING, at the time specified in
   * the Timestemp parameter of the request. If this value is negative, then the SLO is already in
   * BREACHING status. This field is included only if the SLO is a period-based SLO.
   */
  budgetSecondsRemaining?: number;
  /**
   * This field is displayed only for request-based SLOs. It displays the total number of failed
   * requests that can be tolerated during the time range between the start of the interval and the
   * time stamp supplied in the budget report request. It is based on the total number of requests
   * that occurred, and the percentage specified in the attainment goal. If the number of failed
   * requests matches this number or is higher, then this SLO is currently breaching. This number
   * can go up and down between reports with different time stamps, based on both how many total
   * requests occur.
   */
  totalBudgetRequests?: number;
  /**
   * This field is displayed only for request-based SLOs. It displays the number of failed requests
   * that can be tolerated before any more successful requests occur, and still have the application
   * meet its SLO goal. This number can go up and down between different reports, based on both how
   * many successful requests and how many failed requests occur in that time.
   */
  budgetRequestsRemaining?: number;
  sli?: ServiceLevelIndicator;
  requestBasedSli?: RequestBasedServiceLevelIndicator;
  goal?: Goal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelObjectiveBudgetReportSchema: Schema<ServiceLevelObjectiveBudgetReport> =
  s.object<ServiceLevelObjectiveBudgetReport>(
    {
      arn: s.string(),
      name: s.string(),
      evaluationType: s.optional(s.lazy(() => evaluationTypeSchema)),
      budgetStatus: budgetStatusSchema,
      attainment: s.optional(s.float64()),
      totalBudgetSeconds: s.optional(s.int()),
      budgetSecondsRemaining: s.optional(s.int()),
      totalBudgetRequests: s.optional(s.int()),
      budgetRequestsRemaining: s.optional(s.int()),
      sli: s.optional(s.lazy(() => serviceLevelIndicatorSchema)),
      requestBasedSli: s.optional(s.lazy(() => requestBasedServiceLevelIndicatorSchema)),
      goal: s.optional(s.lazy(() => goalSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        evaluationType: "EvaluationType",
        budgetStatus: "BudgetStatus",
        attainment: "Attainment",
        totalBudgetSeconds: "TotalBudgetSeconds",
        budgetSecondsRemaining: "BudgetSecondsRemaining",
        totalBudgetRequests: "TotalBudgetRequests",
        budgetRequestsRemaining: "BudgetRequestsRemaining",
        sli: "Sli",
        requestBasedSli: "RequestBasedSli",
        goal: "Goal",
      },
    },
    { additionalProperties: s.json() },
  );
