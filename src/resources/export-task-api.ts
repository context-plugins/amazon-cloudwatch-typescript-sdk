import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchExportTaskApiSchema,
  type XAmzTargetAmazonCloudWatchExportTaskApi,
} from "../models/xamz-target-amazon-cloud-watch-export-task-api.js";
import {
  xAmzTargetCreateExportTaskSchema,
  type XAmzTargetCreateExportTask,
} from "../models/xamz-target-create-export-task.js";
import {
  xAmzTargetDescribeExportTasksSchema,
  type XAmzTargetDescribeExportTasks,
} from "../models/xamz-target-describe-export-tasks.js";
import type { Servers } from "../servers.js";

export class ExportTaskApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Export Task
   *
   * @remarks
   * Cancels the specified export task. The task must be in the PENDING or RUNNING state.
   *
   * @returns Success
   *
   * @throws {@link ExportTaskApi.CancelExportTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelExportTask(
    request: ExportTaskApi.CancelExportTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportTaskApi.CancelExportTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelExportTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchExportTaskApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportTaskApi.CancelExportTaskError,
      },
      options,
    );
  }

  /**
   * Create Export Task
   *
   * @remarks
   * Creates an export task so that you can efficiently export data from a log group to an Amazon S3
   * bucket. When you perform a CreateExportTask operation, you must use credentials that have
   * permission to write to the S3 bucket that you specify as the destination. Exporting log data to
   * S3 buckets that are encrypted by KMS is supported. Exporting log data to Amazon S3 buckets that
   * have S3 Object Lock enabled with a retention period is also supported. Exporting to S3 buckets
   * that are encrypted with AES-256 is supported. This is an asynchronous call. If all the required
   * information is provided, this operation initiates an export task and responds with the ID of
   * the task. After the task has started, you can use DescribeExportTasks to get the status of the
   * export task. Each account can only have one active (RUNNING or PENDING) export task at a time.
   * To cancel an export task, use CancelExportTask. You can export logs from multiple log groups or
   * multiple time ranges to the same S3 bucket. To separate log data for each export task, specify
   * a prefix to be used as the Amazon S3 key prefix for all exported objects. We recommend that you
   * don't regularly export to Amazon S3 as a way to continuously
   *
   * @returns Success
   *
   * @throws {@link ExportTaskApi.CreateExportTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createExportTask(
    request: ExportTaskApi.CreateExportTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportTaskApi.CreateExportTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateExportTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateExportTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportTaskApi.CreateExportTaskError,
      },
      options,
    );
  }

  /**
   * Describe Export Tasks
   *
   * @remarks
   * Lists the specified export tasks. You can list all your export tasks or filter the results
   * based on task ID or task status.
   *
   * @returns Success
   *
   * @throws {@link ExportTaskApi.DescribeExportTasksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeExportTasks(
    request: ExportTaskApi.DescribeExportTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportTaskApi.DescribeExportTasksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeExportTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeExportTasksSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportTaskApi.DescribeExportTasksError,
      },
      options,
    );
  }
}

export namespace ExportTaskApi {
  export type CancelExportTaskRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchExportTaskApi;
  };

  export class CancelExportTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelExportTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateExportTaskRequestParams = {
    xAmzTarget: XAmzTargetCreateExportTask;
  };

  export class CreateExportTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateExportTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeExportTasksRequestParams = {
    xAmzTarget: XAmzTargetDescribeExportTasks;
  };

  export class DescribeExportTasksError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeExportTasksError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
