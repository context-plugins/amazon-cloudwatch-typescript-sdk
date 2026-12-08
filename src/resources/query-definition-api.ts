import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchQueryDefinitionApiSchema,
  type XAmzTargetAmazonCloudWatchQueryDefinitionApi,
} from "../models/xamz-target-amazon-cloud-watch-query-definition-api.js";
import {
  xAmzTargetDescribeQueryDefinitionsSchema,
  type XAmzTargetDescribeQueryDefinitions,
} from "../models/xamz-target-describe-query-definitions.js";
import {
  xAmzTargetPutQueryDefinitionSchema,
  type XAmzTargetPutQueryDefinition,
} from "../models/xamz-target-put-query-definition.js";
import type { Servers } from "../servers.js";

export class QueryDefinitionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Query Definition
   *
   * @remarks
   * Deletes a saved CloudWatch Logs Insights query definition. A query definition contains details
   * about a saved CloudWatch Logs Insights query. Each DeleteQueryDefinition operation can delete
   * one query definition. You must have the logs:DeleteQueryDefinition permission to be able to
   * perform this operation.
   *
   * @returns Success
   *
   * @throws {@link QueryDefinitionApi.DeleteQueryDefinitionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteQueryDefinition(
    request: QueryDefinitionApi.DeleteQueryDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryDefinitionApi.DeleteQueryDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteQueryDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchQueryDefinitionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryDefinitionApi.DeleteQueryDefinitionError,
      },
      options,
    );
  }

  /**
   * Describe Query Definitions
   *
   * @remarks
   * This operation returns a paginated list of your saved CloudWatch Logs Insights query
   * definitions. You can retrieve query definitions from the current account or from a source
   * account that is linked to the current account. You can use the queryDefinitionNamePrefix
   * parameter to limit the results to only the query definitions that have names that start with a
   * certain string.
   *
   * @returns Success
   *
   * @throws {@link QueryDefinitionApi.DescribeQueryDefinitionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeQueryDefinitions(
    request: QueryDefinitionApi.DescribeQueryDefinitionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryDefinitionApi.DescribeQueryDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeQueryDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeQueryDefinitionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryDefinitionApi.DescribeQueryDefinitionsError,
      },
      options,
    );
  }

  /**
   * Put Query Definition
   *
   * @remarks
   * Creates or updates a query definition for CloudWatch Logs Insights. For more information, see
   * Analyzing Log Data with CloudWatch Logs Insights. To update a query definition, specify its
   * queryDefinitionId in your request. The values of name, queryString, and logGroupNames are
   * changed to the values that you specify in your update operation. No current values are retained
   * from the current query definition. For example, imagine updating a current query definition
   * that includes log groups. If you don't specify the logGroupNames parameter in your update
   * operation, the query definition changes to contain no log groups. You must have the
   * logs:PutQueryDefinition permission to be able to perform this operation.
   *
   * @returns Success
   *
   * @throws {@link QueryDefinitionApi.PutQueryDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putQueryDefinition(
    request: QueryDefinitionApi.PutQueryDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryDefinitionApi.PutQueryDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutQueryDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutQueryDefinitionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryDefinitionApi.PutQueryDefinitionError,
      },
      options,
    );
  }
}

export namespace QueryDefinitionApi {
  export type DeleteQueryDefinitionRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchQueryDefinitionApi;
  };

  export class DeleteQueryDefinitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQueryDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeQueryDefinitionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeQueryDefinitions;
  };

  export class DescribeQueryDefinitionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeQueryDefinitionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutQueryDefinitionRequestParams = {
    xAmzTarget: XAmzTargetPutQueryDefinition;
  };

  export class PutQueryDefinitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutQueryDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
