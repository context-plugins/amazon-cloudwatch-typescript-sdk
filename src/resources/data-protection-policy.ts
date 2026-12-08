import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchDataProtectionPolicyApiSchema,
  type XAmzTargetAmazonCloudWatchDataProtectionPolicyApi,
} from "../models/xamz-target-amazon-cloud-watch-data-protection-policy-api.js";
import {
  xAmzTargetGetDataProtectionPolicySchema,
  type XAmzTargetGetDataProtectionPolicy,
} from "../models/xamz-target-get-data-protection-policy.js";
import {
  xAmzTargetPutDataProtectionPolicySchema,
  type XAmzTargetPutDataProtectionPolicy,
} from "../models/xamz-target-put-data-protection-policy.js";
import type { Servers } from "../servers.js";

export class DataProtectionPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Data Protection Policy
   *
   * @remarks
   * Deletes the data protection policy from the specified log group. For more information about
   * data protection policies, see PutDataProtectionPolicy.
   *
   * @returns Success
   *
   * @throws {@link DataProtectionPolicy.DeleteDataProtectionPolicyError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDataProtectionPolicy(
    request: DataProtectionPolicy.DeleteDataProtectionPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataProtectionPolicy.DeleteDataProtectionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDataProtectionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchDataProtectionPolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataProtectionPolicy.DeleteDataProtectionPolicyError,
      },
      options,
    );
  }

  /**
   * Get Data Protection Policy
   *
   * @remarks
   * Returns information about a log group data protection policy.
   *
   * @returns Success
   *
   * @throws {@link DataProtectionPolicy.GetDataProtectionPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDataProtectionPolicy(
    request: DataProtectionPolicy.GetDataProtectionPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataProtectionPolicy.GetDataProtectionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDataProtectionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetDataProtectionPolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataProtectionPolicy.GetDataProtectionPolicyError,
      },
      options,
    );
  }

  /**
   * Put Data Protection Policy
   *
   * @remarks
   * Creates a data protection policy for the specified log group. A data protection policy can help
   * safeguard sensitive data that's ingested by the log group by auditing and masking the sensitive
   * log data. Sensitive data is detected and masked when it is ingested into the log group. When
   * you set a data protection policy, log events ingested into the log group before that time are
   * not masked. By default, when a user views a log event that includes masked data, the sensitive
   * data is replaced by asterisks. A user who has the logs:Unmask permission can use a GetLogEvents
   * or FilterLogEvents operation with the unmask parameter set to true to view the unmasked log
   * events. Users with the logs:Unmask can also view unmasked data in the CloudWatch Logs console
   * by running a CloudWatch Logs Insights query with the unmask query command. For more
   * information, including a list of types of data that can be audited and masked, see Protect
   * sensitive log data with masking. The PutDataProtectionPolicy operation applies to only the
   * specified log group. You can also use PutAccountPolicy to create an account-level data
   * protection policy that applies to all log groups in the account, including both existing lo
   *
   * @returns Success
   *
   * @throws {@link DataProtectionPolicy.PutDataProtectionPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDataProtectionPolicy(
    request: DataProtectionPolicy.PutDataProtectionPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataProtectionPolicy.PutDataProtectionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutDataProtectionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutDataProtectionPolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataProtectionPolicy.PutDataProtectionPolicyError,
      },
      options,
    );
  }
}

export namespace DataProtectionPolicy {
  export type DeleteDataProtectionPolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchDataProtectionPolicyApi;
  };

  export class DeleteDataProtectionPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataProtectionPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDataProtectionPolicyRequestParams = {
    xAmzTarget: XAmzTargetGetDataProtectionPolicy;
  };

  export class GetDataProtectionPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDataProtectionPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutDataProtectionPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutDataProtectionPolicy;
  };

  export class PutDataProtectionPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutDataProtectionPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
