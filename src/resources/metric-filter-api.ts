import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchMetricFilterApiSchema,
  type XAmzTargetAmazonCloudWatchMetricFilterApi,
} from "../models/xamz-target-amazon-cloud-watch-metric-filter-api.js";
import {
  xAmzTargetDescribeMetricFiltersSchema,
  type XAmzTargetDescribeMetricFilters,
} from "../models/xamz-target-describe-metric-filters.js";
import {
  xAmzTargetPutMetricFilterSchema,
  type XAmzTargetPutMetricFilter,
} from "../models/xamz-target-put-metric-filter.js";
import {
  xAmzTargetTestMetricFilterSchema,
  type XAmzTargetTestMetricFilter,
} from "../models/xamz-target-test-metric-filter.js";
import type { Servers } from "../servers.js";

export class MetricFilterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Metric Filter
   *
   * @remarks
   * Deletes the specified metric filter.
   *
   * @returns Success
   *
   * @throws {@link MetricFilterApi.DeleteMetricFilterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMetricFilter(
    request: MetricFilterApi.DeleteMetricFilterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricFilterApi.DeleteMetricFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteMetricFilter"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchMetricFilterApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricFilterApi.DeleteMetricFilterError,
      },
      options,
    );
  }

  /**
   * Describe Metric Filters
   *
   * @remarks
   * Lists the specified metric filters. You can list all of the metric filters or filter the
   * results by log name, prefix, metric name, or metric namespace. The results are ASCII-sorted by
   * filter name.
   *
   * @returns Success
   *
   * @throws {@link MetricFilterApi.DescribeMetricFiltersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeMetricFilters(
    request: MetricFilterApi.DescribeMetricFiltersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricFilterApi.DescribeMetricFiltersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetricFilters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeMetricFiltersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricFilterApi.DescribeMetricFiltersError,
      },
      options,
    );
  }

  /**
   * Put Metric Filter
   *
   * @remarks
   * Creates or updates a metric filter and associates it with the specified log group. With metric
   * filters, you can configure rules to extract metric data from log events ingested through
   * PutLogEvents. The maximum number of metric filters that can be associated with a log group is
   * 100. Using regular expressions in filter patterns is supported. For these filters, there is a
   * quota of two regular expression patterns within a single filter pattern. There is also a quota
   * of five regular expression patterns per log group. For more information about using regular
   * expressions in filter patterns, see Filter pattern syntax for metric filters, subscription
   * filters, filter log events, and Live Tail. When you create a metric filter, you can also
   * optionally assign a unit and dimensions to the metric that is created. Metrics extracted from
   * log events are charged as custom metrics. To prevent unexpected high charges, do not specify
   * high-cardinality fields such as IPAddress or requestID as dimensions. Each different value
   * found for a dimension is treated as a separate metric and accrues charges as a separate custom
   * metric. CloudWatch Logs might disable a metric filter if it generates 1,000 different na
   *
   * @returns Success
   *
   * @throws {@link MetricFilterApi.PutMetricFilterError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putMetricFilter(
    request: MetricFilterApi.PutMetricFilterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricFilterApi.PutMetricFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutMetricFilter"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutMetricFilterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricFilterApi.PutMetricFilterError,
      },
      options,
    );
  }

  /**
   * Test Metric Filter
   *
   * @remarks
   * Tests the filter pattern of a metric filter against a sample of log event messages. You can use
   * this operation to validate the correctness of a metric filter pattern.
   *
   * @returns Success
   *
   * @throws {@link MetricFilterApi.TestMetricFilterError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  testMetricFilter(
    request: MetricFilterApi.TestMetricFilterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricFilterApi.TestMetricFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestMetricFilter"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestMetricFilterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricFilterApi.TestMetricFilterError,
      },
      options,
    );
  }
}

export namespace MetricFilterApi {
  export type DeleteMetricFilterRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchMetricFilterApi;
  };

  export class DeleteMetricFilterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMetricFilterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMetricFiltersRequestParams = {
    xAmzTarget: XAmzTargetDescribeMetricFilters;
  };

  export class DescribeMetricFiltersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetricFiltersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutMetricFilterRequestParams = {
    xAmzTarget: XAmzTargetPutMetricFilter;
  };

  export class PutMetricFilterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutMetricFilterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TestMetricFilterRequestParams = {
    xAmzTarget: XAmzTargetTestMetricFilter;
  };

  export class TestMetricFilterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TestMetricFilterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
