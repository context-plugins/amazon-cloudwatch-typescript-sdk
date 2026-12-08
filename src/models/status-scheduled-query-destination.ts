import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The processing status of the destination delivery. */
export const StatusScheduledQueryDestination = {
  InProgress: "IN_PROGRESS",
  ClientError: "CLIENT_ERROR",
  Failed: "FAILED",
  Complete: "COMPLETE",
} as const;
export type StatusScheduledQueryDestination =
  | (typeof StatusScheduledQueryDestination)[keyof typeof StatusScheduledQueryDestination]
  | (string & {});

export const statusScheduledQueryDestinationSchema: EnumSchema<StatusScheduledQueryDestination> =
  s.enumOf<StatusScheduledQueryDestination>(StatusScheduledQueryDestination);
