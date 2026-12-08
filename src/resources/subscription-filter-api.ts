import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchSubscriptionFilterApiSchema,
  type XAmzTargetAmazonCloudWatchSubscriptionFilterApi,
} from "../models/xamz-target-amazon-cloud-watch-subscription-filter-api.js";
import {
  xAmzTargetDescribeSubscriptionFiltersSchema,
  type XAmzTargetDescribeSubscriptionFilters,
} from "../models/xamz-target-describe-subscription-filters.js";
import {
  xAmzTargetPutSubscriptionFilterSchema,
  type XAmzTargetPutSubscriptionFilter,
} from "../models/xamz-target-put-subscription-filter.js";
import type { Servers } from "../servers.js";

export class SubscriptionFilterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Subscription Filter
   *
   * @remarks
   * Deletes the specified subscription filter.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionFilterApi.DeleteSubscriptionFilterError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSubscriptionFilter(
    request: SubscriptionFilterApi.DeleteSubscriptionFilterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriptionFilterApi.DeleteSubscriptionFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteSubscriptionFilter"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchSubscriptionFilterApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriptionFilterApi.DeleteSubscriptionFilterError,
      },
      options,
    );
  }

  /**
   * Describe Subscription Filters
   *
   * @remarks
   * Lists the subscription filters for the specified log group. You can list all the subscription
   * filters or filter the results by prefix. The results are ASCII-sorted by filter name.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionFilterApi.DescribeSubscriptionFiltersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSubscriptionFilters(
    request: SubscriptionFilterApi.DescribeSubscriptionFiltersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriptionFilterApi.DescribeSubscriptionFiltersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeSubscriptionFilters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeSubscriptionFiltersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriptionFilterApi.DescribeSubscriptionFiltersError,
      },
      options,
    );
  }

  /**
   * Put Subscription Filter
   *
   * @remarks
   * Creates or updates a subscription filter and associates it with the specified log group. With
   * subscription filters, you can subscribe to a real-time stream of log events ingested through
   * PutLogEvents and have them delivered to a specific destination. When log events are sent to the
   * receiving service, they are Base64 encoded and compressed with the GZIP format. The following
   * destinations are supported for subscription filters: An Amazon Kinesis data stream belonging to
   * the same account as the subscription filter, for same-account delivery. A logical destination
   * created with PutDestination that belongs to a different account, for cross-account delivery. We
   * currently support Kinesis Data Streams and Firehose as logical destinations. An Amazon Kinesis
   * Data Firehose delivery stream that belongs to the same account as the subscription filter, for
   * same-account delivery. An Lambda function that belongs to the same account as the subscription
   * filter, for same-account delivery. Each log group can have up to two subscription filters
   * associated with it. If you are updating an existing filter, you must specify the correct name
   * in filterName. Using regular expressions in filter patterns is suppo
   *
   * @returns Success
   *
   * @throws {@link SubscriptionFilterApi.PutSubscriptionFilterError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putSubscriptionFilter(
    request: SubscriptionFilterApi.PutSubscriptionFilterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriptionFilterApi.PutSubscriptionFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutSubscriptionFilter"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutSubscriptionFilterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriptionFilterApi.PutSubscriptionFilterError,
      },
      options,
    );
  }
}

export namespace SubscriptionFilterApi {
  export type DeleteSubscriptionFilterRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchSubscriptionFilterApi;
  };

  export class DeleteSubscriptionFilterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubscriptionFilterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSubscriptionFiltersRequestParams = {
    xAmzTarget: XAmzTargetDescribeSubscriptionFilters;
  };

  export class DescribeSubscriptionFiltersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSubscriptionFiltersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutSubscriptionFilterRequestParams = {
    xAmzTarget: XAmzTargetPutSubscriptionFilter;
  };

  export class PutSubscriptionFilterError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutSubscriptionFilterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
