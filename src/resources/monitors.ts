import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { createMonitorOutputSchema, type CreateMonitorOutput } from "../models/create-monitor-output.js";
import { getMonitorOutputSchema, type GetMonitorOutput } from "../models/get-monitor-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  internetmonitorConflictExceptionSchema,
  type InternetmonitorConflictException,
} from "../models/internetmonitor-conflict-exception.js";
import {
  internetmonitorResourceNotFoundExceptionSchema,
  type InternetmonitorResourceNotFoundException,
} from "../models/internetmonitor-resource-not-found-exception.js";
import {
  internetmonitorThrottlingExceptionSchema,
  type InternetmonitorThrottlingException,
} from "../models/internetmonitor-throttling-exception.js";
import { listMonitorsOutputSchema, type ListMonitorsOutput } from "../models/list-monitors-output.js";
import { updateMonitorOutputSchema, type UpdateMonitorOutput } from "../models/update-monitor-output.js";
import {
  v20210603MonitorsRequestUpdateMonitorSchema,
  type V20210603MonitorsRequestUpdateMonitor,
} from "../models/v20210603-monitors-request-update-monitor.js";
import {
  v20210603MonitorsRequestSchema,
  type V20210603MonitorsRequest,
} from "../models/v20210603-monitors-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Monitors {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Monitor
   *
   * @remarks
   * Creates a monitor in Amazon CloudWatch Internet Monitor. A monitor is built based on
   * information from the application resources that you add: VPCs, Network Load Balancers (NLBs),
   * Amazon CloudFront distributions, and Amazon WorkSpaces directories. Internet Monitor then
   * publishes internet measurements from Amazon Web Services that are specific to the
   * city-networks. That is, the locations and ASNs (typically internet service providers or ISPs),
   * where clients access your application. For more information, see Using Amazon CloudWatch
   * Internet Monitor in the Amazon CloudWatch User Guide. When you create a monitor, you choose the
   * percentage of traffic that you want to monitor. You can also set a maximum limit for the number
   * of city-networks where client traffic is monitored, that caps the total traffic that Internet
   * Monitor monitors. A city-network maximum is the limit of city-networks, but you only pay for
   * the number of city-networks that are actually monitored. You can update your monitor at any
   * time to change the percentage of traffic to monitor or the city-networks maximum. For more
   * information, see Choosing a city-network maximum value in the Amazon CloudWatch User Guide.
   *
   * @returns Success
   *
   * @throws {@link Monitors.CreateMonitorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMonitor(
    request: Monitors.CreateMonitorRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateMonitorOutput, Monitors.CreateMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi("/v20210603/Monitors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v20210603MonitorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMonitorOutputSchema },
        errorFactory: Monitors.CreateMonitorError,
      },
      options,
    );
  }

  /**
   * Delete Monitor
   *
   * @remarks
   * Deletes a monitor in Amazon CloudWatch Internet Monitor.
   *
   * @returns Success
   *
   * @throws {@link Monitors.DeleteMonitorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMonitor(
    request: Monitors.DeleteMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Monitors.DeleteMonitorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi("/v20210603/Monitors/{MonitorName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MonitorName", value: request.monitorName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Monitors.DeleteMonitorError,
      },
      options,
    );
  }

  /**
   * Get Monitor
   *
   * @remarks
   * Gets information about a monitor in Amazon CloudWatch Internet Monitor based on a monitor name.
   * The information returned includes the Amazon Resource Name (ARN), create time, modified time,
   * resources included in the monitor, and status information.
   *
   * @returns Success
   *
   * @throws {@link Monitors.GetMonitorError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMonitor(
    request: Monitors.GetMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMonitorOutput, Monitors.GetMonitorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi("/v20210603/Monitors/{MonitorName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MonitorName", value: request.monitorName, schema: s.string() }],
        query: [{ name: "LinkedAccountId", value: request.linkedAccountId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMonitorOutputSchema },
        errorFactory: Monitors.GetMonitorError,
      },
      options,
    );
  }

  /**
   * List Monitors
   *
   * @remarks
   * Lists all of your monitors for Amazon CloudWatch Internet Monitor and their statuses, along
   * with the Amazon Resource Name (ARN) and name of each monitor.
   *
   * @returns Success
   *
   * @throws {@link Monitors.ListMonitorsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMonitors(
    request: Monitors.ListMonitorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMonitorsOutput, Monitors.ListMonitorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi("/v20210603/Monitors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "MonitorStatus", value: request.monitorStatus, schema: s.optional(s.string()) },
          {
            name: "IncludeLinkedAccounts",
            value: request.includeLinkedAccounts,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMonitorsOutputSchema },
        errorFactory: Monitors.ListMonitorsError,
      },
      options,
    );
  }

  /**
   * Update Monitor
   *
   * @remarks
   * Updates a monitor. You can update a monitor to change the percentage of traffic to monitor or
   * the maximum number of city-networks (locations and ASNs), to add or remove resources, or to
   * change the status of the monitor. Note that you can't change the name of a monitor. The
   * city-network maximum that you choose is the limit, but you only pay for the number of
   * city-networks that are actually monitored. For more information, see Choosing a city-network
   * maximum value in the Amazon CloudWatch User Guide.
   *
   * @returns Success
   *
   * @throws {@link Monitors.UpdateMonitorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMonitor(
    request: Monitors.UpdateMonitorRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateMonitorOutput, Monitors.UpdateMonitorError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi("/v20210603/Monitors/{MonitorName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MonitorName", value: request.monitorName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v20210603MonitorsRequestUpdateMonitorSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateMonitorOutputSchema },
        errorFactory: Monitors.UpdateMonitorError,
      },
      options,
    );
  }
}

export namespace Monitors {
  export type CreateMonitorRequest = {
    body?: V20210603MonitorsRequest;
  };

  export class CreateMonitorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internetmonitorConflictException", InternetmonitorConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMonitorError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "internetmonitorConflictException",
        decode: { kind: "json", schema: internetmonitorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteMonitorRequest = {
    /** The name of the monitor to delete. */
    monitorName: string;
  };

  export class DeleteMonitorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMonitorError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetMonitorRequest = {
    /** The name of the monitor. */
    monitorName: string;
    /**
     * The account ID for an account that you've set up cross-account sharing for in Amazon
     * CloudWatch Internet Monitor. You configure cross-account sharing by using Amazon CloudWatch
     * Observability Access Manager. For more information, see Internet Monitor cross-account
     * observability in the Amazon CloudWatch Internet Monitor User Guide.
     */
    linkedAccountId?: string;
  };

  export class GetMonitorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMonitorError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListMonitorsRequest = {
    /** The token for the next set of results. You receive this token from a previous call. */
    nextToken?: string;
    /** The number of monitor objects that you want to return with this call. */
    maxResults?: number;
    /**
     * The status of a monitor. This includes the status of the data processing for the monitor and
     * the status of the monitor itself. For information about the statuses for a monitor, see
     * Monitor.
     */
    monitorStatus?: string;
    /**
     * A boolean option that you can set to TRUE to include monitors for linked accounts in a list
     * of monitors, when you've set up cross-account sharing in Amazon CloudWatch Internet Monitor.
     * You configure cross-account sharing by using Amazon CloudWatch Observability Access Manager.
     * For more information, see Internet Monitor cross-account observability in the Amazon
     * CloudWatch Internet Monitor User Guide.
     */
    includeLinkedAccounts?: boolean;
  };

  export class ListMonitorsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMonitorsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateMonitorRequest = {
    /** The name of the monitor. */
    monitorName: string;
    body?: V20210603MonitorsRequestUpdateMonitor;
  };

  export class UpdateMonitorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorResourceNotFoundException", InternetmonitorResourceNotFoundException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMonitorError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "internetmonitorResourceNotFoundException",
        decode: { kind: "json", schema: internetmonitorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
