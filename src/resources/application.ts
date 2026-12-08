import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchApplicationApiSchema,
  type XAmzTargetAmazonCloudWatchApplicationApi,
} from "../models/xamz-target-amazon-cloud-watch-application-api.js";
import {
  xAmzTargetDeleteApplicationSchema,
  type XAmzTargetDeleteApplication,
} from "../models/xamz-target-delete-application.js";
import {
  xAmzTargetDescribeApplicationSchema,
  type XAmzTargetDescribeApplication,
} from "../models/xamz-target-describe-application.js";
import {
  xAmzTargetListApplicationsSchema,
  type XAmzTargetListApplications,
} from "../models/xamz-target-list-applications.js";
import {
  xAmzTargetUpdateApplicationSchema,
  type XAmzTargetUpdateApplication,
} from "../models/xamz-target-update-application.js";
import type { Servers } from "../servers.js";

export class Application {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Application
   *
   * @remarks
   * Adds an application that is created from a resource group.
   *
   * @returns Success
   *
   * @throws {@link Application.CreateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createApplication(
    request: Application.CreateApplicationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Application.CreateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#CreateApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchApplicationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Application.CreateApplicationError,
      },
      options,
    );
  }

  /**
   * Delete Application
   *
   * @remarks
   * Removes the specified application from monitoring. Does not delete the application.
   *
   * @returns Success
   *
   * @throws {@link Application.DeleteApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApplication(
    request: Application.DeleteApplicationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Application.DeleteApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DeleteApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteApplicationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Application.DeleteApplicationError,
      },
      options,
    );
  }

  /**
   * Describe Application
   *
   * @remarks
   * Describes the application.
   *
   * @returns Success
   *
   * @throws {@link Application.DescribeApplicationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeApplication(
    request: Application.DescribeApplicationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Application.DescribeApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DescribeApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeApplicationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Application.DescribeApplicationError,
      },
      options,
    );
  }

  /**
   * List Applications
   *
   * @remarks
   * Lists the IDs of the applications that you are monitoring.
   *
   * @returns Success
   *
   * @throws {@link Application.ListApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplications(
    request: Application.ListApplicationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Application.ListApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#ListApplications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListApplicationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Application.ListApplicationsError,
      },
      options,
    );
  }

  /**
   * Update Application
   *
   * @remarks
   * Updates the application.
   *
   * @returns Success
   *
   * @throws {@link Application.UpdateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateApplication(
    request: Application.UpdateApplicationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Application.UpdateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#UpdateApplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateApplicationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Application.UpdateApplicationError,
      },
      options,
    );
  }
}

export namespace Application {
  export type CreateApplicationRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchApplicationApi;
  };

  export class CreateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteApplicationRequestParams = {
    xAmzTarget: XAmzTargetDeleteApplication;
  };

  export class DeleteApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeApplicationRequestParams = {
    xAmzTarget: XAmzTargetDescribeApplication;
  };

  export class DescribeApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeApplicationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationsRequestParams = {
    xAmzTarget: XAmzTargetListApplications;
  };

  export class ListApplicationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateApplicationRequestParams = {
    xAmzTarget: XAmzTargetUpdateApplication;
  };

  export class UpdateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApplicationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
