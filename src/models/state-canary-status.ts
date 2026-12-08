import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the canary. */
export const StateCanaryStatus = {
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
export type StateCanaryStatus = (typeof StateCanaryStatus)[keyof typeof StateCanaryStatus] | (string & {});

export const stateCanaryStatusSchema: EnumSchema<StateCanaryStatus> =
  s.enumOf<StateCanaryStatus>(StateCanaryStatus);
