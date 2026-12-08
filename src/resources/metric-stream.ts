import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchMetricStreamApiSchema,
  type XAmzTargetAmazonCloudWatchMetricStreamApi,
} from "../models/xamz-target-amazon-cloud-watch-metric-stream-api.js";
import {
  xAmzTargetGetMetricStreamSchema,
  type XAmzTargetGetMetricStream,
} from "../models/xamz-target-get-metric-stream.js";
import {
  xAmzTargetListMetricStreamsSchema,
  type XAmzTargetListMetricStreams,
} from "../models/xamz-target-list-metric-streams.js";
import {
  xAmzTargetPutMetricStreamSchema,
  type XAmzTargetPutMetricStream,
} from "../models/xamz-target-put-metric-stream.js";
import {
  xAmzTargetStartMetricStreamsSchema,
  type XAmzTargetStartMetricStreams,
} from "../models/xamz-target-start-metric-streams.js";
import {
  xAmzTargetStopMetricStreamsSchema,
  type XAmzTargetStopMetricStreams,
} from "../models/xamz-target-stop-metric-streams.js";
import type { Servers } from "../servers.js";

export class MetricStream {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Metric Stream
   *
   * @remarks
   * Permanently deletes the metric stream that you specify.
   *
   * @returns Success
   *
   * @throws {@link MetricStream.DeleteMetricStreamError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMetricStream(
    request: MetricStream.DeleteMetricStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricStream.DeleteMetricStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DeleteMetricStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchMetricStreamApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricStream.DeleteMetricStreamError,
      },
      options,
    );
  }

  /**
   * Get Metric Stream
   *
   * @remarks
   * Returns information about the metric stream that you specify.
   *
   * @returns Success
   *
   * @throws {@link MetricStream.GetMetricStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMetricStream(
    request: MetricStream.GetMetricStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricStream.GetMetricStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetMetricStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetMetricStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricStream.GetMetricStreamError,
      },
      options,
    );
  }

  /**
   * List Metric Streams
   *
   * @remarks
   * Returns a list of metric streams in this account.
   *
   * @returns Success
   *
   * @throws {@link MetricStream.ListMetricStreamsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMetricStreams(
    request: MetricStream.ListMetricStreamsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricStream.ListMetricStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#ListMetricStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListMetricStreamsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricStream.ListMetricStreamsError,
      },
      options,
    );
  }

  /**
   * Put Metric Stream
   *
   * @remarks
   * Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics
   * to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions.
   * For more information, see Using Metric Streams. To create a metric stream, you must be signed
   * in to an account that has the iam:PassRole permission and either the CloudWatchFullAccess
   * policy or the cloudwatch:PutMetricStream permission. When you create or update a metric stream,
   * you choose one of the following: Stream metrics from all metric namespaces in the account.
   * Stream metrics from all metric namespaces in the account, except for the namespaces that you
   * list in ExcludeFilters. Stream metrics from only the metric namespaces that you list in
   * IncludeFilters. By default, a metric stream always sends the MAX, MIN, SUM, and SAMPLECOUNT
   * statistics for each metric that is streamed. You can use the StatisticsConfigurations parameter
   * to have the metric stream send additional statistics in the stream. Streaming additional
   * statistics incurs additional costs. For more information, see Amazon CloudWatch Pricing. When
   * you use PutMetricStream to create a new metric stream, the stream is created in the runni
   *
   * @returns Success
   *
   * @throws {@link MetricStream.PutMetricStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putMetricStream(
    request: MetricStream.PutMetricStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricStream.PutMetricStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutMetricStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutMetricStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricStream.PutMetricStreamError,
      },
      options,
    );
  }

  /**
   * Start Metric Streams
   *
   * @remarks
   * Starts the streaming of metrics for one or more of your metric streams.
   *
   * @returns Success
   *
   * @throws {@link MetricStream.StartMetricStreamsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMetricStreams(
    request: MetricStream.StartMetricStreamsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricStream.StartMetricStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#StartMetricStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartMetricStreamsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricStream.StartMetricStreamsError,
      },
      options,
    );
  }

  /**
   * Stop Metric Streams
   *
   * @remarks
   * Stops the streaming of metrics for one or more of your metric streams.
   *
   * @returns Success
   *
   * @throws {@link MetricStream.StopMetricStreamsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopMetricStreams(
    request: MetricStream.StopMetricStreamsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetricStream.StopMetricStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#StopMetricStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopMetricStreamsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetricStream.StopMetricStreamsError,
      },
      options,
    );
  }
}

export namespace MetricStream {
  export type DeleteMetricStreamRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchMetricStreamApi;
  };

  export class DeleteMetricStreamError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMetricStreamError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetMetricStreamRequest = {
    xAmzTarget: XAmzTargetGetMetricStream;
  };

  export class GetMetricStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricStreamError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListMetricStreamsRequest = {
    xAmzTarget: XAmzTargetListMetricStreams;
  };

  export class ListMetricStreamsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListMetricStreamsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutMetricStreamRequest = {
    xAmzTarget: XAmzTargetPutMetricStream;
  };

  export class PutMetricStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutMetricStreamError> = [
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMetricStreamsRequest = {
    xAmzTarget: XAmzTargetStartMetricStreams;
  };

  export class StartMetricStreamsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMetricStreamsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopMetricStreamsRequest = {
    xAmzTarget: XAmzTargetStopMetricStreams;
  };

  export class StopMetricStreamsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopMetricStreamsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
