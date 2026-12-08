import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonCloudWatchDashboardsApiSchema,
  type XAmzTargetAmazonCloudWatchDashboardsApi,
} from "../models/xamz-target-amazon-cloud-watch-dashboards-api.js";
import {
  xAmzTargetGetDashboardSchema,
  type XAmzTargetGetDashboard,
} from "../models/xamz-target-get-dashboard.js";
import {
  xAmzTargetListDashboardsSchema,
  type XAmzTargetListDashboards,
} from "../models/xamz-target-list-dashboards.js";
import {
  xAmzTargetPutDashboardSchema,
  type XAmzTargetPutDashboard,
} from "../models/xamz-target-put-dashboard.js";
import type { Servers } from "../servers.js";

export class Dashboards {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Dashboards
   *
   * @remarks
   * Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If
   * there is an error during this call, the operation attempts to delete as many dashboards as
   * possible.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.DeleteDashboardsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDashboards(
    request: Dashboards.DeleteDashboardsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboards.DeleteDashboardsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#DeleteDashboards"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchDashboardsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboards.DeleteDashboardsError,
      },
      options,
    );
  }

  /**
   * Get Dashboard
   *
   * @remarks
   * Displays the details of the dashboard that you specify. To copy an existing dashboard, use
   * GetDashboard, and then use the data returned within DashboardBody as the template for the new
   * dashboard when you call PutDashboard to create the copy. You might have recently enabled an
   * opt-in Region (Region that is disabled by default) for your account. In that Region,
   * GetDashboard can return an access denied error for up to 24 hours after you enable the Region.
   * This delay occurs while dashboard data propagates. The error does not indicate a problem with
   * your permissions. Because dashboards are global, you can call GetDashboard in any other enabled
   * Region, or retry after propagation completes.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.GetDashboardError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDashboard(
    request: Dashboards.GetDashboardRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboards.GetDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#GetDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboards.GetDashboardError,
      },
      options,
    );
  }

  /**
   * List Dashboards
   *
   * @remarks
   * Returns a list of the dashboards for your account. If you include DashboardNamePrefix, only
   * those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in
   * your account are listed. ListDashboards returns up to 1000 results on one page. If there are
   * more than 1000 dashboards, you can call ListDashboards again and include the value you received
   * for NextToken in the first call, to receive the next 1000 results. You might have recently
   * enabled an opt-in Region (Region that is disabled by default) for your account. In that Region,
   * ListDashboards can return an access denied error for up to 24 hours after you enable the
   * Region. This delay occurs while dashboard data propagates. The error does not indicate a
   * problem with your permissions. Because dashboards are global, you can call ListDashboards in
   * any other enabled Region, or retry after propagation completes.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.ListDashboardsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDashboards(
    request: Dashboards.ListDashboardsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboards.ListDashboardsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#ListDashboards"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDashboardsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboards.ListDashboardsError,
      },
      options,
    );
  }

  /**
   * Put Dashboard
   *
   * @remarks
   * Creates a dashboard if it does not already exist, or updates an existing dashboard. If you
   * update a dashboard, the entire contents are replaced with what you specify here. All dashboards
   * in your account are global, not region-specific. A simple way to create a dashboard using
   * PutDashboard is to copy an existing dashboard. To copy an existing dashboard using the console,
   * you can load the dashboard and then use the View/edit source command in the Actions menu to
   * display the JSON block for that dashboard. Another way to copy a dashboard is to use
   * GetDashboard, and then use the data returned within DashboardBody as the template for the new
   * dashboard when you call PutDashboard. When you create a dashboard with PutDashboard, a good
   * practice is to add a text widget at the top of the dashboard with a message that the dashboard
   * was created by script and should not be changed in the console. This message could also point
   * console users to the location of the DashboardBody script or the CloudFormation template used
   * to create the dashboard.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.PutDashboardError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDashboard(
    request: Dashboards.PutDashboardRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboards.PutDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAlarmMuteRuleApi("/#PutDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboards.PutDashboardError,
      },
      options,
    );
  }
}

export namespace Dashboards {
  export type DeleteDashboardsRequest = {
    xAmzTarget: XAmzTargetAmazonCloudWatchDashboardsApi;
  };

  export class DeleteDashboardsError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDashboardsError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDashboardRequest = {
    xAmzTarget: XAmzTargetGetDashboard;
  };

  export class GetDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDashboardError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDashboardsRequest = {
    xAmzTarget: XAmzTargetListDashboards;
  };

  export class ListDashboardsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDashboardsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutDashboardRequest = {
    xAmzTarget: XAmzTargetPutDashboard;
  };

  export class PutDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutDashboardError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
