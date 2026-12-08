import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchAlarmsApiSchema,
  type XAmzTargetAmazonCloudWatchAlarmsApi,
} from "../models/xamz-target-amazon-cloud-watch-alarms-api.js";
import {
  xAmzTargetDescribeAlarmsForMetricSchema,
  type XAmzTargetDescribeAlarmsForMetric,
} from "../models/xamz-target-describe-alarms-for-metric.js";
import {
  xAmzTargetDescribeAlarmsSchema,
  type XAmzTargetDescribeAlarms,
} from "../models/xamz-target-describe-alarms.js";
import {
  xAmzTargetPutMetricAlarmSchema,
  type XAmzTargetPutMetricAlarm,
} from "../models/xamz-target-put-metric-alarm.js";
import type { Servers } from "../servers.js";

export class Alarms {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Alarms
   *
   * @remarks
   * Deletes the specified alarms. You can delete up to 100 alarms in one operation. However, this
   * total can include no more than one composite alarm. For example, you could delete 99 metric
   * alarms and one composite alarms with one operation, but you can't delete two composite alarms
   * with one operation. Log alarms cannot be batch deleted. If you specify any incorrect alarm
   * names, the alarms you specify with correct names are still deleted. Other syntax errors might
   * result in no alarms being deleted. To confirm that alarms were deleted successfully, you can
   * use the DescribeAlarms operation after using DeleteAlarms. It is possible to create a loop or
   * cycle of composite alarms, where composite alarm A depends on composite alarm B, and composite
   * alarm B also depends on composite alarm A. In this scenario, you can't delete any composite
   * alarm that is part of the cycle because there is always still a composite alarm that depends on
   * that alarm that you want to delete. To get out of such a situation, you must break the cycle by
   * changing the rule of one of the composite alarms in the cycle to remove a dependency that
   * creates the cycle. The simplest change to make to break a cycle is to change th
   *
   * @returns Success
   *
   * @throws {@link Alarms.DeleteAlarmsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAlarms(
    request: Alarms.DeleteAlarmsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alarms.DeleteAlarmsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DeleteAlarms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchAlarmsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alarms.DeleteAlarmsError,
      },
      options,
    );
  }

  /**
   * Describe Alarms
   *
   * @remarks
   * Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm
   * name, the alarm state, or a prefix for any action. To use this operation and return information
   * about composite alarms, you must be signed on with the cloudwatch:DescribeAlarms permission
   * that is scoped to *. You can't return information about composite alarms if your
   * cloudwatch:DescribeAlarms permission has a narrower scope.
   *
   * @returns Success
   *
   * @throws {@link Alarms.DescribeAlarmsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAlarms(
    request: Alarms.DescribeAlarmsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alarms.DescribeAlarmsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DescribeAlarms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeAlarmsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alarms.DescribeAlarmsError,
      },
      options,
    );
  }

  /**
   * Describe Alarms For Metric
   *
   * @remarks
   * Retrieves the alarms for the specified metric. To filter the results, specify a statistic,
   * period, or unit. This operation retrieves only standard alarms that are based on the specified
   * metric. It does not return alarms based on math expressions that use the specified metric, or
   * composite alarms that use the specified metric.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAlarmsForMetric(
    request: Alarms.DescribeAlarmsForMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DescribeAlarmsForMetric"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAlarmsForMetricSchema,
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
   * Put Metric Alarm
   *
   * @remarks
   * Creates or updates an alarm and associates it with the specified metric, metric math
   * expression, anomaly detection model, Metrics Insights query, or PromQL query. For more
   * information about using a Metrics Insights query for an alarm, see Create alarms on Metrics
   * Insights queries. Alarms based on anomaly detection models cannot have Auto Scaling actions.
   * When this operation creates an alarm, the alarm state is immediately set to INSUFFICIENT_DATA.
   * For PromQL alarms, the alarm state is instead immediately set to OK. The alarm is then
   * evaluated and its state is set appropriately. Any actions associated with the new state are
   * then executed. When you update an existing alarm, its state is left unchanged, but the update
   * completely overwrites the previous configuration of the alarm. If you are an IAM user, you must
   * have Amazon EC2 permissions for some alarm operations: The iam:CreateServiceLinkedRole
   * permission for all alarms with EC2 actions The iam:CreateServiceLinkedRole permissions to
   * create an alarm with Systems Manager OpsItem or response plan actions. The first time you
   * create an alarm in the Amazon Web Services Management Console, the CLI, or by using the
   * PutMetricAlarm API, Clou
   *
   * @returns Success
   *
   * @throws {@link Alarms.PutMetricAlarmError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putMetricAlarm(
    request: Alarms.PutMetricAlarmRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alarms.PutMetricAlarmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutMetricAlarm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutMetricAlarmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alarms.PutMetricAlarmError,
      },
      options,
    );
  }
}

export namespace Alarms {
  export type DeleteAlarmsRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchAlarmsApi;
  };

  export class DeleteAlarmsError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAlarmsError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAlarmsRequest = {
    xAmzTarget: XAmzTargetDescribeAlarms;
  };

  export class DescribeAlarmsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAlarmsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAlarmsForMetricRequest = {
    xAmzTarget: XAmzTargetDescribeAlarmsForMetric;
  };

  export type PutMetricAlarmRequest = {
    xAmzTarget: XAmzTargetPutMetricAlarm;
  };

  export class PutMetricAlarmError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutMetricAlarmError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
