import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createGroupResponseSchema, type CreateGroupResponse } from "../models/create-group-response.js";
import { getGroupResponseSchema, type GetGroupResponse } from "../models/get-group-response.js";
import { groupRequestSchema, type GroupRequest } from "../models/group-request.js";
import { groupsRequestSchema, type GroupsRequest } from "../models/groups-request.js";
import {
  listAssociatedGroupsResponseSchema,
  type ListAssociatedGroupsResponse,
} from "../models/list-associated-groups-response.js";
import { listGroupsResponseSchema, type ListGroupsResponse } from "../models/list-groups-response.js";
import {
  resourceGroupsRequestSchema,
  type ResourceGroupsRequest,
} from "../models/resource-groups-request.js";
import {
  syntheticsInternalServerExceptionSchema,
  type SyntheticsInternalServerException,
} from "../models/synthetics-internal-server-exception.js";
import {
  syntheticsResourceNotFoundExceptionSchema,
  type SyntheticsResourceNotFoundException,
} from "../models/synthetics-resource-not-found-exception.js";
import {
  syntheticsServiceQuotaExceededExceptionSchema,
  type SyntheticsServiceQuotaExceededException,
} from "../models/synthetics-service-quota-exceeded-exception.js";
import {
  syntheticsValidationExceptionSchema,
  type SyntheticsValidationException,
} from "../models/synthetics-validation-exception.js";
import type { Servers } from "../servers.js";

export class GroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Group
   *
   * @remarks
   * Creates a group which you can use to associate canaries with each other, including cross-Region
   * canaries. Using groups can help you with managing and automating your canaries, and you can
   * also view aggregated run results and statistics for all canaries in a group. Groups are global
   * resources. When you create a group, it is replicated across Amazon Web Services Regions, and
   * you can view it and add canaries to it from any Region. Although the group ARN format reflects
   * the Region name where it was created, a group is not constrained to any Region. This means that
   * you can put canaries from multiple Regions into the same group, and then use that group to view
   * and manage all of those canaries in a single view. Groups are supported in all Regions except
   * the Regions that are disabled by default. For more information about these Regions, see
   * Enabling a Region. Each group can contain as many as 10 canaries. You can have as many as 20
   * groups in your account. Any single canary can be a member of up to 10 groups.
   *
   * @returns Success
   *
   * @throws {@link GroupApi.CreateGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGroup(
    request: GroupApi.CreateGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateGroupResponse, GroupApi.CreateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/group"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => groupRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createGroupResponseSchema },
        errorFactory: GroupApi.CreateGroupError,
      },
      options,
    );
  }

  /**
   * Delete Group
   *
   * @remarks
   * Deletes a group. The group doesn't need to be empty to be deleted. If there are canaries in the
   * group, they are not deleted when you delete the group. Groups are a global resource that appear
   * in all Regions, but the request to delete a group must be made from its home Region. You can
   * find the home Region of a group within its ARN.
   *
   * @returns Success
   *
   * @throws {@link GroupApi.DeleteGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGroup(
    request: GroupApi.DeleteGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, GroupApi.DeleteGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/group/{GroupIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupIdentifier", value: request.groupIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: GroupApi.DeleteGroupError,
      },
      options,
    );
  }

  /**
   * Get Group
   *
   * @remarks
   * Returns information about one group. Groups are a global resource, so you can use this
   * operation from any Region.
   *
   * @returns Success
   *
   * @throws {@link GroupApi.GetGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGroup(
    request: GroupApi.GetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGroupResponse, GroupApi.GetGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/group/{GroupIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupIdentifier", value: request.groupIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGroupResponseSchema },
        errorFactory: GroupApi.GetGroupError,
      },
      options,
    );
  }

  /**
   * List Associated Groups
   *
   * @remarks
   * Returns a list of the groups that the specified canary is associated with. The canary that you
   * specify must be in the current Region.
   *
   * @returns Success
   *
   * @throws {@link GroupApi.ListAssociatedGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssociatedGroups(
    request: GroupApi.ListAssociatedGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssociatedGroupsResponse, GroupApi.ListAssociatedGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/resource/{ResourceArn}/groups"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourceGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAssociatedGroupsResponseSchema },
        errorFactory: GroupApi.ListAssociatedGroupsError,
      },
      options,
    );
  }

  /**
   * List Groups
   *
   * @remarks
   * Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The
   * groups from all Regions are returned.
   *
   * @returns Success
   *
   * @throws {@link GroupApi.ListGroupsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroups(
    request: GroupApi.ListGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGroupsResponse, GroupApi.ListGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => groupsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listGroupsResponseSchema },
        errorFactory: GroupApi.ListGroupsError,
      },
      options,
    );
  }
}

export namespace GroupApi {
  export type CreateGroupRequest = {
    body?: GroupRequest;
  };

  export class CreateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsServiceQuotaExceededException", SyntheticsServiceQuotaExceededException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "syntheticsServiceQuotaExceededException",
        decode: { kind: "json", schema: syntheticsServiceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type DeleteGroupRequest = {
    /**
     * Specifies which group to delete. You can specify the group name, the ARN, or the group ID as
     * the GroupIdentifier.
     */
    groupIdentifier: string;
  };

  export class DeleteGroupError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "syntheticsResourceNotFoundException",
        decode: { kind: "json", schema: syntheticsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type GetGroupRequest = {
    /**
     * Specifies the group to return information for. You can specify the group name, the ARN, or
     * the group ID as the GroupIdentifier.
     */
    groupIdentifier: string;
  };

  export class GetGroupError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "syntheticsResourceNotFoundException",
        decode: { kind: "json", schema: syntheticsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type ListAssociatedGroupsRequest = {
    /** The ARN of the canary that you want to view groups for. */
    resourceArn: string;
    body?: ResourceGroupsRequest;
  };

  export class ListAssociatedGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssociatedGroupsError> = [
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "syntheticsResourceNotFoundException",
        decode: { kind: "json", schema: syntheticsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }

  export type ListGroupsRequest = {
    body?: GroupsRequest;
  };

  export class ListGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupsError> = [
      {
        on: 500,
        kind: "syntheticsInternalServerException",
        decode: { kind: "json", schema: syntheticsInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "syntheticsValidationException",
        decode: { kind: "json", schema: syntheticsValidationExceptionSchema },
      },
    ];
  }
}
