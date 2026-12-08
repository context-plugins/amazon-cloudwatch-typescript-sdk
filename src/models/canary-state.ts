import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the canary in this replica location. */
export const CanaryState = {
  Creating: "CREATING",
  Ready: "READY",
  Starting: "STARTING",
  Running: "RUNNING",
  Updating: "UPDATING",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Error: "ERROR",
  Deleting: "DELETING",
} as const;
export type CanaryState = (typeof CanaryState)[keyof typeof CanaryState] | (string & {});

export const canaryStateSchema: EnumSchema<CanaryState> = s.enumOf<CanaryState>(CanaryState);
