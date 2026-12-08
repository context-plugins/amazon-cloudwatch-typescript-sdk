import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchInsightRuleApiSchema,
  type XAmzTargetAmazonCloudWatchInsightRuleApi,
} from "../models/xamz-target-amazon-cloud-watch-insight-rule-api.js";
import {
  xAmzTargetDescribeInsightRulesSchema,
  type XAmzTargetDescribeInsightRules,
} from "../models/xamz-target-describe-insight-rules.js";
import {
  xAmzTargetDisableInsightRulesSchema,
  type XAmzTargetDisableInsightRules,
} from "../models/xamz-target-disable-insight-rules.js";
import {
  xAmzTargetEnableInsightRulesSchema,
  type XAmzTargetEnableInsightRules,
} from "../models/xamz-target-enable-insight-rules.js";
import {
  xAmzTargetPutInsightRuleSchema,
  type XAmzTargetPutInsightRule,
} from "../models/xamz-target-put-insight-rule.js";
import type { Servers } from "../servers.js";

export class InsightRuleApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Insight Rules
   *
   * @remarks
   * Permanently deletes the specified Contributor Insights rules. If you create a rule, delete it,
   * and then re-create it with the same name, historical data from the first time the rule was
   * created might not be available.
   *
   * @returns Success
   *
   * @throws {@link InsightRuleApi.DeleteInsightRulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInsightRules(
    request: InsightRuleApi.DeleteInsightRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InsightRuleApi.DeleteInsightRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DeleteInsightRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchInsightRuleApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InsightRuleApi.DeleteInsightRulesError,
      },
      options,
    );
  }

  /**
   * Describe Insight Rules
   *
   * @remarks
   * Returns a list of all the Contributor Insights rules in your account. For more information
   * about Contributor Insights, see Using Contributor Insights to Analyze High-Cardinality Data.
   *
   * @returns Success
   *
   * @throws {@link InsightRuleApi.DescribeInsightRulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInsightRules(
    request: InsightRuleApi.DescribeInsightRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InsightRuleApi.DescribeInsightRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DescribeInsightRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeInsightRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InsightRuleApi.DescribeInsightRulesError,
      },
      options,
    );
  }

  /**
   * Disable Insight Rules
   *
   * @remarks
   * Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze
   * log groups and do not incur costs.
   *
   * @returns Success
   *
   * @throws {@link InsightRuleApi.DisableInsightRulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableInsightRules(
    request: InsightRuleApi.DisableInsightRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InsightRuleApi.DisableInsightRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DisableInsightRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableInsightRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InsightRuleApi.DisableInsightRulesError,
      },
      options,
    );
  }

  /**
   * Enable Insight Rules
   *
   * @remarks
   * Enables the specified Contributor Insights rules. When rules are enabled, they immediately
   * begin analyzing log data.
   *
   * @returns Success
   *
   * @throws {@link InsightRuleApi.EnableInsightRulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableInsightRules(
    request: InsightRuleApi.EnableInsightRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InsightRuleApi.EnableInsightRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#EnableInsightRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableInsightRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InsightRuleApi.EnableInsightRulesError,
      },
      options,
    );
  }

  /**
   * Put Insight Rule
   *
   * @remarks
   * Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group,
   * enabling you to find contributor data for the log events in that log group. For more
   * information, see Using Contributor Insights to Analyze High-Cardinality Data. If you create a
   * rule, delete it, and then re-create it with the same name, historical data from the first time
   * the rule was created might not be available.
   *
   * @returns Success
   *
   * @throws {@link InsightRuleApi.PutInsightRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putInsightRule(
    request: InsightRuleApi.PutInsightRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InsightRuleApi.PutInsightRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutInsightRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutInsightRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InsightRuleApi.PutInsightRuleError,
      },
      options,
    );
  }
}

export namespace InsightRuleApi {
  export type DeleteInsightRulesRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchInsightRuleApi;
  };

  export class DeleteInsightRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInsightRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInsightRulesRequest = {
    xAmzTarget: XAmzTargetDescribeInsightRules;
  };

  export class DescribeInsightRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInsightRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisableInsightRulesRequest = {
    xAmzTarget: XAmzTargetDisableInsightRules;
  };

  export class DisableInsightRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableInsightRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type EnableInsightRulesRequest = {
    xAmzTarget: XAmzTargetEnableInsightRules;
  };

  export class EnableInsightRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableInsightRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutInsightRuleRequest = {
    xAmzTarget: XAmzTargetPutInsightRule;
  };

  export class PutInsightRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutInsightRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
