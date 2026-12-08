import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchDeliveryDestinationApiSchema,
  type XAmzTargetAmazonCloudWatchDeliveryDestinationApi,
} from "../models/xamz-target-amazon-cloud-watch-delivery-destination-api.js";
import {
  xAmzTargetDescribeDeliveryDestinationsSchema,
  type XAmzTargetDescribeDeliveryDestinations,
} from "../models/xamz-target-describe-delivery-destinations.js";
import {
  xAmzTargetGetDeliveryDestinationSchema,
  type XAmzTargetGetDeliveryDestination,
} from "../models/xamz-target-get-delivery-destination.js";
import {
  xAmzTargetPutDeliveryDestinationSchema,
  type XAmzTargetPutDeliveryDestination,
} from "../models/xamz-target-put-delivery-destination.js";
import type { Servers } from "../servers.js";

export class DeliveryDestinationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Delivery Destination
   *
   * @remarks
   * Deletes a delivery destination. A delivery is a connection between a logical delivery source
   * and a logical delivery destination. You can't delete a delivery destination if any current
   * deliveries are associated with it. To find whether any deliveries are associated with this
   * delivery destination, use the DescribeDeliveries operation and check the deliveryDestinationArn
   * field in the results.
   *
   * @returns Success
   *
   * @throws {@link DeliveryDestinationApi.DeleteDeliveryDestinationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDeliveryDestination(
    request: DeliveryDestinationApi.DeleteDeliveryDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryDestinationApi.DeleteDeliveryDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDeliveryDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchDeliveryDestinationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryDestinationApi.DeleteDeliveryDestinationError,
      },
      options,
    );
  }

  /**
   * Describe Delivery Destinations
   *
   * @remarks
   * Retrieves a list of the delivery destinations that have been created in the account.
   *
   * @returns Success
   *
   * @throws {@link DeliveryDestinationApi.DescribeDeliveryDestinationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDeliveryDestinations(
    request: DeliveryDestinationApi.DescribeDeliveryDestinationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryDestinationApi.DescribeDeliveryDestinationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDeliveryDestinations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDeliveryDestinationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryDestinationApi.DescribeDeliveryDestinationsError,
      },
      options,
    );
  }

  /**
   * Get Delivery Destination
   *
   * @remarks
   * Retrieves complete information about one delivery destination.
   *
   * @returns Success
   *
   * @throws {@link DeliveryDestinationApi.GetDeliveryDestinationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDeliveryDestination(
    request: DeliveryDestinationApi.GetDeliveryDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryDestinationApi.GetDeliveryDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDeliveryDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDeliveryDestinationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryDestinationApi.GetDeliveryDestinationError,
      },
      options,
    );
  }

  /**
   * Put Delivery Destination
   *
   * @remarks
   * Creates or updates a logical delivery destination. A delivery destination is an Amazon Web
   * Services resource that represents an Amazon Web Services service that logs can be sent to.
   * CloudWatch Logs, Amazon S3, and Firehose are supported as logs delivery destinations and X-Ray
   * as the trace delivery destination. To configure logs delivery between a supported Amazon Web
   * Services service and a destination, you must do the following: Create a delivery source, which
   * is a logical object that represents the resource that is actually sending the logs. For more
   * information, see PutDeliverySource. Use PutDeliveryDestination to create a delivery destination
   * in the same account of the actual delivery destination. The delivery destination that you
   * create is a logical object that represents the actual delivery destination. If you are
   * delivering logs cross-account, you must use PutDeliveryDestinationPolicy in the destination
   * account to assign an IAM policy to the destination. This policy allows delivery to that
   * destination. Use CreateDelivery to create a delivery by pairing exactly one delivery source and
   * one delivery destination. For more information, see CreateDelivery. You can configure a singl
   *
   * @returns Success
   *
   * @throws {@link DeliveryDestinationApi.PutDeliveryDestinationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDeliveryDestination(
    request: DeliveryDestinationApi.PutDeliveryDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryDestinationApi.PutDeliveryDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutDeliveryDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutDeliveryDestinationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryDestinationApi.PutDeliveryDestinationError,
      },
      options,
    );
  }
}

export namespace DeliveryDestinationApi {
  export type DeleteDeliveryDestinationRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliveryDestinationApi;
  };

  export class DeleteDeliveryDestinationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeliveryDestinationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDeliveryDestinationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeDeliveryDestinations;
  };

  export class DescribeDeliveryDestinationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDeliveryDestinationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDeliveryDestinationRequestParams = {
    xAmzTarget: XAmzTargetGetDeliveryDestination;
  };

  export class GetDeliveryDestinationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeliveryDestinationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutDeliveryDestinationRequestParams = {
    xAmzTarget: XAmzTargetPutDeliveryDestination;
  };

  export class PutDeliveryDestinationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutDeliveryDestinationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
