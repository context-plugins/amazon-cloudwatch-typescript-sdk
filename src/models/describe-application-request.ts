import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeApplicationRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicationRequestSchema: Schema<DescribeApplicationRequest> =
  s.object<DescribeApplicationRequest>(
    {
      resourceGroupName: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
