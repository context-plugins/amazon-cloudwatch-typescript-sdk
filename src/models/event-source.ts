import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the service or process that produces the log events that will be converted with this
 * processor.
 */
export const EventSource = {
  CloudTrail: "CloudTrail",
  Route53Resolver: "Route53Resolver",
  VpcFlow: "VPCFlow",
  EksAudit: "EKSAudit",
  Awswaf: "AWSWAF",
} as const;
export type EventSource = (typeof EventSource)[keyof typeof EventSource] | (string & {});

export const eventSourceSchema: EnumSchema<EventSource> = s.enumOf<EventSource>(EventSource);
