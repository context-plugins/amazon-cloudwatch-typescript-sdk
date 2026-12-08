import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthEventsConfigSchema, type HealthEventsConfig } from "./health-events-config.js";
import {
  internetMeasurementsLogDeliverySchema,
  type InternetMeasurementsLogDelivery,
} from "./internet-measurements-log-delivery.js";

export type V20210603MonitorsRequest = {
  /** The name of the monitor. */
  monitorName: string;
  /**
   * The resources to include in a monitor, which you provide as a set of Amazon Resource Names
   * (ARNs). Resources can be VPCs, NLBs, Amazon CloudFront distributions, or Amazon WorkSpaces
   * directories. You can add a combination of VPCs and CloudFront distributions, or you can add
   * WorkSpaces directories, or you can add NLBs. You can't add NLBs or WorkSpaces directories
   * together with any other resources. If you add only Amazon VPC resources, at least one VPC must
   * have an Internet Gateway attached to it, to make sure that it has internet connectivity.
   */
  resources?: string[];
  /**
   * A unique, case-sensitive string of up to 64 ASCII characters that you specify to make an
   * idempotent API request. Don't reuse the same client token for other API requests.
   */
  clientToken?: string;
  /** The tags for a monitor. You can add a maximum of 50 tags in Internet Monitor. */
  tags?: Record<string, string>;
  /**
   * The maximum number of city-networks to monitor for your resources. A city-network is the
   * location (city) where clients access your application resources from and the ASN or network
   * provider, such as an internet service provider (ISP), that clients access the resources
   * through. Setting this limit can help control billing costs. To learn more, see Choosing a
   * city-network maximum value in the Amazon CloudWatch Internet Monitor section of the CloudWatch
   * User Guide.
   */
  maxCityNetworksToMonitor?: number;
  internetMeasurementsLogDelivery?: InternetMeasurementsLogDelivery;
  /**
   * The percentage of the internet-facing traffic for your application that you want to monitor
   * with this monitor. If you set a city-networks maximum, that limit overrides the traffic
   * percentage that you set. To learn more, see Choosing an application traffic percentage to
   * monitor in the Amazon CloudWatch Internet Monitor section of the CloudWatch User Guide.
   */
  trafficPercentageToMonitor?: number;
  healthEventsConfig?: HealthEventsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v20210603MonitorsRequestSchema: Schema<V20210603MonitorsRequest> =
  s.object<V20210603MonitorsRequest>(
    {
      monitorName: s.string(),
      resources: s.optional(s.array(s.string())),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      maxCityNetworksToMonitor: s.optional(s.int()),
      internetMeasurementsLogDelivery: s.optional(s.lazy(() => internetMeasurementsLogDeliverySchema)),
      trafficPercentageToMonitor: s.optional(s.int()),
      healthEventsConfig: s.optional(s.lazy(() => healthEventsConfigSchema)),
      _keysMap: {
        monitorName: "MonitorName",
        resources: "Resources",
        clientToken: "ClientToken",
        tags: "Tags",
        maxCityNetworksToMonitor: "MaxCityNetworksToMonitor",
        internetMeasurementsLogDelivery: "InternetMeasurementsLogDelivery",
        trafficPercentageToMonitor: "TrafficPercentageToMonitor",
        healthEventsConfig: "HealthEventsConfig",
      },
    },
    { additionalProperties: s.json() },
  );
