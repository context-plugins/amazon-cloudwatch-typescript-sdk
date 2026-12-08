import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryDestinationTypeDescribeConfigurationTemplatesRequestSchema,
  type DeliveryDestinationTypeDescribeConfigurationTemplatesRequest,
} from "./delivery-destination-type-describe-configuration-templates-request.js";

export type DescribeConfigurationTemplatesRequest = {
  /**
   * Use this parameter to filter the response to include only the configuration templates that
   * apply to the Amazon Web Services service that you specify here.
   */
  service?: string;
  /**
   * Use this parameter to filter the response to include only the configuration templates that
   * apply to the log types that you specify here.
   */
  logTypes?: string[];
  /**
   * Use this parameter to filter the response to include only the configuration templates that
   * apply to the resource types that you specify here.
   */
  resourceTypes?: string[];
  /**
   * Use this parameter to filter the response to include only the configuration templates that
   * apply to the delivery destination types that you specify here.
   */
  deliveryDestinationTypes?: DeliveryDestinationTypeDescribeConfigurationTemplatesRequest[];
  nextToken?: string;
  /**
   * Use this parameter to limit the number of configuration templates that are returned in the
   * response.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationTemplatesRequestSchema: Schema<DescribeConfigurationTemplatesRequest> =
  s.object<DescribeConfigurationTemplatesRequest>(
    {
      service: s.optional(s.string()),
      logTypes: s.optional(s.array(s.string())),
      resourceTypes: s.optional(s.array(s.string())),
      deliveryDestinationTypes: s.optional(
        s.array(s.lazy(() => deliveryDestinationTypeDescribeConfigurationTemplatesRequestSchema)),
      ),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
