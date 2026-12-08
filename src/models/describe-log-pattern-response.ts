import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logPatternSchema, type LogPattern } from "./log-pattern.js";

export type DescribeLogPatternResponse = {
  /** The name of the resource group. */
  resourceGroupName?: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  logPattern?: LogPattern;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLogPatternResponseSchema: Schema<DescribeLogPatternResponse> =
  s.object<DescribeLogPatternResponse>(
    {
      resourceGroupName: s.optional(s.string()),
      accountId: s.optional(s.string()),
      logPattern: s.optional(s.lazy(() => logPatternSchema)),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        accountId: "AccountId",
        logPattern: "LogPattern",
      },
    },
    { additionalProperties: s.json() },
  );
