import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanaryRunConfigInput = {
  /**
   * How long the canary is allowed to run before it must stop. You can't set this time to be longer
   * than the frequency of the runs of this canary. If you omit this field, the frequency of the
   * canary is used as this value, up to a maximum of 14 minutes.
   */
  timeoutInSeconds?: number;
  /**
   * The maximum amount of memory available to the canary while it is running, in MB. This value
   * must be a multiple of 64.
   */
  memoryInMb?: number;
  /**
   * Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing
   * enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the
   * canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs
   * charges. For more information, see Canaries and X-Ray tracing. You can enable active tracing
   * only for canaries that use version syn-nodejs-2.0 or later for their canary runtime.
   */
  activeTracing?: boolean;
  /**
   * Specifies the keys and values to use for any environment variables used in the canary script.
   * Use the following format: { "key1" : "value1", "key2" : "value2", ...} Keys must start with a
   * letter and be at least two characters. The total size of your environment variables cannot
   * exceed 4 KB. You can't specify any Lambda reserved environment variables as the keys for your
   * environment variables. For more information about reserved keys, see Runtime environment
   * variables. Environment variable keys and values are encrypted at rest using Amazon Web Services
   * owned KMS keys. However, the environment v
   */
  environmentVariables?: Record<string, string>;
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

export const canaryRunConfigInputSchema: Schema<CanaryRunConfigInput> = s.object<CanaryRunConfigInput>(
  {
    timeoutInSeconds: s.optional(s.int()),
    memoryInMb: s.optional(s.int()),
    activeTracing: s.optional(s.boolean()),
    environmentVariables: s.optional(s.record(s.string(), s.string())),
    ephemeralStorage: s.optional(s.int()),
    _keysMap: {
      timeoutInSeconds: "TimeoutInSeconds",
      memoryInMb: "MemoryInMB",
      activeTracing: "ActiveTracing",
      environmentVariables: "EnvironmentVariables",
      ephemeralStorage: "EphemeralStorage",
    },
  },
  { additionalProperties: s.json() },
);
