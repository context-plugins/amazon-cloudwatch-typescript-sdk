import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchIntegrationApiSchema,
  type XAmzTargetAmazonCloudWatchIntegrationApi,
} from "../models/xamz-target-amazon-cloud-watch-integration-api.js";
import {
  xAmzTargetGetIntegrationSchema,
  type XAmzTargetGetIntegration,
} from "../models/xamz-target-get-integration.js";
import {
  xAmzTargetListIntegrationsSchema,
  type XAmzTargetListIntegrations,
} from "../models/xamz-target-list-integrations.js";
import {
  xAmzTargetPutIntegrationSchema,
  type XAmzTargetPutIntegration,
} from "../models/xamz-target-put-integration.js";
import type { Servers } from "../servers.js";

export class Integration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Integration
   *
   * @remarks
   * Deletes the integration between CloudWatch Logs and OpenSearch Service. If your integration has
   * active vended logs dashboards, you must specify true for the force parameter, otherwise the
   * operation will fail. If you delete the integration by setting force to true, all your vended
   * logs dashboards powered by OpenSearch Service will be deleted and the data that was on them
   * will no longer be accessible.
   *
   * @returns Success
   *
   * @throws {@link Integration.DeleteIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIntegration(
    request: Integration.DeleteIntegrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Integration.DeleteIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteIntegration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchIntegrationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Integration.DeleteIntegrationError,
      },
      options,
    );
  }

  /**
   * Get Integration
   *
   * @remarks
   * Returns information about one integration between CloudWatch Logs and OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Integration.GetIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIntegration(
    request: Integration.GetIntegrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Integration.GetIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetIntegration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetIntegrationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Integration.GetIntegrationError,
      },
      options,
    );
  }

  /**
   * List Integrations
   *
   * @remarks
   * Returns a list of integrations between CloudWatch Logs and other services in this account.
   * Currently, only one integration can be created in an account, and this integration must be with
   * OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Integration.ListIntegrationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIntegrations(
    request: Integration.ListIntegrationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Integration.ListIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListIntegrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIntegrationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Integration.ListIntegrationsError,
      },
      options,
    );
  }

  /**
   * Put Integration
   *
   * @remarks
   * Creates an integration between CloudWatch Logs and another service in this account. Currently,
   * only integrations with OpenSearch Service are supported, and currently you can have only one
   * integration in your account. Integrating with OpenSearch Service makes it possible for you to
   * create curated vended logs dashboards, powered by OpenSearch Service analytics. For more
   * information, see Vended log dashboards powered by Amazon OpenSearch Service. You can use this
   * operation only to create a new integration. You can't modify an existing integration.
   *
   * @returns Success
   *
   * @throws {@link Integration.PutIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putIntegration(
    request: Integration.PutIntegrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Integration.PutIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutIntegration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutIntegrationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Integration.PutIntegrationError,
      },
      options,
    );
  }
}

export namespace Integration {
  export type DeleteIntegrationRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchIntegrationApi;
  };

  export class DeleteIntegrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetIntegrationRequestParams = {
    xAmzTarget: XAmzTargetGetIntegration;
  };

  export class GetIntegrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListIntegrationsRequestParams = {
    xAmzTarget: XAmzTargetListIntegrations;
  };

  export class ListIntegrationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListIntegrationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutIntegrationRequestParams = {
    xAmzTarget: XAmzTargetPutIntegration;
  };

  export class PutIntegrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
