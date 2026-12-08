import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { problemSchema, type Problem } from "./problem.js";

export type DescribeProblemResponse = {
  problem?: Problem;
  /** The SNS notification topic ARN of the problem. */
  snsNotificationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProblemResponseSchema: Schema<DescribeProblemResponse> =
  s.object<DescribeProblemResponse>(
    {
      problem: s.optional(s.lazy(() => problemSchema)),
      snsNotificationArn: s.optional(s.string()),
      _keysMap: {
        problem: "Problem",
        snsNotificationArn: "SNSNotificationArn",
      },
    },
    { additionalProperties: s.json() },
  );
