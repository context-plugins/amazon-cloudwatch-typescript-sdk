import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactConfigInputSchema, type ArtifactConfigInput } from "./artifact-config-input.js";
import { browserConfigSchema, type BrowserConfig } from "./browser-config.js";
import { canaryCodeInputSchema, type CanaryCodeInput } from "./canary-code-input.js";
import { canaryRunConfigInputSchema, type CanaryRunConfigInput } from "./canary-run-config-input.js";
import {
  provisionedResourceCleanupCanaryDryRunStartRequestSchema,
  type ProvisionedResourceCleanupCanaryDryRunStartRequest,
} from "./provisioned-resource-cleanup-canary-dry-run-start-request.js";
import { visualReferenceInputSchema, type VisualReferenceInput } from "./visual-reference-input.js";
import { vpcConfigInputSchema, type VpcConfigInput } from "./vpc-config-input.js";

export type CanaryDryRunStartRequest = {
  code?: CanaryCodeInput;
  /**
   * Specifies the runtime version to use for the canary. For a list of valid runtime versions and
   * for more information about runtime versions, see Canary Runtime Versions.
   */
  runtimeVersion?: string;
  runConfig?: CanaryRunConfigInput;
  vpcConfig?: VpcConfigInput;
  /**
   * The ARN of the IAM role to be used to run the canary. This role must already exist, and must
   * include lambda.amazonaws.com as a principal in the trust policy. The role must also have the
   * following permissions:
   */
  executionRoleArn?: string;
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
   * canary is deleted. If you omit this parameter, the default of AUTOMATIC is used, which means
   * that the Lambda functions and layers will be deleted when the canary is deleted. If the value
   * of this parameter is OFF, then the value of the DeleteLambda parameter of the DeleteCanary
   * operation determines whether the Lambda functions and layers will be deleted.
   */
  provisionedResourceCleanup?: ProvisionedResourceCleanupCanaryDryRunStartRequest;
  /**
   * A structure that specifies the browser type to use for a canary run. CloudWatch Synthetics
   * supports running canaries on both CHROME and FIREFOX browsers. If not specified, browserConfigs
   * defaults to Chrome.
   */
  browserConfigs?: BrowserConfig[];
  /**
   * A list of visual reference configurations for the canary, one for each browser type that the
   * canary is configured to run on. Visual references are used for visual monitoring comparisons.
   * syn-nodejs-puppeteer-11.0 and above, and syn-nodejs-playwright-3.0 and above, only supports
   * visualReferences. visualReference field is not supported. Versions older than
   * syn-nodejs-puppeteer-11.0 supports both visualReference and visualReferences for backward
   * compatibility. It is recommended to use visualReferences for consistency and future
   * compatibility.
   */
  visualReferences?: VisualReferenceInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryDryRunStartRequestSchema: Schema<CanaryDryRunStartRequest> =
  s.object<CanaryDryRunStartRequest>(
    {
      code: s.optional(s.lazy(() => canaryCodeInputSchema)),
      runtimeVersion: s.optional(s.string()),
      runConfig: s.optional(s.lazy(() => canaryRunConfigInputSchema)),
      vpcConfig: s.optional(s.lazy(() => vpcConfigInputSchema)),
      executionRoleArn: s.optional(s.string()),
      successRetentionPeriodInDays: s.optional(s.int()),
      failureRetentionPeriodInDays: s.optional(s.int()),
      visualReference: s.optional(s.lazy(() => visualReferenceInputSchema)),
      artifactS3Location: s.optional(s.string()),
      artifactConfig: s.optional(s.lazy(() => artifactConfigInputSchema)),
      provisionedResourceCleanup: s.optional(
        s.lazy(() => provisionedResourceCleanupCanaryDryRunStartRequestSchema),
      ),
      browserConfigs: s.optional(s.array(s.lazy(() => browserConfigSchema))),
      visualReferences: s.optional(s.array(s.lazy(() => visualReferenceInputSchema))),
      _keysMap: {
        code: "Code",
        runtimeVersion: "RuntimeVersion",
        runConfig: "RunConfig",
        vpcConfig: "VpcConfig",
        executionRoleArn: "ExecutionRoleArn",
        successRetentionPeriodInDays: "SuccessRetentionPeriodInDays",
        failureRetentionPeriodInDays: "FailureRetentionPeriodInDays",
        visualReference: "VisualReference",
        artifactS3Location: "ArtifactS3Location",
        artifactConfig: "ArtifactConfig",
        provisionedResourceCleanup: "ProvisionedResourceCleanup",
        browserConfigs: "BrowserConfigs",
        visualReferences: "VisualReferences",
      },
    },
    { additionalProperties: s.json() },
  );
