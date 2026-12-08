import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchLookupTableApiSchema,
  type XAmzTargetAmazonCloudWatchLookupTableApi,
} from "../models/xamz-target-amazon-cloud-watch-lookup-table-api.js";
import {
  xAmzTargetDeleteLookupTableSchema,
  type XAmzTargetDeleteLookupTable,
} from "../models/xamz-target-delete-lookup-table.js";
import {
  xAmzTargetDescribeLookupTablesSchema,
  type XAmzTargetDescribeLookupTables,
} from "../models/xamz-target-describe-lookup-tables.js";
import {
  xAmzTargetGetLookupTableSchema,
  type XAmzTargetGetLookupTable,
} from "../models/xamz-target-get-lookup-table.js";
import {
  xAmzTargetUpdateLookupTableSchema,
  type XAmzTargetUpdateLookupTable,
} from "../models/xamz-target-update-lookup-table.js";
import type { Servers } from "../servers.js";

export class LookupTableApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Lookup Table
   *
   * @remarks
   * Creates a lookup table by uploading CSV data or from CloudWatch Logs query results. You can use
   * lookup tables to enrich log data in CloudWatch Logs queries with reference data such as user
   * details, application names, or error descriptions. The table name must be unique within your
   * account and Region. You must specify either tableBody or queryId, but not both. If you use
   * tableBody, the CSV content must include a header row with column names, use UTF-8 encoding, and
   * not exceed 10 MB.
   *
   * @returns Success
   *
   * @throws {@link LookupTableApi.CreateLookupTableError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLookupTable(
    request: LookupTableApi.CreateLookupTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LookupTableApi.CreateLookupTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLookupTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchLookupTableApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LookupTableApi.CreateLookupTableError,
      },
      options,
    );
  }

  /**
   * Delete Lookup Table
   *
   * @remarks
   * Deletes a lookup table permanently. This operation cannot be undone. Queries that reference a
   * deleted table will return an error. Before deleting a lookup table, review any saved queries or
   * dashboards that may reference it.
   *
   * @returns Success
   *
   * @throws {@link LookupTableApi.DeleteLookupTableError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLookupTable(
    request: LookupTableApi.DeleteLookupTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LookupTableApi.DeleteLookupTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLookupTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLookupTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LookupTableApi.DeleteLookupTableError,
      },
      options,
    );
  }

  /**
   * Describe Lookup Tables
   *
   * @remarks
   * Retrieves metadata about lookup tables in your account. You can optionally filter the results
   * by table name prefix. Results are sorted by table name in ascending order.
   *
   * @returns Success
   *
   * @throws {@link LookupTableApi.DescribeLookupTablesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLookupTables(
    request: LookupTableApi.DescribeLookupTablesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LookupTableApi.DescribeLookupTablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLookupTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLookupTablesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LookupTableApi.DescribeLookupTablesError,
      },
      options,
    );
  }

  /**
   * Get Lookup Table
   *
   * @remarks
   * Retrieves the full content of a lookup table, including the CSV data.
   *
   * @returns Success
   *
   * @throws {@link LookupTableApi.GetLookupTableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLookupTable(
    request: LookupTableApi.GetLookupTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LookupTableApi.GetLookupTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLookupTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLookupTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LookupTableApi.GetLookupTableError,
      },
      options,
    );
  }

  /**
   * Update Lookup Table
   *
   * @remarks
   * Updates an existing lookup table by replacing all of its content with new CSV data or
   * CloudWatch Logs query results. After the update completes, queries that use this table use the
   * new data. This is a full replacement operation. All existing content is replaced. You must
   * specify either tableBody or queryId, but not both.
   *
   * @returns Success
   *
   * @throws {@link LookupTableApi.UpdateLookupTableError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLookupTable(
    request: LookupTableApi.UpdateLookupTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LookupTableApi.UpdateLookupTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLookupTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateLookupTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LookupTableApi.UpdateLookupTableError,
      },
      options,
    );
  }
}

export namespace LookupTableApi {
  export type CreateLookupTableRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchLookupTableApi;
  };

  export class CreateLookupTableError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLookupTableError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLookupTableRequestParams = {
    xAmzTarget: XAmzTargetDeleteLookupTable;
  };

  export class DeleteLookupTableError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLookupTableError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLookupTablesRequestParams = {
    xAmzTarget: XAmzTargetDescribeLookupTables;
  };

  export class DescribeLookupTablesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLookupTablesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLookupTableRequestParams = {
    xAmzTarget: XAmzTargetGetLookupTable;
  };

  export class GetLookupTableError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLookupTableError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLookupTableRequestParams = {
    xAmzTarget: XAmzTargetUpdateLookupTable;
  };

  export class UpdateLookupTableError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLookupTableError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
