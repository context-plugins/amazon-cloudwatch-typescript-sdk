import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthEventsConfigSchema, type HealthEventsConfig } from "./health-events-config.js";
import {
  internetMeasurementsLogDeliverySchema,
  type InternetMeasurementsLogDelivery,
} from "./internet-measurements-log-delivery.js";

export type GetMonitorOutput = {
  /** The name of the monitor. */
  monitorName: string;
  /** The Amazon Resource Name (ARN) of the monitor. */
  monitorArn: string;
  /**
   * The resources monitored by the monitor. Resources are listed by their Amazon Resource Names
   * (ARNs).
   */
  resources: string[];
  /** The status of the monitor. */
  status: string;
  /** The time when the monitor was created. */
  createdAt: string;
  /** The last time that the monitor was modified. */
  modifiedAt: string;
  /** The health of the data processing for the monitor. */
  processingStatus?: string;
  /** Additional information about the health of the data processing for the monitor. */
  processingStatusInfo?: string;
  /** The tags that have been added to monitor. */
  tags?: Record<string, string>;
  /**
   * The maximum number of city-networks to monitor for your resources. A city-network is the
   * location (city) where clients access your application resources from and the ASN or network
   * provider, such as an internet service provider (ISP), that clients access the resources
   * through. This limit can help control billing costs. To learn more, see Choosing a city-network
   * maximum value in the Amazon CloudWatch Internet Monitor section of the CloudWatch User Guide.
   */
  maxCityNetworksToMonitor?: number;
  internetMeasurementsLogDelivery?: InternetMeasurementsLogDelivery;
  /**
   * The percentage of the internet-facing traffic for your application to monitor with this
   * monitor. If you set a city-networks maximum, that limit overrides the traffic percentage that
   * you set. To learn more, see Choosing an application traffic percentage to monitor in the Amazon
   * CloudWatch Internet Monitor section of the CloudWatch User Guide.
   */
  trafficPercentageToMonitor?: number;
  healthEventsConfig?: HealthEventsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMonitorOutputSchema: Schema<GetMonitorOutput> = s.object<GetMonitorOutput>(
  {
    monitorName: s.string(),
    monitorArn: s.string(),
    resources: s.array(s.string()),
    status: s.string(),
    createdAt: s.string(),
    modifiedAt: s.string(),
    processingStatus: s.optional(s.string()),
    processingStatusInfo: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    maxCityNetworksToMonitor: s.optional(s.int()),
    internetMeasurementsLogDelivery: s.optional(s.lazy(() => internetMeasurementsLogDeliverySchema)),
    trafficPercentageToMonitor: s.optional(s.int()),
    healthEventsConfig: s.optional(s.lazy(() => healthEventsConfigSchema)),
    _keysMap: {
      monitorName: "MonitorName",
      monitorArn: "MonitorArn",
      resources: "Resources",
      status: "Status",
      createdAt: "CreatedAt",
      modifiedAt: "ModifiedAt",
      processingStatus: "ProcessingStatus",
      processingStatusInfo: "ProcessingStatusInfo",
      tags: "Tags",
      maxCityNetworksToMonitor: "MaxCityNetworksToMonitor",
      internetMeasurementsLogDelivery: "InternetMeasurementsLogDelivery",
      trafficPercentageToMonitor: "TrafficPercentageToMonitor",
      healthEventsConfig: "HealthEventsConfig",
    },
  },
  { additionalProperties: s.json() },
);
