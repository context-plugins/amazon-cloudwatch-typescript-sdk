import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchDeliverySourceApiSchema,
  type XAmzTargetAmazonCloudWatchDeliverySourceApi,
} from "../models/xamz-target-amazon-cloud-watch-delivery-source-api.js";
import {
  xAmzTargetDescribeDeliverySourcesSchema,
  type XAmzTargetDescribeDeliverySources,
} from "../models/xamz-target-describe-delivery-sources.js";
import {
  xAmzTargetGetDeliverySourceSchema,
  type XAmzTargetGetDeliverySource,
} from "../models/xamz-target-get-delivery-source.js";
import {
  xAmzTargetPutDeliverySourceSchema,
  type XAmzTargetPutDeliverySource,
} from "../models/xamz-target-put-delivery-source.js";
import type { Servers } from "../servers.js";

export class DeliverySourceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Delivery Source
   *
   * @remarks
   * Deletes a delivery source. A delivery is a connection between a logical delivery source and a
   * logical delivery destination. You can't delete a delivery source if any current deliveries are
   * associated with it. To find whether any deliveries are associated with this delivery source,
   * use the DescribeDeliveries operation and check the deliverySourceName field in the results.
   *
   * @returns Success
   *
   * @throws {@link DeliverySourceApi.DeleteDeliverySourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDeliverySource(
    request: DeliverySourceApi.DeleteDeliverySourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliverySourceApi.DeleteDeliverySourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDeliverySource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchDeliverySourceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliverySourceApi.DeleteDeliverySourceError,
      },
      options,
    );
  }

  /**
   * Describe Delivery Sources
   *
   * @remarks
   * Retrieves a list of the delivery sources that have been created in the account.
   *
   * @returns Success
   *
   * @throws {@link DeliverySourceApi.DescribeDeliverySourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDeliverySources(
    request: DeliverySourceApi.DescribeDeliverySourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliverySourceApi.DescribeDeliverySourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDeliverySources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDeliverySourcesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliverySourceApi.DescribeDeliverySourcesError,
      },
      options,
    );
  }

  /**
   * Get Delivery Source
   *
   * @remarks
   * Retrieves complete information about one delivery source.
   *
   * @returns Success
   *
   * @throws {@link DeliverySourceApi.GetDeliverySourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDeliverySource(
    request: DeliverySourceApi.GetDeliverySourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliverySourceApi.GetDeliverySourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDeliverySource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDeliverySourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliverySourceApi.GetDeliverySourceError,
      },
      options,
    );
  }

  /**
   * Put Delivery Source
   *
   * @remarks
   * Creates or updates a logical delivery source. A delivery source represents an Amazon Web
   * Services resource that sends logs to an logs delivery destination. The destination can be
   * CloudWatch Logs, Amazon S3, Firehose or X-Ray for sending traces. To configure logs delivery
   * between a delivery destination and an Amazon Web Services service that is supported as a
   * delivery source, you must do the following: Use PutDeliverySource to create a delivery source,
   * which is a logical object that represents the resource that is actually sending the logs. Use
   * PutDeliveryDestination to create a delivery destination, which is a logical object that
   * represents the actual delivery destination. For more information, see PutDeliveryDestination.
   * If you are delivering logs cross-account, you must use PutDeliveryDestinationPolicy in the
   * destination account to assign an IAM policy to the destination. This policy allows delivery to
   * that destination. Use CreateDelivery to create a delivery by pairing exactly one delivery
   * source and one delivery destination. For more information, see CreateDelivery. You can
   * configure a single delivery source to send logs to multiple destinations by creating multiple
   * deliveries.
   *
   * @returns Success
   *
   * @throws {@link DeliverySourceApi.PutDeliverySourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDeliverySource(
    request: DeliverySourceApi.PutDeliverySourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliverySourceApi.PutDeliverySourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutDeliverySource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutDeliverySourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliverySourceApi.PutDeliverySourceError,
      },
      options,
    );
  }
}

export namespace DeliverySourceApi {
  export type DeleteDeliverySourceRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliverySourceApi;
  };

  export class DeleteDeliverySourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeliverySourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDeliverySourcesRequestParams = {
    xAmzTarget: XAmzTargetDescribeDeliverySources;
  };

  export class DescribeDeliverySourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDeliverySourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDeliverySourceRequestParams = {
    xAmzTarget: XAmzTargetGetDeliverySource;
  };

  export class GetDeliverySourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeliverySourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutDeliverySourceRequestParams = {
    xAmzTarget: XAmzTargetPutDeliverySource;
  };

  export class PutDeliverySourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutDeliverySourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
