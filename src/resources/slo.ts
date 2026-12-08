import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  applicationSignalsAccessDeniedExceptionSchema,
  type ApplicationSignalsAccessDeniedException,
} from "../models/application-signals-access-denied-exception.js";
import {
  applicationSignalsConflictExceptionSchema,
  type ApplicationSignalsConflictException,
} from "../models/application-signals-conflict-exception.js";
import {
  applicationSignalsResourceNotFoundExceptionSchema,
  type ApplicationSignalsResourceNotFoundException,
} from "../models/application-signals-resource-not-found-exception.js";
import {
  applicationSignalsServiceQuotaExceededExceptionSchema,
  type ApplicationSignalsServiceQuotaExceededException,
} from "../models/application-signals-service-quota-exceeded-exception.js";
import {
  applicationSignalsThrottlingExceptionSchema,
  type ApplicationSignalsThrottlingException,
} from "../models/application-signals-throttling-exception.js";
import {
  createServiceLevelObjectiveOutputSchema,
  type CreateServiceLevelObjectiveOutput,
} from "../models/create-service-level-objective-output.js";
import {
  getServiceLevelObjectiveOutputSchema,
  type GetServiceLevelObjectiveOutput,
} from "../models/get-service-level-objective-output.js";
import {
  listServiceLevelObjectivesOutputSchema,
  type ListServiceLevelObjectivesOutput,
} from "../models/list-service-level-objectives-output.js";
import {
  sloRequestUpdateServiceLevelObjectiveSchema,
  type SloRequestUpdateServiceLevelObjective,
} from "../models/slo-request-update-service-level-objective.js";
import { sloRequestSchema, type SloRequest } from "../models/slo-request.js";
import { slosRequestSchema, type SlosRequest } from "../models/slos-request.js";
import {
  updateServiceLevelObjectiveOutputSchema,
  type UpdateServiceLevelObjectiveOutput,
} from "../models/update-service-level-objective-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Slo {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Service Level Objective
   *
   * @remarks
   * Creates a service level objective (SLO), which can help you ensure that your critical business
   * operations are meeting customer expectations. Use SLOs to set and track specific target levels
   * for the reliability and availability of your applications and services. SLOs use service level
   * indicators (SLIs) to calculate whether the application is performing at the level that you
   * want. Create an SLO to set a target for a service or operation’s availability or latency.
   * CloudWatch measures this target frequently you can find whether it has been breached. The
   * target performance quality that is defined for an SLO is the attainment goal. You can set SLO
   * targets for your applications that are discovered by Application Signals, using critical
   * metrics such as latency and availability. You can also set SLOs against any CloudWatch metric
   * or math expression that produces a time series. You can't create an SLO for a service operation
   * that was discovered by Application Signals until after that operation has reported standard
   * metrics to Application Signals. When you create an SLO, you specify whether it is a
   * period-based SLO or a request-based SLO. Each type of SLO has a different way of evaluating you
   *
   * @returns Success
   *
   * @throws {@link Slo.CreateServiceLevelObjectiveError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createServiceLevelObjective(
    request: Slo.CreateServiceLevelObjectiveRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateServiceLevelObjectiveOutput, Slo.CreateServiceLevelObjectiveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/slo"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => sloRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createServiceLevelObjectiveOutputSchema },
        errorFactory: Slo.CreateServiceLevelObjectiveError,
      },
      options,
    );
  }

  /**
   * Delete Service Level Objective
   *
   * @remarks
   * Deletes the specified service level objective.
   *
   * @returns Success
   *
   * @throws {@link Slo.DeleteServiceLevelObjectiveError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteServiceLevelObjective(
    request: Slo.DeleteServiceLevelObjectiveRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Slo.DeleteServiceLevelObjectiveError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.quaternary("/slo/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Slo.DeleteServiceLevelObjectiveError,
      },
      options,
    );
  }

  /**
   * Get Service Level Objective
   *
   * @remarks
   * Returns information about one SLO created in the account.
   *
   * @returns Success
   *
   * @throws {@link Slo.GetServiceLevelObjectiveError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getServiceLevelObjective(
    request: Slo.GetServiceLevelObjectiveRequest,
    options?: RequestOptions,
  ): ApiPromise<GetServiceLevelObjectiveOutput, Slo.GetServiceLevelObjectiveError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/slo/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getServiceLevelObjectiveOutputSchema },
        errorFactory: Slo.GetServiceLevelObjectiveError,
      },
      options,
    );
  }

  /**
   * List Service Level Objectives
   *
   * @remarks
   * Returns a list of SLOs created in this account.
   *
   * @returns Success
   *
   * @throws {@link Slo.ListServiceLevelObjectives2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listServiceLevelObjectives2(
    request: Slo.ListServiceLevelObjectives2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListServiceLevelObjectivesOutput, Slo.ListServiceLevelObjectives2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/slos"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "OperationName", value: request.operationName, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "IncludeLinkedAccounts",
            value: request.includeLinkedAccounts,
            schema: s.optional(s.boolean()),
          },
          {
            name: "SloOwnerAwsAccountId",
            value: request.sloOwnerAwsAccountId,
            schema: s.optional(s.string()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => slosRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listServiceLevelObjectivesOutputSchema },
        errorFactory: Slo.ListServiceLevelObjectives2Error,
      },
      options,
    );
  }

  /**
   * Update Service Level Objective
   *
   * @remarks
   * Updates an existing service level objective (SLO). If you omit parameters, the previous values
   * of those parameters are retained. You cannot change from a period-based SLO to a request-based
   * SLO, or change from a request-based SLO to a period-based SLO.
   *
   * @returns Success
   *
   * @throws {@link Slo.UpdateServiceLevelObjectiveError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateServiceLevelObjective(
    request: Slo.UpdateServiceLevelObjectiveRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateServiceLevelObjectiveOutput, Slo.UpdateServiceLevelObjectiveError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.quaternary("/slo/{Id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sloRequestUpdateServiceLevelObjectiveSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateServiceLevelObjectiveOutputSchema },
        errorFactory: Slo.UpdateServiceLevelObjectiveError,
      },
      options,
    );
  }
}

export namespace Slo {
  export type CreateServiceLevelObjectiveRequest = {
    body?: SloRequest;
  };

  export class CreateServiceLevelObjectiveError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsAccessDeniedException", ApplicationSignalsAccessDeniedException>
      | Declared<"applicationSignalsConflictException", ApplicationSignalsConflictException>
      | Declared<
          "applicationSignalsServiceQuotaExceededException",
          ApplicationSignalsServiceQuotaExceededException
        >
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateServiceLevelObjectiveError> = [
      {
        on: 403,
        kind: "applicationSignalsAccessDeniedException",
        decode: { kind: "json", schema: applicationSignalsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "applicationSignalsConflictException",
        decode: { kind: "json", schema: applicationSignalsConflictExceptionSchema },
      },
      {
        on: 402,
        kind: "applicationSignalsServiceQuotaExceededException",
        decode: { kind: "json", schema: applicationSignalsServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteServiceLevelObjectiveRequest = {
    /** The ARN or name of the service level objective to delete. */
    id: string;
  };

  export class DeleteServiceLevelObjectiveError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServiceLevelObjectiveError> = [
      {
        on: 404,
        kind: "applicationSignalsResourceNotFoundException",
        decode: { kind: "json", schema: applicationSignalsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetServiceLevelObjectiveRequest = {
    /**
     * The ARN or name of the SLO that you want to retrieve information about. You can find the ARNs
     * of SLOs by using the ListServiceLevelObjectives operation.
     */
    id: string;
  };

  export class GetServiceLevelObjectiveError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceLevelObjectiveError> = [
      {
        on: 404,
        kind: "applicationSignalsResourceNotFoundException",
        decode: { kind: "json", schema: applicationSignalsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListServiceLevelObjectives2Request = {
    /** The name of the operation that this SLO is associated with. */
    operationName?: string;
    /**
     * The maximum number of results to return in one operation. If you omit this parameter, the
     * default of 50 is used.
     */
    maxResults?: number;
    /**
     * Include this value, if it was returned by the previous operation, to get the next set of
     * service level objectives.
     */
    nextToken?: string;
    /**
     * If you are using this operation in a monitoring account, specify true to include SLO from
     * source accounts in the returned data. When you are monitoring an account, you can use Amazon
     * Web Services account ID in KeyAttribute filter for service source account and
     * SloOwnerawsaccountID for SLO source account with IncludeLinkedAccounts to filter the returned
     * data to only a single source account.
     */
    includeLinkedAccounts?: boolean;
    /** SLO's Amazon Web Services account ID. */
    sloOwnerAwsAccountId?: string;
    body?: SlosRequest;
  };

  export class ListServiceLevelObjectives2Error extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServiceLevelObjectives2Error> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateServiceLevelObjectiveRequest = {
    /**
     * The Amazon Resource Name (ARN) or name of the service level objective that you want to
     * update.
     */
    id: string;
    body?: SloRequestUpdateServiceLevelObjective;
  };

  export class UpdateServiceLevelObjectiveError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServiceLevelObjectiveError> = [
      {
        on: 404,
        kind: "applicationSignalsResourceNotFoundException",
        decode: { kind: "json", schema: applicationSignalsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
