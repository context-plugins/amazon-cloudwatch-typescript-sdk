import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDescribeAccountPoliciesSchema,
  type XAmzTargetDescribeAccountPolicies,
} from "../models/xamz-target-describe-account-policies.js";
import {
  xAmzTargetPutAccountPolicySchema,
  type XAmzTargetPutAccountPolicy,
} from "../models/xamz-target-put-account-policy.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AccountPolicyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Account Policy
   *
   * @remarks
   * Deletes a CloudWatch Logs account policy. This stops the account-wide policy from applying to
   * log groups or data sources in the account. If you delete a data protection policy or
   * subscription filter policy, any log-group level policies of those types remain in effect. If
   * you delete a retention policy, the log groups that it applied to use their own retention
   * setting, unless another retention policy applies to them. Deleting a retention policy does not
   * restore log events that CloudWatch Logs has already deleted. This operation supports deletion
   * of data source-based field index policies, including facet configurations, in addition to log
   * group-based policies. To use this operation, you must be signed on with the correct permissions
   * depending on the type of policy that you are deleting. To delete a data protection policy, you
   * must have the logs:DeleteDataProtectionPolicy and logs:DeleteAccountPolicy permissions. To
   * delete a subscription filter policy, you must have the logs:DeleteSubscriptionFilter and
   * logs:DeleteAccountPolicy permissions. To delete a transformer policy, you must have the
   * logs:DeleteTransformer and logs:DeleteAccountPolicy permissions. To delete a field index
   * policy,
   *
   * @returns Success
   *
   * @throws {@link AccountPolicyApi.DeleteAccountPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAccountPolicy(
    request: AccountPolicyApi.DeleteAccountPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountPolicyApi.DeleteAccountPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAccountPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountPolicyApi.DeleteAccountPolicyError,
      },
      options,
    );
  }

  /**
   * Describe Account Policies
   *
   * @remarks
   * Returns a list of all CloudWatch Logs account policies in the account. To use this operation,
   * you must be signed on with the correct permissions depending on the type of policy that you are
   * retrieving information for. To see data protection policies, you must have the
   * logs:GetDataProtectionPolicy and logs:DescribeAccountPolicies permissions. To see subscription
   * filter policies, you must have the logs:DescribeSubscriptionFilters and
   * logs:DescribeAccountPolicies permissions. To see transformer policies, you must have the
   * logs:GetTransformer and logs:DescribeAccountPolicies permissions. To see field index policies,
   * you must have the logs:DescribeIndexPolicies and logs:DescribeAccountPolicies permissions. To
   * see retention policies, you must have the logs:DescribeAccountPolicies permission.
   *
   * @returns Success
   *
   * @throws {@link AccountPolicyApi.DescribeAccountPoliciesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccountPolicies(
    request: AccountPolicyApi.DescribeAccountPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountPolicyApi.DescribeAccountPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAccountPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAccountPoliciesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountPolicyApi.DescribeAccountPoliciesError,
      },
      options,
    );
  }

  /**
   * Put Account Policy
   *
   * @remarks
   * Creates an account-level data protection policy, subscription filter policy, field index
   * policy, transformer policy, metric extraction policy, or retention policy that applies to all
   * log groups, a subset of log groups, or a data source name and type combination in the account.
   * Account-level policies are Region-specific: a policy applies only to log groups in the Region
   * where you create it. To apply a policy across multiple Regions, create the policy separately in
   * each Region. PutAccountPolicy is an account-wide administrative operation intended for
   * CloudWatch Logs administrators. Because it affects all log groups (or a broad subset) in the
   * account, you should grant logs:PutAccountPolicy permissions only to administrators who manage
   * logging configuration across the account, not to application teams or individual log group
   * owners. Conflict resolution between account-level and log-group-level policies When both an
   * account-level policy and a log-group-level policy of the same type apply to a log group, the
   * resolution depends on the policy type: Data protection — The two policies are cumulative. Any
   * sensitive term specified in either the account-level or the log-group-level policy is ma
   *
   * @returns Success
   *
   * @throws {@link AccountPolicyApi.PutAccountPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAccountPolicy(
    request: AccountPolicyApi.PutAccountPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountPolicyApi.PutAccountPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAccountPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAccountPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountPolicyApi.PutAccountPolicyError,
      },
      options,
    );
  }
}

export namespace AccountPolicyApi {
  export type DeleteAccountPolicyRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class DeleteAccountPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccountPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccountPoliciesRequestParams = {
    xAmzTarget: XAmzTargetDescribeAccountPolicies;
  };

  export class DescribeAccountPoliciesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutAccountPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutAccountPolicy;
  };

  export class PutAccountPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutAccountPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
