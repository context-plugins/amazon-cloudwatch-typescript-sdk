import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchLogPatternApiSchema,
  type XAmzTargetAmazonCloudWatchLogPatternApi,
} from "../models/xamz-target-amazon-cloud-watch-log-pattern-api.js";
import {
  xAmzTargetDeleteLogPatternSchema,
  type XAmzTargetDeleteLogPattern,
} from "../models/xamz-target-delete-log-pattern.js";
import {
  xAmzTargetDescribeLogPatternSchema,
  type XAmzTargetDescribeLogPattern,
} from "../models/xamz-target-describe-log-pattern.js";
import {
  xAmzTargetListLogPatternsSchema,
  type XAmzTargetListLogPatterns,
} from "../models/xamz-target-list-log-patterns.js";
import {
  xAmzTargetUpdateLogPatternSchema,
  type XAmzTargetUpdateLogPattern,
} from "../models/xamz-target-update-log-pattern.js";
import type { Servers } from "../servers.js";

export class LogPatternApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Log Pattern
   *
   * @remarks
   * Adds an log pattern to a LogPatternSet.
   *
   * @returns Success
   *
   * @throws {@link LogPatternApi.CreateLogPatternError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLogPattern(
    request: LogPatternApi.CreateLogPatternRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogPatternApi.CreateLogPatternError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#CreateLogPattern"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchLogPatternApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogPatternApi.CreateLogPatternError,
      },
      options,
    );
  }

  /**
   * Delete Log Pattern
   *
   * @remarks
   * Removes the specified log pattern from a LogPatternSet.
   *
   * @returns Success
   *
   * @throws {@link LogPatternApi.DeleteLogPatternError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLogPattern(
    request: LogPatternApi.DeleteLogPatternRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogPatternApi.DeleteLogPatternError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DeleteLogPattern"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLogPatternSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogPatternApi.DeleteLogPatternError,
      },
      options,
    );
  }

  /**
   * Describe Log Pattern
   *
   * @remarks
   * Describe a specific log pattern from a LogPatternSet.
   *
   * @returns Success
   *
   * @throws {@link LogPatternApi.DescribeLogPatternError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLogPattern(
    request: LogPatternApi.DescribeLogPatternRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogPatternApi.DescribeLogPatternError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DescribeLogPattern"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLogPatternSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogPatternApi.DescribeLogPatternError,
      },
      options,
    );
  }

  /**
   * List Log Patterns
   *
   * @remarks
   * Lists the log patterns in the specific log LogPatternSet.
   *
   * @returns Success
   *
   * @throws {@link LogPatternApi.ListLogPatternsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLogPatterns(
    request: LogPatternApi.ListLogPatternsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogPatternApi.ListLogPatternsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#ListLogPatterns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLogPatternsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogPatternApi.ListLogPatternsError,
      },
      options,
    );
  }

  /**
   * Update Log Pattern
   *
   * @remarks
   * Adds a log pattern to a LogPatternSet.
   *
   * @returns Success
   *
   * @throws {@link LogPatternApi.UpdateLogPatternError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLogPattern(
    request: LogPatternApi.UpdateLogPatternRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogPatternApi.UpdateLogPatternError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#UpdateLogPattern"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateLogPatternSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogPatternApi.UpdateLogPatternError,
      },
      options,
    );
  }
}

export namespace LogPatternApi {
  export type CreateLogPatternRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchLogPatternApi;
  };

  export class CreateLogPatternError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLogPatternError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLogPatternRequestParams = {
    xAmzTarget: XAmzTargetDeleteLogPattern;
  };

  export class DeleteLogPatternError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLogPatternError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLogPatternRequestParams = {
    xAmzTarget: XAmzTargetDescribeLogPattern;
  };

  export class DescribeLogPatternError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLogPatternError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListLogPatternsRequestParams = {
    xAmzTarget: XAmzTargetListLogPatterns;
  };

  export class ListLogPatternsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLogPatternsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLogPatternRequestParams = {
    xAmzTarget: XAmzTargetUpdateLogPattern;
  };

  export class UpdateLogPatternError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLogPatternError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
