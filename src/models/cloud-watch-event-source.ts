import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of the CloudWatch Event. */
export const CloudWatchEventSource = {
  Ec2: "EC2",
  CodeDeploy: "CODE_DEPLOY",
  Health: "HEALTH",
  Rds: "RDS",
} as const;
export type CloudWatchEventSource =
  | (typeof CloudWatchEventSource)[keyof typeof CloudWatchEventSource]
  | (string & {});

export const cloudWatchEventSourceSchema: EnumSchema<CloudWatchEventSource> =
  s.enumOf<CloudWatchEventSource>(CloudWatchEventSource);
