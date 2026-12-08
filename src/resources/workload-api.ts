import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchWorkloadApiSchema,
  type XAmzTargetAmazonCloudWatchWorkloadApi,
} from "../models/xamz-target-amazon-cloud-watch-workload-api.js";
import {
  xAmzTargetDescribeWorkloadSchema,
  type XAmzTargetDescribeWorkload,
} from "../models/xamz-target-describe-workload.js";
import {
  xAmzTargetListWorkloadsSchema,
  type XAmzTargetListWorkloads,
} from "../models/xamz-target-list-workloads.js";
import {
  xAmzTargetRemoveWorkloadSchema,
  type XAmzTargetRemoveWorkload,
} from "../models/xamz-target-remove-workload.js";
import {
  xAmzTargetUpdateWorkloadSchema,
  type XAmzTargetUpdateWorkload,
} from "../models/xamz-target-update-workload.js";
import type { Servers } from "../servers.js";

export class WorkloadApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Workload
   *
   * @remarks
   * Adds a workload to a component. Each component can have at most five workloads.
   *
   * @returns Success
   *
   * @throws {@link WorkloadApi.AddWorkloadError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addWorkload(
    request: WorkloadApi.AddWorkloadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadApi.AddWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#AddWorkload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchWorkloadApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadApi.AddWorkloadError,
      },
      options,
    );
  }

  /**
   * Describe Workload
   *
   * @remarks
   * Describes a workload and its configuration.
   *
   * @returns Success
   *
   * @throws {@link WorkloadApi.DescribeWorkloadError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeWorkload(
    request: WorkloadApi.DescribeWorkloadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadApi.DescribeWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DescribeWorkload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeWorkloadSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadApi.DescribeWorkloadError,
      },
      options,
    );
  }

  /**
   * List Workloads
   *
   * @remarks
   * Lists the workloads that are configured on a given component.
   *
   * @returns Success
   *
   * @throws {@link WorkloadApi.ListWorkloadsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkloads(
    request: WorkloadApi.ListWorkloadsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadApi.ListWorkloadsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#ListWorkloads"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListWorkloadsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadApi.ListWorkloadsError,
      },
      options,
    );
  }

  /**
   * Remove Workload
   *
   * @remarks
   * Remove workload from a component.
   *
   * @returns Success
   *
   * @throws {@link WorkloadApi.RemoveWorkloadError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeWorkload(
    request: WorkloadApi.RemoveWorkloadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadApi.RemoveWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#RemoveWorkload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveWorkloadSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadApi.RemoveWorkloadError,
      },
      options,
    );
  }

  /**
   * Update Workload
   *
   * @remarks
   * Adds a workload to a component. Each component can have at most five workloads.
   *
   * @returns Success
   *
   * @throws {@link WorkloadApi.UpdateWorkloadError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkload(
    request: WorkloadApi.UpdateWorkloadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadApi.UpdateWorkloadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#UpdateWorkload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateWorkloadSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadApi.UpdateWorkloadError,
      },
      options,
    );
  }
}

export namespace WorkloadApi {
  export type AddWorkloadRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchWorkloadApi;
  };

  export class AddWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddWorkloadError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeWorkloadRequestParams = {
    xAmzTarget: XAmzTargetDescribeWorkload;
  };

  export class DescribeWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeWorkloadError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListWorkloadsRequestParams = {
    xAmzTarget: XAmzTargetListWorkloads;
  };

  export class ListWorkloadsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkloadsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveWorkloadRequestParams = {
    xAmzTarget: XAmzTargetRemoveWorkload;
  };

  export class RemoveWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveWorkloadError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateWorkloadRequestParams = {
    xAmzTarget: XAmzTargetUpdateWorkload;
  };

  export class UpdateWorkloadError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkloadError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
