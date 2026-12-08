import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanaryRunConfigOutput = {
  /** How long the canary is allowed to run before it must stop. */
  timeoutInSeconds?: number;
  /**
   * The maximum amount of memory available to the canary while it is running, in MB. This value
   * must be a multiple of 64.
   */
  memoryInMb?: number;
  /** Displays whether this canary run used active X-Ray tracing. */
  activeTracing?: boolean;
  /**
   * Specifies the amount of ephemeral storage (in MB) to allocate for the canary run during
   * execution. This temporary storage is used for storing canary run artifacts (which are uploaded
   * to an Amazon S3 bucket at the end of the run), and any canary browser operations. This
   * temporary storage is cleared after the run is completed. Default storage value is 1024 MB.
   */
  ephemeralStorage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryRunConfigOutputSchema: Schema<CanaryRunConfigOutput> = s.object<CanaryRunConfigOutput>(
  {
    timeoutInSeconds: s.optional(s.int()),
    memoryInMb: s.optional(s.int()),
    activeTracing: s.optional(s.boolean()),
    ephemeralStorage: s.optional(s.int()),
    _keysMap: {
      timeoutInSeconds: "TimeoutInSeconds",
      memoryInMb: "MemoryInMB",
      activeTracing: "ActiveTracing",
      ephemeralStorage: "EphemeralStorage",
    },
  },
  { additionalProperties: s.json() },
);
