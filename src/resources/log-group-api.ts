import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchLogGroupApiSchema,
  type XAmzTargetAmazonCloudWatchLogGroupApi,
} from "../models/xamz-target-amazon-cloud-watch-log-group-api.js";
import {
  xAmzTargetDeleteLogGroupSchema,
  type XAmzTargetDeleteLogGroup,
} from "../models/xamz-target-delete-log-group.js";
import {
  xAmzTargetDescribeLogGroupsSchema,
  type XAmzTargetDescribeLogGroups,
} from "../models/xamz-target-describe-log-groups.js";
import {
  xAmzTargetListLogGroupsForQuerySchema,
  type XAmzTargetListLogGroupsForQuery,
} from "../models/xamz-target-list-log-groups-for-query.js";
import {
  xAmzTargetListLogGroupsSchema,
  type XAmzTargetListLogGroups,
} from "../models/xamz-target-list-log-groups.js";
import {
  xAmzTargetTagLogGroupSchema,
  type XAmzTargetTagLogGroup,
} from "../models/xamz-target-tag-log-group.js";
import {
  xAmzTargetUntagLogGroupSchema,
  type XAmzTargetUntagLogGroup,
} from "../models/xamz-target-untag-log-group.js";
import type { Servers } from "../servers.js";

export class LogGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Log Group
   *
   * @remarks
   * Creates a log group with the specified name. You can create up to 1,000,000 log groups per
   * Region per account. You must use the following guidelines when naming a log group: Log group
   * names must be unique within a Region for an Amazon Web Services account. Log group names can be
   * between 1 and 512 characters long. Log group names consist of the following characters: a-z,
   * A-Z, 0-9, '_' (underscore), '-' (hyphen), '/' (forward slash), '.' (period), and '#' (number
   * sign) Log group names can't start with the string aws/ When you create a log group, by default
   * the log events in the log group do not expire. To set a retention policy so that events expire
   * and are deleted after a specified time, use PutRetentionPolicy. If you associate an KMS key
   * with the log group, ingested data is encrypted using the KMS key. This association is stored as
   * long as the data encrypted with the KMS key is still within CloudWatch Logs. This enables
   * CloudWatch Logs to decrypt this data whenever it is requested. If you attempt to associate a
   * KMS key with the log group but the KMS key does not exist or the KMS key is disabled, you
   * receive an InvalidParameterException error. CloudWatch Logs supports only symmetric
   *
   * @returns Success
   *
   * @throws {@link LogGroupApi.CreateLogGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLogGroup(
    request: LogGroupApi.CreateLogGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogGroupApi.CreateLogGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLogGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchLogGroupApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogGroupApi.CreateLogGroupError,
      },
      options,
    );
  }

  /**
   * Delete Log Group
   *
   * @remarks
   * Deletes the specified log group and permanently deletes all the archived log events associated
   * with the log group.
   *
   * @returns Success
   *
   * @throws {@link LogGroupApi.DeleteLogGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLogGroup(
    request: LogGroupApi.DeleteLogGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogGroupApi.DeleteLogGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLogGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLogGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogGroupApi.DeleteLogGroupError,
      },
      options,
    );
  }

  /**
   * Describe Log Groups
   *
   * @remarks
   * Returns information about log groups, including data sources that ingest into each log group.
   * You can return all your log groups or filter the results by prefix. The results are
   * ASCII-sorted by log group name. If an account-level retention policy applies to a log group,
   * retentionInDays shows the retention period from that policy, and retentionPolicyName shows the
   * name of the policy. CloudWatch Logs doesn't support IAM policies that control access to the
   * DescribeLogGroups action by using the aws:ResourceTag/key-name condition key. Other CloudWatch
   * Logs actions do support the use of the aws:ResourceTag/key-name condition key to control
   * access. For more information about using tags to control access, see Controlling access to
   * Amazon Web Services resources using tags. If you are using CloudWatch cross-account
   * observability, you can use this operation in a monitoring account and view data from the linked
   * source accounts. For more information, see CloudWatch cross-account observability.
   *
   * @returns Success
   *
   * @throws {@link LogGroupApi.DescribeLogGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLogGroups(
    request: LogGroupApi.DescribeLogGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogGroupApi.DescribeLogGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLogGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLogGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogGroupApi.DescribeLogGroupsError,
      },
      options,
    );
  }

  /**
   * List Log Groups
   *
   * @remarks
   * Returns a list of log groups in the Region in your account. If you are performing this action
   * in a monitoring account, you can choose to also return log groups from source accounts that are
   * linked to the monitoring account. For more information about using cross-account observability
   * to set up monitoring accounts and source accounts, see CloudWatch cross-account observability.
   * You can optionally filter the results by log group class, log group name pattern, field
   * indexes, data sources, field index names, or log group tags. If you specify more than one
   * filter type, the results include log groups that satisfy all filters. This operation is
   * paginated. By default, your first use of this operation returns 50 results, and includes a
   * token to use in a subsequent operation to return more results.
   *
   * @returns Success
   *
   * @throws {@link LogGroupApi.ListLogGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLogGroups(
    request: LogGroupApi.ListLogGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogGroupApi.ListLogGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLogGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLogGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogGroupApi.ListLogGroupsError,
      },
      options,
    );
  }

  /**
   * List Log Groups For Query
   *
   * @remarks
   * Returns a list of the log groups that were analyzed during a single CloudWatch Logs Insights
   * query. This can be useful for queries that use log group name prefixes or the filterIndex
   * command, because the log groups are dynamically selected in these cases. For more information
   * about field indexes, see Create field indexes to improve query performance and reduce costs.
   *
   * @returns Success
   *
   * @throws {@link LogGroupApi.ListLogGroupsForQueryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLogGroupsForQuery(
    request: LogGroupApi.ListLogGroupsForQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogGroupApi.ListLogGroupsForQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLogGroupsForQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLogGroupsForQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogGroupApi.ListLogGroupsForQueryError,
      },
      options,
    );
  }

  /**
   * Tag Log Group
   *
   * @remarks
   * The TagLogGroup operation is on the path to deprecation. We recommend that you use TagResource
   * instead. Adds or updates the specified tags for the specified log group. To list the tags for a
   * log group, use ListTagsForResource. To remove tags, use UntagResource. For more information
   * about tags, see Tag Log Groups in Amazon CloudWatch Logs in the Amazon CloudWatch Logs User
   * Guide. CloudWatch Logs doesn't support IAM policies that prevent users from assigning specified
   * tags to log groups using the aws:Resource/key-name or aws:TagKeys condition keys. For more
   * information about using tags to control access, see Controlling access to Amazon Web Services
   * resources using tags.
   *
   * @returns Success
   *
   * @throws {@link LogGroupApi.TagLogGroupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  tagLogGroup(
    request: LogGroupApi.TagLogGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogGroupApi.TagLogGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagLogGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagLogGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogGroupApi.TagLogGroupError,
      },
      options,
    );
  }

  /**
   * Untag Log Group
   *
   * @remarks
   * The UntagLogGroup operation is on the path to deprecation. We recommend that you use
   * UntagResource instead. Removes the specified tags from the specified log group. To list the
   * tags for a log group, use ListTagsForResource. To add tags, use TagResource. When using IAM
   * policies to control tag management for CloudWatch Logs log groups, the condition keys
   * aws:Resource/key-name and aws:TagKeys cannot be used to restrict which tags users can assign.
   *
   * @returns Success
   *
   * @throws {@link LogGroupApi.UntagLogGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  untagLogGroup(
    request: LogGroupApi.UntagLogGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LogGroupApi.UntagLogGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagLogGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagLogGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LogGroupApi.UntagLogGroupError,
      },
      options,
    );
  }
}

export namespace LogGroupApi {
  export type CreateLogGroupRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchLogGroupApi;
  };

  export class CreateLogGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLogGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLogGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteLogGroup;
  };

  export class DeleteLogGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLogGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLogGroupsRequestParams = {
    xAmzTarget: XAmzTargetDescribeLogGroups;
  };

  export class DescribeLogGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLogGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLogGroupsRequestParams = {
    xAmzTarget: XAmzTargetListLogGroups;
  };

  export class ListLogGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListLogGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLogGroupsForQueryRequestParams = {
    xAmzTarget: XAmzTargetListLogGroupsForQuery;
  };

  export class ListLogGroupsForQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListLogGroupsForQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagLogGroupRequestParams = {
    xAmzTarget: XAmzTargetTagLogGroup;
  };

  export class TagLogGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagLogGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagLogGroupRequestParams = {
    xAmzTarget: XAmzTargetUntagLogGroup;
  };

  export class UntagLogGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagLogGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
