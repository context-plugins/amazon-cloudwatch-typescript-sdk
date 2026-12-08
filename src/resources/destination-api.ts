import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchDestinationApiSchema,
  type XAmzTargetAmazonCloudWatchDestinationApi,
} from "../models/xamz-target-amazon-cloud-watch-destination-api.js";
import {
  xAmzTargetDescribeDestinationsSchema,
  type XAmzTargetDescribeDestinations,
} from "../models/xamz-target-describe-destinations.js";
import {
  xAmzTargetPutDestinationSchema,
  type XAmzTargetPutDestination,
} from "../models/xamz-target-put-destination.js";
import type { Servers } from "../servers.js";

export class DestinationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Destination
   *
   * @remarks
   * Deletes the specified destination, and eventually disables all the subscription filters that
   * publish to it. This operation does not delete the physical resource encapsulated by the
   * destination.
   *
   * @returns Success
   *
   * @throws {@link DestinationApi.DeleteDestinationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDestination(
    request: DestinationApi.DeleteDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DestinationApi.DeleteDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchDestinationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DestinationApi.DeleteDestinationError,
      },
      options,
    );
  }

  /**
   * Describe Destinations
   *
   * @remarks
   * Lists all your destinations. The results are ASCII-sorted by destination name.
   *
   * @returns Success
   *
   * @throws {@link DestinationApi.DescribeDestinationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDestinations(
    request: DestinationApi.DescribeDestinationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DestinationApi.DescribeDestinationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDestinations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDestinationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DestinationApi.DescribeDestinationsError,
      },
      options,
    );
  }

  /**
   * Put Destination
   *
   * @remarks
   * Creates or updates a destination. This operation is used only to create destinations for
   * cross-account subscriptions. A destination encapsulates a physical resource (such as an Amazon
   * Kinesis stream). With a destination, you can subscribe to a real-time stream of log events for
   * a different account, ingested using PutLogEvents. Through an access policy, a destination
   * controls what is written to it. By default, PutDestination does not set any access policy with
   * the destination, which means a cross-account user cannot call PutSubscriptionFilter against
   * this destination. To enable this, the destination owner must call PutDestinationPolicy after
   * PutDestination. To perform a PutDestination operation, you must also have the iam:PassRole
   * permission.
   *
   * @returns Success
   *
   * @throws {@link DestinationApi.PutDestinationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDestination(
    request: DestinationApi.PutDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DestinationApi.PutDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutDestinationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DestinationApi.PutDestinationError,
      },
      options,
    );
  }
}

export namespace DestinationApi {
  export type DeleteDestinationRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchDestinationApi;
  };

  export class DeleteDestinationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDestinationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDestinationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeDestinations;
  };

  export class DescribeDestinationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDestinationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutDestinationRequestParams = {
    xAmzTarget: XAmzTargetPutDestination;
  };

  export class PutDestinationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutDestinationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
