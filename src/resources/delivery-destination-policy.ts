import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApiSchema,
  type XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi,
} from "../models/xamz-target-amazon-cloud-watch-delivery-destination-policy-api.js";
import {
  xAmzTargetGetDeliveryDestinationPolicySchema,
  type XAmzTargetGetDeliveryDestinationPolicy,
} from "../models/xamz-target-get-delivery-destination-policy.js";
import {
  xAmzTargetPutDeliveryDestinationPolicySchema,
  type XAmzTargetPutDeliveryDestinationPolicy,
} from "../models/xamz-target-put-delivery-destination-policy.js";
import type { Servers } from "../servers.js";

export class DeliveryDestinationPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Delivery Destination Policy
   *
   * @remarks
   * Deletes a delivery destination policy. For more information about these policies, see
   * PutDeliveryDestinationPolicy.
   *
   * @returns Success
   *
   * @throws {@link DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDeliveryDestinationPolicy(
    request: DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDeliveryDestinationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError,
      },
      options,
    );
  }

  /**
   * Get Delivery Destination Policy
   *
   * @remarks
   * Retrieves the delivery destination policy assigned to the delivery destination that you
   * specify. For more information about delivery destinations and their policies, see
   * PutDeliveryDestinationPolicy.
   *
   * @returns Success
   *
   * @throws {@link DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDeliveryDestinationPolicy(
    request: DeliveryDestinationPolicy.GetDeliveryDestinationPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDeliveryDestinationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetDeliveryDestinationPolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError,
      },
      options,
    );
  }

  /**
   * Put Delivery Destination Policy
   *
   * @remarks
   * Creates and assigns an IAM policy that grants permissions to CloudWatch Logs to deliver logs
   * cross-account to a specified destination in this account. To configure the delivery of logs
   * from an Amazon Web Services service in another account to a logs delivery destination in the
   * current account, you must do the following: Create a delivery source, which is a logical object
   * that represents the resource that is actually sending the logs. For more information, see
   * PutDeliverySource. Create a delivery destination, which is a logical object that represents the
   * actual delivery destination. For more information, see PutDeliveryDestination. Use this
   * operation in the destination account to assign an IAM policy to the destination. This policy
   * allows delivery to that destination. Create a delivery by pairing exactly one delivery source
   * and one delivery destination. For more information, see CreateDelivery. Only some Amazon Web
   * Services services support being configured as a delivery source. These services are listed as
   * Supported [V2 Permissions] in the table at Enabling logging from Amazon Web Services services.
   * The contents of the policy must include two statements. One statement enables gener
   *
   * @returns Success
   *
   * @throws {@link DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDeliveryDestinationPolicy(
    request: DeliveryDestinationPolicy.PutDeliveryDestinationPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutDeliveryDestinationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutDeliveryDestinationPolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError,
      },
      options,
    );
  }
}

export namespace DeliveryDestinationPolicy {
  export type DeleteDeliveryDestinationPolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi;
  };

  export class DeleteDeliveryDestinationPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeliveryDestinationPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDeliveryDestinationPolicyRequestParams = {
    xAmzTarget: XAmzTargetGetDeliveryDestinationPolicy;
  };

  export class GetDeliveryDestinationPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDeliveryDestinationPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutDeliveryDestinationPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutDeliveryDestinationPolicy;
  };

  export class PutDeliveryDestinationPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutDeliveryDestinationPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
