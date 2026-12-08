import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchOTelEnrichmentApiSchema,
  type XAmzTargetAmazonCloudWatchOTelEnrichmentApi,
} from "../models/xamz-target-amazon-cloud-watch-otel-enrichment-api.js";
import {
  xAmzTargetStartOTelEnrichmentSchema,
  type XAmzTargetStartOTelEnrichment,
} from "../models/xamz-target-start-otel-enrichment.js";
import {
  xAmzTargetStopOTelEnrichmentSchema,
  type XAmzTargetStopOTelEnrichment,
} from "../models/xamz-target-stop-otel-enrichment.js";
import {
  xAmzTargetUpdateOTelEnrichmentSchema,
  type XAmzTargetUpdateOTelEnrichment,
} from "../models/xamz-target-update-otel-enrichment.js";
import type { Servers } from "../servers.js";

export class OTelEnrichment {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get OTel Enrichment
   *
   * @remarks
   * Returns the current status of vended metric enrichment for the account, including whether
   * CloudWatch vended metrics are enriched with resource ARN and resource tag labels and queryable
   * using PromQL. For the list of supported resources, see Supported Amazon Web Services
   * infrastructure metrics.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOTelEnrichment(
    request: OTelEnrichment.GetOTelEnrichmentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetOTelEnrichment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchOTelEnrichmentApiSchema,
          },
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
   * Start OTel Enrichment
   *
   * @remarks
   * Enables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web
   * Services resources in the account. Once enabled, metrics that contain a resource identifier
   * dimension (for example, EC2 CPUUtilization with an InstanceId dimension) are enriched with
   * resource ARN and resource tag labels and become queryable using PromQL. Before calling this
   * operation, you must enable resource tags on telemetry for your account. For more information,
   * see Enable resource tags on telemetry. Optionally, IncludeFilters and ExcludeFilters limit
   * enrichment to a subset of the account's metrics. These filters are stored only when this
   * operation starts enrichment. Calling StartOTelEnrichment for an account where enrichment is
   * already running has no effect and does not modify the filters that are applied. To change them,
   * use UpdateOTelEnrichment.
   *
   * @returns Success
   *
   * @throws {@link OTelEnrichment.StartOTelEnrichmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startOTelEnrichment(
    request: OTelEnrichment.StartOTelEnrichmentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, OTelEnrichment.StartOTelEnrichmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#StartOTelEnrichment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartOTelEnrichmentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: OTelEnrichment.StartOTelEnrichmentError,
      },
      options,
    );
  }

  /**
   * Stop OTel Enrichment
   *
   * @remarks
   * Disables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web
   * Services resources in the account. After disabling, these metrics are no longer enriched with
   * resource ARN and resource tag labels, and cannot be queried using PromQL.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopOTelEnrichment(
    request: OTelEnrichment.StopOTelEnrichmentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#StopOTelEnrichment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopOTelEnrichmentSchema },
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
   * Update OTel Enrichment
   *
   * @remarks
   * Replaces the filters that determine which CloudWatch vended metrics are enriched with resource
   * ARN and resource tag labels for the account. Enrichment must already be running for the
   * account. If it is not, this operation returns a ResourceNotFoundException. To start enrichment,
   * use StartOTelEnrichment. The filters in the request completely replace the stored filters; they
   * are not merged with them. IncludeFilters and ExcludeFilters are replaced as a pair, so a
   * request that specifies only IncludeFilters also clears the stored ExcludeFilters, and a request
   * that specifies neither clears both.
   *
   * @returns Success
   *
   * @throws {@link OTelEnrichment.UpdateOTelEnrichmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateOTelEnrichment(
    request: OTelEnrichment.UpdateOTelEnrichmentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, OTelEnrichment.UpdateOTelEnrichmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#UpdateOTelEnrichment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateOTelEnrichmentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: OTelEnrichment.UpdateOTelEnrichmentError,
      },
      options,
    );
  }
}

export namespace OTelEnrichment {
  export type GetOTelEnrichmentRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchOTelEnrichmentApi;
  };

  export type StartOTelEnrichmentRequest = {
    xAmzTarget: XAmzTargetStartOTelEnrichment;
  };

  export class StartOTelEnrichmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartOTelEnrichmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopOTelEnrichmentRequest = {
    xAmzTarget: XAmzTargetStopOTelEnrichment;
  };

  export type UpdateOTelEnrichmentRequest = {
    xAmzTarget: XAmzTargetUpdateOTelEnrichment;
  };

  export class UpdateOTelEnrichmentError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOTelEnrichmentError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
