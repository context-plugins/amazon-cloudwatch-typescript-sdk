import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  batchCreateRumMetricDefinitionsResponseSchema,
  type BatchCreateRumMetricDefinitionsResponse,
} from "../models/batch-create-rum-metric-definitions-response.js";
import {
  batchDeleteRumMetricDefinitionsResponseSchema,
  type BatchDeleteRumMetricDefinitionsResponse,
} from "../models/batch-delete-rum-metric-definitions-response.js";
import {
  batchGetRumMetricDefinitionsResponseSchema,
  type BatchGetRumMetricDefinitionsResponse,
} from "../models/batch-get-rum-metric-definitions-response.js";
import {
  rumAccessDeniedExceptionSchema,
  type RumAccessDeniedException,
} from "../models/rum-access-denied-exception.js";
import { rumConflictExceptionSchema, type RumConflictException } from "../models/rum-conflict-exception.js";
import {
  rumInternalServerExceptionSchema,
  type RumInternalServerException,
} from "../models/rum-internal-server-exception.js";
import {
  rumResourceNotFoundExceptionSchema,
  type RumResourceNotFoundException,
} from "../models/rum-resource-not-found-exception.js";
import {
  rumServiceQuotaExceededExceptionSchema,
  type RumServiceQuotaExceededException,
} from "../models/rum-service-quota-exceeded-exception.js";
import {
  rumValidationExceptionSchema,
  type RumValidationException,
} from "../models/rum-validation-exception.js";
import {
  rummetricsMetricsRequestUpdateRumMetricDefinitionSchema,
  type RummetricsMetricsRequestUpdateRumMetricDefinition,
} from "../models/rummetrics-metrics-request-update-rum-metric-definition.js";
import {
  rummetricsMetricsRequestSchema,
  type RummetricsMetricsRequest,
} from "../models/rummetrics-metrics-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  xAmzTargetAmazonCloudWatchMetricsApiSchema,
  type XAmzTargetAmazonCloudWatchMetricsApi,
} from "../models/xamz-target-amazon-cloud-watch-metrics-api.js";
import {
  xAmzTargetGetMetricDataSchema,
  type XAmzTargetGetMetricData,
} from "../models/xamz-target-get-metric-data.js";
import {
  xAmzTargetGetMetricStatisticsSchema,
  type XAmzTargetGetMetricStatistics,
} from "../models/xamz-target-get-metric-statistics.js";
import {
  xAmzTargetPutMetricDataSchema,
  type XAmzTargetPutMetricData,
} from "../models/xamz-target-put-metric-data.js";
import type { Servers } from "../servers.js";

export class Metrics {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Create Rum Metric Definitions
   *
   * @remarks
   * Specifies the extended metrics and custom metrics that you want a CloudWatch RUM app monitor to
   * send to a destination. Valid destinations include CloudWatch and Evidently. By default, RUM app
   * monitors send some metrics to CloudWatch. These default metrics are listed in CloudWatch
   * metrics that you can collect with CloudWatch RUM. In addition to these default metrics, you can
   * choose to send extended metrics, custom metrics, or both. Extended metrics let you send metrics
   * with additional dimensions that aren't included in the default metrics. You can also send
   * extended metrics to both Evidently and CloudWatch. The valid dimension names for the additional
   * dimensions for extended metrics are BrowserName, CountryCode, DeviceType, FileType, OSName, and
   * PageId. For more information, see Extended metrics that you can send to CloudWatch and
   * CloudWatch Evidently. Custom metrics are metrics that you define. You can send custom metrics
   * to CloudWatch. CloudWatch Evidently, or both. With custom metrics, you can use any metric name
   * and namespace. To derive the metrics, you can use any custom events, built-in events, custom
   * attributes, or default attributes. You can't send custom metrics to the AWS/
   *
   * @returns Success
   *
   * @throws {@link Metrics.BatchCreateRumMetricDefinitionsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchCreateRumMetricDefinitions(
    request: Metrics.BatchCreateRumMetricDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchCreateRumMetricDefinitionsResponse, Metrics.BatchCreateRumMetricDefinitionsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi(
          "/rummetrics/{AppMonitorName}/metrics",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AppMonitorName", value: request.appMonitorName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => rummetricsMetricsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchCreateRumMetricDefinitionsResponseSchema },
        errorFactory: Metrics.BatchCreateRumMetricDefinitionsApiError,
      },
      options,
    );
  }

  /**
   * Batch Delete Rum Metric Definitions
   *
   * @remarks
   * Removes the specified metrics from being sent to an extended metrics destination. If some
   * metric definition IDs specified in a BatchDeleteRumMetricDefinitions operations are not valid,
   * those metric definitions fail and return errors, but all valid metric definition IDs in the
   * same operation are still deleted. The maximum number of metric definitions that you can specify
   * in one BatchDeleteRumMetricDefinitions operation is 200.
   *
   * @returns Success
   *
   * @throws {@link Metrics.BatchDeleteRumMetricDefinitionsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDeleteRumMetricDefinitions(
    request: Metrics.BatchDeleteRumMetricDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteRumMetricDefinitionsResponse, Metrics.BatchDeleteRumMetricDefinitionsApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi(
          "/rummetrics/{AppMonitorName}/metrics",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AppMonitorName", value: request.appMonitorName, schema: s.string() }],
        query: [
          { name: "destination", value: request.destination, schema: s.string() },
          { name: "metricDefinitionIds", value: request.metricDefinitionIds, schema: s.array(s.string()) },
          { name: "destinationArn", value: request.destinationArn, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchDeleteRumMetricDefinitionsResponseSchema },
        errorFactory: Metrics.BatchDeleteRumMetricDefinitionsApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Rum Metric Definitions
   *
   * @remarks
   * Retrieves the list of metrics and dimensions that a RUM app monitor is sending to a single
   * destination.
   *
   * @returns Success
   *
   * @throws {@link Metrics.BatchGetRumMetricDefinitionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetRumMetricDefinitions(
    request: Metrics.BatchGetRumMetricDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetRumMetricDefinitionsResponse, Metrics.BatchGetRumMetricDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi(
          "/rummetrics/{AppMonitorName}/metrics",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AppMonitorName", value: request.appMonitorName, schema: s.string() }],
        query: [
          { name: "destination", value: request.destination, schema: s.string() },
          { name: "destinationArn", value: request.destinationArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetRumMetricDefinitionsResponseSchema },
        errorFactory: Metrics.BatchGetRumMetricDefinitionsError,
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
   * @throws {@link Metrics.GetMetricData2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMetricData2(
    request: Metrics.GetMetricData2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Metrics.GetMetricData2Error> {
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
        errorFactory: Metrics.GetMetricData2Error,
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
   * @throws {@link Metrics.GetMetricStatistics2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMetricStatistics2(
    request: Metrics.GetMetricStatistics2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Metrics.GetMetricStatistics2Error> {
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
        errorFactory: Metrics.GetMetricStatistics2Error,
      },
      options,
    );
  }

  /**
   * List Metrics
   *
   * @remarks
   * List the specified metrics. You can use the returned metrics with GetMetricData or
   * GetMetricStatistics to get statistical data. Up to 500 results are returned for any one call.
   * To retrieve additional results, use the returned token with subsequent calls. After you create
   * a metric, allow up to 15 minutes for the metric to appear. To see metric statistics sooner, use
   * GetMetricData or GetMetricStatistics. If you are using CloudWatch cross-account observability,
   * you can use this operation in a monitoring account and view metrics from the linked source
   * accounts. For more information, see CloudWatch cross-account observability. ListMetrics doesn't
   * return information about metrics if those metrics haven't reported data in the past two weeks.
   * To retrieve those metrics, use GetMetricData or GetMetricStatistics.
   *
   * @returns Success
   *
   * @throws {@link Metrics.ListMetricsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMetrics(
    request: Metrics.ListMetricsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Metrics.ListMetricsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#ListMetrics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchMetricsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Metrics.ListMetricsError,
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
   * @throws {@link Metrics.PutMetricData2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putMetricData2(
    request: Metrics.PutMetricData2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Metrics.PutMetricData2Error> {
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
        errorFactory: Metrics.PutMetricData2Error,
      },
      options,
    );
  }

  /**
   * Update Rum Metric Definition
   *
   * @remarks
   * Modifies one existing metric definition for CloudWatch RUM extended metrics. For more
   * information about extended metrics, see BatchCreateRumMetricsDefinitions.
   *
   * @returns Success
   *
   * @throws {@link Metrics.UpdateRumMetricDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRumMetricDefinition(
    request: Metrics.UpdateRumMetricDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Metrics.UpdateRumMetricDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi(
          "/rummetrics/{AppMonitorName}/metrics",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AppMonitorName", value: request.appMonitorName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => rummetricsMetricsRequestUpdateRumMetricDefinitionSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Metrics.UpdateRumMetricDefinitionError,
      },
      options,
    );
  }
}

export namespace Metrics {
  export type BatchCreateRumMetricDefinitionsRequest = {
    /** The name of the CloudWatch RUM app monitor that is to send the metrics. */
    appMonitorName: string;
    body?: RummetricsMetricsRequest;
  };

  export class BatchCreateRumMetricDefinitionsApiError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"rumServiceQuotaExceededException", RumServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateRumMetricDefinitionsApiError> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "rumConflictException", decode: { kind: "json", schema: rumConflictExceptionSchema } },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "rumResourceNotFoundException",
        decode: { kind: "json", schema: rumResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "rumServiceQuotaExceededException",
        decode: { kind: "json", schema: rumServiceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type BatchDeleteRumMetricDefinitionsRequest = {
    /** The name of the CloudWatch RUM app monitor that is sending these metrics. */
    appMonitorName: string;
    /**
     * Defines the destination where you want to stop sending the specified metrics. Valid values
     * are CloudWatch and Evidently. If you specify Evidently, you must also specify the ARN of the
     * CloudWatchEvidently experiment that is to be the destination and an IAM role that has
     * permission to write to the experiment.
     */
    destination: string;
    /** An array of structures which define the metrics that you want to stop sending. */
    metricDefinitionIds: string[];
    /**
     * This parameter is required if Destination is Evidently. If Destination is CloudWatch, do not
     * use this parameter. This parameter specifies the ARN of the Evidently experiment that was
     * receiving the metrics that are being deleted.
     */
    destinationArn?: string;
  };

  export class BatchDeleteRumMetricDefinitionsApiError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteRumMetricDefinitionsApiError> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "rumConflictException", decode: { kind: "json", schema: rumConflictExceptionSchema } },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "rumResourceNotFoundException",
        decode: { kind: "json", schema: rumResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type BatchGetRumMetricDefinitionsRequest = {
    /** The name of the CloudWatch RUM app monitor that is sending the metrics. */
    appMonitorName: string;
    /**
     * The type of destination that you want to view metrics for. Valid values are CloudWatch and
     * Evidently.
     */
    destination: string;
    /**
     * This parameter is required if Destination is Evidently. If Destination is CloudWatch, do not
     * use this parameter. This parameter specifies the ARN of the Evidently experiment that
     * corresponds to the destination.
     */
    destinationArn?: string;
    /**
     * The maximum number of results to return in one operation. The default is 50. The maximum that
     * you can specify is 100. To retrieve the remaining results, make another call with the
     * returned NextToken value.
     */
    maxResults?: number;
    /** Use the token returned by the previous operation to request the next page of results. */
    nextToken?: string;
  };

  export class BatchGetRumMetricDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRumMetricDefinitionsError> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "rumResourceNotFoundException",
        decode: { kind: "json", schema: rumResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type GetMetricData2Request = {
    xAmzTarget: XAmzTargetGetMetricData;
  };

  export class GetMetricData2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricData2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetMetricStatistics2Request = {
    xAmzTarget: XAmzTargetGetMetricStatistics;
  };

  export class GetMetricStatistics2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricStatistics2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListMetricsRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchMetricsApi;
  };

  export class ListMetricsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListMetricsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutMetricData2Request = {
    xAmzTarget: XAmzTargetPutMetricData;
  };

  export class PutMetricData2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutMetricData2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRumMetricDefinitionRequest = {
    /** The name of the CloudWatch RUM app monitor that sends these metrics. */
    appMonitorName: string;
    body?: RummetricsMetricsRequestUpdateRumMetricDefinition;
  };

  export class UpdateRumMetricDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"rumServiceQuotaExceededException", RumServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRumMetricDefinitionError> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "rumConflictException", decode: { kind: "json", schema: rumConflictExceptionSchema } },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "rumResourceNotFoundException",
        decode: { kind: "json", schema: rumResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "rumServiceQuotaExceededException",
        decode: { kind: "json", schema: rumServiceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }
}
