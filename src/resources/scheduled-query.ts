import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchScheduledQueryApiSchema,
  type XAmzTargetAmazonCloudWatchScheduledQueryApi,
} from "../models/xamz-target-amazon-cloud-watch-scheduled-query-api.js";
import {
  xAmzTargetDeleteScheduledQuerySchema,
  type XAmzTargetDeleteScheduledQuery,
} from "../models/xamz-target-delete-scheduled-query.js";
import {
  xAmzTargetGetScheduledQuerySchema,
  type XAmzTargetGetScheduledQuery,
} from "../models/xamz-target-get-scheduled-query.js";
import {
  xAmzTargetListScheduledQueriesSchema,
  type XAmzTargetListScheduledQueries,
} from "../models/xamz-target-list-scheduled-queries.js";
import {
  xAmzTargetUpdateScheduledQuerySchema,
  type XAmzTargetUpdateScheduledQuery,
} from "../models/xamz-target-update-scheduled-query.js";
import type { Servers } from "../servers.js";

export class ScheduledQuery {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Scheduled Query
   *
   * @remarks
   * Creates a scheduled query that runs CloudWatch Logs Insights queries at regular intervals.
   * Scheduled queries enable proactive monitoring by automatically executing queries to detect
   * patterns and anomalies in your log data. Query results can be delivered to Amazon S3 for
   * analysis or further processing.
   *
   * @returns Success
   *
   * @throws {@link ScheduledQuery.CreateScheduledQueryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createScheduledQuery(
    request: ScheduledQuery.CreateScheduledQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledQuery.CreateScheduledQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateScheduledQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchScheduledQueryApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledQuery.CreateScheduledQueryError,
      },
      options,
    );
  }

  /**
   * Delete Scheduled Query
   *
   * @remarks
   * Deletes a scheduled query and stops all future executions. This operation also removes any
   * configured actions and associated resources.
   *
   * @returns Success
   *
   * @throws {@link ScheduledQuery.DeleteScheduledQueryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteScheduledQuery(
    request: ScheduledQuery.DeleteScheduledQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledQuery.DeleteScheduledQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteScheduledQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteScheduledQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledQuery.DeleteScheduledQueryError,
      },
      options,
    );
  }

  /**
   * Get Scheduled Query
   *
   * @remarks
   * Retrieves details about a specific scheduled query, including its configuration, execution
   * status, and metadata.
   *
   * @returns Success
   *
   * @throws {@link ScheduledQuery.GetScheduledQueryError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getScheduledQuery(
    request: ScheduledQuery.GetScheduledQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledQuery.GetScheduledQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetScheduledQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetScheduledQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledQuery.GetScheduledQueryError,
      },
      options,
    );
  }

  /**
   * List Scheduled Queries
   *
   * @remarks
   * Lists all scheduled queries in your account and region. You can filter results by state to show
   * only enabled or disabled queries.
   *
   * @returns Success
   *
   * @throws {@link ScheduledQuery.ListScheduledQueriesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listScheduledQueries(
    request: ScheduledQuery.ListScheduledQueriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledQuery.ListScheduledQueriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListScheduledQueries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListScheduledQueriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledQuery.ListScheduledQueriesError,
      },
      options,
    );
  }

  /**
   * Update Scheduled Query
   *
   * @remarks
   * Updates an existing scheduled query with new configuration. This operation uses PUT semantics,
   * allowing modification of query parameters, schedule, and destinations.
   *
   * @returns Success
   *
   * @throws {@link ScheduledQuery.UpdateScheduledQueryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateScheduledQuery(
    request: ScheduledQuery.UpdateScheduledQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledQuery.UpdateScheduledQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateScheduledQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateScheduledQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledQuery.UpdateScheduledQueryError,
      },
      options,
    );
  }
}

export namespace ScheduledQuery {
  export type CreateScheduledQueryRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchScheduledQueryApi;
  };

  export class CreateScheduledQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateScheduledQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteScheduledQueryRequestParams = {
    xAmzTarget: XAmzTargetDeleteScheduledQuery;
  };

  export class DeleteScheduledQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduledQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetScheduledQueryRequestParams = {
    xAmzTarget: XAmzTargetGetScheduledQuery;
  };

  export class GetScheduledQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetScheduledQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListScheduledQueriesRequestParams = {
    xAmzTarget: XAmzTargetListScheduledQueries;
  };

  export class ListScheduledQueriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListScheduledQueriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateScheduledQueryRequestParams = {
    xAmzTarget: XAmzTargetUpdateScheduledQuery;
  };

  export class UpdateScheduledQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScheduledQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
