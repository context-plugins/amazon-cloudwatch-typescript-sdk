import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the canary. */
export const State = {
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
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
