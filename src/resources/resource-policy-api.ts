import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchResourcePolicyApiSchema,
  type XAmzTargetAmazonCloudWatchResourcePolicyApi,
} from "../models/xamz-target-amazon-cloud-watch-resource-policy-api.js";
import {
  xAmzTargetDescribeResourcePoliciesSchema,
  type XAmzTargetDescribeResourcePolicies,
} from "../models/xamz-target-describe-resource-policies.js";
import {
  xAmzTargetPutResourcePolicySchema,
  type XAmzTargetPutResourcePolicy,
} from "../models/xamz-target-put-resource-policy.js";
import type { Servers } from "../servers.js";

export class ResourcePolicyApi {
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
   * Deletes a resource policy from this account. This revokes the access of the identities in that
   * policy to put log events to this account.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicyApi.DeleteResourcePolicy2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourcePolicy2(
    request: ResourcePolicyApi.DeleteResourcePolicy2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicyApi.DeleteResourcePolicy2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchResourcePolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicyApi.DeleteResourcePolicy2Error,
      },
      options,
    );
  }

  /**
   * Describe Resource Policies
   *
   * @remarks
   * Lists the resource policies in this account.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicyApi.DescribeResourcePoliciesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeResourcePolicies(
    request: ResourcePolicyApi.DescribeResourcePoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicyApi.DescribeResourcePoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeResourcePolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeResourcePoliciesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicyApi.DescribeResourcePoliciesError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Creates or updates a resource policy allowing other Amazon Web Services services to put log
   * events to this account, such as Amazon Route 53. This API has the following restrictions:
   * Supported actions - Policy only supports logs:PutLogEvents and logs:CreateLogStream actions
   * Supported principals - Policy only applies when operations are invoked by Amazon Web Services
   * service principals (not IAM users, roles, or cross-account principals) Policy limits - An
   * account can have a maximum of 10 policies without resourceARN and one per LogGroup resourceARN
   * Resource policies with actions invoked by non-Amazon Web Services service principals (such as
   * IAM users, roles, or other Amazon Web Services accounts) will not be enforced. For access
   * control involving these principals, use the IAM policies.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicyApi.PutResourcePolicy2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putResourcePolicy2(
    request: ResourcePolicyApi.PutResourcePolicy2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicyApi.PutResourcePolicy2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicyApi.PutResourcePolicy2Error,
      },
      options,
    );
  }
}

export namespace ResourcePolicyApi {
  export type DeleteResourcePolicy2Request = {
    xAmzTarget: XAmzTargetAmazonCloudWatchResourcePolicyApi;
  };

  export class DeleteResourcePolicy2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicy2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeResourcePoliciesRequestParams = {
    xAmzTarget: XAmzTargetDescribeResourcePolicies;
  };

  export class DescribeResourcePoliciesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeResourcePoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutResourcePolicy2Request = {
    xAmzTarget: XAmzTargetPutResourcePolicy;
  };

  export class PutResourcePolicy2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicy2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
