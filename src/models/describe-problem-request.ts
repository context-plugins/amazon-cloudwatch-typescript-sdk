import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeProblemRequest = {
  /** The ID of the problem. */
  problemId: string;
  /**
   * The Amazon Web Services account ID for the owner of the resource group affected by the problem.
   */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProblemRequestSchema: Schema<DescribeProblemRequest> = s.object<DescribeProblemRequest>(
  {
    problemId: s.string(),
    accountId: s.optional(s.string()),
    _keysMap: {
      problemId: "ProblemId",
      accountId: "AccountId",
    },
  },
  { additionalProperties: s.json() },
);
