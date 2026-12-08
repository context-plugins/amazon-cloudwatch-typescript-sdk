import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tierDescribeComponentConfigurationResponseSchema,
  type TierDescribeComponentConfigurationResponse,
} from "./tier-describe-component-configuration-response.js";

export type DescribeComponentConfigurationResponse = {
  /** Indicates whether the application component is monitored. */
  monitor?: boolean;
  /**
   * The tier of the application component. Supported tiers include DOT_NET_CORE, DOT_NET_WORKER,
   * DOT_NET_WEB, SQL_SERVER, and DEFAULT
   */
  tier?: TierDescribeComponentConfigurationResponse;
  /**
   * The configuration settings of the component. The value is the escaped JSON of the
   * configuration.
   */
  componentConfiguration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComponentConfigurationResponseSchema: Schema<DescribeComponentConfigurationResponse> =
  s.object<DescribeComponentConfigurationResponse>(
    {
      monitor: s.optional(s.boolean()),
      tier: s.optional(s.lazy(() => tierDescribeComponentConfigurationResponseSchema)),
      componentConfiguration: s.optional(s.string()),
      _keysMap: {
        monitor: "Monitor",
        tier: "Tier",
        componentConfiguration: "ComponentConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
