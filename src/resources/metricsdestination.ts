import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  listRumMetricsDestinationsResponseSchema,
  type ListRumMetricsDestinationsResponse,
} from "../models/list-rum-metrics-destinations-response.js";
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
  rumValidationExceptionSchema,
  type RumValidationException,
} from "../models/rum-validation-exception.js";
import {
  rummetricsMetricsdestinationRequestSchema,
  type RummetricsMetricsdestinationRequest,
} from "../models/rummetrics-metricsdestination-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Metricsdestination {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Rum Metrics Destination
   *
   * @remarks
   * Deletes a destination for CloudWatch RUM extended metrics, so that the specified app monitor
   * stops sending extended metrics to that destination.
   *
   * @returns Success
   *
   * @throws {@link Metricsdestination.DeleteRumMetricsDestinationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRumMetricsDestination(
    request: Metricsdestination.DeleteRumMetricsDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Metricsdestination.DeleteRumMetricsDestinationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi(
          "/rummetrics/{AppMonitorName}/metricsdestination",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AppMonitorName", value: request.appMonitorName, schema: s.string() }],
        query: [
          { name: "destination", value: request.destination, schema: s.string() },
          { name: "destinationArn", value: request.destinationArn, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Metricsdestination.DeleteRumMetricsDestinationError,
      },
      options,
    );
  }

  /**
   * List Rum Metrics Destinations
   *
   * @remarks
   * Returns a list of destinations that you have created to receive RUM extended metrics, for the
   * specified app monitor. For more information about extended metrics, see AddRumMetrics.
   *
   * @returns Success
   *
   * @throws {@link Metricsdestination.ListRumMetricsDestinationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRumMetricsDestinations(
    request: Metricsdestination.ListRumMetricsDestinationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRumMetricsDestinationsResponse, Metricsdestination.ListRumMetricsDestinationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi(
          "/rummetrics/{AppMonitorName}/metricsdestination",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AppMonitorName", value: request.appMonitorName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRumMetricsDestinationsResponseSchema },
        errorFactory: Metricsdestination.ListRumMetricsDestinationsError,
      },
      options,
    );
  }

  /**
   * Put Rum Metrics Destination
   *
   * @remarks
   * Creates or updates a destination to receive extended metrics from CloudWatch RUM. You can send
   * extended metrics to CloudWatch or to a CloudWatch Evidently experiment. For more information
   * about extended metrics, see BatchCreateRumMetricDefinitions.
   *
   * @returns Success
   *
   * @throws {@link Metricsdestination.PutRumMetricsDestinationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRumMetricsDestination(
    request: Metricsdestination.PutRumMetricsDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Metricsdestination.PutRumMetricsDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi(
          "/rummetrics/{AppMonitorName}/metricsdestination",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AppMonitorName", value: request.appMonitorName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => rummetricsMetricsdestinationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Metricsdestination.PutRumMetricsDestinationError,
      },
      options,
    );
  }
}

export namespace Metricsdestination {
  export type DeleteRumMetricsDestinationRequest = {
    /**
     * The name of the app monitor that is sending metrics to the destination that you want to
     * delete.
     */
    appMonitorName: string;
    /** The type of destination to delete. Valid values are CloudWatch and Evidently. */
    destination: string;
    /**
     * This parameter is required if Destination is Evidently. If Destination is CloudWatch, do not
     * use this parameter. This parameter specifies the ARN of the Evidently experiment that
     * corresponds to the destination to delete.
     */
    destinationArn?: string;
  };

  export class DeleteRumMetricsDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRumMetricsDestinationError> = [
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

  export type ListRumMetricsDestinationsRequest = {
    /** The name of the app monitor associated with the destinations that you want to retrieve. */
    appMonitorName: string;
    /**
     * The maximum number of results to return in one operation. The default is 50. The maximum that
     * you can specify is 100. To retrieve the remaining results, make another call with the
     * returned NextToken value.
     */
    maxResults?: number;
    /** Use the token returned by the previous operation to request the next page of results. */
    nextToken?: string;
  };

  export class ListRumMetricsDestinationsError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRumMetricsDestinationsError> = [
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

  export type PutRumMetricsDestinationRequest = {
    /** The name of the CloudWatch RUM app monitor that will send the metrics. */
    appMonitorName: string;
    body?: RummetricsMetricsdestinationRequest;
  };

  export class PutRumMetricsDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRumMetricsDestinationError> = [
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
}
