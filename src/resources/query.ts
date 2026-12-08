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
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  internetmonitorThrottlingExceptionSchema,
  type InternetmonitorThrottlingException,
} from "../models/internetmonitor-throttling-exception.js";
import { startQueryOutputSchema, type StartQueryOutput } from "../models/start-query-output.js";
import {
  v20210603MonitorsQueriesRequestSchema,
  type V20210603MonitorsQueriesRequest,
} from "../models/v20210603-monitors-queries-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetAmazonCloudWatchQueryApiSchema,
  type XAmzTargetAmazonCloudWatchQueryApi,
} from "../models/xamz-target-amazon-cloud-watch-query-api.js";
import { xAmzTargetStartQuerySchema, type XAmzTargetStartQuery } from "../models/xamz-target-start-query.js";
import { xAmzTargetStopQuerySchema, type XAmzTargetStopQuery } from "../models/xamz-target-stop-query.js";
import type { Servers } from "../servers.js";

export class Query {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Queries
   *
   * @remarks
   * Returns a list of CloudWatch Logs Insights queries that are scheduled, running, or have been
   * run recently in this account. You can request all queries or limit it to queries of a specific
   * log group or queries with a certain status. This operation includes both interactive queries
   * started directly by users and automated queries executed by scheduled query configurations.
   * Scheduled query executions appear in the results alongside manually initiated queries,
   * providing visibility into all query activity in your account.
   *
   * @returns Success
   *
   * @throws {@link Query.DescribeQueriesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeQueries(
    request: Query.DescribeQueriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Query.DescribeQueriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeQueries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchQueryApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Query.DescribeQueriesError,
      },
      options,
    );
  }

  /**
   * Start Query
   *
   * @remarks
   * Starts a query of one or more log groups or data sources using CloudWatch Logs Insights. You
   * specify the log groups or data sources and time range to query and the query string to use. You
   * can query up to 10 data sources in a single query. For more information, see CloudWatch Logs
   * Insights Query Syntax. After you run a query using StartQuery, the query results are stored by
   * CloudWatch Logs. You can use GetQueryResults to retrieve the results of a query, using the
   * queryId that StartQuery returns. Interactive queries started with StartQuery share concurrency
   * limits with automated scheduled query executions. Both types of queries count toward the same
   * regional concurrent query quota, so high scheduled query activity may affect the availability
   * of concurrent slots for interactive queries. To specify the log groups to query, a StartQuery
   * operation must include one of the following: Either exactly one of the following parameters:
   * logGroupName, logGroupNames, or logGroupIdentifiers Or the queryString must include a SOURCE
   * command to select log groups for the query. The SOURCE command can select log groups based on
   * log group name prefix, account ID, and log class, or select data sources us
   *
   * @returns Success
   *
   * @throws {@link Query.StartQuery2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startQuery2(
    request: Query.StartQuery2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Query.StartQuery2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Query.StartQuery2Error,
      },
      options,
    );
  }

  /**
   * Start Query
   *
   * @remarks
   * Start a query to return data for a specific query type for the Amazon CloudWatch Internet
   * Monitor query interface. Specify a time period for the data that you want returned by using
   * StartTime and EndTime. You filter the query results to return by providing parameters that you
   * specify with FilterParameters. For more information about using the query interface, including
   * examples, see Using the Amazon CloudWatch Internet Monitor query interface in the Amazon
   * CloudWatch Internet Monitor User Guide.
   *
   * @returns Success
   *
   * @throws {@link Query.StartQueryAmazonCloudWatchQueryApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startQueryAmazonCloudWatchQueryApi(
    request: Query.StartQueryAmazonCloudWatchQueryApiRequest,
    options?: RequestOptions,
  ): ApiPromise<StartQueryOutput, Query.StartQueryAmazonCloudWatchQueryApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi(
          "/v20210603/Monitors/{MonitorName}/Queries",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MonitorName", value: request.monitorName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v20210603MonitorsQueriesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startQueryOutputSchema },
        errorFactory: Query.StartQueryAmazonCloudWatchQueryApiError,
      },
      options,
    );
  }

  /**
   * Stop Query
   *
   * @remarks
   * Stops a CloudWatch Logs Insights query that is in progress. If the query has already ended, the
   * operation returns an error indicating that the specified query is not running. This operation
   * can be used to cancel both interactive queries and individual scheduled query executions. When
   * used with scheduled queries, StopQuery cancels only the specific execution identified by the
   * query ID, not the scheduled query configuration itself.
   *
   * @returns Success
   *
   * @throws {@link Query.StopQuery2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopQuery2(
    request: Query.StopQuery2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Query.StopQuery2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Query.StopQuery2Error,
      },
      options,
    );
  }

  /**
   * Stop Query
   *
   * @remarks
   * Stop a query that is progress for a specific monitor.
   *
   * @returns Success
   *
   * @throws {@link Query.StopQueryAmazonCloudWatchQueryApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopQueryAmazonCloudWatchQueryApi(
    request: Query.StopQueryAmazonCloudWatchQueryApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Query.StopQueryAmazonCloudWatchQueryApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi(
          "/v20210603/Monitors/{MonitorName}/Queries/{QueryId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "MonitorName", value: request.monitorName, schema: s.string() },
          { name: "QueryId", value: request.queryId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Query.StopQueryAmazonCloudWatchQueryApiError,
      },
      options,
    );
  }
}

export namespace Query {
  export type DescribeQueriesRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchQueryApi;
  };

  export class DescribeQueriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeQueriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartQuery2Request = {
    xAmzTarget: XAmzTargetStartQuery;
  };

  export class StartQuery2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartQuery2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartQueryAmazonCloudWatchQueryApiRequest = {
    /** The name of the monitor to query. */
    monitorName: string;
    body?: V20210603MonitorsQueriesRequest;
  };

  export class StartQueryAmazonCloudWatchQueryApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartQueryAmazonCloudWatchQueryApiError> = [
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

  export type StopQuery2Request = {
    xAmzTarget: XAmzTargetStopQuery;
  };

  export class StopQuery2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopQuery2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StopQueryAmazonCloudWatchQueryApiRequest = {
    /** The name of the monitor. */
    monitorName: string;
    /**
     * The ID of the query that you want to stop. A QueryId is an internally-generated identifier
     * for a specific query.
     */
    queryId: string;
  };

  export class StopQueryAmazonCloudWatchQueryApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopQueryAmazonCloudWatchQueryApiError> = [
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
}
