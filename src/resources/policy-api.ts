import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  appmonitorPolicyRequestSchema,
  type AppmonitorPolicyRequest,
} from "../models/appmonitor-policy-request.js";
import {
  deleteResourcePolicyResponseSchema,
  type DeleteResourcePolicyResponse,
} from "../models/delete-resource-policy-response.js";
import {
  getResourcePolicyResponseSchema,
  type GetResourcePolicyResponse,
} from "../models/get-resource-policy-response.js";
import {
  invalidPolicyRevisionIdExceptionSchema,
  type InvalidPolicyRevisionIdException,
} from "../models/invalid-policy-revision-id-exception.js";
import {
  policyNotFoundExceptionSchema,
  type PolicyNotFoundException,
} from "../models/policy-not-found-exception.js";
import {
  rumAccessDeniedExceptionSchema,
  type RumAccessDeniedException,
} from "../models/rum-access-denied-exception.js";
import { rumConflictExceptionSchema, type RumConflictException } from "../models/rum-conflict-exception.js";
import {
  rumInternalServerExceptionSchema,
  type RumInternalServerException,
} from "../models/rum-internal-server-exception.js";
import {
  rumPutResourcePolicyResponseSchema,
  type RumPutResourcePolicyResponse,
} from "../models/rum-put-resource-policy-response.js";
import {
  rumResourceNotFoundExceptionSchema,
  type RumResourceNotFoundException,
} from "../models/rum-resource-not-found-exception.js";
import {
  rumValidationExceptionSchema,
  type RumValidationException,
} from "../models/rum-validation-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class PolicyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Removes the association of a resource-based policy from an app monitor.
   *
   * @returns Success
   *
   * @throws {@link PolicyApi.DeleteResourcePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourcePolicy(
    request: PolicyApi.DeleteResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<DeleteResourcePolicyResponse, PolicyApi.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitor/{Name}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [
          { name: "policyRevisionId", value: request.policyRevisionId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteResourcePolicyResponseSchema },
        errorFactory: PolicyApi.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Use this operation to retrieve information about a resource-based policy that is attached to an
   * app monitor.
   *
   * @returns Success
   *
   * @throws {@link PolicyApi.GetResourcePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getResourcePolicy(
    request: PolicyApi.GetResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourcePolicyResponse, PolicyApi.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitor/{Name}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourcePolicyResponseSchema },
        errorFactory: PolicyApi.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Use this operation to assign a resource-based policy to a CloudWatch RUM app monitor to control
   * access to it. Each app monitor can have one resource-based policy. The maximum size of the
   * policy is 4 KB. To learn more about using resource policies with RUM, see Using resource-based
   * policies with CloudWatch RUM.
   *
   * @returns Success
   *
   * @throws {@link PolicyApi.PutResourcePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putResourcePolicy(
    request: PolicyApi.PutResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<RumPutResourcePolicyResponse, PolicyApi.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitor/{Name}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appmonitorPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: rumPutResourcePolicyResponseSchema },
        errorFactory: PolicyApi.PutResourcePolicyError,
      },
      options,
    );
  }
}

export namespace PolicyApi {
  export type DeleteResourcePolicyRequestParams = {
    /** The app monitor that you want to remove the resource policy from. */
    name: string;
    /**
     * Specifies a specific policy revision to delete. Provide a PolicyRevisionId to ensure an
     * atomic delete operation. If the revision ID that you provide doesn't match the latest policy
     * revision ID, the request will be rejected with an InvalidPolicyRevisionIdException error.
     */
    policyRevisionId?: string;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"invalidPolicyRevisionIdException", InvalidPolicyRevisionIdException>
      | Declared<"policyNotFoundException", PolicyNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "rumConflictException", decode: { kind: "json", schema: rumConflictExceptionSchema } },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidPolicyRevisionIdException",
        decode: { kind: "json", schema: invalidPolicyRevisionIdExceptionSchema },
      },
      {
        on: 404,
        kind: "policyNotFoundException",
        decode: { kind: "json", schema: policyNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetResourcePolicyRequest = {
    /**
     * The name of the app monitor that is associated with the resource-based policy that you want
     * to view.
     */
    name: string;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"policyNotFoundException", PolicyNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "rumConflictException", decode: { kind: "json", schema: rumConflictExceptionSchema } },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "policyNotFoundException",
        decode: { kind: "json", schema: policyNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type PutResourcePolicyRequestParams = {
    /**
     * The name of the app monitor that you want to apply this resource-based policy to. To find the
     * names of your app monitors, you can use the ListAppMonitors operation.
     */
    name: string;
    body?: AppmonitorPolicyRequest;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumConflictException", RumConflictException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"invalidPolicyRevisionIdException", InvalidPolicyRevisionIdException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "rumConflictException", decode: { kind: "json", schema: rumConflictExceptionSchema } },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidPolicyRevisionIdException",
        decode: { kind: "json", schema: invalidPolicyRevisionIdExceptionSchema },
      },
      {
        on: 404,
        kind: "rumResourceNotFoundException",
        decode: { kind: "json", schema: rumResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
