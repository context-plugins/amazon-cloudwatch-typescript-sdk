import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchSourceApiSchema,
  type XAmzTargetAmazonCloudWatchSourceApi,
} from "../models/xamz-target-amazon-cloud-watch-source-api.js";
import {
  xAmzTargetDisassociateSourceFromS3TableIntegrationSchema,
  type XAmzTargetDisassociateSourceFromS3TableIntegration,
} from "../models/xamz-target-disassociate-source-from-s3-table-integration.js";
import {
  xAmzTargetListSourcesForS3TableIntegrationSchema,
  type XAmzTargetListSourcesForS3TableIntegration,
} from "../models/xamz-target-list-sources-for-s3-table-integration.js";
import type { Servers } from "../servers.js";

export class SourceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Source To S3Table Integration
   *
   * @remarks
   * Associates a data source with an S3 Table Integration for query access in the 'logs' namespace.
   * This enables querying log data using analytics engines that support Iceberg such as Amazon
   * Athena, Amazon Redshift, and Apache Spark.
   *
   * @returns Success
   *
   * @throws {@link SourceApi.AssociateSourceToS3TableIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateSourceToS3TableIntegration(
    request: SourceApi.AssociateSourceToS3TableIntegrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SourceApi.AssociateSourceToS3TableIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateSourceToS3TableIntegration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchSourceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SourceApi.AssociateSourceToS3TableIntegrationError,
      },
      options,
    );
  }

  /**
   * Disassociate Source From S3Table Integration
   *
   * @remarks
   * Disassociates a data source from an S3 Table Integration, removing query access and deleting
   * all associated data from the integration.
   *
   * @returns Success
   *
   * @throws {@link SourceApi.DisassociateSourceFromS3TableIntegrationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateSourceFromS3TableIntegration(
    request: SourceApi.DisassociateSourceFromS3TableIntegrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SourceApi.DisassociateSourceFromS3TableIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateSourceFromS3TableIntegration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateSourceFromS3TableIntegrationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SourceApi.DisassociateSourceFromS3TableIntegrationError,
      },
      options,
    );
  }

  /**
   * List Sources For S3Table Integration
   *
   * @remarks
   * Returns a list of data source associations for a specified S3 Table Integration, showing which
   * data sources are currently associated for query access.
   *
   * @returns Success
   *
   * @throws {@link SourceApi.ListSourcesForS3TableIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSourcesForS3TableIntegration(
    request: SourceApi.ListSourcesForS3TableIntegrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SourceApi.ListSourcesForS3TableIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSourcesForS3TableIntegration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSourcesForS3TableIntegrationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SourceApi.ListSourcesForS3TableIntegrationError,
      },
      options,
    );
  }
}

export namespace SourceApi {
  export type AssociateSourceToS3TableIntegrationRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchSourceApi;
  };

  export class AssociateSourceToS3TableIntegrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateSourceToS3TableIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateSourceFromS3TableIntegrationRequestParams = {
    xAmzTarget: XAmzTargetDisassociateSourceFromS3TableIntegration;
  };

  export class DisassociateSourceFromS3TableIntegrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateSourceFromS3TableIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListSourcesForS3TableIntegrationRequestParams = {
    xAmzTarget: XAmzTargetListSourcesForS3TableIntegration;
  };

  export class ListSourcesForS3TableIntegrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSourcesForS3TableIntegrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
