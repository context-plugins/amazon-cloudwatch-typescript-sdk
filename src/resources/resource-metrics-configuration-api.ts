import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchResourceMetricsConfigurationApiSchema,
  type XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi,
} from "../models/xamz-target-amazon-cloud-watch-resource-metrics-configuration-api.js";
import {
  xAmzTargetDeleteResourceMetricsConfigurationSchema,
  type XAmzTargetDeleteResourceMetricsConfiguration,
} from "../models/xamz-target-delete-resource-metrics-configuration.js";
import {
  xAmzTargetGetResourceMetricsConfigurationSchema,
  type XAmzTargetGetResourceMetricsConfiguration,
} from "../models/xamz-target-get-resource-metrics-configuration.js";
import {
  xAmzTargetUpdateResourceMetricsConfigurationSchema,
  type XAmzTargetUpdateResourceMetricsConfiguration,
} from "../models/xamz-target-update-resource-metrics-configuration.js";
import type { Servers } from "../servers.js";

export class ResourceMetricsConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Resource Metrics Configuration
   *
   * @remarks
   * Creates a resource metrics configuration for an Amazon Web Services resource. After you create
   * a configuration, Amazon CloudWatch collects detailed metrics for that resource. Each Amazon Web
   * Services resource can have only one resource metrics configuration. If a configuration already
   * exists for the specified resource ARN, this operation returns a ConflictException. To modify an
   * existing configuration, use UpdateResourceMetricsConfiguration. If the Amazon Web Services
   * resource that you specify in ResourceArn does not exist, this operation returns a
   * ResourceNotFoundException. Verify that the resource ARN is correct and that the resource exists
   * before you retry the request. To create a resource metrics configuration, you must have the
   * cloudwatch:CreateResourceMetricsConfiguration permission. For information about scoping this
   * permission to specific resources, see Condition keys for resource metrics configuration access
   * in the Amazon CloudWatch User Guide.
   *
   * @returns Success
   *
   * @throws {@link ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createResourceMetricsConfiguration(
    request: ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi(
          "/#CreateResourceMetricsConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchResourceMetricsConfigurationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Resource Metrics Configuration
   *
   * @remarks
   * Deletes the resource metrics configuration for an Amazon Web Services resource. After you
   * delete the configuration, Amazon CloudWatch stops collecting detailed metrics for the resource.
   * Metric data that Amazon CloudWatch already collected for the resource is not deleted. This
   * operation returns a ResourceNotFoundException if no resource metrics configuration exists for
   * the specified resource ARN. Verify that the resource ARN is correct. To delete a resource
   * metrics configuration, you must have the cloudwatch:DeleteResourceMetricsConfiguration
   * permission. For information about scoping this permission to specific resources, see Condition
   * keys for resource metrics configuration access in the Amazon CloudWatch User Guide.
   *
   * @returns Success
   *
   * @throws {@link ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourceMetricsConfiguration(
    request: ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi(
          "/#DeleteResourceMetricsConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteResourceMetricsConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Resource Metrics Configuration
   *
   * @remarks
   * Retrieves the current resource metrics configuration for an Amazon Web Services resource. The
   * response includes the resource ARN, any metric selections, and the times at which the
   * configuration was created and last updated. This operation returns a ResourceNotFoundException
   * if no resource metrics configuration exists for the specified resource ARN. To create a
   * configuration, use CreateResourceMetricsConfiguration. To retrieve a resource metrics
   * configuration, you must have the cloudwatch:GetResourceMetricsConfiguration permission. For
   * information about scoping this permission to specific resources, see Condition keys for
   * resource metrics configuration access in the Amazon CloudWatch User Guide.
   *
   * @returns Success
   *
   * @throws {@link ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getResourceMetricsConfiguration(
    request: ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi(
          "/#GetResourceMetricsConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetResourceMetricsConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Resource Metrics Configuration
   *
   * @remarks
   * Updates the resource metrics configuration for an Amazon Web Services resource. The
   * MetricSelections value that you provide replaces any existing metric selections for the
   * resource; it is not merged with them. If you omit MetricSelections, Amazon CloudWatch removes
   * any existing metric selection filter and collects all available detailed metrics for the
   * resource. This operation returns a ResourceNotFoundException if no resource metrics
   * configuration exists for the specified resource ARN. To create a configuration, use
   * CreateResourceMetricsConfiguration. To update a resource metrics configuration, you must have
   * the cloudwatch:UpdateResourceMetricsConfiguration permission. For information about scoping
   * this permission to specific resources, see Condition keys for resource metrics configuration
   * access in the Amazon CloudWatch User Guide.
   *
   * @returns Success
   *
   * @throws {@link ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateResourceMetricsConfiguration(
    request: ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi(
          "/#UpdateResourceMetricsConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateResourceMetricsConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError,
      },
      options,
    );
  }
}

export namespace ResourceMetricsConfigurationApi {
  export type CreateResourceMetricsConfigurationRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi;
  };

  export class CreateResourceMetricsConfigurationError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateResourceMetricsConfigurationError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteResourceMetricsConfigurationRequest = {
    xAmzTarget: XAmzTargetDeleteResourceMetricsConfiguration;
  };

  export class DeleteResourceMetricsConfigurationError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourceMetricsConfigurationError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetResourceMetricsConfigurationRequest = {
    xAmzTarget: XAmzTargetGetResourceMetricsConfiguration;
  };

  export class GetResourceMetricsConfigurationError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceMetricsConfigurationError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateResourceMetricsConfigurationRequest = {
    xAmzTarget: XAmzTargetUpdateResourceMetricsConfiguration;
  };

  export class UpdateResourceMetricsConfigurationError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateResourceMetricsConfigurationError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
