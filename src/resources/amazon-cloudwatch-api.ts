import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  applicationSignalsListTagsForResourceResponseSchema,
  type ApplicationSignalsListTagsForResourceResponse,
} from "../models/application-signals-list-tags-for-resource-response.js";
import {
  applicationSignalsResourceNotFoundExceptionSchema,
  type ApplicationSignalsResourceNotFoundException,
} from "../models/application-signals-resource-not-found-exception.js";
import {
  applicationSignalsServiceQuotaExceededExceptionSchema,
  type ApplicationSignalsServiceQuotaExceededException,
} from "../models/application-signals-service-quota-exceeded-exception.js";
import {
  applicationSignalsThrottlingExceptionSchema,
  type ApplicationSignalsThrottlingException,
} from "../models/application-signals-throttling-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  oamResourceNotFoundExceptionSchema,
  type OamResourceNotFoundException,
} from "../models/oam-resource-not-found-exception.js";
import {
  syntheticsListTagsForResourceResponseSchema,
  type SyntheticsListTagsForResourceResponse,
} from "../models/synthetics-list-tags-for-resource-response.js";
import { tagResourceRequestSchema, type TagResourceRequest } from "../models/tag-resource-request.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { tooManyTagsExceptionSchema, type TooManyTagsException } from "../models/too-many-tags-exception.js";
import { untagResourceRequestSchema, type UntagResourceRequest } from "../models/untag-resource-request.js";
import {
  xAmzTargetAmazonCloudWatchAmazonCloudwatchApiApiSchema,
  type XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi,
} from "../models/xamz-target-amazon-cloud-watch-amazon-cloudwatch-api-api.js";
import {
  xAmzTargetDescribeAlarmContributorsSchema,
  type XAmzTargetDescribeAlarmContributors,
} from "../models/xamz-target-describe-alarm-contributors.js";
import {
  xAmzTargetDescribeAlarmHistorySchema,
  type XAmzTargetDescribeAlarmHistory,
} from "../models/xamz-target-describe-alarm-history.js";
import {
  xAmzTargetDisableAlarmActionsSchema,
  type XAmzTargetDisableAlarmActions,
} from "../models/xamz-target-disable-alarm-actions.js";
import {
  xAmzTargetDisassociateDatasetKmsKeySchema,
  type XAmzTargetDisassociateDatasetKmsKey,
} from "../models/xamz-target-disassociate-dataset-kms-key.js";
import {
  xAmzTargetEnableAlarmActionsSchema,
  type XAmzTargetEnableAlarmActions,
} from "../models/xamz-target-enable-alarm-actions.js";
import { xAmzTargetGetDatasetSchema, type XAmzTargetGetDataset } from "../models/xamz-target-get-dataset.js";
import {
  xAmzTargetGetInsightRuleReportSchema,
  type XAmzTargetGetInsightRuleReport,
} from "../models/xamz-target-get-insight-rule-report.js";
import {
  xAmzTargetGetMetricDataSchema,
  type XAmzTargetGetMetricData,
} from "../models/xamz-target-get-metric-data.js";
import {
  xAmzTargetGetMetricStatisticsSchema,
  type XAmzTargetGetMetricStatistics,
} from "../models/xamz-target-get-metric-statistics.js";
import {
  xAmzTargetGetMetricWidgetImageSchema,
  type XAmzTargetGetMetricWidgetImage,
} from "../models/xamz-target-get-metric-widget-image.js";
import {
  xAmzTargetListManagedInsightRulesSchema,
  type XAmzTargetListManagedInsightRules,
} from "../models/xamz-target-list-managed-insight-rules.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetPutCompositeAlarmSchema,
  type XAmzTargetPutCompositeAlarm,
} from "../models/xamz-target-put-composite-alarm.js";
import {
  xAmzTargetPutLogAlarmSchema,
  type XAmzTargetPutLogAlarm,
} from "../models/xamz-target-put-log-alarm.js";
import {
  xAmzTargetPutManagedInsightRulesSchema,
  type XAmzTargetPutManagedInsightRules,
} from "../models/xamz-target-put-managed-insight-rules.js";
import {
  xAmzTargetPutMetricAlarmSchema,
  type XAmzTargetPutMetricAlarm,
} from "../models/xamz-target-put-metric-alarm.js";
import {
  xAmzTargetPutMetricDataSchema,
  type XAmzTargetPutMetricData,
} from "../models/xamz-target-put-metric-data.js";
import {
  xAmzTargetSetAlarmStateSchema,
  type XAmzTargetSetAlarmState,
} from "../models/xamz-target-set-alarm-state.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class AmazonCloudwatchApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Dataset Kms Key
   *
   * @remarks
   * Associates an Amazon Web Services Key Management Service (Amazon Web Services KMS) customer
   * managed key with the specified dataset. After this operation completes, all data published to
   * the dataset is encrypted at rest using the specified KMS key. Callers must have kms:Decrypt
   * permission on the key to read the encrypted data. Only the default dataset is supported. The
   * default dataset is implicit for every account in every Region — you do not need to create it
   * before calling this operation. You can call AssociateDatasetKmsKey on a dataset that is already
   * associated with a KMS key to replace the existing key with a different one. The caller must
   * have kms:Decrypt permission on both the current key and the new key. If the currently
   * associated key has been deleted, is scheduled for deletion, is pending import, is unavailable,
   * or has been disabled, Amazon CloudWatch does not require kms:Decrypt permission on the current
   * key and the rotation proceeds. If the key was only disabled, consider re-enabling it instead of
   * rotating, because re-enabling allows Amazon CloudWatch to resume decrypting your existing
   * metric data encrypted with that key. The KMS key that you specify must meet all of the
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.AssociateDatasetKmsKeyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateDatasetKmsKey(
    request: AmazonCloudwatchApi.AssociateDatasetKmsKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.AssociateDatasetKmsKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#AssociateDatasetKmsKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchAmazonCloudwatchApiApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.AssociateDatasetKmsKeyError,
      },
      options,
    );
  }

  /**
   * Describe Alarm Contributors
   *
   * @remarks
   * Returns the information of the current alarm contributors that are in ALARM state. This
   * operation returns details about the individual time series that contribute to the alarm's
   * state.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.DescribeAlarmContributorsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAlarmContributors(
    request: AmazonCloudwatchApi.DescribeAlarmContributorsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.DescribeAlarmContributorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DescribeAlarmContributors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAlarmContributorsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.DescribeAlarmContributorsError,
      },
      options,
    );
  }

  /**
   * Describe Alarm History
   *
   * @remarks
   * Retrieves the history for the specified alarm. You can filter the results by date range or item
   * type. If an alarm name is not specified, the histories for either all metric alarms or all
   * composite alarms are returned. CloudWatch retains the history of an alarm even if you delete
   * the alarm. To use this operation and return information about a composite alarm, you must be
   * signed on with the cloudwatch:DescribeAlarmHistory permission that is scoped to *. You can't
   * return information about composite alarms if your cloudwatch:DescribeAlarmHistory permission
   * has a narrower scope.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.DescribeAlarmHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAlarmHistory(
    request: AmazonCloudwatchApi.DescribeAlarmHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.DescribeAlarmHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DescribeAlarmHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeAlarmHistorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.DescribeAlarmHistoryError,
      },
      options,
    );
  }

  /**
   * Disable Alarm Actions
   *
   * @remarks
   * Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm
   * actions do not execute when the alarm state changes.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableAlarmActions(
    request: AmazonCloudwatchApi.DisableAlarmActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DisableAlarmActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableAlarmActionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Disassociate Dataset Kms Key
   *
   * @remarks
   * Removes the customer managed Amazon Web Services Key Management Service (Amazon Web Services
   * KMS) key association from the specified dataset. After this operation completes, data that you
   * publish to the dataset is encrypted at rest using an Amazon Web Services owned key managed by
   * Amazon CloudWatch. Only the default dataset is supported. To call this operation, the dataset
   * must currently have a customer managed KMS key associated with it. If the dataset has no
   * associated KMS key, the operation fails with ResourceNotFoundException. Amazon CloudWatch
   * performs a dry-run kms:Decrypt call on the currently associated key as part of this operation.
   * The caller must have kms:Decrypt permission on the currently associated key. If the key is
   * accessible but the caller lacks kms:Decrypt permission, the operation fails with
   * AccessDeniedException. If the currently associated key has been deleted, is scheduled for
   * deletion, is pending import, is unavailable, or has been disabled, Amazon CloudWatch does not
   * require kms:Decrypt permission on that key and the disassociation proceeds. If the key was only
   * disabled, consider re-enabling it instead of disassociating, because re-enabling allows Amazon
   * Clo
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.DisassociateDatasetKmsKeyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateDatasetKmsKey(
    request: AmazonCloudwatchApi.DisassociateDatasetKmsKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.DisassociateDatasetKmsKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DisassociateDatasetKmsKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateDatasetKmsKeySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.DisassociateDatasetKmsKeyError,
      },
      options,
    );
  }

  /**
   * Enable Alarm Actions
   *
   * @remarks
   * Enables the actions for the specified alarms.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableAlarmActions(
    request: AmazonCloudwatchApi.EnableAlarmActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#EnableAlarmActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableAlarmActionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Dataset
   *
   * @remarks
   * Returns information about the specified dataset. This includes its identifier, Amazon Resource
   * Name (ARN), and any customer managed Amazon Web Services Key Management Service (Amazon Web
   * Services KMS) key that is currently associated with it. Only the default dataset is supported.
   * The default dataset is implicit for every account in every Region — you can call GetDataset for
   * it without first creating it. If no customer managed KMS key has been associated with the
   * dataset, the response omits the KmsKeyArn field, indicating that data is encrypted at rest
   * using an Amazon Web Services owned key managed by Amazon CloudWatch. To associate a customer
   * managed KMS key with a dataset, use AssociateDatasetKmsKey. To remove the association, use
   * DisassociateDatasetKmsKey.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.GetDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDataset(
    request: AmazonCloudwatchApi.GetDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.GetDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetDataset"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDatasetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.GetDatasetError,
      },
      options,
    );
  }

  /**
   * Get Insight Rule Report
   *
   * @remarks
   * This operation returns the time series data collected by a Contributor Insights rule. The data
   * includes the identity and number of contributors to the log group. You can also optionally
   * return one or more statistics about each data point in the time series. These statistics can
   * include the following: UniqueContributors -- the number of unique contributors for each data
   * point. MaxContributorValue -- the value of the top contributor for each data point. The
   * identity of the contributor might change for each data point in the graph. If this rule
   * aggregates by COUNT, the top contributor for each data point is the contributor with the most
   * occurrences in that period. If the rule aggregates by SUM, the top contributor is the
   * contributor with the highest sum in the log field specified by the rule's Value, during that
   * period. SampleCount -- the number of data points matched by the rule. Sum -- the sum of the
   * values from all contributors during the time period represented by that data point. Minimum --
   * the minimum value from a single observation during the time period represented by that data
   * point. Maximum -- the maximum value from a single observation during the time period
   * represented by
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.GetInsightRuleReportError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInsightRuleReport(
    request: AmazonCloudwatchApi.GetInsightRuleReportRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.GetInsightRuleReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetInsightRuleReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInsightRuleReportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.GetInsightRuleReportError,
      },
      options,
    );
  }

  /**
   * Get Metric Data
   *
   * @remarks
   * You can use the GetMetricData API to retrieve CloudWatch metric values. The operation can also
   * include a CloudWatch Metrics Insights query, and one or more metric math functions. A
   * GetMetricData operation that does not include a query can retrieve as many as 500 different
   * metrics in a single request, with a total of as many as 100,800 data points. You can also
   * optionally perform metric math expressions on the values of the returned statistics, to create
   * new time series that represent new insights into your data. For example, using Lambda metrics,
   * you could divide the Errors metric by the Invocations metric to get an error rate time series.
   * For more information about metric math expressions, see Metric Math Syntax and Functions in the
   * Amazon CloudWatch User Guide. If you include a Metrics Insights query, each GetMetricData
   * operation can include only one query. But the same GetMetricData operation can also retrieve
   * other metrics. Metrics Insights queries can query the most recent two weeks of metric data. For
   * alarm condition evaluations, Metrics Insights queries can query only the most recent three
   * hours of metric data. For more information about Metrics Insights, see Query your metr
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.GetMetricDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMetricData(
    request: AmazonCloudwatchApi.GetMetricDataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.GetMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetMetricDataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.GetMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Metric Statistics
   *
   * @remarks
   * Gets statistics for the specified metric. The maximum number of data points returned from a
   * single call is 1,440. If you request more than 1,440 data points, CloudWatch returns an error.
   * To reduce the number of data points, you can narrow the specified time range and make multiple
   * requests across adjacent time ranges, or you can increase the specified period. Data points are
   * not returned in chronological order. CloudWatch aggregates data points based on the length of
   * the period that you specify. For example, if you request statistics with a one-hour period,
   * CloudWatch aggregates all data points with time stamps that fall within each one-hour period.
   * Therefore, the number of values aggregated by CloudWatch is larger than the number of data
   * points returned. CloudWatch needs raw data points to calculate percentile statistics. If you
   * publish data using a statistic set instead, you can only retrieve percentile statistics for
   * this data if one of the following conditions is true: The SampleCount value of the statistic
   * set is 1. The Min and the Max values of the statistic set are equal. Percentile statistics are
   * not available for metrics when any of the metric values are negative numbers.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.GetMetricStatisticsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMetricStatistics(
    request: AmazonCloudwatchApi.GetMetricStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.GetMetricStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetMetricStatistics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetMetricStatisticsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.GetMetricStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Metric Widget Image
   *
   * @remarks
   * You can use the GetMetricWidgetImage API to retrieve a snapshot graph of one or more Amazon
   * CloudWatch metrics as a bitmap image. You can then embed this image into your services and
   * products, such as wiki pages, reports, and documents. You could also retrieve images regularly,
   * such as every minute, and create your own custom live dashboard. GetMetricWidgetImage is not
   * available in the Amazon Web Services GovCloud (US) Regions. In those Regions, calls to this
   * operation fail. For the list of Amazon CloudWatch features that are not available in Amazon Web
   * Services GovCloud (US), see Amazon CloudWatch in Amazon Web Services GovCloud (US). The graph
   * you retrieve can include all CloudWatch metric graph features, including metric math and
   * horizontal and vertical annotations. There is a limit of 20 transactions per second for this
   * API. Each GetMetricWidgetImage action has the following limits: As many as 100 metrics in the
   * graph. Up to 100 KB uncompressed payload.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMetricWidgetImage(
    request: AmazonCloudwatchApi.GetMetricWidgetImageRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetMetricWidgetImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetMetricWidgetImageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Managed Insight Rules
   *
   * @remarks
   * Returns a list that contains the number of managed Contributor Insights rules in your account.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.ListManagedInsightRulesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listManagedInsightRules(
    request: AmazonCloudwatchApi.ListManagedInsightRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.ListManagedInsightRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#ListManagedInsightRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListManagedInsightRulesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.ListManagedInsightRulesError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Displays the tags associated with a CloudWatch resource. Currently, alarms, dashboards, metric
   * streams and Contributor Insights rules support tagging.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.ListTagsForResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: AmazonCloudwatchApi.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Displays the tags associated with a CloudWatch resource. Tags can be assigned to service level
   * objectives.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.ListTagsForResource1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource1(
    request: AmazonCloudwatchApi.ListTagsForResource1Request,
    options?: RequestOptions,
  ): ApiPromise<
    ApplicationSignalsListTagsForResourceResponse,
    AmazonCloudwatchApi.ListTagsForResource1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: applicationSignalsListTagsForResourceResponseSchema },
        errorFactory: AmazonCloudwatchApi.ListTagsForResource1Error,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Displays the tags associated with a canary or group.
   *
   * @returns Success
   *
   * @throws {@link
   * AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApi(
    request: AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    SyntheticsListTagsForResourceResponse,
    AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: syntheticsListTagsForResourceResponseSchema },
        errorFactory: AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError,
      },
      options,
    );
  }

  /**
   * Put Composite Alarm
   *
   * @remarks
   * Creates or updates a composite alarm. When you create a composite alarm, you specify a rule
   * expression for the alarm that takes into account the alarm states of other alarms that you have
   * created. The composite alarm goes into ALARM state only if all conditions of the rule are met.
   * The alarms specified in a composite alarm's rule expression can include metric alarms and other
   * composite alarms. The rule expression of a composite alarm can include as many as 100
   * underlying alarms. Any single alarm can be included in the rule expressions of as many as 150
   * composite alarms. Using composite alarms can reduce alarm noise. You can create multiple metric
   * alarms, and also create a composite alarm and set up alerts only for the composite alarm. For
   * example, you could create a composite alarm that goes into ALARM state only when more than one
   * of the underlying metric alarms are in ALARM state. Composite alarms can take the following
   * actions: Notify Amazon SNS topics. Invoke Lambda functions. Create OpsItems in Systems Manager
   * Ops Center. Create incidents in Systems Manager Incident Manager. It is possible to create a
   * loop or cycle of composite alarms, where composite alarm A depends on compos
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.PutCompositeAlarmError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putCompositeAlarm(
    request: AmazonCloudwatchApi.PutCompositeAlarmRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.PutCompositeAlarmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutCompositeAlarm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutCompositeAlarmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.PutCompositeAlarmError,
      },
      options,
    );
  }

  /**
   * Put Log Alarm
   *
   * @remarks
   * Creates or updates a log alarm. A log alarm evaluates the results of a CloudWatch Logs
   * scheduled query against the configured threshold and comparison operator to determine its
   * state. When you create a log alarm, the operation creates a service-managed CloudWatch Logs
   * scheduled query that runs the query string you provide on the schedule you configure. Each
   * scheduled query execution returns one or more aggregated values determined by the
   * AggregationExpression, and each aggregated value is compared against the alarm Threshold to
   * determine the alarm state. The alarm uses M-out-of-N evaluation: if QueryResultsToAlarm out of
   * the most recent QueryResultsToEvaluate query results breach the threshold, the alarm
   * transitions to ALARM. Log alarms support the alarm states (OK, ALARM, INSUFFICIENT_DATA).
   * Configure transition actions using OKActions, AlarmActions, and InsufficientDataActions. If you
   * call this operation with the name of an existing log alarm, the operation replaces the previous
   * configuration of that alarm. Permissions To create or update a log alarm, you must have the
   * cloudwatch:PutLogAlarm permission. The IAM role specified in ScheduledQueryRoleARN must grant
   * the CloudWatch Ala
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.PutLogAlarmError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putLogAlarm(
    request: AmazonCloudwatchApi.PutLogAlarmRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.PutLogAlarmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutLogAlarm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutLogAlarmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.PutLogAlarmError,
      },
      options,
    );
  }

  /**
   * Put Managed Insight Rules
   *
   * @remarks
   * Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When
   * you enable a managed rule, you create a Contributor Insights rule that collects data from
   * Amazon Web Services services. You cannot edit these rules with PutInsightRule. The rules can be
   * enabled, disabled, and deleted using EnableInsightRules, DisableInsightRules, and
   * DeleteInsightRules. If a previously created managed rule is currently disabled, a subsequent
   * call to this API will re-enable it. Use ListManagedInsightRules to describe all available
   * rules.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.PutManagedInsightRulesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putManagedInsightRules(
    request: AmazonCloudwatchApi.PutManagedInsightRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.PutManagedInsightRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutManagedInsightRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutManagedInsightRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.PutManagedInsightRulesError,
      },
      options,
    );
  }

  /**
   * Put Metric Alarm
   *
   * @remarks
   * Creates or updates an alarm and associates it with the specified metric, metric math
   * expression, anomaly detection model, Metrics Insights query, or PromQL query. For more
   * information about using a Metrics Insights query for an alarm, see Create alarms on Metrics
   * Insights queries. Alarms based on anomaly detection models cannot have Auto Scaling actions.
   * When this operation creates an alarm, the alarm state is immediately set to INSUFFICIENT_DATA.
   * For PromQL alarms, the alarm state is instead immediately set to OK. The alarm is then
   * evaluated and its state is set appropriately. Any actions associated with the new state are
   * then executed. When you update an existing alarm, its state is left unchanged, but the update
   * completely overwrites the previous configuration of the alarm. If you are an IAM user, you must
   * have Amazon EC2 permissions for some alarm operations: The iam:CreateServiceLinkedRole
   * permission for all alarms with EC2 actions The iam:CreateServiceLinkedRole permissions to
   * create an alarm with Systems Manager OpsItem or response plan actions. The first time you
   * create an alarm in the Amazon Web Services Management Console, the CLI, or by using the
   * PutMetricAlarm API, Clou
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.PutMetricAlarm2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putMetricAlarm2(
    request: AmazonCloudwatchApi.PutMetricAlarm2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.PutMetricAlarm2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutMetricAlarm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutMetricAlarmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.PutMetricAlarm2Error,
      },
      options,
    );
  }

  /**
   * Put Metric Data
   *
   * @remarks
   * Publishes metric data to Amazon CloudWatch. CloudWatch associates the data with the specified
   * metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch
   * creates a metric, it can take up to fifteen minutes for the metric to appear in calls to
   * ListMetrics. You can publish metrics with associated entity data (so that related telemetry can
   * be found and viewed together), or publish metric data by itself. To send entity data with your
   * metrics, use the EntityMetricData parameter. To send metrics without entity data, use the
   * MetricData parameter. The EntityMetricData structure includes MetricData structures for the
   * metric data. You can publish either individual values in the Value field, or arrays of values
   * and the number of times each value occurred during the period by using the Values and Counts
   * fields in the MetricData structure. Using the Values and Counts method enables you to publish
   * up to 150 values per metric with one PutMetricData request, and supports retrieving percentile
   * statistics on this data. Each PutMetricData request is limited to 1 MB in size for HTTP POST
   * requests. You can send a payload compressed by gzip. Each request is also limite
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.PutMetricDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putMetricData(
    request: AmazonCloudwatchApi.PutMetricDataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.PutMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutMetricDataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.PutMetricDataError,
      },
      options,
    );
  }

  /**
   * Set Alarm State
   *
   * @remarks
   * Temporarily sets the state of an alarm for testing purposes. When the updated state differs
   * from the previous value, the action configured for the appropriate state is invoked. For
   * example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered,
   * temporarily changing the alarm state to ALARM sends an SNS message. Metric alarms returns to
   * their actual state quickly, often within seconds. Because the metric alarm state change happens
   * quickly, it is typically only visible in the alarm's History tab in the Amazon CloudWatch
   * console or through DescribeAlarmHistory. If you use SetAlarmState on a composite alarm, the
   * composite alarm is not guaranteed to return to its actual state. It returns to its actual state
   * only once any of its children alarms change state. It is also reevaluated if you update its
   * configuration. If an alarm triggers EC2 Auto Scaling policies or application Auto Scaling
   * policies, you must include information in the StateReasonData parameter to enable the policy to
   * take the correct action.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.SetAlarmStateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setAlarmState(
    request: AmazonCloudwatchApi.SetAlarmStateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.SetAlarmStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#SetAlarmState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetAlarmStateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.SetAlarmStateError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns one or more tags (key-value pairs) to the specified CloudWatch resource. Currently, the
   * only CloudWatch resources that can be tagged are alarms, dashboards, metric streams and
   * Contributor Insights rules. Tags can help you organize and categorize your resources. You can
   * also use them to scope user permissions by granting a user permission to access or change only
   * resources with certain tag values. Tags don't have any semantic meaning to Amazon Web Services
   * and are interpreted strictly as strings of characters. You can use the TagResource action with
   * an alarm that already has tags. If you specify a new tag key for the alarm, this tag is
   * appended to the list of tags associated with the alarm. If you specify a tag key that is
   * already associated with the alarm, the new tag value that you specify replaces the previous
   * value for that tag. You can associate as many as 50 tags with a CloudWatch resource.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.TagResourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: AmazonCloudwatchApi.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.TagResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns one or more tags (key-value pairs) to the specified resource. Both sinks and links can
   * be tagged. Tags can help you organize and categorize your resources. You can also use them to
   * scope user permissions by granting a user permission to access or change only resources with
   * certain tag values. Tags don't have any semantic meaning to Amazon Web Services and are
   * interpreted strictly as strings of characters. You can use the TagResource action with a
   * resource that already has tags. If you specify a new tag key for the alarm, this tag is
   * appended to the list of tags associated with the alarm. If you specify a tag key that is
   * already associated with the alarm, the new tag value that you specify replaces the previous
   * value for that tag. You can associate as many as 50 tags with a resource. Unlike tagging
   * permissions in other Amazon Web Services services, to tag or untag links and sinks you must
   * have the oam:ResourceTag permission. The iam:ResourceTag permission does not allow you to tag
   * and untag links and sinks.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.TagResource1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource1(
    request: AmazonCloudwatchApi.TagResource1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AmazonCloudwatchApi.TagResource1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.tertiary("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AmazonCloudwatchApi.TagResource1Error,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns one or more tags (key-value pairs) to the specified canary or group. Tags can help you
   * organize and categorize your resources. You can also use them to scope user permissions, by
   * granting a user permission to access or change only resources with certain tag values. Tags
   * don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings
   * of characters. You can use the TagResource action with a resource that already has tags. If you
   * specify a new tag key for the resource, this tag is appended to the list of tags associated
   * with the resource. If you specify a tag key that is already associated with the resource, the
   * new tag value that you specify replaces the previous value for that tag. You can associate as
   * many as 50 tags with a canary or group.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResourceAmazonCloudWatchAmazonCloudwatchApiApi(
    request: AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns one or more tags (key-value pairs) to the specified CloudWatch resource, such as a
   * service level objective. Tags can help you organize and categorize your resources. You can also
   * use them to scope user permissions by granting a user permission to access or change only
   * resources with certain tag values. Tags don't have any semantic meaning to Amazon Web Services
   * and are interpreted strictly as strings of characters. You can use the TagResource action with
   * an alarm that already has tags. If you specify a new tag key for the alarm, this tag is
   * appended to the list of tags associated with the alarm. If you specify a tag key that is
   * already associated with the alarm, the new tag value that you specify replaces the previous
   * value for that tag. You can associate as many as 50 tags with a CloudWatch resource.
   *
   * @returns Success
   *
   * @throws {@link
   * AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzs(
    request: AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/tag-resource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagResourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from the specified resource. Currently, alarms, dashboards, metric
   * streams and Contributor Insights rules support tagging.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.UntagResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: AmazonCloudwatchApi.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCloudwatchApi.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCloudwatchApi.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from the specified resource.
   *
   * @returns Success
   *
   * @throws {@link AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResourceAmazonCloudWatchAmazonCloudwatchApiApi(
    request: AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from the specified resource.
   *
   * @returns Success
   *
   * @throws {@link
   * AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResourceAmazonCloudWatchAmazonCloudwatchApiApiPost(
    request: AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/untag-resource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => untagResourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError,
      },
      options,
    );
  }
}

export namespace AmazonCloudwatchApi {
  export type AssociateDatasetKmsKeyRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi;
  };

  export class AssociateDatasetKmsKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateDatasetKmsKeyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAlarmContributorsRequest = {
    xAmzTarget: XAmzTargetDescribeAlarmContributors;
  };

  export class DescribeAlarmContributorsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAlarmContributorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAlarmHistoryRequest = {
    xAmzTarget: XAmzTargetDescribeAlarmHistory;
  };

  export class DescribeAlarmHistoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAlarmHistoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisableAlarmActionsRequest = {
    xAmzTarget: XAmzTargetDisableAlarmActions;
  };

  export type DisassociateDatasetKmsKeyRequest = {
    xAmzTarget: XAmzTargetDisassociateDatasetKmsKey;
  };

  export class DisassociateDatasetKmsKeyError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateDatasetKmsKeyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type EnableAlarmActionsRequest = {
    xAmzTarget: XAmzTargetEnableAlarmActions;
  };

  export type GetDatasetRequest = {
    xAmzTarget: XAmzTargetGetDataset;
  };

  export class GetDatasetError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDatasetError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetInsightRuleReportRequest = {
    xAmzTarget: XAmzTargetGetInsightRuleReport;
  };

  export class GetInsightRuleReportError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetInsightRuleReportError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetMetricDataRequest = {
    xAmzTarget: XAmzTargetGetMetricData;
  };

  export class GetMetricDataError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricDataError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetMetricStatisticsRequest = {
    xAmzTarget: XAmzTargetGetMetricStatistics;
  };

  export class GetMetricStatisticsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricStatisticsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetMetricWidgetImageRequest = {
    xAmzTarget: XAmzTargetGetMetricWidgetImage;
  };

  export type ListManagedInsightRulesRequest = {
    xAmzTarget: XAmzTargetListManagedInsightRules;
  };

  export class ListManagedInsightRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListManagedInsightRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequest = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResource1Request = {
    /**
     * The Amazon Resource Name (ARN) of the CloudWatch resource that you want to view tags for. The
     * ARN format of an Application Signals SLO is arn:aws:cloudwatch:Region:account-id:slo:slo-name
     * For more information about ARN format, see Resource Types Defined by Amazon CloudWatch in the
     * Amazon Web Services General Reference.
     */
    resourceArn: string;
  };

  export class ListTagsForResource1Error extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource1Error> = [
      {
        on: 404,
        kind: "applicationSignalsResourceNotFoundException",
        decode: { kind: "json", schema: applicationSignalsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
    ];
  }

  export type ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest = {
    /**
     * The ARN of the canary or group that you want to view tags for. The ARN format of a canary is
     * arn:aws:synthetics:Region:account-id:canary:canary-name . The ARN format of a group is
     * arn:aws:synthetics:Region:account-id:group:group-name
     */
    resourceArn: string;
  };

  export class ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type PutCompositeAlarmRequest = {
    xAmzTarget: XAmzTargetPutCompositeAlarm;
  };

  export class PutCompositeAlarmError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutCompositeAlarmError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutLogAlarmRequest = {
    xAmzTarget: XAmzTargetPutLogAlarm;
  };

  export class PutLogAlarmError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutLogAlarmError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type PutManagedInsightRulesRequest = {
    xAmzTarget: XAmzTargetPutManagedInsightRules;
  };

  export class PutManagedInsightRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutManagedInsightRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutMetricAlarm2Request = {
    xAmzTarget: XAmzTargetPutMetricAlarm;
  };

  export class PutMetricAlarm2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutMetricAlarm2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutMetricDataRequest = {
    xAmzTarget: XAmzTargetPutMetricData;
  };

  export class PutMetricDataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutMetricDataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetAlarmStateRequest = {
    xAmzTarget: XAmzTargetSetAlarmState;
  };

  export class SetAlarmStateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetAlarmStateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error429", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type TagResource1Request = {
    /**
     * The ARN of the resource that you're adding tags to. The ARN format of a sink is
     * arn:aws:oam:Region:account-id:sink/sink-id The ARN format of a link is
     * arn:aws:oam:Region:account-id:link/link-id For more information about ARN format, see
     * CloudWatch Logs resources and operations.
     */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResource1Error extends ApiError {
    declare readonly payload:
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Declared<"tooManyTagsException", TooManyTagsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource1Error> = [
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "tooManyTagsException", decode: { kind: "json", schema: tooManyTagsExceptionSchema } },
    ];
  }

  export type TagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest = {
    /**
     * The ARN of the canary or group that you're adding tags to. The ARN format of a canary is
     * arn:aws:synthetics:Region:account-id:canary:canary-name . The ARN format of a group is
     * arn:aws:synthetics:Region:account-id:group:group-name
     */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsRequest = {
    body?: TagResourceRequest;
  };

  export class TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<
          "applicationSignalsServiceQuotaExceededException",
          ApplicationSignalsServiceQuotaExceededException
        >
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError> =
      [
        {
          on: 404,
          kind: "applicationSignalsResourceNotFoundException",
          decode: { kind: "json", schema: applicationSignalsResourceNotFoundExceptionSchema },
        },
        {
          on: 402,
          kind: "applicationSignalsServiceQuotaExceededException",
          decode: { kind: "json", schema: applicationSignalsServiceQuotaExceededExceptionSchema },
        },
        {
          on: 429,
          kind: "applicationSignalsThrottlingException",
          decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
        },
      ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error429", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest = {
    /**
     * The ARN of the canary or group that you're removing tags from. The ARN format of a canary is
     * arn:aws:synthetics:Region:account-id:canary:canary-name . The ARN format of a group is
     * arn:aws:synthetics:Region:account-id:group:group-name
     */
    resourceArn: string;
    /** The list of tag keys to remove from the resource. */
    tagKeys: string[];
  };

  export class UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostRequest = {
    body?: UntagResourceRequest;
  };

  export class UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError> = [
      {
        on: 404,
        kind: "applicationSignalsResourceNotFoundException",
        decode: { kind: "json", schema: applicationSignalsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
    ];
  }
}
