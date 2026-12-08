import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addReplicaLocationInputSchema, type AddReplicaLocationInput } from "./add-replica-location-input.js";
import { artifactConfigInputSchema, type ArtifactConfigInput } from "./artifact-config-input.js";
import { browserConfigSchema, type BrowserConfig } from "./browser-config.js";
import { canaryCodeInputSchema, type CanaryCodeInput } from "./canary-code-input.js";
import { canaryRunConfigInputSchema, type CanaryRunConfigInput } from "./canary-run-config-input.js";
import { canaryScheduleInputSchema, type CanaryScheduleInput } from "./canary-schedule-input.js";
import {
  provisionedResourceCleanupCanaryRequestSchema,
  type ProvisionedResourceCleanupCanaryRequest,
} from "./provisioned-resource-cleanup-canary-request.js";
import { resourcesToReplicateTagSchema, type ResourcesToReplicateTag } from "./resources-to-replicate-tag.js";
import { vpcConfigInputSchema, type VpcConfigInput } from "./vpc-config-input.js";

export type CanaryRequest = {
  /**
   * The name for this canary. Be sure to give it a descriptive name that distinguishes it from
   * other canaries in your account. Do not include secrets or proprietary information in your
   * canary names. The canary name makes up part of the canary ARN, and the ARN is included in
   * outbound calls over the internet. For more information, see Security Considerations for
   * Synthetics Canaries.
   */
  name: string;
  code: CanaryCodeInput;
  /**
   * The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary.
   * Artifacts include the log file, screenshots, and HAR files. The name of the Amazon S3 bucket
   * can't include a period (.).
   */
  artifactS3Location: string;
  /**
   * The ARN of the IAM role to be used to run the canary. This role must already exist, and must
   * include lambda.amazonaws.com as a principal in the trust policy. The role must also have the
   * following permissions: s3:PutObject s3:GetBucketLocation s3:ListAllMyBuckets
   * cloudwatch:PutMetricData logs:CreateLogGroup logs:CreateLogStream logs:PutLogEvents
   */
  executionRoleArn: string;
  schedule: CanaryScheduleInput;
  runConfig?: CanaryRunConfigInput;
  /**
   * The number of days to retain data about successful runs of this canary. If you omit this field,
   * the default of 31 days is used. The valid range is 1 to 455 days. This setting affects the
   * range of information returned by GetCanaryRuns, as well as the range of information displayed
   * in the Synthetics console.
   */
  successRetentionPeriodInDays?: number;
  /**
   * The number of days to retain data about failed runs of this canary. If you omit this field, the
   * default of 31 days is used. The valid range is 1 to 455 days. This setting affects the range of
   * information returned by GetCanaryRuns, as well as the range of information displayed in the
   * Synthetics console.
   */
  failureRetentionPeriodInDays?: number;
  /**
   * Specifies the runtime version to use for the canary. For a list of valid runtime versions and
   * more information about runtime versions, see Canary Runtime Versions.
   */
  runtimeVersion: string;
  vpcConfig?: VpcConfigInput;
  /**
   * To have the tags that you apply to this canary also be applied to the Lambda function that the
   * canary uses, specify this parameter with the value lambda-function. If you specify this
   * parameter and don't specify any tags in the Tags parameter, the canary creation fails.
   */
  resourcesToReplicateTags?: ResourcesToReplicateTag[];
  /**
   * Specifies whether to also delete the Lambda functions and layers used by this canary when the
   * canary is deleted. If you omit this parameter, the default of AUTOMATIC is used, which means
   * that the Lambda functions and layers will be deleted when the canary is deleted. If the value
   * of this parameter is OFF, then the value of the DeleteLambda parameter of the DeleteCanary
   * operation determines whether the Lambda functions and layers will be deleted.
   */
  provisionedResourceCleanup?: ProvisionedResourceCleanupCanaryRequest;
  /**
   * CloudWatch Synthetics now supports multibrowser canaries for syn-nodejs-puppeteer-11.0 and
   * syn-nodejs-playwright-3.0 runtimes. This feature allows you to run your canaries on both
   * Firefox and Chrome browsers. To create a multibrowser canary, you need to specify the
   * BrowserConfigs with a list of browsers you want to use. If not specified, browserConfigs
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
   * A list of key-value pairs to associate with the canary. You can associate as many as 50 tags
   * with a canary. Tags can help you organize and categorize your resources. You can also use them
   * to scope user permissions, by granting a user permission to access or change only the resources
   * that have certain tag values. To have the tags that you apply to this canary also be applied to
   * the Lambda function that the canary uses, specify this parameter with the value
   * lambda-function.
   */
  tags?: Record<string, string>;
  artifactConfig?: ArtifactConfigInput;
  /**
   * The Amazon Resource Name (ARN) of the customer-managed AWS Key Management Service (AWS KMS) key
   * used to encrypt the canary's AWS Lambda function environment variables at rest. If you don't
   * specify a value, the service uses an AWS-managed key.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryRequestSchema: Schema<CanaryRequest> = s.object<CanaryRequest>(
  {
    name: s.string(),
    code: canaryCodeInputSchema,
    artifactS3Location: s.string(),
    executionRoleArn: s.string(),
    schedule: canaryScheduleInputSchema,
    runConfig: s.optional(s.lazy(() => canaryRunConfigInputSchema)),
    successRetentionPeriodInDays: s.optional(s.int()),
    failureRetentionPeriodInDays: s.optional(s.int()),
    runtimeVersion: s.string(),
    vpcConfig: s.optional(s.lazy(() => vpcConfigInputSchema)),
    resourcesToReplicateTags: s.optional(s.array(s.lazy(() => resourcesToReplicateTagSchema))),
    provisionedResourceCleanup: s.optional(s.lazy(() => provisionedResourceCleanupCanaryRequestSchema)),
    browserConfigs: s.optional(s.array(s.lazy(() => browserConfigSchema))),
    addReplicaLocations: s.optional(s.array(s.lazy(() => addReplicaLocationInputSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    artifactConfig: s.optional(s.lazy(() => artifactConfigInputSchema)),
    kmsKeyArn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      code: "Code",
      artifactS3Location: "ArtifactS3Location",
      executionRoleArn: "ExecutionRoleArn",
      schedule: "Schedule",
      runConfig: "RunConfig",
      successRetentionPeriodInDays: "SuccessRetentionPeriodInDays",
      failureRetentionPeriodInDays: "FailureRetentionPeriodInDays",
      runtimeVersion: "RuntimeVersion",
      vpcConfig: "VpcConfig",
      resourcesToReplicateTags: "ResourcesToReplicateTags",
      provisionedResourceCleanup: "ProvisionedResourceCleanup",
      browserConfigs: "BrowserConfigs",
      addReplicaLocations: "AddReplicaLocations",
      tags: "Tags",
      artifactConfig: "ArtifactConfig",
      kmsKeyArn: "KmsKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
