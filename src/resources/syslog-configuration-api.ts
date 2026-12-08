import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchSyslogConfigurationApiSchema,
  type XAmzTargetAmazonCloudWatchSyslogConfigurationApi,
} from "../models/xamz-target-amazon-cloud-watch-syslog-configuration-api.js";
import {
  xAmzTargetListSyslogConfigurationsSchema,
  type XAmzTargetListSyslogConfigurations,
} from "../models/xamz-target-list-syslog-configurations.js";
import {
  xAmzTargetPutSyslogConfigurationSchema,
  type XAmzTargetPutSyslogConfiguration,
} from "../models/xamz-target-put-syslog-configuration.js";
import type { Servers } from "../servers.js";

export class SyslogConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Syslog Configuration
   *
   * @remarks
   * Deletes a syslog configuration for a log group. After deletion, syslog data is no longer
   * ingested through the specified VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link SyslogConfigurationApi.DeleteSyslogConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSyslogConfiguration(
    request: SyslogConfigurationApi.DeleteSyslogConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SyslogConfigurationApi.DeleteSyslogConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteSyslogConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchSyslogConfigurationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SyslogConfigurationApi.DeleteSyslogConfigurationError,
      },
      options,
    );
  }

  /**
   * List Syslog Configurations
   *
   * @remarks
   * Returns a list of syslog configurations. You can optionally filter the results by log group or
   * VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link SyslogConfigurationApi.ListSyslogConfigurationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSyslogConfigurations(
    request: SyslogConfigurationApi.ListSyslogConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SyslogConfigurationApi.ListSyslogConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSyslogConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSyslogConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SyslogConfigurationApi.ListSyslogConfigurationsError,
      },
      options,
    );
  }

  /**
   * Put Syslog Configuration
   *
   * @remarks
   * Creates or updates a syslog configuration for a log group. This enables ingestion of syslog
   * data through the specified VPC endpoint into the log group.
   *
   * @returns Success
   *
   * @throws {@link SyslogConfigurationApi.PutSyslogConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putSyslogConfiguration(
    request: SyslogConfigurationApi.PutSyslogConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SyslogConfigurationApi.PutSyslogConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutSyslogConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutSyslogConfigurationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SyslogConfigurationApi.PutSyslogConfigurationError,
      },
      options,
    );
  }
}

export namespace SyslogConfigurationApi {
  export type DeleteSyslogConfigurationRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchSyslogConfigurationApi;
  };

  export class DeleteSyslogConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSyslogConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListSyslogConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetListSyslogConfigurations;
  };

  export class ListSyslogConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSyslogConfigurationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutSyslogConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutSyslogConfiguration;
  };

  export class PutSyslogConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutSyslogConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
