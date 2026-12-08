import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchTransformerApiSchema,
  type XAmzTargetAmazonCloudWatchTransformerApi,
} from "../models/xamz-target-amazon-cloud-watch-transformer-api.js";
import {
  xAmzTargetGetTransformerSchema,
  type XAmzTargetGetTransformer,
} from "../models/xamz-target-get-transformer.js";
import {
  xAmzTargetPutTransformerSchema,
  type XAmzTargetPutTransformer,
} from "../models/xamz-target-put-transformer.js";
import {
  xAmzTargetTestTransformerSchema,
  type XAmzTargetTestTransformer,
} from "../models/xamz-target-test-transformer.js";
import type { Servers } from "../servers.js";

export class Transformer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Transformer
   *
   * @remarks
   * Deletes the log transformer for the specified log group. As soon as you do this, the
   * transformation of incoming log events according to that transformer stops. If this account has
   * an account-level transformer that applies to this log group, the log group begins using that
   * account-level transformer when this log-group level transformer is deleted. After you delete a
   * transformer, be sure to edit any metric filters or subscription filters that relied on the
   * transformed versions of the log events.
   *
   * @returns Success
   *
   * @throws {@link Transformer.DeleteTransformerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTransformer(
    request: Transformer.DeleteTransformerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformer.DeleteTransformerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTransformer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchTransformerApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformer.DeleteTransformerError,
      },
      options,
    );
  }

  /**
   * Get Transformer
   *
   * @remarks
   * Returns the information about the log transformer associated with this log group. This
   * operation returns data only for transformers created at the log group level. To get information
   * for an account-level transformer, use DescribeAccountPolicies.
   *
   * @returns Success
   *
   * @throws {@link Transformer.GetTransformerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTransformer(
    request: Transformer.GetTransformerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformer.GetTransformerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTransformer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTransformerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformer.GetTransformerError,
      },
      options,
    );
  }

  /**
   * Put Transformer
   *
   * @remarks
   * Creates or updates a log transformer for a single log group. You use log transformers to
   * transform log events into a different format, making them easier for you to process and
   * analyze. You can also transform logs from different sources into standardized formats that
   * contains relevant, source-specific information. After you have created a transformer,
   * CloudWatch Logs performs the transformations at the time of log ingestion. You can then refer
   * to the transformed versions of the logs during operations such as querying with CloudWatch Logs
   * Insights or creating metric filters or subscription filers. You can also use a transformer to
   * copy metadata from metadata keys into the log events themselves. This metadata can include log
   * group name, log stream name, account ID and Region. A transformer for a log group is a series
   * of processors, where each processor applies one type of transformation to the log events
   * ingested into this log group. The processors work one after another, in the order that you list
   * them, like a pipeline. For more information about the available processors to use in a
   * transformer, see Processors that you can use. Having log events in standardized format enables
   * visibi
   *
   * @returns Success
   *
   * @throws {@link Transformer.PutTransformerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putTransformer(
    request: Transformer.PutTransformerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformer.PutTransformerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutTransformer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutTransformerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformer.PutTransformerError,
      },
      options,
    );
  }

  /**
   * Test Transformer
   *
   * @remarks
   * Use this operation to test a log transformer. You enter the transformer configuration and a set
   * of log events to test with. The operation responds with an array that includes the original log
   * events and the transformed versions.
   *
   * @returns Success
   *
   * @throws {@link Transformer.TestTransformerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  testTransformer(
    request: Transformer.TestTransformerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transformer.TestTransformerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestTransformer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestTransformerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Transformer.TestTransformerError,
      },
      options,
    );
  }
}

export namespace Transformer {
  export type DeleteTransformerRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchTransformerApi;
  };

  export class DeleteTransformerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTransformerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetTransformerRequestParams = {
    xAmzTarget: XAmzTargetGetTransformer;
  };

  export class GetTransformerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTransformerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutTransformerRequestParams = {
    xAmzTarget: XAmzTargetPutTransformer;
  };

  export class PutTransformerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutTransformerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TestTransformerRequestParams = {
    xAmzTarget: XAmzTargetTestTransformer;
  };

  export class TestTransformerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TestTransformerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
