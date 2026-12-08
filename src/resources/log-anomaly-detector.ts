import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchLogAnomalyDetectorApiSchema,
  type XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi,
} from "../models/xamz-target-amazon-cloud-watch-log-anomaly-detector-api.js";
import {
  xAmzTargetDeleteLogAnomalyDetectorSchema,
  type XAmzTargetDeleteLogAnomalyDetector,
} from "../models/xamz-target-delete-log-anomaly-detector.js";
import {
  xAmzTargetGetLogAnomalyDetectorSchema,
  type XAmzTargetGetLogAnomalyDetector,
} from "../models/xamz-target-get-log-anomaly-detector.js";
import {
  xAmzTargetListLogAnomalyDetectorsSchema,
  type XAmzTargetListLogAnomalyDetectors,
} from "../models/xamz-target-list-log-anomaly-detectors.js";
import {
  xAmzTargetUpdateLogAnomalyDetectorSchema,
  type XAmzTargetUpdateLogAnomalyDetector,
} from "../models/xamz-target-update-log-anomaly-detector.js";
import type { Servers } from "../servers.js";

export class LogAnomalyDetector {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Log Anomaly Detector
   *
   * @remarks
   * Creates an anomaly detector that regularly scans one or more log groups and look for patterns
   * and anomalies in the logs. An anomaly detector can help surface issues by automatically
   * discovering anomalies in your log event traffic. An anomaly detector uses machine learning
   * algorithms to scan log events and find patterns. A pattern is a shared text structure that
   * recurs among your log fields. Patterns provide a useful tool for analyzing large sets of logs
   * because a large number of log events can often be compressed into a few patterns. The anomaly
   * detector uses pattern recognition to find anomalies, which are unusual log events. It uses the
   * evaluationFrequency to compare current log events and patterns with trained baselines. Fields
   * within a pattern are called tokens. Fields that vary within a pattern, such as a request ID or
   * timestamp, are referred to as dynamic tokens and represented by . The following is an example
   * of a pattern: [INFO] Request time: ms This pattern represents log events like [INFO] Request
   * time: 327 ms and other similar log events that differ only by the number, in this csse 327.
   * When the pattern is displayed, the different numbers are replaced by Any parts of log
   *
   * @returns Success
   *
   * @throws {@link LogAnomalyDetector.CreateLogAnomalyDetectorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLogAnomalyDetector(
    request: LogAnomalyDetector.CreateLogAnomalyDetectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogAnomalyDetector.CreateLogAnomalyDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLogAnomalyDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchLogAnomalyDetectorApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogAnomalyDetector.CreateLogAnomalyDetectorError,
      },
      options,
    );
  }

  /**
   * Delete Log Anomaly Detector
   *
   * @remarks
   * Deletes the specified CloudWatch Logs anomaly detector.
   *
   * @returns Success
   *
   * @throws {@link LogAnomalyDetector.DeleteLogAnomalyDetectorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLogAnomalyDetector(
    request: LogAnomalyDetector.DeleteLogAnomalyDetectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogAnomalyDetector.DeleteLogAnomalyDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLogAnomalyDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteLogAnomalyDetectorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogAnomalyDetector.DeleteLogAnomalyDetectorError,
      },
      options,
    );
  }

  /**
   * Get Log Anomaly Detector
   *
   * @remarks
   * Retrieves information about the log anomaly detector that you specify. The KMS key ARN detected
   * is valid.
   *
   * @returns Success
   *
   * @throws {@link LogAnomalyDetector.GetLogAnomalyDetectorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLogAnomalyDetector(
    request: LogAnomalyDetector.GetLogAnomalyDetectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogAnomalyDetector.GetLogAnomalyDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLogAnomalyDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLogAnomalyDetectorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogAnomalyDetector.GetLogAnomalyDetectorError,
      },
      options,
    );
  }

  /**
   * List Log Anomaly Detectors
   *
   * @remarks
   * Retrieves a list of the log anomaly detectors in the account.
   *
   * @returns Success
   *
   * @throws {@link LogAnomalyDetector.ListLogAnomalyDetectorsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLogAnomalyDetectors(
    request: LogAnomalyDetector.ListLogAnomalyDetectorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogAnomalyDetector.ListLogAnomalyDetectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLogAnomalyDetectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListLogAnomalyDetectorsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogAnomalyDetector.ListLogAnomalyDetectorsError,
      },
      options,
    );
  }

  /**
   * Update Log Anomaly Detector
   *
   * @remarks
   * Updates an existing log anomaly detector.
   *
   * @returns Success
   *
   * @throws {@link LogAnomalyDetector.UpdateLogAnomalyDetectorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLogAnomalyDetector(
    request: LogAnomalyDetector.UpdateLogAnomalyDetectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogAnomalyDetector.UpdateLogAnomalyDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLogAnomalyDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateLogAnomalyDetectorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogAnomalyDetector.UpdateLogAnomalyDetectorError,
      },
      options,
    );
  }
}

export namespace LogAnomalyDetector {
  export type CreateLogAnomalyDetectorRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi;
  };

  export class CreateLogAnomalyDetectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLogAnomalyDetectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLogAnomalyDetectorRequestParams = {
    xAmzTarget: XAmzTargetDeleteLogAnomalyDetector;
  };

  export class DeleteLogAnomalyDetectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLogAnomalyDetectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLogAnomalyDetectorRequestParams = {
    xAmzTarget: XAmzTargetGetLogAnomalyDetector;
  };

  export class GetLogAnomalyDetectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLogAnomalyDetectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLogAnomalyDetectorsRequestParams = {
    xAmzTarget: XAmzTargetListLogAnomalyDetectors;
  };

  export class ListLogAnomalyDetectorsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListLogAnomalyDetectorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLogAnomalyDetectorRequestParams = {
    xAmzTarget: XAmzTargetUpdateLogAnomalyDetector;
  };

  export class UpdateLogAnomalyDetectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLogAnomalyDetectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
