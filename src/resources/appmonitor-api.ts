import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  appmonitorRequestUpdateAppMonitorSchema,
  type AppmonitorRequestUpdateAppMonitor,
} from "../models/appmonitor-request-update-app-monitor.js";
import { appmonitorRequestSchema, type AppmonitorRequest } from "../models/appmonitor-request.js";
import { appmonitorsRequestSchema, type AppmonitorsRequest } from "../models/appmonitors-request.js";
import {
  createAppMonitorResponseSchema,
  type CreateAppMonitorResponse,
} from "../models/create-app-monitor-response.js";
import {
  getAppMonitorResponseSchema,
  type GetAppMonitorResponse,
} from "../models/get-app-monitor-response.js";
import {
  listAppMonitorsResponseSchema,
  type ListAppMonitorsResponse,
} from "../models/list-app-monitors-response.js";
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
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class AppmonitorApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create App Monitor
   *
   * @remarks
   * Creates a Amazon CloudWatch RUM app monitor, which collects telemetry data from your
   * application and sends that data to RUM. The data includes performance and reliability
   * information such as page load time, client-side errors, and user behavior. You use this
   * operation only to create a new app monitor. To update an existing app monitor, use
   * UpdateAppMonitor instead. After you create an app monitor, sign in to the CloudWatch RUM
   * console to get the JavaScript code snippet to add to your web application. For more
   * information, see How do I find a code snippet that I've already generated?
   *
   * @returns Success
   *
   * @throws {@link AppmonitorApi.CreateAppMonitorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAppMonitor(
    request: AppmonitorApi.CreateAppMonitorRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAppMonitorResponse, AppmonitorApi.CreateAppMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appmonitorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAppMonitorResponseSchema },
        errorFactory: AppmonitorApi.CreateAppMonitorError,
      },
      options,
    );
  }

  /**
   * Delete App Monitor
   *
   * @remarks
   * Deletes an existing app monitor. This immediately stops the collection of data.
   *
   * @returns Success
   *
   * @throws {@link AppmonitorApi.DeleteAppMonitorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAppMonitor(
    request: AppmonitorApi.DeleteAppMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AppmonitorApi.DeleteAppMonitorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitor/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AppmonitorApi.DeleteAppMonitorError,
      },
      options,
    );
  }

  /**
   * Get App Monitor
   *
   * @remarks
   * Retrieves the complete configuration information for one app monitor.
   *
   * @returns Success
   *
   * @throws {@link AppmonitorApi.GetAppMonitorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAppMonitor(
    request: AppmonitorApi.GetAppMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAppMonitorResponse, AppmonitorApi.GetAppMonitorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitor/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAppMonitorResponseSchema },
        errorFactory: AppmonitorApi.GetAppMonitorError,
      },
      options,
    );
  }

  /**
   * List App Monitors
   *
   * @remarks
   * Returns a list of the Amazon CloudWatch RUM app monitors in the account.
   *
   * @returns Success
   *
   * @throws {@link AppmonitorApi.ListAppMonitorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAppMonitors(
    request: AppmonitorApi.ListAppMonitorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAppMonitorsResponse, AppmonitorApi.ListAppMonitorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAppMonitorsResponseSchema },
        errorFactory: AppmonitorApi.ListAppMonitorsError,
      },
      options,
    );
  }

  /**
   * Put Rum Events
   *
   * @remarks
   * Sends telemetry events about your application performance and user behavior to CloudWatch RUM.
   * The code snippet that RUM generates for you to add to your application includes PutRumEvents
   * operations to send this data to RUM. Each PutRumEvents operation can send a batch of events
   * from one user session.
   *
   * @returns Success
   *
   * @throws {@link AppmonitorApi.PutRumEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRumEvents(
    request: AppmonitorApi.PutRumEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AppmonitorApi.PutRumEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitors/{Id}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appmonitorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AppmonitorApi.PutRumEventsError,
      },
      options,
    );
  }

  /**
   * Update App Monitor
   *
   * @remarks
   * Updates the configuration of an existing app monitor. When you use this operation, only the
   * parts of the app monitor configuration that you specify in this operation are changed. For any
   * parameters that you omit, the existing values are kept. You can't use this operation to change
   * the tags of an existing app monitor. To change the tags of an existing app monitor, use
   * TagResource. To create a new app monitor, use CreateAppMonitor. After you update an app
   * monitor, sign in to the CloudWatch RUM console to get the updated JavaScript code snippet to
   * add to your web application. For more information, see How do I find a code snippet that I've
   * already generated?
   *
   * @returns Success
   *
   * @throws {@link AppmonitorApi.UpdateAppMonitorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAppMonitor(
    request: AppmonitorApi.UpdateAppMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AppmonitorApi.UpdateAppMonitorError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitor/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appmonitorRequestUpdateAppMonitorSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AppmonitorApi.UpdateAppMonitorError,
      },
      options,
    );
  }
}

export namespace AppmonitorApi {
  export type CreateAppMonitorRequest = {
    body?: AppmonitorRequest;
  };

  export class CreateAppMonitorError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"rumServiceQuotaExceededException", RumServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAppMonitorError> = [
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

  export type DeleteAppMonitorRequest = {
    /** The name of the app monitor to delete. */
    name: string;
  };

  export class DeleteAppMonitorError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAppMonitorError> = [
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

  export type GetAppMonitorRequest = {
    /** The app monitor to retrieve information for. */
    name: string;
  };

  export class GetAppMonitorError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAppMonitorError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type ListAppMonitorsRequest = {
    /**
     * The maximum number of results to return in one operation. The default is 50. The maximum that
     * you can specify is 100.
     */
    maxResults?: number;
    /** Use the token returned by the previous operation to request the next page of results. */
    nextToken?: string;
  };

  export class ListAppMonitorsError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAppMonitorsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type PutRumEventsRequest = {
    /** The ID of the app monitor that is sending this data. */
    id: string;
    body?: AppmonitorsRequest;
  };

  export class PutRumEventsError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRumEventsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type UpdateAppMonitorRequest = {
    /** The name of the app monitor to update. */
    name: string;
    body?: AppmonitorRequestUpdateAppMonitor;
  };

  export class UpdateAppMonitorError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAppMonitorError> = [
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
