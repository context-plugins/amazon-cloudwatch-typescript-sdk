import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceLevelObjectiveSummarySchema,
  type ServiceLevelObjectiveSummary,
} from "./service-level-objective-summary.js";

export type ListServiceLevelObjectivesOutput = {
  /** An array of structures, where each structure contains information about one SLO. */
  sloSummaries?: ServiceLevelObjectiveSummary[];
  /**
   * Include this value in your next use of this API to get next set of service level objectives.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceLevelObjectivesOutputSchema: Schema<ListServiceLevelObjectivesOutput> =
  s.object<ListServiceLevelObjectivesOutput>(
    {
      sloSummaries: s.optional(s.array(s.lazy(() => serviceLevelObjectiveSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        sloSummaries: "SloSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
