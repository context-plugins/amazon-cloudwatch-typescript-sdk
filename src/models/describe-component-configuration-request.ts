import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeComponentConfigurationRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComponentConfigurationRequestSchema: Schema<DescribeComponentConfigurationRequest> =
  s.object<DescribeComponentConfigurationRequest>(
    {
      resourceGroupName: s.string(),
      componentName: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        componentName: "ComponentName",
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
