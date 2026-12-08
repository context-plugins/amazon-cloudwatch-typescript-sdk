import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchIndexPolicyApiSchema,
  type XAmzTargetAmazonCloudWatchIndexPolicyApi,
} from "../models/xamz-target-amazon-cloud-watch-index-policy-api.js";
import {
  xAmzTargetDescribeIndexPoliciesSchema,
  type XAmzTargetDescribeIndexPolicies,
} from "../models/xamz-target-describe-index-policies.js";
import {
  xAmzTargetPutIndexPolicySchema,
  type XAmzTargetPutIndexPolicy,
} from "../models/xamz-target-put-index-policy.js";
import type { Servers } from "../servers.js";

export class IndexPolicyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Index Policy
   *
   * @remarks
   * Deletes a log-group level field index policy that was applied to a single log group. The
   * indexing of the log events that happened before you delete the policy will still be used for as
   * many as 30 days to improve CloudWatch Logs Insights queries. If the deleted policy included
   * facet configurations, those facets will no longer be available for interactive exploration in
   * the CloudWatch Logs Insights console for this log group. However, facet data is retained for up
   * to 30 days. You can't use this operation to delete an account-level index policy. Instead, use
   * DeleteAccountPolicy. If you delete a log-group level field index policy and there is an
   * account-level field index policy, in a few minutes the log group begins using that account-wide
   * policy to index new incoming log events. This operation only affects log group-level policies,
   * including any facet configurations, and preserves any data source-based account policies that
   * may apply to the log group.
   *
   * @returns Success
   *
   * @throws {@link IndexPolicyApi.DeleteIndexPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIndexPolicy(
    request: IndexPolicyApi.DeleteIndexPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IndexPolicyApi.DeleteIndexPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteIndexPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchIndexPolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IndexPolicyApi.DeleteIndexPolicyError,
      },
      options,
    );
  }

  /**
   * Describe Index Policies
   *
   * @remarks
   * Returns the field index policies of the specified log group. For more information about field
   * index policies, see PutIndexPolicy. If a specified log group has a log-group level index
   * policy, that policy is returned by this operation. If a specified log group doesn't have a
   * log-group level index policy, but an account-wide index policy applies to it, that account-wide
   * policy is returned by this operation. To find information about only account-level policies,
   * use DescribeAccountPolicies instead.
   *
   * @returns Success
   *
   * @throws {@link IndexPolicyApi.DescribeIndexPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeIndexPolicies(
    request: IndexPolicyApi.DescribeIndexPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IndexPolicyApi.DescribeIndexPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeIndexPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeIndexPoliciesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IndexPolicyApi.DescribeIndexPoliciesError,
      },
      options,
    );
  }

  /**
   * Put Index Policy
   *
   * @remarks
   * Creates or updates a field index policy for the specified log group. Only log groups in the
   * Standard log class support field index policies. For more information about log classes, see
   * Log classes. You can use field index policies to create field indexes on fields found in log
   * events in the log group. Creating field indexes speeds up and lowers the costs for CloudWatch
   * Logs Insights queries that reference those field indexes, because these queries attempt to skip
   * the processing of log events that are known to not match the indexed field. Good fields to
   * index are fields that you often need to query for and fields or values that match only a small
   * fraction of the total log events. Common examples of indexes include request ID, session ID,
   * userID, and instance IDs. For more information, see Create field indexes to improve query
   * performance and reduce costs. You can configure indexed fields as facets to enable interactive
   * exploration and filtering of your logs in the CloudWatch Logs Insights console. Facets allow
   * you to view value distributions and counts for indexed fields without running queries. When you
   * create a field index, you can optionally set it as a facet to enable this inter
   *
   * @returns Success
   *
   * @throws {@link IndexPolicyApi.PutIndexPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putIndexPolicy(
    request: IndexPolicyApi.PutIndexPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IndexPolicyApi.PutIndexPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutIndexPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutIndexPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IndexPolicyApi.PutIndexPolicyError,
      },
      options,
    );
  }
}

export namespace IndexPolicyApi {
  export type DeleteIndexPolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchIndexPolicyApi;
  };

  export class DeleteIndexPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIndexPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeIndexPoliciesRequestParams = {
    xAmzTarget: XAmzTargetDescribeIndexPolicies;
  };

  export class DescribeIndexPoliciesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIndexPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutIndexPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutIndexPolicy;
  };

  export class PutIndexPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutIndexPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
