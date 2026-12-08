import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchImportTaskApiSchema,
  type XAmzTargetAmazonCloudWatchImportTaskApi,
} from "../models/xamz-target-amazon-cloud-watch-import-task-api.js";
import {
  xAmzTargetCreateImportTaskSchema,
  type XAmzTargetCreateImportTask,
} from "../models/xamz-target-create-import-task.js";
import {
  xAmzTargetDescribeImportTasksSchema,
  type XAmzTargetDescribeImportTasks,
} from "../models/xamz-target-describe-import-tasks.js";
import type { Servers } from "../servers.js";

export class ImportTask {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Import Task
   *
   * @remarks
   * Cancels an active import task and stops importing data from the CloudTrail Lake Event Data
   * Store.
   *
   * @returns Success
   *
   * @throws {@link ImportTask.CancelImportTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelImportTask(
    request: ImportTask.CancelImportTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ImportTask.CancelImportTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelImportTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchImportTaskApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ImportTask.CancelImportTaskError,
      },
      options,
    );
  }

  /**
   * Create Import Task
   *
   * @remarks
   * Starts an import from a data source to CloudWatch Log and creates a managed log group as the
   * destination for the imported data. Currently, CloudTrail Event Data Store is the only supported
   * data source. The import task must satisfy the following constraints: The specified source must
   * be in an ACTIVE state. The API caller must have permissions to access the data in the provided
   * source and to perform iam:PassRole on the provided import role which has the same permissions,
   * as described below. The provided IAM role must trust the "cloudtrail.amazonaws.com" principal
   * and have the following permissions: cloudtrail:GetEventDataStoreData logs:CreateLogGroup
   * logs:CreateLogStream logs:PutResourcePolicy (If source has an associated Amazon Web Services
   * KMS Key) kms:Decrypt (If source has an associated Amazon Web Services KMS Key)
   * kms:GenerateDataKey Example IAM policy for provided import role: [ { "Effect": "Allow",
   * "Action": "iam:PassRole", "Resource": "arn:aws:iam::123456789012:role/apiCallerCredentials",
   * "Condition": { "StringLike": { "iam:AssociatedResourceARN":
   * "arn:aws:logs:us-east-1:123456789012:log-group:aws/cloudtrail/f1d45bff-d0e3-4868-b5d9-2eb678aa32fb:*"
   * } } }, { "Effect": "Allow",
   *
   * @returns Success
   *
   * @throws {@link ImportTask.CreateImportTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createImportTask(
    request: ImportTask.CreateImportTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ImportTask.CreateImportTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateImportTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateImportTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ImportTask.CreateImportTaskError,
      },
      options,
    );
  }

  /**
   * Describe Import Tasks
   *
   * @remarks
   * Lists and describes import tasks, with optional filtering by import status and source ARN.
   *
   * @returns Success
   *
   * @throws {@link ImportTask.DescribeImportTasksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeImportTasks(
    request: ImportTask.DescribeImportTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ImportTask.DescribeImportTasksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeImportTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeImportTasksSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ImportTask.DescribeImportTasksError,
      },
      options,
    );
  }
}

export namespace ImportTask {
  export type CancelImportTaskRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchImportTaskApi;
  };

  export class CancelImportTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelImportTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateImportTaskRequestParams = {
    xAmzTarget: XAmzTargetCreateImportTask;
  };

  export class CreateImportTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateImportTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeImportTasksRequestParams = {
    xAmzTarget: XAmzTargetDescribeImportTasks;
  };

  export class DescribeImportTasksError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeImportTasksError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
