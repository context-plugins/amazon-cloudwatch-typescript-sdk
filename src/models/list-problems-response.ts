import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { problemSchema, type Problem } from "./problem.js";

export type ListProblemsResponse = {
  /** The list of problems. */
  problemList?: Problem[];
  /**
   * The token used to retrieve the next page of results. This value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** The name of the resource group. */
  resourceGroupName?: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProblemsResponseSchema: Schema<ListProblemsResponse> = s.object<ListProblemsResponse>(
  {
    problemList: s.optional(s.array(s.lazy(() => problemSchema))),
    nextToken: s.optional(s.string()),
    resourceGroupName: s.optional(s.string()),
    accountId: s.optional(s.string()),
    _keysMap: {
      problemList: "ProblemList",
      nextToken: "NextToken",
      resourceGroupName: "ResourceGroupName",
      accountId: "AccountId",
    },
  },
  { additionalProperties: s.json() },
);
