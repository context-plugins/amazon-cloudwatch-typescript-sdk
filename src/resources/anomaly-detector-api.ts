import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchAnomalyDetectorApiSchema,
  type XAmzTargetAmazonCloudWatchAnomalyDetectorApi,
} from "../models/xamz-target-amazon-cloud-watch-anomaly-detector-api.js";
import {
  xAmzTargetDescribeAnomalyDetectorsSchema,
  type XAmzTargetDescribeAnomalyDetectors,
} from "../models/xamz-target-describe-anomaly-detectors.js";
import {
  xAmzTargetPutAnomalyDetectorSchema,
  type XAmzTargetPutAnomalyDetector,
} from "../models/xamz-target-put-anomaly-detector.js";
import type { Servers } from "../servers.js";

export class AnomalyDetectorApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Anomaly Detector
   *
   * @remarks
   * Deletes the specified anomaly detection model from your account. For more information about how
   * to delete an anomaly detection model, see Deleting an anomaly detection model in the CloudWatch
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link AnomalyDetectorApi.DeleteAnomalyDetectorError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAnomalyDetector(
    request: AnomalyDetectorApi.DeleteAnomalyDetectorRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyDetectorApi.DeleteAnomalyDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DeleteAnomalyDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchAnomalyDetectorApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalyDetectorApi.DeleteAnomalyDetectorError,
      },
      options,
    );
  }

  /**
   * Describe Anomaly Detectors
   *
   * @remarks
   * Lists the anomaly detection models that you have created in your account. For single metric
   * anomaly detectors, you can list all of the models in your account or filter the results to only
   * the models that are related to a certain namespace, metric name, or metric dimension. For
   * metric math anomaly detectors, you can list them by adding METRIC_MATH to the
   * AnomalyDetectorTypes array. This will return all metric math anomaly detectors in your account.
   *
   * @returns Success
   *
   * @throws {@link AnomalyDetectorApi.DescribeAnomalyDetectorsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAnomalyDetectors(
    request: AnomalyDetectorApi.DescribeAnomalyDetectorsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyDetectorApi.DescribeAnomalyDetectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DescribeAnomalyDetectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAnomalyDetectorsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalyDetectorApi.DescribeAnomalyDetectorsError,
      },
      options,
    );
  }

  /**
   * Put Anomaly Detector
   *
   * @remarks
   * Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a
   * band of expected normal values when the metric is graphed. If you have enabled unified
   * cross-account observability, and this account is a monitoring account, the metric can be in the
   * same account or a source account. You can specify the account ID in the object you specify in
   * the SingleMetricAnomalyDetector parameter. For more information, see CloudWatch Anomaly
   * Detection.
   *
   * @returns Success
   *
   * @throws {@link AnomalyDetectorApi.PutAnomalyDetectorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAnomalyDetector(
    request: AnomalyDetectorApi.PutAnomalyDetectorRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyDetectorApi.PutAnomalyDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutAnomalyDetector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAnomalyDetectorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalyDetectorApi.PutAnomalyDetectorError,
      },
      options,
    );
  }
}

export namespace AnomalyDetectorApi {
  export type DeleteAnomalyDetectorRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchAnomalyDetectorApi;
  };

  export class DeleteAnomalyDetectorError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnomalyDetectorError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAnomalyDetectorsRequest = {
    xAmzTarget: XAmzTargetDescribeAnomalyDetectors;
  };

  export class DescribeAnomalyDetectorsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAnomalyDetectorsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutAnomalyDetectorRequest = {
    xAmzTarget: XAmzTargetPutAnomalyDetector;
  };

  export class PutAnomalyDetectorError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutAnomalyDetectorError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
