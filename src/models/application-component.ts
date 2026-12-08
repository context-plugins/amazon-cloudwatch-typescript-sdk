import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { osTypeSchema, type OsType } from "./os-type.js";
import { tierSchema, type Tier } from "./tier.js";

export type ApplicationComponent = {
  /** The name of the component. */
  componentName?: string;
  /**
   * If logging is supported for the resource type, indicates whether the component has configured
   * logs to be monitored.
   */
  componentRemarks?: string;
  /**
   * The resource type. Supported resource types include EC2 instances, Auto Scaling group, Classic
   * ELB, Application ELB, and SQS Queue.
   */
  resourceType?: string;
  /** The operating system of the component. */
  osType?: OsType;
  /** The stack tier of the application component. */
  tier?: Tier;
  /** Indicates whether the application component is monitored. */
  monitor?: boolean;
  /** Workloads detected in the application component. */
  detectedWorkload?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationComponentSchema: Schema<ApplicationComponent> = s.object<ApplicationComponent>(
  {
    componentName: s.optional(s.string()),
    componentRemarks: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    osType: s.optional(s.lazy(() => osTypeSchema)),
    tier: s.optional(s.lazy(() => tierSchema)),
    monitor: s.optional(s.boolean()),
    detectedWorkload: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      componentName: "ComponentName",
      componentRemarks: "ComponentRemarks",
      resourceType: "ResourceType",
      osType: "OsType",
      tier: "Tier",
      monitor: "Monitor",
      detectedWorkload: "DetectedWorkload",
    },
  },
  { additionalProperties: s.json() },
);
