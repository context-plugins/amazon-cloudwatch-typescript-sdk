import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchDeliveryApiSchema,
  type XAmzTargetAmazonCloudWatchDeliveryApi,
} from "../models/xamz-target-amazon-cloud-watch-delivery-api.js";
import {
  xAmzTargetDeleteDeliverySchema,
  type XAmzTargetDeleteDelivery,
} from "../models/xamz-target-delete-delivery.js";
import {
  xAmzTargetDescribeDeliveriesSchema,
  type XAmzTargetDescribeDeliveries,
} from "../models/xamz-target-describe-deliveries.js";
import {
  xAmzTargetGetDeliverySchema,
  type XAmzTargetGetDelivery,
} from "../models/xamz-target-get-delivery.js";
import type { Servers } from "../servers.js";

export class DeliveryApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Delivery
   *
   * @remarks
   * Creates a delivery. A delivery is a connection between a logical delivery source and a logical
   * delivery destination that you have already created. Only some Amazon Web Services services
   * support being configured as a delivery source using this operation. These services are listed
   * as Supported [V2 Permissions] in the table at Enabling logging from Amazon Web Services
   * services. A delivery destination can represent a log group in CloudWatch Logs, an Amazon S3
   * bucket, a delivery stream in Firehose, or X-Ray. To configure logs delivery between a supported
   * Amazon Web Services service and a destination, you must do the following: Create a delivery
   * source, which is a logical object that represents the resource that is actually sending the
   * logs. For more information, see PutDeliverySource. Create a delivery destination, which is a
   * logical object that represents the actual delivery destination. For more information, see
   * PutDeliveryDestination. If you are delivering logs cross-account, you must use
   * PutDeliveryDestinationPolicy in the destination account to assign an IAM policy to the
   * destination. This policy allows delivery to that destination. Use CreateDelivery to create a
   * delivery by pairin
   *
   * @returns Success
   *
   * @throws {@link DeliveryApi.CreateDeliveryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDelivery(
    request: DeliveryApi.CreateDeliveryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryApi.CreateDeliveryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDelivery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchDeliveryApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryApi.CreateDeliveryError,
      },
      options,
    );
  }

  /**
   * Delete Delivery
   *
   * @remarks
   * Deletes a delivery. A delivery is a connection between a logical delivery source and a logical
   * delivery destination. Deleting a delivery only deletes the connection between the delivery
   * source and delivery destination. It does not delete the delivery destination or the delivery
   * source.
   *
   * @returns Success
   *
   * @throws {@link DeliveryApi.DeleteDeliveryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDelivery(
    request: DeliveryApi.DeleteDeliveryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryApi.DeleteDeliveryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDelivery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDeliverySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryApi.DeleteDeliveryError,
      },
      options,
    );
  }

  /**
   * Describe Deliveries
   *
   * @remarks
   * Retrieves a list of the deliveries that have been created in the account. A delivery is a
   * connection between a delivery source and a delivery destination . A delivery source represents
   * an Amazon Web Services resource that sends logs to an logs delivery destination. The
   * destination can be CloudWatch Logs, Amazon S3, Firehose or X-Ray. Only some Amazon Web Services
   * services support being configured as a delivery source. These services are listed in Enable
   * logging from Amazon Web Services services.
   *
   * @returns Success
   *
   * @throws {@link DeliveryApi.DescribeDeliveriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDeliveries(
    request: DeliveryApi.DescribeDeliveriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryApi.DescribeDeliveriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDeliveries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDeliveriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryApi.DescribeDeliveriesError,
      },
      options,
    );
  }

  /**
   * Get Delivery
   *
   * @remarks
   * Returns complete information about one logical delivery. A delivery is a connection between a
   * delivery source and a delivery destination . A delivery source represents an Amazon Web
   * Services resource that sends logs to an logs delivery destination. The destination can be
   * CloudWatch Logs, Amazon S3, or Firehose. Only some Amazon Web Services services support being
   * configured as a delivery source. These services are listed in Enable logging from Amazon Web
   * Services services. You need to specify the delivery id in this operation. You can find the IDs
   * of the deliveries in your account with the DescribeDeliveries operation.
   *
   * @returns Success
   *
   * @throws {@link DeliveryApi.GetDeliveryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDelivery(
    request: DeliveryApi.GetDeliveryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryApi.GetDeliveryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDelivery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDeliverySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryApi.GetDeliveryError,
      },
      options,
    );
  }
}

export namespace DeliveryApi {
  export type CreateDeliveryRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliveryApi;
  };

  export class CreateDeliveryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeliveryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDeliveryRequestParams = {
    xAmzTarget: XAmzTargetDeleteDelivery;
  };

  export class DeleteDeliveryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeliveryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDeliveriesRequestParams = {
    xAmzTarget: XAmzTargetDescribeDeliveries;
  };

  export class DescribeDeliveriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDeliveriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDeliveryRequestParams = {
    xAmzTarget: XAmzTargetGetDelivery;
  };

  export class GetDeliveryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeliveryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
