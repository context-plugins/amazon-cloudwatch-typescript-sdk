import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchComponentApiSchema,
  type XAmzTargetAmazonCloudWatchComponentApi,
} from "../models/xamz-target-amazon-cloud-watch-component-api.js";
import {
  xAmzTargetDeleteComponentSchema,
  type XAmzTargetDeleteComponent,
} from "../models/xamz-target-delete-component.js";
import {
  xAmzTargetDescribeComponentSchema,
  type XAmzTargetDescribeComponent,
} from "../models/xamz-target-describe-component.js";
import {
  xAmzTargetListComponentsSchema,
  type XAmzTargetListComponents,
} from "../models/xamz-target-list-components.js";
import {
  xAmzTargetUpdateComponentSchema,
  type XAmzTargetUpdateComponent,
} from "../models/xamz-target-update-component.js";
import type { Servers } from "../servers.js";

export class Component {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Component
   *
   * @remarks
   * Creates a custom component by grouping similar standalone instances to monitor.
   *
   * @returns Success
   *
   * @throws {@link Component.CreateComponentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createComponent(
    request: Component.CreateComponentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Component.CreateComponentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#CreateComponent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchComponentApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Component.CreateComponentError,
      },
      options,
    );
  }

  /**
   * Delete Component
   *
   * @remarks
   * Ungroups a custom component. When you ungroup custom components, all applicable monitors that
   * are set up for the component are removed and the instances revert to their standalone status.
   *
   * @returns Success
   *
   * @throws {@link Component.DeleteComponentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteComponent(
    request: Component.DeleteComponentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Component.DeleteComponentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DeleteComponent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteComponentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Component.DeleteComponentError,
      },
      options,
    );
  }

  /**
   * Describe Component
   *
   * @remarks
   * Describes a component and lists the resources that are grouped together in a component.
   *
   * @returns Success
   *
   * @throws {@link Component.DescribeComponentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeComponent(
    request: Component.DescribeComponentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Component.DescribeComponentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DescribeComponent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeComponentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Component.DescribeComponentError,
      },
      options,
    );
  }

  /**
   * List Components
   *
   * @remarks
   * Lists the auto-grouped, standalone, and custom components of the application.
   *
   * @returns Success
   *
   * @throws {@link Component.ListComponentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComponents(
    request: Component.ListComponentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Component.ListComponentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#ListComponents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListComponentsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Component.ListComponentsError,
      },
      options,
    );
  }

  /**
   * Update Component
   *
   * @remarks
   * Updates the custom component name and/or the list of resources that make up the component.
   *
   * @returns Success
   *
   * @throws {@link Component.UpdateComponentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateComponent(
    request: Component.UpdateComponentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Component.UpdateComponentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#UpdateComponent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateComponentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Component.UpdateComponentError,
      },
      options,
    );
  }
}

export namespace Component {
  export type CreateComponentRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchComponentApi;
  };

  export class CreateComponentError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateComponentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteComponentRequestParams = {
    xAmzTarget: XAmzTargetDeleteComponent;
  };

  export class DeleteComponentError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteComponentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeComponentRequestParams = {
    xAmzTarget: XAmzTargetDescribeComponent;
  };

  export class DescribeComponentError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComponentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListComponentsRequestParams = {
    xAmzTarget: XAmzTargetListComponents;
  };

  export class ListComponentsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComponentsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateComponentRequestParams = {
    xAmzTarget: XAmzTargetUpdateComponent;
  };

  export class UpdateComponentError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateComponentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
