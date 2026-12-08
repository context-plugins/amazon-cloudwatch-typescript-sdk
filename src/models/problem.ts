import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feedbackSchema, type Feedback } from "./feedback.js";
import { resolutionMethodSchema, type ResolutionMethod } from "./resolution-method.js";
import { severityLevelSchema, type SeverityLevel } from "./severity-level.js";
import {
  statusAmazonCloudWatchProblemApiSchema,
  type StatusAmazonCloudWatchProblemApi,
} from "./status-amazon-cloud-watch-problem-api.js";
import { visibilitySchema, type Visibility } from "./visibility.js";

export type Problem = {
  /** The ID of the problem. */
  id?: string;
  /** The name of the problem. */
  title?: string;
  /** The short name of the problem associated with the SNS notification. */
  shortName?: string;
  /** A detailed analysis of the problem using machine learning. */
  insights?: string;
  /** The status of the problem. */
  status?: StatusAmazonCloudWatchProblemApi;
  /** The resource affected by the problem. */
  affectedResource?: string;
  /** The time when the problem started, in epoch seconds. */
  startTime?: Date;
  /** The time when the problem ended, in epoch seconds. */
  endTime?: Date;
  /** A measure of the level of impact of the problem. */
  severityLevel?: SeverityLevel;
  /**
   * The Amazon Web Services account ID for the owner of the resource group affected by the problem.
   */
  accountId?: string;
  /** The name of the resource group affected by the problem. */
  resourceGroupName?: string;
  /** Feedback provided by the user about the problem. */
  feedback?: Record<string, Feedback>;
  /** The number of times that the same problem reoccurred after the first time it was resolved. */
  recurringCount?: number;
  /** The last time that the problem reoccurred after its last resolution. */
  lastRecurrenceTime?: Date;
  /**
   * Specifies whether or not you can view the problem. Updates to ignored problems do not generate
   * notifications.
   */
  visibility?: Visibility;
  /**
   * Specifies how the problem was resolved. If the value is AUTOMATIC, the system resolved the
   * problem. If the value is MANUAL, the user resolved the problem. If the value is UNRESOLVED,
   * then the problem is not resolved.
   */
  resolutionMethod?: ResolutionMethod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const problemSchema: Schema<Problem> = s.object<Problem>(
  {
    id: s.optional(s.string()),
    title: s.optional(s.string()),
    shortName: s.optional(s.string()),
    insights: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonCloudWatchProblemApiSchema)),
    affectedResource: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    severityLevel: s.optional(s.lazy(() => severityLevelSchema)),
    accountId: s.optional(s.string()),
    resourceGroupName: s.optional(s.string()),
    feedback: s.optional(
      s.record(
        s.string(),
        s.lazy(() => feedbackSchema),
      ),
    ),
    recurringCount: s.optional(s.int()),
    lastRecurrenceTime: s.optional(s.dateTime()),
    visibility: s.optional(s.lazy(() => visibilitySchema)),
    resolutionMethod: s.optional(s.lazy(() => resolutionMethodSchema)),
    _keysMap: {
      id: "Id",
      title: "Title",
      shortName: "ShortName",
      insights: "Insights",
      status: "Status",
      affectedResource: "AffectedResource",
      startTime: "StartTime",
      endTime: "EndTime",
      severityLevel: "SeverityLevel",
      accountId: "AccountId",
      resourceGroupName: "ResourceGroupName",
      feedback: "Feedback",
      recurringCount: "RecurringCount",
      lastRecurrenceTime: "LastRecurrenceTime",
      visibility: "Visibility",
      resolutionMethod: "ResolutionMethod",
    },
  },
  { additionalProperties: s.json() },
);
