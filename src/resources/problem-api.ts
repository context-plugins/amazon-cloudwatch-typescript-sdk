import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchProblemApiSchema,
  type XAmzTargetAmazonCloudWatchProblemApi,
} from "../models/xamz-target-amazon-cloud-watch-problem-api.js";
import {
  xAmzTargetListProblemsSchema,
  type XAmzTargetListProblems,
} from "../models/xamz-target-list-problems.js";
import {
  xAmzTargetUpdateProblemSchema,
  type XAmzTargetUpdateProblem,
} from "../models/xamz-target-update-problem.js";
import type { Servers } from "../servers.js";

export class ProblemApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Problem
   *
   * @remarks
   * Describes an application problem.
   *
   * @returns Success
   *
   * @throws {@link ProblemApi.DescribeProblemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProblem(
    request: ProblemApi.DescribeProblemRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProblemApi.DescribeProblemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DescribeProblem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchProblemApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProblemApi.DescribeProblemError,
      },
      options,
    );
  }

  /**
   * List Problems
   *
   * @remarks
   * Lists the problems with your application.
   *
   * @returns Success
   *
   * @throws {@link ProblemApi.ListProblemsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProblems(
    request: ProblemApi.ListProblemsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProblemApi.ListProblemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#ListProblems"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListProblemsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProblemApi.ListProblemsError,
      },
      options,
    );
  }

  /**
   * Update Problem
   *
   * @remarks
   * Updates the visibility of the problem or specifies the problem as RESOLVED.
   *
   * @returns Success
   *
   * @throws {@link ProblemApi.UpdateProblemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProblem(
    request: ProblemApi.UpdateProblemRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProblemApi.UpdateProblemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#UpdateProblem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateProblemSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProblemApi.UpdateProblemError,
      },
      options,
    );
  }
}

export namespace ProblemApi {
  export type DescribeProblemRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchProblemApi;
  };

  export class DescribeProblemError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProblemError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProblemsRequestParams = {
    xAmzTarget: XAmzTargetListProblems;
  };

  export class ListProblemsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProblemsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProblemRequestParams = {
    xAmzTarget: XAmzTargetUpdateProblem;
  };

  export class UpdateProblemError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProblemError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
