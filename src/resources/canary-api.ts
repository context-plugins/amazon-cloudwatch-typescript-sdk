import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  canariesLastRunRequestSchema,
  type CanariesLastRunRequest,
} from "../models/canaries-last-run-request.js";
import { canariesRequestSchema, type CanariesRequest } from "../models/canaries-request.js";
import {
  canaryRequestUpdateCanarySchema,
  type CanaryRequestUpdateCanary,
} from "../models/canary-request-update-canary.js";
import { canaryRequestSchema, type CanaryRequest } from "../models/canary-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createCanaryResponseSchema, type CreateCanaryResponse } from "../models/create-canary-response.js";
import {
  describeCanariesLastRunResponseSchema,
  type DescribeCanariesLastRunResponse,
} from "../models/describe-canaries-last-run-response.js";
import {
  describeCanariesResponseSchema,
  type DescribeCanariesResponse,
} from "../models/describe-canaries-response.js";
import { getCanaryResponseSchema, type GetCanaryResponse } from "../models/get-canary-response.js";
import {
  requestEntityTooLargeExceptionSchema,
  type RequestEntityTooLargeException,
} from "../models/request-entity-too-large-exception.js";
import {
  syntheticsAccessDeniedExceptionSchema,
  type SyntheticsAccessDeniedException,
} from "../models/synthetics-access-denied-exception.js";
import {
  syntheticsInternalServerExceptionSchema,
  type SyntheticsInternalServerException,
} from "../models/synthetics-internal-server-exception.js";
import {
  syntheticsResourceNotFoundExceptionSchema,
  type SyntheticsResourceNotFoundException,
} from "../models/synthetics-resource-not-found-exception.js";
import {
  syntheticsValidationExceptionSchema,
  type SyntheticsValidationException,
} from "../models/synthetics-validation-exception.js";
import type { Servers } from "../servers.js";

export class CanaryApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Canary
   *
   * @remarks
   * Creates a canary. Canaries are scripts that monitor your endpoints and APIs from the
   * outside-in. Canaries help you check the availability and latency of your web services and
   * troubleshoot anomalies by investigating load time data, screenshots of the UI, logs, and
   * metrics. You can set up a canary to run continuously or just once. Do not use CreateCanary to
   * modify an existing canary. Use UpdateCanary instead. To create canaries, you must have the
   * CloudWatchSyntheticsFullAccess policy. If you are creating a new IAM role for the canary, you
   * also need the iam:CreateRole, iam:CreatePolicy and iam:AttachRolePolicy permissions. For more
   * information, see Necessary Roles and Permissions. Do not include secrets or proprietary
   * information in your canary names. The canary name makes up part of the Amazon Resource Name
   * (ARN) for the canary, and the ARN is included in outbound calls over the internet. For more
   * information, see Security Considerations for Synthetics Canaries.
   *
   * @returns Success
   *
   * @throws {@link CanaryApi.CreateCanaryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCanary(
    request: CanaryApi.CreateCanaryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCanaryResponse, CanaryApi.CreateCanaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => canaryRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createCanaryResponseSchema },
        errorFactory: CanaryApi.CreateCanaryError,
      },
      options,
    );
  }

  /**
   * Delete Canary
   *
   * @remarks
   * Permanently deletes the specified canary. If the canary's ProvisionedResourceCleanup field is
   * set to AUTOMATIC or you specify DeleteLambda in this operation as true, CloudWatch Synthetics
   * also deletes the Lambda functions and layers that are used by the canary. Other resources used
   * and created by the canary are not automatically deleted. After you delete a canary, you should
   * also delete the following: The CloudWatch alarms created for this canary. These alarms have a
   * name of Synthetics-Alarm-first-198-characters-of-canary-name-canaryId-alarm number Amazon S3
   * objects and buckets, such as the canary's artifact location. IAM roles created for the canary.
   * If they were created in the console, these roles have the name
   * role/service-role/CloudWatchSyntheticsRole-First-21-Characters-of-CanaryName CloudWatch Logs
   * log groups created for the canary. These logs groups have the name
   * /aws/lambda/cwsyn-First-21-Characters-of-CanaryName Before you delete a canary, you might want
   * to use GetCanary to display the information about this canary. Make note of the information
   * returned by this operation so that you can delete these resources after you delete the canary.
   *
   * @returns Success
   *
   * @throws {@link CanaryApi.DeleteCanaryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCanary(
    request: CanaryApi.DeleteCanaryRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CanaryApi.DeleteCanaryError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/canary/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [{ name: "deleteLambda", value: request.deleteLambda, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CanaryApi.DeleteCanaryError,
      },
      options,
    );
  }

  /**
   * Describe Canaries
   *
   * @remarks
   * This operation returns a list of the canaries in your account, along with full details about
   * each canary. This operation supports resource-level authorization using an IAM policy and the
   * Names parameter. If you specify the Names parameter, the operation is successful only if you
   * have authorization to view all the canaries that you specify in your request. If you do not
   * have permission to view any of the canaries, the request fails with a 403 response. You are
   * required to use the Names parameter if you are logged on to a user or role that has an IAM
   * policy that restricts which canaries that you are allowed to view. For more information, see
   * Limiting a user to viewing specific canaries.
   *
   * @returns Success
   *
   * @throws {@link CanaryApi.DescribeCanariesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCanaries(
    request: CanaryApi.DescribeCanariesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeCanariesResponse, CanaryApi.DescribeCanariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => canariesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: describeCanariesResponseSchema },
        errorFactory: CanaryApi.DescribeCanariesError,
      },
      options,
    );
  }

  /**
   * Describe Canaries Last Run
   *
   * @remarks
   * Use this operation to see information from the most recent run of each canary that you have
   * created. This operation supports resource-level authorization using an IAM policy and the Names
   * parameter. If you specify the Names parameter, the operation is successful only if you have
   * authorization to view all the canaries that you specify in your request. If you do not have
   * permission to view any of the canaries, the request fails with a 403 response. You are required
   * to use the Names parameter if you are logged on to a user or role that has an IAM policy that
   * restricts which canaries that you are allowed to view. For more information, see Limiting a
   * user to viewing specific canaries.
   *
   * @returns Success
   *
   * @throws {@link CanaryApi.DescribeCanariesLastRunError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCanariesLastRun(
    request: CanaryApi.DescribeCanariesLastRunRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeCanariesLastRunResponse, CanaryApi.DescribeCanariesLastRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canaries/last-run"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => canariesLastRunRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeCanariesLastRunResponseSchema },
        errorFactory: CanaryApi.DescribeCanariesLastRunError,
      },
      options,
    );
  }

  /**
   * Get Canary
   *
   * @remarks
   * Retrieves complete information about one canary. You must specify the name of the canary that
   * you want. To get a list of canaries and their names, use DescribeCanaries.
   *
   * @returns Success
   *
   * @throws {@link CanaryApi.GetCanaryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCanary(
    request: CanaryApi.GetCanaryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCanaryResponse, CanaryApi.GetCanaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/canary/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [{ name: "dryRunId", value: request.dryRunId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCanaryResponseSchema },
        errorFactory: CanaryApi.GetCanaryError,
      },
      options,
    );
  }

  /**
   * Update Canary
   *
   * @remarks
   * Updates the configuration of a canary that has already been created. For multibrowser canaries,
   * you can add or remove browsers by updating the browserConfig list in the update call. For
   * example: To add Firefox to a canary that currently uses Chrome, specify browserConfigs as
   * [CHROME, FIREFOX] To remove Firefox and keep only Chrome, specify browserConfigs as [CHROME]
   * You can't use this operation to update the tags of an existing canary. To change the tags of an
   * existing canary, use TagResource. When you use the dryRunId field when updating a canary, the
   * only other field you can provide is the Schedule. Adding any other field will thrown an
   * exception.
   *
   * @returns Success
   *
   * @throws {@link CanaryApi.UpdateCanaryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCanary(
    request: CanaryApi.UpdateCanaryRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CanaryApi.UpdateCanaryError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/canary/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => canaryRequestUpdateCanarySchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CanaryApi.UpdateCanaryError,
      },
      options,
    );
  }
}

export namespace CanaryApi {
  export type CreateCanaryRequest = {
    body?: CanaryRequest;
  };

  export class CreateCanaryError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"requestEntityTooLargeException", RequestEntityTooLargeException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCanaryError> = [
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 413,
        kind: "requestEntityTooLargeException",
        decode: { kind: "json", schema: requestEntityTooLargeExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type DeleteCanaryRequest = {
    /**
     * The name of the canary that you want to delete. To find the names of your canaries, use
     * DescribeCanaries.
     */
    name: string;
    /**
     * Specifies whether to also delete the Lambda functions and layers used by this canary. The
     * default is false. Your setting for this parameter is used only if the canary doesn't have
     * AUTOMATIC for its ProvisionedResourceCleanup field. If that field is set to AUTOMATIC, then
     * the Lambda functions and layers will be deleted when this canary is deleted. Type: Boolean
     */
    deleteLambda?: boolean;
  };

  export class DeleteCanaryError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCanaryError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "syntheticsResourceNotFoundException",
        decode: { kind: "json", schema: syntheticsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type DescribeCanariesRequest = {
    body?: CanariesRequest;
  };

  export class DescribeCanariesError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCanariesError> = [
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type DescribeCanariesLastRunRequest = {
    body?: CanariesLastRunRequest;
  };

  export class DescribeCanariesLastRunError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCanariesLastRunError> = [
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type GetCanaryRequest = {
    /** The name of the canary that you want details for. */
    name: string;
    /**
     * The DryRunId associated with an existing canary’s dry run. You can use this DryRunId to
     * retrieve information about the dry run.
     */
    dryRunId?: string;
  };

  export class GetCanaryError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCanaryError> = [
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCanaryRequest = {
    /**
     * The name of the canary that you want to update. To find the names of your canaries, use
     * DescribeCanaries. You cannot change the name of a canary that has already been created.
     */
    name: string;
    body?: CanaryRequestUpdateCanary;
  };

  export class UpdateCanaryError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsAccessDeniedException", SyntheticsAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"requestEntityTooLargeException", RequestEntityTooLargeException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCanaryError> = [
      {
        on: 403,
        kind: "syntheticsAccessDeniedException",
        decode: { kind: "json", schema: syntheticsAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 413,
        kind: "requestEntityTooLargeException",
        decode: { kind: "json", schema: requestEntityTooLargeExceptionSchema },
      },
      {
        on: 404,
        kind: "syntheticsResourceNotFoundException",
        decode: { kind: "json", schema: syntheticsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }
}
