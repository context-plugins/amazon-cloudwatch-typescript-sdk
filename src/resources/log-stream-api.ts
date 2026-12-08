import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchLogStreamApiSchema,
  type XAmzTargetAmazonCloudWatchLogStreamApi,
} from "../models/xamz-target-amazon-cloud-watch-log-stream-api.js";
import {
  xAmzTargetDeleteLogStreamSchema,
  type XAmzTargetDeleteLogStream,
} from "../models/xamz-target-delete-log-stream.js";
import {
  xAmzTargetDescribeLogStreamsSchema,
  type XAmzTargetDescribeLogStreams,
} from "../models/xamz-target-describe-log-streams.js";
import type { Servers } from "../servers.js";

export class LogStreamApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Log Stream
   *
   * @remarks
   * Creates a log stream for the specified log group. A log stream is a sequence of log events that
   * originate from a single source, such as an application instance or a resource that is being
   * monitored. There is no limit on the number of log streams that you can create for a log group.
   * There is a limit of 50 TPS on CreateLogStream operations, after which transactions are
   * throttled. You must use the following guidelines when naming a log stream: Log stream names
   * must be unique within the log group. Log stream names can be between 1 and 512 characters long.
   * Don't use ':' (colon) or '*' (asterisk) characters.
   *
   * @returns Success
   *
   * @throws {@link LogStreamApi.CreateLogStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLogStream(
    request: LogStreamApi.CreateLogStreamRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogStreamApi.CreateLogStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLogStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchLogStreamApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogStreamApi.CreateLogStreamError,
      },
      options,
    );
  }

  /**
   * Delete Log Stream
   *
   * @remarks
   * Deletes the specified log stream and permanently deletes all the archived log events associated
   * with the log stream.
   *
   * @returns Success
   *
   * @throws {@link LogStreamApi.DeleteLogStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLogStream(
    request: LogStreamApi.DeleteLogStreamRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogStreamApi.DeleteLogStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLogStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLogStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogStreamApi.DeleteLogStreamError,
      },
      options,
    );
  }

  /**
   * Describe Log Streams
   *
   * @remarks
   * Lists the log streams for the specified log group. You can list all the log streams or filter
   * the results by prefix. You can also control how the results are ordered. You can specify the
   * log group to search by using either logGroupIdentifier or logGroupName. You must include one of
   * these two parameters, but you can't include both. This operation has a limit of 25 transactions
   * per second, after which transactions are throttled. If you are using CloudWatch cross-account
   * observability, you can use this operation in a monitoring account and view data from the linked
   * source accounts. For more information, see CloudWatch cross-account observability.
   *
   * @returns Success
   *
   * @throws {@link LogStreamApi.DescribeLogStreamsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLogStreams(
    request: LogStreamApi.DescribeLogStreamsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogStreamApi.DescribeLogStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLogStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLogStreamsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogStreamApi.DescribeLogStreamsError,
      },
      options,
    );
  }
}

export namespace LogStreamApi {
  export type CreateLogStreamRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchLogStreamApi;
  };

  export class CreateLogStreamError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLogStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLogStreamRequestParams = {
    xAmzTarget: XAmzTargetDeleteLogStream;
  };

  export class DeleteLogStreamError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLogStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLogStreamsRequestParams = {
    xAmzTarget: XAmzTargetDescribeLogStreams;
  };

  export class DescribeLogStreamsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLogStreamsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
