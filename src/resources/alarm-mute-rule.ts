import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchAlarmMuteRuleApiSchema,
  type XAmzTargetAmazonCloudWatchAlarmMuteRuleApi,
} from "../models/xamz-target-amazon-cloud-watch-alarm-mute-rule-api.js";
import {
  xAmzTargetGetAlarmMuteRuleSchema,
  type XAmzTargetGetAlarmMuteRule,
} from "../models/xamz-target-get-alarm-mute-rule.js";
import {
  xAmzTargetListAlarmMuteRulesSchema,
  type XAmzTargetListAlarmMuteRules,
} from "../models/xamz-target-list-alarm-mute-rules.js";
import {
  xAmzTargetPutAlarmMuteRuleSchema,
  type XAmzTargetPutAlarmMuteRule,
} from "../models/xamz-target-put-alarm-mute-rule.js";
import type { Servers } from "../servers.js";

export class AlarmMuteRule {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Alarm Mute Rule
   *
   * @remarks
   * Deletes a specific alarm mute rule. When you delete a mute rule, any alarms that are currently
   * being muted by that rule are immediately unmuted. If those alarms are in an ALARM state, their
   * configured actions will trigger. This operation is idempotent. If you delete a mute rule that
   * does not exist, the operation succeeds without returning an error. Permissions To delete a mute
   * rule, you need the cloudwatch:DeleteAlarmMuteRule permission on the alarm mute rule resource.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAlarmMuteRule(
    request: AlarmMuteRule.DeleteAlarmMuteRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DeleteAlarmMuteRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchAlarmMuteRuleApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Alarm Mute Rule
   *
   * @remarks
   * Retrieves details for a specific alarm mute rule. This operation returns complete information
   * about the mute rule, including its configuration, status, targeted alarms, and metadata. The
   * returned status indicates the current state of the mute rule: SCHEDULED: The mute rule is
   * configured and will become active in the future ACTIVE: The mute rule is currently muting alarm
   * actions EXPIRED: The mute rule has passed its expiration date and will no longer become active
   * Permissions To retrieve details for a mute rule, you need the cloudwatch:GetAlarmMuteRule
   * permission on the alarm mute rule resource.
   *
   * @returns Success
   *
   * @throws {@link AlarmMuteRule.GetAlarmMuteRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAlarmMuteRule(
    request: AlarmMuteRule.GetAlarmMuteRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AlarmMuteRule.GetAlarmMuteRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetAlarmMuteRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAlarmMuteRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AlarmMuteRule.GetAlarmMuteRuleError,
      },
      options,
    );
  }

  /**
   * List Alarm Mute Rules
   *
   * @remarks
   * Lists alarm mute rules in your Amazon Web Services account and region. You can filter the
   * results by alarm name to find all mute rules targeting a specific alarm, or by status to find
   * rules that are scheduled, active, or expired. This operation supports pagination for accounts
   * with many mute rules. Use the MaxRecords and NextToken parameters to retrieve results in
   * multiple calls. Permissions To list mute rules, you need the cloudwatch:ListAlarmMuteRules
   * permission.
   *
   * @returns Success
   *
   * @throws {@link AlarmMuteRule.ListAlarmMuteRulesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAlarmMuteRules(
    request: AlarmMuteRule.ListAlarmMuteRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AlarmMuteRule.ListAlarmMuteRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#ListAlarmMuteRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAlarmMuteRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AlarmMuteRule.ListAlarmMuteRulesError,
      },
      options,
    );
  }

  /**
   * Put Alarm Mute Rule
   *
   * @remarks
   * Creates or updates an alarm mute rule. Alarm mute rules automatically mute alarm actions during
   * predefined time windows. When a mute rule is active, targeted alarms continue to evaluate
   * metrics and transition between states, but their configured actions (such as Amazon SNS
   * notifications or Auto Scaling actions) are muted. You can create mute rules with recurring
   * schedules using cron expressions or one-time mute windows using at expressions. Each mute rule
   * can target up to 100 specific alarms by name. If you specify a rule name that already exists,
   * this operation updates the existing rule with the new configuration. Permissions To create or
   * update a mute rule, you must have the cloudwatch:PutAlarmMuteRule permission on two types of
   * resources: the alarm mute rule resource itself, and each alarm that the rule targets. For
   * example, If you want to allow a user to create mute rules that target only specific alarms
   * named "WebServerCPUAlarm" and "DatabaseConnectionAlarm", you would create an IAM policy with
   * one statement granting cloudwatch:PutAlarmMuteRule on the alarm mute rule resource
   * (arn:aws:cloudwatch:[REGION]:123456789012:alarm-mute-rule:*), and another statement granting
   * cloudwatc
   *
   * @returns Success
   *
   * @throws {@link AlarmMuteRule.PutAlarmMuteRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAlarmMuteRule(
    request: AlarmMuteRule.PutAlarmMuteRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AlarmMuteRule.PutAlarmMuteRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutAlarmMuteRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAlarmMuteRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AlarmMuteRule.PutAlarmMuteRuleError,
      },
      options,
    );
  }
}

export namespace AlarmMuteRule {
  export type DeleteAlarmMuteRuleRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchAlarmMuteRuleApi;
  };

  export type GetAlarmMuteRuleRequest = {
    xAmzTarget: XAmzTargetGetAlarmMuteRule;
  };

  export class GetAlarmMuteRuleError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAlarmMuteRuleError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListAlarmMuteRulesRequest = {
    xAmzTarget: XAmzTargetListAlarmMuteRules;
  };

  export class ListAlarmMuteRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAlarmMuteRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type PutAlarmMuteRuleRequest = {
    xAmzTarget: XAmzTargetPutAlarmMuteRule;
  };

  export class PutAlarmMuteRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutAlarmMuteRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
