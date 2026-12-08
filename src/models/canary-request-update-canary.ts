import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addReplicaLocationInputSchema, type AddReplicaLocationInput } from "./add-replica-location-input.js";
import { artifactConfigInputSchema, type ArtifactConfigInput } from "./artifact-config-input.js";
import { browserConfigSchema, type BrowserConfig } from "./browser-config.js";
import { canaryCodeInputSchema, type CanaryCodeInput } from "./canary-code-input.js";
import { canaryRunConfigInputSchema, type CanaryRunConfigInput } from "./canary-run-config-input.js";
import { canaryScheduleInputSchema, type CanaryScheduleInput } from "./canary-schedule-input.js";
import {
  provisionedResourceCleanupCanaryRequestUpdateCanarySchema,
  type ProvisionedResourceCleanupCanaryRequestUpdateCanary,
} from "./provisioned-resource-cleanup-canary-request-update-canary.js";
import { visualReferenceInputSchema, type VisualReferenceInput } from "./visual-reference-input.js";
import { vpcConfigInputSchema, type VpcConfigInput } from "./vpc-config-input.js";

export type CanaryRequestUpdateCanary = {
  code?: CanaryCodeInput;
  /**
   * The ARN of the IAM role to be used to run the canary. This role must already exist, and must
   * include lambda.amazonaws.com as a principal in the trust policy. The role must also have the
   * following permissions: s3:PutObject s3:GetBucketLocation s3:ListAllMyBuckets
   * cloudwatch:PutMetricData logs:CreateLogGroup logs:CreateLogStream logs:CreateLogStream
   */
  executionRoleArn?: string;
  /**
   * Specifies the runtime version to use for the canary. For a list of valid runtime versions and
   * for more information about runtime versions, see Canary Runtime Versions.
   */
  runtimeVersion?: string;
  schedule?: CanaryScheduleInput;
  runConfig?: CanaryRunConfigInput;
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
  vpcConfig?: VpcConfigInput;
  visualReference?: VisualReferenceInput;
  /**
   * The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary.
   * Artifacts include the log file, screenshots, and HAR files. The name of the Amazon S3 bucket
   * can't include a period (.).
   */
  artifactS3Location?: string;
  artifactConfig?: ArtifactConfigInput;
  /**
   * Specifies whether to also delete the Lambda functions and layers used by this canary when the
   * canary is deleted. If the value of this parameter is OFF, then the value of the DeleteLambda
   * parameter of the DeleteCanary operation determines whether the Lambda functions and layers will
   * be deleted.
   */
  provisionedResourceCleanup?: ProvisionedResourceCleanupCanaryRequestUpdateCanary;
  /**
   * Update the existing canary using the updated configurations from the DryRun associated with the
   * DryRunId. When you use the dryRunId field when updating a canary, the only other field you can
   * provide is the Schedule. Adding any other field will thrown an exception.
   */
  dryRunId?: string;
  /**
   * A list of visual reference configurations for the canary, one for each browser type that the
   * canary is configured to run on. Visual references are used for visual monitoring comparisons.
   * syn-nodejs-puppeteer-11.0 and above, and syn-nodejs-playwright-3.0 and above, only supports
   * visualReferences. visualReference field is not supported. Versions older than
   * syn-nodejs-puppeteer-11.0 supports both visualReference and visualReferences for backward
   * compatibility. It is recommended to use visualReferences for consistency and future
   * compatibility. For multibrowser visual monitoring, you can update the
   */
  visualReferences?: VisualReferenceInput[];
  /**
   * A structure that specifies the browser type to use for a canary run. CloudWatch Synthetics
   * supports running canaries on both CHROME and FIREFOX browsers. If not specified, browserConfigs
   * defaults to Chrome.
   */
  browserConfigs?: BrowserConfig[];
  /**
   * A list of locations (Amazon Web Services Regions) to add as replicas for the canary. Each
   * location specifies a Region and optional VPC configuration for the replica. You can add up to
   * 50 replica locations.
   */
  addReplicaLocations?: AddReplicaLocationInput[];
  /**
   * A list of locations (Amazon Web Services Regions) to remove as replicas for the canary. You
   * must specify at least one location to remove. All replicas can be removed in a single API call
   * and you cannot remove the primary location.
   */
  removeReplicaLocations?: string[];
  /**
   * The Amazon Resource Name (ARN) of the customer-managed AWS Key Management Service (AWS KMS) key
   * used to encrypt the canary's AWS Lambda function environment variables at rest. If you don't
   * specify a value, the service uses an AWS-managed key. If you omit this parameter, the service
   * retains the existing value. To revert to the AWS-managed key, set this parameter to an empty
   * string.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryRequestUpdateCanarySchema: Schema<CanaryRequestUpdateCanary> =
  s.object<CanaryRequestUpdateCanary>(
    {
      code: s.optional(s.lazy(() => canaryCodeInputSchema)),
      executionRoleArn: s.optional(s.string()),
      runtimeVersion: s.optional(s.string()),
      schedule: s.optional(s.lazy(() => canaryScheduleInputSchema)),
      runConfig: s.optional(s.lazy(() => canaryRunConfigInputSchema)),
      successRetentionPeriodInDays: s.optional(s.int()),
      failureRetentionPeriodInDays: s.optional(s.int()),
      vpcConfig: s.optional(s.lazy(() => vpcConfigInputSchema)),
      visualReference: s.optional(s.lazy(() => visualReferenceInputSchema)),
      artifactS3Location: s.optional(s.string()),
      artifactConfig: s.optional(s.lazy(() => artifactConfigInputSchema)),
      provisionedResourceCleanup: s.optional(
        s.lazy(() => provisionedResourceCleanupCanaryRequestUpdateCanarySchema),
      ),
      dryRunId: s.optional(s.string()),
      visualReferences: s.optional(s.array(s.lazy(() => visualReferenceInputSchema))),
      browserConfigs: s.optional(s.array(s.lazy(() => browserConfigSchema))),
      addReplicaLocations: s.optional(s.array(s.lazy(() => addReplicaLocationInputSchema))),
      removeReplicaLocations: s.optional(s.array(s.string())),
      kmsKeyArn: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        executionRoleArn: "ExecutionRoleArn",
        runtimeVersion: "RuntimeVersion",
        schedule: "Schedule",
        runConfig: "RunConfig",
        successRetentionPeriodInDays: "SuccessRetentionPeriodInDays",
        failureRetentionPeriodInDays: "FailureRetentionPeriodInDays",
        vpcConfig: "VpcConfig",
        visualReference: "VisualReference",
        artifactS3Location: "ArtifactS3Location",
        artifactConfig: "ArtifactConfig",
        provisionedResourceCleanup: "ProvisionedResourceCleanup",
        dryRunId: "DryRunId",
        visualReferences: "VisualReferences",
        browserConfigs: "BrowserConfigs",
        addReplicaLocations: "AddReplicaLocations",
        removeReplicaLocations: "RemoveReplicaLocations",
        kmsKeyArn: "KmsKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
