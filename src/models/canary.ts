import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactConfigOutputSchema, type ArtifactConfigOutput } from "./artifact-config-output.js";
import { browserConfigSchema, type BrowserConfig } from "./browser-config.js";
import { canaryCodeOutputSchema, type CanaryCodeOutput } from "./canary-code-output.js";
import { canaryRunConfigOutputSchema, type CanaryRunConfigOutput } from "./canary-run-config-output.js";
import { canaryScheduleOutputSchema, type CanaryScheduleOutput } from "./canary-schedule-output.js";
import { canaryStatusSchema, type CanaryStatus } from "./canary-status.js";
import { canaryTimelineSchema, type CanaryTimeline } from "./canary-timeline.js";
import { dryRunConfigOutputSchema, type DryRunConfigOutput } from "./dry-run-config-output.js";
import { engineConfigSchema, type EngineConfig } from "./engine-config.js";
import { multiLocationConfigSchema, type MultiLocationConfig } from "./multi-location-config.js";
import {
  provisionedResourceCleanupSchema,
  type ProvisionedResourceCleanup,
} from "./provisioned-resource-cleanup.js";
import { visualReferenceOutputSchema, type VisualReferenceOutput } from "./visual-reference-output.js";
import { vpcConfigOutputSchema, type VpcConfigOutput } from "./vpc-config-output.js";

export type Canary = {
  /** The unique ID of this canary. */
  id?: string;
  /** The name of the canary. */
  name?: string;
  code?: CanaryCodeOutput;
  /**
   * The ARN of the IAM role used to run the canary. This role must include lambda.amazonaws.com as
   * a principal in the trust policy.
   */
  executionRoleArn?: string;
  schedule?: CanaryScheduleOutput;
  runConfig?: CanaryRunConfigOutput;
  /**
   * The number of days to retain data about successful runs of this canary. This setting affects
   * the range of information returned by GetCanaryRuns, as well as the range of information
   * displayed in the Synthetics console.
   */
  successRetentionPeriodInDays?: number;
  /**
   * The number of days to retain data about failed runs of this canary. This setting affects the
   * range of information returned by GetCanaryRuns, as well as the range of information displayed
   * in the Synthetics console.
   */
  failureRetentionPeriodInDays?: number;
  status?: CanaryStatus;
  timeline?: CanaryTimeline;
  /**
   * The location in Amazon S3 where Synthetics stores artifacts from the runs of this canary.
   * Artifacts include the log file, screenshots, and HAR files.
   */
  artifactS3Location?: string;
  /**
   * The ARN of the Lambda function that is used as your canary's engine. For more information about
   * Lambda ARN format, see Resources and Conditions for Lambda Actions.
   */
  engineArn?: string;
  /**
   * Specifies the runtime version to use for the canary. For more information about runtime
   * versions, see Canary Runtime Versions.
   */
  runtimeVersion?: string;
  vpcConfig?: VpcConfigOutput;
  visualReference?: VisualReferenceOutput;
  /**
   * Specifies whether to also delete the Lambda functions and layers used by this canary when the
   * canary is deleted. If it is AUTOMATIC, the Lambda functions and layers will be deleted when the
   * canary is deleted. If the value of this parameter is OFF, then the value of the DeleteLambda
   * parameter of the DeleteCanary operation determines whether the Lambda functions and layers will
   * be deleted.
   */
  provisionedResourceCleanup?: ProvisionedResourceCleanup;
  /**
   * A structure that specifies the browser type to use for a canary run. CloudWatch Synthetics
   * supports running canaries on both CHROME and FIREFOX browsers. If not specified, browserConfigs
   * defaults to Chrome.
   */
  browserConfigs?: BrowserConfig[];
  /**
   * A list of engine configurations for the canary, one for each browser type that the canary is
   * configured to run on. All runtime versions syn-nodejs-puppeteer-11.0 and above, and
   * syn-nodejs-playwright-3.0 and above, use engineConfigs only. You can no longer use engineArn in
   * these versions. Runtime versions older than syn-nodejs-puppeteer-11.0 and
   * syn-nodejs-playwright-3.0 continue to support engineArn to ensure backward compatibility.
   */
  engineConfigs?: EngineConfig[];
  /**
   * A list of visual reference configurations for the canary, one for each browser type that the
   * canary is configured to run on. Visual references are used for visual monitoring comparisons.
   * syn-nodejs-puppeteer-11.0 and above, and syn-nodejs-playwright-3.0 and above, only supports
   * visualReferences. visualReference field is not supported. Versions older than
   * syn-nodejs-puppeteer-11.0 supports both visualReference and visualReferences for backward
   * compatibility. It is recommended to use visualReferences for consistency and future
   * compatibility.
   */
  visualReferences?: VisualReferenceOutput[];
  multiLocationConfig?: MultiLocationConfig;
  /** The list of key-value pairs that are associated with the canary. */
  tags?: Record<string, string>;
  artifactConfig?: ArtifactConfigOutput;
  /**
   * The Amazon Resource Name (ARN) of the customer-managed AWS Key Management Service (AWS KMS) key
   * used to encrypt the canary's AWS Lambda function environment variables at rest. If you don't
   * specify a value, the service uses an AWS-managed key.
   */
  kmsKeyArn?: string;
  dryRunConfig?: DryRunConfigOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canarySchema: Schema<Canary> = s.object<Canary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    code: s.optional(s.lazy(() => canaryCodeOutputSchema)),
    executionRoleArn: s.optional(s.string()),
    schedule: s.optional(s.lazy(() => canaryScheduleOutputSchema)),
    runConfig: s.optional(s.lazy(() => canaryRunConfigOutputSchema)),
    successRetentionPeriodInDays: s.optional(s.int()),
    failureRetentionPeriodInDays: s.optional(s.int()),
    status: s.optional(s.lazy(() => canaryStatusSchema)),
    timeline: s.optional(s.lazy(() => canaryTimelineSchema)),
    artifactS3Location: s.optional(s.string()),
    engineArn: s.optional(s.string()),
    runtimeVersion: s.optional(s.string()),
    vpcConfig: s.optional(s.lazy(() => vpcConfigOutputSchema)),
    visualReference: s.optional(s.lazy(() => visualReferenceOutputSchema)),
    provisionedResourceCleanup: s.optional(s.lazy(() => provisionedResourceCleanupSchema)),
    browserConfigs: s.optional(s.array(s.lazy(() => browserConfigSchema))),
    engineConfigs: s.optional(s.array(s.lazy(() => engineConfigSchema))),
    visualReferences: s.optional(s.array(s.lazy(() => visualReferenceOutputSchema))),
    multiLocationConfig: s.optional(s.lazy(() => multiLocationConfigSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    artifactConfig: s.optional(s.lazy(() => artifactConfigOutputSchema)),
    kmsKeyArn: s.optional(s.string()),
    dryRunConfig: s.optional(s.lazy(() => dryRunConfigOutputSchema)),
    _keysMap: {
      id: "Id",
      name: "Name",
      code: "Code",
      executionRoleArn: "ExecutionRoleArn",
      schedule: "Schedule",
      runConfig: "RunConfig",
      successRetentionPeriodInDays: "SuccessRetentionPeriodInDays",
      failureRetentionPeriodInDays: "FailureRetentionPeriodInDays",
      status: "Status",
      timeline: "Timeline",
      artifactS3Location: "ArtifactS3Location",
      engineArn: "EngineArn",
      runtimeVersion: "RuntimeVersion",
      vpcConfig: "VpcConfig",
      visualReference: "VisualReference",
      provisionedResourceCleanup: "ProvisionedResourceCleanup",
      browserConfigs: "BrowserConfigs",
      engineConfigs: "EngineConfigs",
      visualReferences: "VisualReferences",
      multiLocationConfig: "MultiLocationConfig",
      tags: "Tags",
      artifactConfig: "ArtifactConfig",
      kmsKeyArn: "KmsKeyArn",
      dryRunConfig: "DryRunConfig",
    },
  },
  { additionalProperties: s.json() },
);
