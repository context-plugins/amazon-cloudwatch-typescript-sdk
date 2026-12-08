import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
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
  appmonitorDataRequestSchema,
  type AppmonitorDataRequest,
} from "../models/appmonitor-data-request.js";
import { appmonitorsRequestSchema, type AppmonitorsRequest } from "../models/appmonitors-request.js";
import { auditFindingsRequestSchema, type AuditFindingsRequest } from "../models/audit-findings-request.js";
import {
  batchDeleteInstrumentationConfigurationsRequestSchema,
  type BatchDeleteInstrumentationConfigurationsRequest,
} from "../models/batch-delete-instrumentation-configurations-request.js";
import {
  batchDeleteInstrumentationConfigurationsResponseSchema,
  type BatchDeleteInstrumentationConfigurationsResponse,
} from "../models/batch-delete-instrumentation-configurations-response.js";
import {
  batchGetServiceLevelObjectiveBudgetReportOutputSchema,
  type BatchGetServiceLevelObjectiveBudgetReportOutput,
} from "../models/batch-get-service-level-objective-budget-report-output.js";
import {
  batchUpdateExclusionWindowsOutputSchema,
  type BatchUpdateExclusionWindowsOutput,
} from "../models/batch-update-exclusion-windows-output.js";
import { budgetReportRequestSchema, type BudgetReportRequest } from "../models/budget-report-request.js";
import {
  canariesLastRunRequestSchema,
  type CanariesLastRunRequest,
} from "../models/canaries-last-run-request.js";
import { canariesRequestSchema, type CanariesRequest } from "../models/canaries-request.js";
import {
  canaryDryRunStartRequestSchema,
  type CanaryDryRunStartRequest,
} from "../models/canary-dry-run-start-request.js";
import { canaryRunsRequestSchema, type CanaryRunsRequest } from "../models/canary-runs-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createInstrumentationConfigurationRequestSchema,
  type CreateInstrumentationConfigurationRequest,
} from "../models/create-instrumentation-configuration-request.js";
import {
  createInstrumentationConfigurationResponseSchema,
  type CreateInstrumentationConfigurationResponse,
} from "../models/create-instrumentation-configuration-response.js";
import { createLinkOutputSchema, type CreateLinkOutput } from "../models/create-link-output.js";
import { createLinkRequestSchema, type CreateLinkRequest } from "../models/create-link-request.js";
import { createSinkOutputSchema, type CreateSinkOutput } from "../models/create-sink-output.js";
import { createSinkRequestSchema, type CreateSinkRequest } from "../models/create-sink-request.js";
import {
  deleteInstrumentationConfigurationRequestSchema,
  type DeleteInstrumentationConfigurationRequest,
} from "../models/delete-instrumentation-configuration-request.js";
import {
  deleteInstrumentationConfigurationResponseSchema,
  type DeleteInstrumentationConfigurationResponse,
} from "../models/delete-instrumentation-configuration-response.js";
import { deleteLinkRequestSchema, type DeleteLinkRequest } from "../models/delete-link-request.js";
import { deleteSinkRequestSchema, type DeleteSinkRequest } from "../models/delete-sink-request.js";
import {
  describeCanariesLastRunResponseSchema,
  type DescribeCanariesLastRunResponse,
} from "../models/describe-canaries-last-run-response.js";
import {
  describeCanariesResponseSchema,
  type DescribeCanariesResponse,
} from "../models/describe-canaries-response.js";
import {
  describeRuntimeVersionsResponseSchema,
  type DescribeRuntimeVersionsResponse,
} from "../models/describe-runtime-versions-response.js";
import { eventsRequestSchema, type EventsRequest } from "../models/events-request.js";
import {
  exclusionWindowsRequestSchema,
  type ExclusionWindowsRequest,
} from "../models/exclusion-windows-request.js";
import {
  getAppMonitorDataResponseSchema,
  type GetAppMonitorDataResponse,
} from "../models/get-app-monitor-data-response.js";
import {
  getCanaryRunsResponseSchema,
  type GetCanaryRunsResponse,
} from "../models/get-canary-runs-response.js";
import { getHealthEventOutputSchema, type GetHealthEventOutput } from "../models/get-health-event-output.js";
import {
  getInstrumentationConfigurationRequestSchema,
  type GetInstrumentationConfigurationRequest,
} from "../models/get-instrumentation-configuration-request.js";
import {
  getInstrumentationConfigurationResponseSchema,
  type GetInstrumentationConfigurationResponse,
} from "../models/get-instrumentation-configuration-response.js";
import {
  getInstrumentationConfigurationStatusRequestSchema,
  type GetInstrumentationConfigurationStatusRequest,
} from "../models/get-instrumentation-configuration-status-request.js";
import {
  getInstrumentationConfigurationStatusResponseSchema,
  type GetInstrumentationConfigurationStatusResponse,
} from "../models/get-instrumentation-configuration-status-response.js";
import {
  getInternetEventOutputSchema,
  type GetInternetEventOutput,
} from "../models/get-internet-event-output.js";
import { getLinkOutputSchema, type GetLinkOutput } from "../models/get-link-output.js";
import { getLinkRequestSchema, type GetLinkRequest } from "../models/get-link-request.js";
import {
  getQueryResultsOutputSchema,
  type GetQueryResultsOutput,
} from "../models/get-query-results-output.js";
import { getQueryStatusOutputSchema, type GetQueryStatusOutput } from "../models/get-query-status-output.js";
import { getServiceOutputSchema, type GetServiceOutput } from "../models/get-service-output.js";
import { getSinkOutputSchema, type GetSinkOutput } from "../models/get-sink-output.js";
import { getSinkPolicyOutputSchema, type GetSinkPolicyOutput } from "../models/get-sink-policy-output.js";
import { getSinkPolicyRequestSchema, type GetSinkPolicyRequest } from "../models/get-sink-policy-request.js";
import { getSinkRequestSchema, type GetSinkRequest } from "../models/get-sink-request.js";
import {
  groupAssociateRequestSchema,
  type GroupAssociateRequest,
} from "../models/group-associate-request.js";
import {
  groupDisassociateRequestSchema,
  type GroupDisassociateRequest,
} from "../models/group-disassociate-request.js";
import {
  groupResourcesRequestSchema,
  type GroupResourcesRequest,
} from "../models/group-resources-request.js";
import {
  groupingConfigurationRequestSchema,
  type GroupingConfigurationRequest,
} from "../models/grouping-configuration-request.js";
import { groupsRequestSchema, type GroupsRequest } from "../models/groups-request.js";
import {
  instrumentationConfigurationsPageSchema,
  type InstrumentationConfigurationsPage,
} from "../models/instrumentation-configurations-page.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  internetmonitorThrottlingExceptionSchema,
  type InternetmonitorThrottlingException,
} from "../models/internetmonitor-throttling-exception.js";
import {
  listAppMonitorsResponseSchema,
  type ListAppMonitorsResponse,
} from "../models/list-app-monitors-response.js";
import {
  listAssociatedGroupsResponseSchema,
  type ListAssociatedGroupsResponse,
} from "../models/list-associated-groups-response.js";
import {
  listAttachedLinksOutputSchema,
  type ListAttachedLinksOutput,
} from "../models/list-attached-links-output.js";
import {
  listAttachedLinksRequestSchema,
  type ListAttachedLinksRequest,
} from "../models/list-attached-links-request.js";
import {
  listAuditFindingsOutputSchema,
  type ListAuditFindingsOutput,
} from "../models/list-audit-findings-output.js";
import {
  listEntityEventsOutputSchema,
  type ListEntityEventsOutput,
} from "../models/list-entity-events-output.js";
import {
  listGroupResourcesResponseSchema,
  type ListGroupResourcesResponse,
} from "../models/list-group-resources-response.js";
import {
  listGroupingAttributeDefinitionsOutputSchema,
  type ListGroupingAttributeDefinitionsOutput,
} from "../models/list-grouping-attribute-definitions-output.js";
import { listGroupsResponseSchema, type ListGroupsResponse } from "../models/list-groups-response.js";
import {
  listHealthEventsOutputSchema,
  type ListHealthEventsOutput,
} from "../models/list-health-events-output.js";
import {
  listInstrumentationConfigurationsRequestSchema,
  type ListInstrumentationConfigurationsRequest,
} from "../models/list-instrumentation-configurations-request.js";
import {
  listInternetEventsOutputSchema,
  type ListInternetEventsOutput,
} from "../models/list-internet-events-output.js";
import { listLinksOutputSchema, type ListLinksOutput } from "../models/list-links-output.js";
import { listLinksRequestSchema, type ListLinksRequest } from "../models/list-links-request.js";
import {
  listServiceDependenciesOutputSchema,
  type ListServiceDependenciesOutput,
} from "../models/list-service-dependencies-output.js";
import {
  listServiceDependentsOutputSchema,
  type ListServiceDependentsOutput,
} from "../models/list-service-dependents-output.js";
import {
  listServiceLevelObjectiveExclusionWindowsOutputSchema,
  type ListServiceLevelObjectiveExclusionWindowsOutput,
} from "../models/list-service-level-objective-exclusion-windows-output.js";
import {
  listServiceLevelObjectivesOutputSchema,
  type ListServiceLevelObjectivesOutput,
} from "../models/list-service-level-objectives-output.js";
import {
  listServiceOperationsOutputSchema,
  type ListServiceOperationsOutput,
} from "../models/list-service-operations-output.js";
import {
  listServiceStatesOutputSchema,
  type ListServiceStatesOutput,
} from "../models/list-service-states-output.js";
import { listServicesOutputSchema, type ListServicesOutput } from "../models/list-services-output.js";
import { listSinksOutputSchema, type ListSinksOutput } from "../models/list-sinks-output.js";
import { listSinksRequestSchema, type ListSinksRequest } from "../models/list-sinks-request.js";
import { oamConflictExceptionSchema, type OamConflictException } from "../models/oam-conflict-exception.js";
import {
  oamInternalServiceFaultSchema,
  type OamInternalServiceFault,
} from "../models/oam-internal-service-fault.js";
import {
  oamInvalidParameterExceptionSchema,
  type OamInvalidParameterException,
} from "../models/oam-invalid-parameter-exception.js";
import {
  oamResourceNotFoundExceptionSchema,
  type OamResourceNotFoundException,
} from "../models/oam-resource-not-found-exception.js";
import {
  oamServiceQuotaExceededExceptionSchema,
  type OamServiceQuotaExceededException,
} from "../models/oam-service-quota-exceeded-exception.js";
import {
  putGroupingConfigurationOutputSchema,
  type PutGroupingConfigurationOutput,
} from "../models/put-grouping-configuration-output.js";
import { putSinkPolicyOutputSchema, type PutSinkPolicyOutput } from "../models/put-sink-policy-output.js";
import { putSinkPolicyRequestSchema, type PutSinkPolicyRequest } from "../models/put-sink-policy-request.js";
import {
  reportInstrumentationConfigurationStatusRequestSchema,
  type ReportInstrumentationConfigurationStatusRequest,
} from "../models/report-instrumentation-configuration-status-request.js";
import {
  reportInstrumentationConfigurationStatusResponseSchema,
  type ReportInstrumentationConfigurationStatusResponse,
} from "../models/report-instrumentation-configuration-status-response.js";
import {
  resourceGroupsRequestSchema,
  type ResourceGroupsRequest,
} from "../models/resource-groups-request.js";
import {
  rumAccessDeniedExceptionSchema,
  type RumAccessDeniedException,
} from "../models/rum-access-denied-exception.js";
import {
  rumInternalServerExceptionSchema,
  type RumInternalServerException,
} from "../models/rum-internal-server-exception.js";
import {
  rumResourceNotFoundExceptionSchema,
  type RumResourceNotFoundException,
} from "../models/rum-resource-not-found-exception.js";
import {
  rumValidationExceptionSchema,
  type RumValidationException,
} from "../models/rum-validation-exception.js";
import {
  runtimeVersionsRequestSchema,
  type RuntimeVersionsRequest,
} from "../models/runtime-versions-request.js";
import {
  serviceDependenciesRequestSchema,
  type ServiceDependenciesRequest,
} from "../models/service-dependencies-request.js";
import {
  serviceDependentsRequestSchema,
  type ServiceDependentsRequest,
} from "../models/service-dependents-request.js";
import {
  serviceOperationsRequestSchema,
  type ServiceOperationsRequest,
} from "../models/service-operations-request.js";
import { serviceRequestSchema, type ServiceRequest } from "../models/service-request.js";
import { serviceStatesRequestSchema, type ServiceStatesRequest } from "../models/service-states-request.js";
import { slosRequestSchema, type SlosRequest } from "../models/slos-request.js";
import {
  startCanaryDryRunResponseSchema,
  type StartCanaryDryRunResponse,
} from "../models/start-canary-dry-run-response.js";
import { startQueryOutputSchema, type StartQueryOutput } from "../models/start-query-output.js";
import {
  syntheticsAccessDeniedExceptionSchema,
  type SyntheticsAccessDeniedException,
} from "../models/synthetics-access-denied-exception.js";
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
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateLinkOutputSchema, type UpdateLinkOutput } from "../models/update-link-output.js";
import { updateLinkRequestSchema, type UpdateLinkRequest } from "../models/update-link-request.js";
import {
  v20210603MonitorsQueriesRequestSchema,
  type V20210603MonitorsQueriesRequest,
} from "../models/v20210603-monitors-queries-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetAmazonCloudWatchOperationsApiSchema,
  type XAmzTargetAmazonCloudWatchOperationsApi,
} from "../models/xamz-target-amazon-cloud-watch-operations-api.js";
import {
  xAmzTargetAssociateKmsKeySchema,
  type XAmzTargetAssociateKmsKey,
} from "../models/xamz-target-associate-kms-key.js";
import {
  xAmzTargetDeleteRetentionPolicySchema,
  type XAmzTargetDeleteRetentionPolicy,
} from "../models/xamz-target-delete-retention-policy.js";
import {
  xAmzTargetDescribeComponentConfigurationRecommendationSchema,
  type XAmzTargetDescribeComponentConfigurationRecommendation,
} from "../models/xamz-target-describe-component-configuration-recommendation.js";
import {
  xAmzTargetDescribeComponentConfigurationSchema,
  type XAmzTargetDescribeComponentConfiguration,
} from "../models/xamz-target-describe-component-configuration.js";
import {
  xAmzTargetDescribeConfigurationTemplatesSchema,
  type XAmzTargetDescribeConfigurationTemplates,
} from "../models/xamz-target-describe-configuration-templates.js";
import {
  xAmzTargetDescribeFieldIndexesSchema,
  type XAmzTargetDescribeFieldIndexes,
} from "../models/xamz-target-describe-field-indexes.js";
import {
  xAmzTargetDescribeImportTaskBatchesSchema,
  type XAmzTargetDescribeImportTaskBatches,
} from "../models/xamz-target-describe-import-task-batches.js";
import {
  xAmzTargetDescribeObservationSchema,
  type XAmzTargetDescribeObservation,
} from "../models/xamz-target-describe-observation.js";
import {
  xAmzTargetDescribeProblemObservationsSchema,
  type XAmzTargetDescribeProblemObservations,
} from "../models/xamz-target-describe-problem-observations.js";
import {
  xAmzTargetDisassociateKmsKeySchema,
  type XAmzTargetDisassociateKmsKey,
} from "../models/xamz-target-disassociate-kms-key.js";
import {
  xAmzTargetGetLogEventsSchema,
  type XAmzTargetGetLogEvents,
} from "../models/xamz-target-get-log-events.js";
import {
  xAmzTargetGetLogFieldsSchema,
  type XAmzTargetGetLogFields,
} from "../models/xamz-target-get-log-fields.js";
import {
  xAmzTargetGetLogGroupFieldsSchema,
  type XAmzTargetGetLogGroupFields,
} from "../models/xamz-target-get-log-group-fields.js";
import {
  xAmzTargetGetLogObjectSchema,
  type XAmzTargetGetLogObject,
} from "../models/xamz-target-get-log-object.js";
import {
  xAmzTargetGetLogRecordSchema,
  type XAmzTargetGetLogRecord,
} from "../models/xamz-target-get-log-record.js";
import {
  xAmzTargetGetQueryResultsSchema,
  type XAmzTargetGetQueryResults,
} from "../models/xamz-target-get-query-results.js";
import {
  xAmzTargetGetScheduledQueryHistorySchema,
  type XAmzTargetGetScheduledQueryHistory,
} from "../models/xamz-target-get-scheduled-query-history.js";
import {
  xAmzTargetGetStorageTierPolicySchema,
  type XAmzTargetGetStorageTierPolicy,
} from "../models/xamz-target-get-storage-tier-policy.js";
import {
  xAmzTargetListAggregateLogGroupSummariesSchema,
  type XAmzTargetListAggregateLogGroupSummaries,
} from "../models/xamz-target-list-aggregate-log-group-summaries.js";
import {
  xAmzTargetListAnomaliesSchema,
  type XAmzTargetListAnomalies,
} from "../models/xamz-target-list-anomalies.js";
import {
  xAmzTargetListConfigurationHistorySchema,
  type XAmzTargetListConfigurationHistory,
} from "../models/xamz-target-list-configuration-history.js";
import {
  xAmzTargetListLogPatternSetsSchema,
  type XAmzTargetListLogPatternSets,
} from "../models/xamz-target-list-log-pattern-sets.js";
import {
  xAmzTargetListTagsLogGroupSchema,
  type XAmzTargetListTagsLogGroup,
} from "../models/xamz-target-list-tags-log-group.js";
import {
  xAmzTargetPutBearerTokenAuthenticationSchema,
  type XAmzTargetPutBearerTokenAuthentication,
} from "../models/xamz-target-put-bearer-token-authentication.js";
import {
  xAmzTargetPutDestinationPolicySchema,
  type XAmzTargetPutDestinationPolicy,
} from "../models/xamz-target-put-destination-policy.js";
import {
  xAmzTargetPutLogEventsSchema,
  type XAmzTargetPutLogEvents,
} from "../models/xamz-target-put-log-events.js";
import {
  xAmzTargetPutLogGroupDeletionProtectionSchema,
  type XAmzTargetPutLogGroupDeletionProtection,
} from "../models/xamz-target-put-log-group-deletion-protection.js";
import {
  xAmzTargetPutRetentionPolicySchema,
  type XAmzTargetPutRetentionPolicy,
} from "../models/xamz-target-put-retention-policy.js";
import {
  xAmzTargetPutStorageTierPolicySchema,
  type XAmzTargetPutStorageTierPolicy,
} from "../models/xamz-target-put-storage-tier-policy.js";
import {
  xAmzTargetStartLiveTailSchema,
  type XAmzTargetStartLiveTail,
} from "../models/xamz-target-start-live-tail.js";
import { xAmzTargetStartQuerySchema, type XAmzTargetStartQuery } from "../models/xamz-target-start-query.js";
import { xAmzTargetStopQuerySchema, type XAmzTargetStopQuery } from "../models/xamz-target-stop-query.js";
import {
  xAmzTargetUpdateAnomalySchema,
  type XAmzTargetUpdateAnomaly,
} from "../models/xamz-target-update-anomaly.js";
import {
  xAmzTargetUpdateComponentConfigurationSchema,
  type XAmzTargetUpdateComponentConfiguration,
} from "../models/xamz-target-update-component-configuration.js";
import {
  xAmzTargetUpdateDeliveryConfigurationSchema,
  type XAmzTargetUpdateDeliveryConfiguration,
} from "../models/xamz-target-update-delivery-configuration.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Kms Key
   *
   * @remarks
   * Associates the specified KMS key with either one log group in the account, or with all stored
   * CloudWatch Logs query insights results in the account. When you use AssociateKmsKey, you
   * specify either the logGroupName parameter or the resourceIdentifier parameter. You can't
   * specify both of those parameters in the same operation. Specify the logGroupName parameter to
   * cause log events ingested into that log group to be encrypted with that key. Only the log
   * events ingested after the key is associated are encrypted with that key. Associating a KMS key
   * with a log group overrides any existing associations between the log group and a KMS key. After
   * a KMS key is associated with a log group, all newly ingested data for the log group is
   * encrypted using the KMS key. This association is stored as long as the data encrypted with the
   * KMS key is still within CloudWatch Logs. This enables CloudWatch Logs to decrypt this data
   * whenever it is requested. Associating a key with a log group does not cause the results of
   * queries of that log group to be encrypted with that key. To have query results encrypted with a
   * KMS key, you must use an AssociateKmsKey operation with the resourceIdentifier parameter that
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateKmsKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateKmsKey(
    request: Operations.AssociateKmsKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssociateKmsKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateKmsKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAssociateKmsKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssociateKmsKeyError,
      },
      options,
    );
  }

  /**
   * Associate Resource
   *
   * @remarks
   * Associates a canary with a group. Using groups can help you with managing and automating your
   * canaries, and you can also view aggregated run results and statistics for all canaries in a
   * group. You must run this operation in the Region where the canary exists.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateResource(
    request: Operations.AssociateResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.AssociateResourceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/group/{GroupIdentifier}/associate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupIdentifier", value: request.groupIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.AssociateResourceError,
      },
      options,
    );
  }

  /**
   * Batch Delete Instrumentation Configurations
   *
   * @remarks
   * Deletes multiple instrumentation configurations in a single request. Supports two mutually
   * exclusive selection methods: - By scope: Delete all configurations matching a Service +
   * Environment + InstrumentationType - By ARN list: Delete specific configurations by providing a
   * list of resource ARNs
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchDeleteInstrumentationConfigurationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDeleteInstrumentationConfigurations(
    request: Operations.BatchDeleteInstrumentationConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchDeleteInstrumentationConfigurationsResponse,
    Operations.BatchDeleteInstrumentationConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/batch-delete-instrumentation-configurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchDeleteInstrumentationConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteInstrumentationConfigurationsResponseSchema },
        errorFactory: Operations.BatchDeleteInstrumentationConfigurationsError,
      },
      options,
    );
  }

  /**
   * Batch Get Service Level Objective Budget Report
   *
   * @remarks
   * Use this operation to retrieve one or more service level objective (SLO) budget reports. An
   * error budget is the amount of time or requests in an unhealthy state that your service can
   * accumulate during an interval before your overall SLO budget health is breached and the SLO is
   * considered to be unmet. For example, an SLO with a threshold of 99.95% and a monthly interval
   * translates to an error budget of 21.9 minutes of downtime in a 30-day month. Budget reports
   * include a health indicator, the attainment value, and remaining budget. For more information
   * about SLO error budgets, see SLO concepts.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetServiceLevelObjectiveBudgetReportError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetServiceLevelObjectiveBudgetReport(
    request: Operations.BatchGetServiceLevelObjectiveBudgetReportRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchGetServiceLevelObjectiveBudgetReportOutput,
    Operations.BatchGetServiceLevelObjectiveBudgetReportError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/budget-report"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => budgetReportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetServiceLevelObjectiveBudgetReportOutputSchema },
        errorFactory: Operations.BatchGetServiceLevelObjectiveBudgetReportError,
      },
      options,
    );
  }

  /**
   * Batch Update Exclusion Windows
   *
   * @remarks
   * Add or remove time window exclusions for one or more Service Level Objectives (SLOs).
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchUpdateExclusionWindowsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchUpdateExclusionWindows(
    request: Operations.BatchUpdateExclusionWindowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchUpdateExclusionWindowsOutput, Operations.BatchUpdateExclusionWindowsApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.quaternary("/exclusion-windows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => exclusionWindowsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateExclusionWindowsOutputSchema },
        errorFactory: Operations.BatchUpdateExclusionWindowsApiError,
      },
      options,
    );
  }

  /**
   * Create Instrumentation Configuration
   *
   * @remarks
   * Creates a dynamic instrumentation configuration for a specific code or endpoint location within
   * a service and environment. Configurations are immutable after creation. For BREAKPOINT type
   * configurations, they expire after 24 hours unless a shorter expiration is provided. For PROBE
   * type configurations, they persist until explicitly deleted; an expiration cannot be set for
   * PROBE configurations. If a configuration already exists for the same service, environment,
   * signal type, and location, this operation returns a conflict instead of overwriting it. Use
   * attribute filters and capture settings to control where the instrumentation runs and which data
   * is collected.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateInstrumentationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInstrumentationConfiguration(
    request: Operations.CreateInstrumentationConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateInstrumentationConfigurationResponse,
    Operations.CreateInstrumentationConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/create-instrumentation-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createInstrumentationConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createInstrumentationConfigurationResponseSchema },
        errorFactory: Operations.CreateInstrumentationConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Link
   *
   * @remarks
   * Creates a link between a source account and a sink that you have created in a monitoring
   * account. After the link is created, data is sent from the source account to the monitoring
   * account. When you create a link, you can optionally specify filters that specify which metric
   * namespaces and which log groups are shared from the source account to the monitoring account.
   * Before you create a link, you must create a sink in the monitoring account and create a sink
   * policy in that account. The sink policy must permit the source account to link to it. You can
   * grant permission to source accounts by granting permission to an entire organization or to
   * individual accounts. For more information, see CreateSink and PutSinkPolicy. Each monitoring
   * account can be linked to as many as 100,000 source accounts. Each source account can be linked
   * to as many as five monitoring accounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateLinkError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLink(
    request: Operations.CreateLinkRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateLinkOutput, Operations.CreateLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/CreateLink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createLinkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLinkOutputSchema },
        errorFactory: Operations.CreateLinkError,
      },
      options,
    );
  }

  /**
   * Create Sink
   *
   * @remarks
   * Use this to create a sink in the current account, so that it can be used as a monitoring
   * account in CloudWatch cross-account observability. A sink is a resource that represents an
   * attachment point in a monitoring account. Source accounts can link to the sink to send
   * observability data. After you create a sink, you must create a sink policy that allows source
   * accounts to attach to it. For more information, see PutSinkPolicy. Each account can contain one
   * sink per Region. If you delete a sink, you can then create a new one in that Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateSinkError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSink(
    request: Operations.CreateSinkRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSinkOutput, Operations.CreateSinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/CreateSink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createSinkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSinkOutputSchema },
        errorFactory: Operations.CreateSinkError,
      },
      options,
    );
  }

  /**
   * Delete Grouping Configuration
   *
   * @remarks
   * Deletes the grouping configuration for this account. This removes all custom grouping attribute
   * definitions that were previously configured.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteGroupingConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGroupingConfiguration(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteGroupingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.quaternary("/grouping-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteGroupingConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Instrumentation Configuration
   *
   * @remarks
   * Deletes the specified instrumentation configuration. SDKs remove the instrumentation during
   * their next sync after the configuration is deleted or expires.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteInstrumentationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInstrumentationConfiguration(
    request: Operations.DeleteInstrumentationConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    DeleteInstrumentationConfigurationResponse,
    Operations.DeleteInstrumentationConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/delete-instrumentation-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteInstrumentationConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteInstrumentationConfigurationResponseSchema },
        errorFactory: Operations.DeleteInstrumentationConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Link
   *
   * @remarks
   * Deletes a link between a monitoring account sink and a source account. You must run this
   * operation in the source account.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteLinkError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLink(
    request: Operations.DeleteLinkRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/DeleteLink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteLinkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteLinkError,
      },
      options,
    );
  }

  /**
   * Delete Retention Policy
   *
   * @remarks
   * Deletes the specified retention policy. Log events do not expire if they belong to log groups
   * without a retention policy. If an account-level retention policy applies to this log group, the
   * log group uses the retention period from that policy. For more information about account-level
   * retention policies, see PutAccountPolicy.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteRetentionPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRetentionPolicy(
    request: Operations.DeleteRetentionPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteRetentionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRetentionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteRetentionPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteRetentionPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Sink
   *
   * @remarks
   * Deletes a sink. You must delete all links to a sink before you can delete that sink.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteSinkError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSink(
    request: Operations.DeleteSinkRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteSinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/DeleteSink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteSinkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteSinkError,
      },
      options,
    );
  }

  /**
   * Describe Canaries
   *
   * @remarks
   * This operation returns a list of the canaries in your account, along with full details about
   * each canary. This operation supports resource-level authorization using an IAM policy and the
   * Names parameter. If you specify the Names parameter, the operation is successful only if you
   * have authorization to view all the canaries that you specify in your request. If you do not
   * have permission to view any of the canaries, the request fails with a 403 response. You are
   * required to use the Names parameter if you are logged on to a user or role that has an IAM
   * policy that restricts which canaries that you are allowed to view. For more information, see
   * Limiting a user to viewing specific canaries.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeCanaries2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCanaries2(
    request: Operations.DescribeCanaries2Request = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeCanariesResponse, Operations.DescribeCanaries2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => canariesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: describeCanariesResponseSchema },
        errorFactory: Operations.DescribeCanaries2Error,
      },
      options,
    );
  }

  /**
   * Describe Canaries Last Run
   *
   * @remarks
   * Use this operation to see information from the most recent run of each canary that you have
   * created. This operation supports resource-level authorization using an IAM policy and the Names
   * parameter. If you specify the Names parameter, the operation is successful only if you have
   * authorization to view all the canaries that you specify in your request. If you do not have
   * permission to view any of the canaries, the request fails with a 403 response. You are required
   * to use the Names parameter if you are logged on to a user or role that has an IAM policy that
   * restricts which canaries that you are allowed to view. For more information, see Limiting a
   * user to viewing specific canaries.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeCanariesLastRun2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCanariesLastRun2(
    request: Operations.DescribeCanariesLastRun2Request = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeCanariesLastRunResponse, Operations.DescribeCanariesLastRun2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canaries/last-run"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => canariesLastRunRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeCanariesLastRunResponseSchema },
        errorFactory: Operations.DescribeCanariesLastRun2Error,
      },
      options,
    );
  }

  /**
   * Describe Component Configuration
   *
   * @remarks
   * Describes the monitoring configuration of the component.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeComponentConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeComponentConfiguration(
    request: Operations.DescribeComponentConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeComponentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DescribeComponentConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeComponentConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeComponentConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Component Configuration Recommendation
   *
   * @remarks
   * Describes the recommended monitoring configuration of the component.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeComponentConfigurationRecommendationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeComponentConfigurationRecommendation(
    request: Operations.DescribeComponentConfigurationRecommendationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeComponentConfigurationRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi(
          "/#DescribeComponentConfigurationRecommendation",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeComponentConfigurationRecommendationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeComponentConfigurationRecommendationError,
      },
      options,
    );
  }

  /**
   * Describe Configuration Templates
   *
   * @remarks
   * Use this operation to return the valid and default values that are used when creating delivery
   * sources, delivery destinations, and deliveries. For more information about deliveries, see
   * CreateDelivery.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeConfigurationTemplatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeConfigurationTemplates(
    request: Operations.DescribeConfigurationTemplatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeConfigurationTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConfigurationTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConfigurationTemplatesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeConfigurationTemplatesError,
      },
      options,
    );
  }

  /**
   * Describe Field Indexes
   *
   * @remarks
   * Returns a list of field indexes discovered in log data. By default, the response includes the
   * DEFAULT, CUSTOM, and INACTIVE index categories. To return indexes from other categories, use
   * the indexCategories parameter. For more information about field index policies, see
   * PutIndexPolicy.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeFieldIndexesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFieldIndexes(
    request: Operations.DescribeFieldIndexesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeFieldIndexesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFieldIndexes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFieldIndexesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeFieldIndexesError,
      },
      options,
    );
  }

  /**
   * Describe Import Task Batches
   *
   * @remarks
   * Gets detailed information about the individual batches within an import task, including their
   * status and any error messages. For CloudTrail Event Data Store sources, a batch refers to a
   * subset of stored events grouped by their eventTime.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeImportTaskBatchesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeImportTaskBatches(
    request: Operations.DescribeImportTaskBatchesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeImportTaskBatchesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeImportTaskBatches"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeImportTaskBatchesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeImportTaskBatchesError,
      },
      options,
    );
  }

  /**
   * Describe Observation
   *
   * @remarks
   * Describes an anomaly or error with the application.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeObservationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeObservation(
    request: Operations.DescribeObservationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeObservationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DescribeObservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeObservationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeObservationError,
      },
      options,
    );
  }

  /**
   * Describe Problem Observations
   *
   * @remarks
   * Describes the anomalies or errors associated with the problem.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeProblemObservationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProblemObservations(
    request: Operations.DescribeProblemObservationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeProblemObservationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#DescribeProblemObservations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeProblemObservationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeProblemObservationsError,
      },
      options,
    );
  }

  /**
   * Describe Runtime Versions
   *
   * @remarks
   * Returns a list of Synthetics canary runtime versions. For more information, see Canary Runtime
   * Versions.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeRuntimeVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRuntimeVersions(
    request: Operations.DescribeRuntimeVersionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeRuntimeVersionsResponse, Operations.DescribeRuntimeVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/runtime-versions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => runtimeVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeRuntimeVersionsResponseSchema },
        errorFactory: Operations.DescribeRuntimeVersionsError,
      },
      options,
    );
  }

  /**
   * Disassociate Kms Key
   *
   * @remarks
   * Disassociates the specified KMS key from the specified log group or from all CloudWatch Logs
   * Insights query results in the account. When you use DisassociateKmsKey, you specify either the
   * logGroupName parameter or the resourceIdentifier parameter. You can't specify both of those
   * parameters in the same operation. Specify the logGroupName parameter to stop using the KMS key
   * to encrypt future log events ingested and stored in the log group. Instead, they will be
   * encrypted with the default CloudWatch Logs method. The log events that were ingested while the
   * key was associated with the log group are still encrypted with that key. Therefore, CloudWatch
   * Logs will need permissions for the key whenever that data is accessed. Specify the
   * resourceIdentifier parameter with the query-result resource to stop using the KMS key to
   * encrypt the results of all future StartQuery operations in the account. They will instead be
   * encrypted with the default CloudWatch Logs method. The results from queries that ran while the
   * key was associated with the account are still encrypted with that key. Therefore, CloudWatch
   * Logs will need permissions for the key whenever that data is accessed. It can take up to 5 mi
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateKmsKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateKmsKey(
    request: Operations.DisassociateKmsKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisassociateKmsKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateKmsKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisassociateKmsKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisassociateKmsKeyError,
      },
      options,
    );
  }

  /**
   * Disassociate Resource
   *
   * @remarks
   * Removes a canary from a group. You must run this operation in the Region where the canary
   * exists.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateResourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateResource(
    request: Operations.DisassociateResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisassociateResourceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/group/{GroupIdentifier}/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupIdentifier", value: request.groupIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisassociateResourceError,
      },
      options,
    );
  }

  /**
   * Filter Log Events
   *
   * @remarks
   * Lists log events from the specified log group. You can list all the log events or filter the
   * results using one or more of the following: A filter pattern A time range The log stream name,
   * or a log stream name prefix that matches multiple log streams You must have the
   * logs:FilterLogEvents permission to perform this operation. You can specify the log group to
   * search by using either logGroupIdentifier or logGroupName. You must include one of these two
   * parameters, but you can't include both. FilterLogEvents is a paginated operation. Each page
   * returned can contain up to 1 MB of log events or up to 10,000 log events. A returned page might
   * only be partially full, or even empty. For example, if the result of a query would return
   * 15,000 log events, the first page isn't guaranteed to have 10,000 log events even if they all
   * fit into 1 MB. Partially full or empty pages don't necessarily mean that pagination is
   * finished. If the results include a nextToken, there might be more log events available. You can
   * return these additional log events by providing the nextToken in a subsequent FilterLogEvents
   * operation. If the results don't include a nextToken, then pagination is finished. Specifying
   * the l
   *
   * @returns Success
   *
   * @throws {@link Operations.FilterLogEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  filterLogEvents(
    request: Operations.FilterLogEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.FilterLogEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#FilterLogEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCloudWatchOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.FilterLogEventsError,
      },
      options,
    );
  }

  /**
   * Get App Monitor Data
   *
   * @remarks
   * Retrieves the raw performance events that RUM has collected from your web application, so that
   * you can do your own processing or analysis of this data.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAppMonitorDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAppMonitorData(
    request: Operations.GetAppMonitorDataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAppMonitorDataResponse, Operations.GetAppMonitorDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitor/{Name}/data"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appmonitorDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getAppMonitorDataResponseSchema },
        errorFactory: Operations.GetAppMonitorDataError,
      },
      options,
    );
  }

  /**
   * Get Canary Runs
   *
   * @remarks
   * Retrieves a list of runs for a specified canary.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCanaryRunsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCanaryRuns(
    request: Operations.GetCanaryRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCanaryRunsResponse, Operations.GetCanaryRunsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canary/{Name}/runs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => canaryRunsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCanaryRunsResponseSchema },
        errorFactory: Operations.GetCanaryRunsError,
      },
      options,
    );
  }

  /**
   * Get Health Event
   *
   * @remarks
   * Gets information that Amazon CloudWatch Internet Monitor has created and stored about a health
   * event for a specified monitor. This information includes the impacted locations, and all the
   * information related to the event, by location. The information returned includes the impact on
   * performance, availability, and round-trip time, information about the network providers (ASNs),
   * the event type, and so on. Information rolled up at the global traffic level is also returned,
   * including the impact type and total traffic impact.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetHealthEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getHealthEvent(
    request: Operations.GetHealthEventRequest,
    options?: RequestOptions,
  ): ApiPromise<GetHealthEventOutput, Operations.GetHealthEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi(
          "/v20210603/Monitors/{MonitorName}/HealthEvents/{EventId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "MonitorName", value: request.monitorName, schema: s.string() },
          { name: "EventId", value: request.eventId, schema: s.string() },
        ],
        query: [{ name: "LinkedAccountId", value: request.linkedAccountId, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getHealthEventOutputSchema },
        errorFactory: Operations.GetHealthEventError,
      },
      options,
    );
  }

  /**
   * Get Instrumentation Configuration
   *
   * @remarks
   * Returns the details of a single instrumentation configuration identified by service,
   * environment, signal type, and location. Use this to audit or display configuration details.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetInstrumentationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstrumentationConfiguration(
    request: Operations.GetInstrumentationConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetInstrumentationConfigurationResponse, Operations.GetInstrumentationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/get-instrumentation-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getInstrumentationConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getInstrumentationConfigurationResponseSchema },
        errorFactory: Operations.GetInstrumentationConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Instrumentation Configuration Status
   *
   * @remarks
   * Retrieves the status history for a single instrumentation configuration during a specified time
   * range. The response lists when the configuration was ACTIVE, READY, ERROR, or DISABLED. If no
   * status or time window is provided, the operation defaults to ACTIVE events from the last hour.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetInstrumentationConfigurationStatusError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstrumentationConfigurationStatus(
    request: Operations.GetInstrumentationConfigurationStatusRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    GetInstrumentationConfigurationStatusResponse,
    Operations.GetInstrumentationConfigurationStatusError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/get-instrumentation-configuration-status"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getInstrumentationConfigurationStatusRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getInstrumentationConfigurationStatusResponseSchema },
        errorFactory: Operations.GetInstrumentationConfigurationStatusError,
      },
      options,
    );
  }

  /**
   * Get Internet Event
   *
   * @remarks
   * Gets information that Amazon CloudWatch Internet Monitor has generated about an internet event.
   * Internet Monitor displays information about recent global health events, called internet
   * events, on a global outages map that is available to all Amazon Web Services customers. The
   * information returned here includes the impacted location, when the event started and (if the
   * event is over) ended, the type of event (PERFORMANCE or AVAILABILITY), and the status (ACTIVE
   * or RESOLVED).
   *
   * @returns Success
   *
   * @throws {@link Operations.GetInternetEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInternetEvent(
    request: Operations.GetInternetEventRequest,
    options?: RequestOptions,
  ): ApiPromise<GetInternetEventOutput, Operations.GetInternetEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi("/v20210603/InternetEvents/{EventId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "EventId", value: request.eventId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInternetEventOutputSchema },
        errorFactory: Operations.GetInternetEventError,
      },
      options,
    );
  }

  /**
   * Get Link
   *
   * @remarks
   * Returns complete information about one link. To use this operation, provide the link ARN. To
   * retrieve a list of link ARNs, use ListLinks.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLinkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLink(
    request: Operations.GetLinkRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetLinkOutput, Operations.GetLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/GetLink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => getLinkRequestSchema)) },
      },
      {
        success: { kind: "json", schema: getLinkOutputSchema },
        errorFactory: Operations.GetLinkError,
      },
      options,
    );
  }

  /**
   * Get Log Events
   *
   * @remarks
   * Lists log events from the specified log stream. You can list all of the log events or filter
   * using a time range. GetLogEvents is a paginated operation. Each page returned can contain up to
   * 1 MB of log events or up to 10,000 log events. A returned page might only be partially full, or
   * even empty. For example, if the result of a query would return 15,000 log events, the first
   * page isn't guaranteed to have 10,000 log events even if they all fit into 1 MB. Partially full
   * or empty pages don't necessarily mean that pagination is finished. As long as the
   * nextBackwardToken or nextForwardToken returned is NOT equal to the nextToken that you passed
   * into the API call, there might be more log events available. The token that you use depends on
   * the direction you want to move in along the log stream. The returned tokens are never null. If
   * you set startFromHead to true and you don’t include endTime in your request, you can end up in
   * a situation where the pagination doesn't terminate. This can happen when the new log events are
   * being added to the target log streams faster than they are being read. This situation is a good
   * use case for the CloudWatch Logs Live Tail feature. If you are using CloudWa
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLogEventsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLogEvents(
    request: Operations.GetLogEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetLogEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLogEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLogEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetLogEventsError,
      },
      options,
    );
  }

  /**
   * Get Log Fields
   *
   * @remarks
   * Discovers available fields for a specific data source and type. The response includes any field
   * modifications introduced through pipelines, such as new fields or changed field types.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLogFieldsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLogFields(
    request: Operations.GetLogFieldsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetLogFieldsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLogFields"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLogFieldsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetLogFieldsError,
      },
      options,
    );
  }

  /**
   * Get Log Group Fields
   *
   * @remarks
   * Returns a list of the fields that are included in log events in the specified log group.
   * Includes the percentage of log events that contain each field. The search is limited to a time
   * period that you specify. This operation is used for discovering fields within log group events.
   * For discovering fields across data sources, use the GetLogFields operation. You can specify the
   * log group to search by using either logGroupIdentifier or logGroupName. You must specify one of
   * these parameters, but you can't specify both. In the results, fields that start with \@ are
   * fields generated by CloudWatch Logs. For example, \@timestamp is the timestamp of each log
   * event. For more information about the fields that are generated by CloudWatch logs, see
   * Supported Logs and Discovered Fields. The response results are sorted by the frequency
   * percentage, starting with the highest percentage. If you are using CloudWatch cross-account
   * observability, you can use this operation in a monitoring account and view data from the linked
   * source accounts. For more information, see CloudWatch cross-account observability.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLogGroupFieldsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLogGroupFields(
    request: Operations.GetLogGroupFieldsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetLogGroupFieldsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLogGroupFields"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLogGroupFieldsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetLogGroupFieldsError,
      },
      options,
    );
  }

  /**
   * Get Log Object
   *
   * @remarks
   * Retrieves a large logging object (LLO) and streams it back. This API is used to fetch the
   * content of large portions of log events that have been ingested through the
   * PutOpenTelemetryLogs API. When log events contain fields that would cause the total event size
   * to exceed 1MB, CloudWatch Logs automatically processes up to 10 fields, starting with the
   * largest fields. Each field is truncated as needed to keep the total event size as close to 1MB
   * as possible. The excess portions are stored as Large Log Objects (LLOs) and these fields are
   * processed separately and LLO reference system fields (in the format \@ptr.$[path.to.field]) are
   * added. The path in the reference field reflects the original JSON structure where the large
   * field was located. For example, this could be \@ptr.$['input']['message'],
   * \@ptr.$['AAA']['BBB']['CCC']['DDD'], \@ptr.$['AAA'], or any other path matching your log
   * structure. The GetLogObject API routes requests using SDK host prefix injection. SDK versions
   * released before April 1, 2026 route to streaming-logs.Region.amazonaws.com, which does not
   * support VPC endpoints. SDK versions released on or after April 1, 2026 route to
   * stream-logs.Region.amazonaws.com, which supports
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLogObjectError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLogObject(
    request: Operations.GetLogObjectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetLogObjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLogObject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLogObjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetLogObjectError,
      },
      options,
    );
  }

  /**
   * Get Log Record
   *
   * @remarks
   * Retrieves all of the fields and values of a single log event. All fields are retrieved, even if
   * the original query that produced the logRecordPointer retrieved only a subset of fields. Fields
   * are returned as field name/field value pairs. The full unparsed log event is returned within
   * \@message.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLogRecordError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLogRecord(
    request: Operations.GetLogRecordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetLogRecordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLogRecord"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLogRecordSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetLogRecordError,
      },
      options,
    );
  }

  /**
   * Get Query Results
   *
   * @remarks
   * Returns the results from the specified query. Only the fields requested in the query are
   * returned, along with a \@ptr field, which is the identifier for the log record. You can use the
   * value of \@ptr in a GetLogRecord operation to get the full log record. GetQueryResults does not
   * start running a query. To run a query, use StartQuery. For more information about how long
   * results of previous queries are available, see CloudWatch Logs quotas. If the value of the
   * Status field in the output is Running, this operation returns only partial results. If you see
   * a value of Scheduled or Running for the status, you can retry the operation later to see the
   * final results. This operation is used both for retrieving results from interactive queries and
   * from automated scheduled query executions. Scheduled queries use GetQueryResults internally to
   * retrieve query results for processing and delivery to configured destinations. You can retrieve
   * up to 100,000 log event results from a query, if available, by using pagination. Use the
   * nextToken returned in the response to request additional pages of results, with each page
   * returning up to 10,000 log events. This is only supported for Logs Insights QL and is
   *
   * @returns Success
   *
   * @throws {@link Operations.GetQueryResultsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueryResults(
    request: Operations.GetQueryResultsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetQueryResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetQueryResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetQueryResultsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetQueryResultsError,
      },
      options,
    );
  }

  /**
   * Get Query Results
   *
   * @remarks
   * Return the data for a query with the Amazon CloudWatch Internet Monitor query interface.
   * Specify the query that you want to return results for by providing a QueryId and a monitor
   * name. For more information about using the query interface, including examples, see Using the
   * Amazon CloudWatch Internet Monitor query interface in the Amazon CloudWatch Internet Monitor
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetQueryResultsAmazonCloudWatchOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueryResultsAmazonCloudWatchOperationsApi(
    request: Operations.GetQueryResultsAmazonCloudWatchOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQueryResultsOutput, Operations.GetQueryResultsAmazonCloudWatchOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi(
          "/v20210603/Monitors/{MonitorName}/Queries/{QueryId}/Results",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "MonitorName", value: request.monitorName, schema: s.string() },
          { name: "QueryId", value: request.queryId, schema: s.string() },
        ],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQueryResultsOutputSchema },
        errorFactory: Operations.GetQueryResultsAmazonCloudWatchOperationsApiError,
      },
      options,
    );
  }

  /**
   * Get Query Status
   *
   * @remarks
   * Returns the current status of a query for the Amazon CloudWatch Internet Monitor query
   * interface, for a specified query ID and monitor. When you run a query, check the status to make
   * sure that the query has SUCCEEDED before you review the results. QUEUED: The query is scheduled
   * to run. RUNNING: The query is in progress but not complete. SUCCEEDED: The query completed
   * sucessfully. FAILED: The query failed due to an error. CANCELED: The query was canceled.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetQueryStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueryStatus(
    request: Operations.GetQueryStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQueryStatusOutput, Operations.GetQueryStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi(
          "/v20210603/Monitors/{MonitorName}/Queries/{QueryId}/Status",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "MonitorName", value: request.monitorName, schema: s.string() },
          { name: "QueryId", value: request.queryId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQueryStatusOutputSchema },
        errorFactory: Operations.GetQueryStatusError,
      },
      options,
    );
  }

  /**
   * Get Scheduled Query History
   *
   * @remarks
   * Retrieves the execution history of a scheduled query within a specified time range, including
   * query results and destination processing status.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetScheduledQueryHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getScheduledQueryHistory(
    request: Operations.GetScheduledQueryHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetScheduledQueryHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetScheduledQueryHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetScheduledQueryHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetScheduledQueryHistoryError,
      },
      options,
    );
  }

  /**
   * Get Service
   *
   * @remarks
   * Returns information about a service discovered by Application Signals.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetServiceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getService(
    request: Operations.GetServiceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetServiceOutput, Operations.GetServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/service"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "StartTime", value: request.startTime, schema: s.string() },
          { name: "EndTime", value: request.endTime, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => serviceRequestSchema)) },
      },
      {
        success: { kind: "json", schema: getServiceOutputSchema },
        errorFactory: Operations.GetServiceError,
      },
      options,
    );
  }

  /**
   * Get Sink
   *
   * @remarks
   * Returns complete information about one monitoring account sink. To use this operation, provide
   * the sink ARN. To retrieve a list of sink ARNs, use ListSinks.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSinkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSink(
    request: Operations.GetSinkRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetSinkOutput, Operations.GetSinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/GetSink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => getSinkRequestSchema)) },
      },
      {
        success: { kind: "json", schema: getSinkOutputSchema },
        errorFactory: Operations.GetSinkError,
      },
      options,
    );
  }

  /**
   * Get Sink Policy
   *
   * @remarks
   * Returns the current sink policy attached to this sink. The sink policy specifies what accounts
   * can attach to this sink as source accounts, and what types of data they can share.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSinkPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSinkPolicy(
    request: Operations.GetSinkPolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetSinkPolicyOutput, Operations.GetSinkPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/GetSinkPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getSinkPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getSinkPolicyOutputSchema },
        errorFactory: Operations.GetSinkPolicyError,
      },
      options,
    );
  }

  /**
   * Get Storage Tier Policy
   *
   * @remarks
   * Returns the storage tier policy for the account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetStorageTierPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStorageTierPolicy(
    request: Operations.GetStorageTierPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetStorageTierPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetStorageTierPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetStorageTierPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetStorageTierPolicyError,
      },
      options,
    );
  }

  /**
   * List Aggregate Log Group Summaries
   *
   * @remarks
   * Returns an aggregate summary of all log groups in the Region grouped by specified data source
   * characteristics. Supports optional filtering by log group class, name patterns, and data
   * sources. If you perform this action in a monitoring account, you can also return aggregated
   * summaries of log groups from source accounts that are linked to the monitoring account. For
   * more information about using cross-account observability to set up monitoring accounts and
   * source accounts, see CloudWatch cross-account observability. The operation aggregates log
   * groups by data source name and type and optionally format, providing counts of log groups that
   * share these characteristics. The operation paginates results. By default, it returns up to 50
   * results and includes a token to retrieve more results.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAggregateLogGroupSummariesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAggregateLogGroupSummaries(
    request: Operations.ListAggregateLogGroupSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAggregateLogGroupSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAggregateLogGroupSummaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAggregateLogGroupSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAggregateLogGroupSummariesError,
      },
      options,
    );
  }

  /**
   * List Anomalies
   *
   * @remarks
   * Returns a list of anomalies that log anomaly detectors have found. For details about the
   * structure format of each anomaly object that is returned, see the example in this section.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAnomaliesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnomalies(
    request: Operations.ListAnomaliesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAnomaliesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAnomalies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAnomaliesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAnomaliesError,
      },
      options,
    );
  }

  /**
   * List App Monitors
   *
   * @remarks
   * Returns a list of the Amazon CloudWatch RUM app monitors in the account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAppMonitors2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAppMonitors2(
    request: Operations.ListAppMonitors2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListAppMonitorsResponse, Operations.ListAppMonitors2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAppMonitorsResponseSchema },
        errorFactory: Operations.ListAppMonitors2Error,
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
   * @throws {@link Operations.ListAssociatedGroups2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssociatedGroups2(
    request: Operations.ListAssociatedGroups2Request,
    options?: RequestOptions,
  ): ApiPromise<ListAssociatedGroupsResponse, Operations.ListAssociatedGroups2Error> {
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
        errorFactory: Operations.ListAssociatedGroups2Error,
      },
      options,
    );
  }

  /**
   * List Attached Links
   *
   * @remarks
   * Returns a list of source account links that are linked to this monitoring account sink. To use
   * this operation, provide the sink ARN. To retrieve a list of sink ARNs, use ListSinks. To find a
   * list of links for one source account, use ListLinks.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAttachedLinksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAttachedLinks(
    request: Operations.ListAttachedLinksRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListAttachedLinksOutput, Operations.ListAttachedLinksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/ListAttachedLinks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listAttachedLinksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAttachedLinksOutputSchema },
        errorFactory: Operations.ListAttachedLinksError,
      },
      options,
    );
  }

  /**
   * List Audit Findings
   *
   * @remarks
   * Returns a list of audit findings that provide automated analysis of service behavior and root
   * cause analysis. These findings help identify the most significant observations about your
   * services, including performance issues, anomalies, and potential problems. The findings are
   * generated using heuristic algorithms based on established troubleshooting patterns.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAuditFindingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAuditFindings(
    request: Operations.ListAuditFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAuditFindingsOutput, Operations.ListAuditFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/auditFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "StartTime", value: request.startTime, schema: s.string() },
          { name: "EndTime", value: request.endTime, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => auditFindingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAuditFindingsOutputSchema },
        errorFactory: Operations.ListAuditFindingsError,
      },
      options,
    );
  }

  /**
   * List Configuration History
   *
   * @remarks
   * Lists the INFO, WARN, and ERROR events for periodic configuration updates performed by
   * Application Insights. Examples of events represented are: INFO: creating a new alarm or
   * updating an alarm threshold. WARN: alarm not created due to insufficient data points used to
   * predict thresholds. ERROR: alarm not created due to permission errors or exceeding quotas.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListConfigurationHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConfigurationHistory(
    request: Operations.ListConfigurationHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListConfigurationHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#ListConfigurationHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListConfigurationHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListConfigurationHistoryError,
      },
      options,
    );
  }

  /**
   * List Entity Events
   *
   * @remarks
   * Returns a list of change events for a specific entity, such as deployments, configuration
   * changes, or other state-changing activities. This operation helps track the history of changes
   * that may have affected service performance.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEntityEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEntityEvents(
    request: Operations.ListEntityEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEntityEventsOutput, Operations.ListEntityEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/events"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => eventsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listEntityEventsOutputSchema },
        errorFactory: Operations.ListEntityEventsError,
      },
      options,
    );
  }

  /**
   * List Group Resources
   *
   * @remarks
   * This operation returns a list of the ARNs of the canaries that are associated with the
   * specified group.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListGroupResourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroupResources(
    request: Operations.ListGroupResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGroupResourcesResponse, Operations.ListGroupResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/group/{GroupIdentifier}/resources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GroupIdentifier", value: request.groupIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupResourcesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listGroupResourcesResponseSchema },
        errorFactory: Operations.ListGroupResourcesError,
      },
      options,
    );
  }

  /**
   * List Grouping Attribute Definitions
   *
   * @remarks
   * Returns the current grouping configuration for this account, including all custom grouping
   * attribute definitions that have been configured. These definitions determine how services are
   * logically grouped based on telemetry attributes, Amazon Web Services tags, or predefined
   * mappings.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListGroupingAttributeDefinitionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroupingAttributeDefinitions(
    request: Operations.ListGroupingAttributeDefinitionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGroupingAttributeDefinitionsOutput, Operations.ListGroupingAttributeDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/grouping-attribute-definitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "AwsAccountId", value: request.awsAccountId, schema: s.optional(s.string()) },
          {
            name: "IncludeLinkedAccounts",
            value: request.includeLinkedAccounts,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGroupingAttributeDefinitionsOutputSchema },
        errorFactory: Operations.ListGroupingAttributeDefinitionsError,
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
   * @throws {@link Operations.ListGroups2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroups2(
    request: Operations.ListGroups2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListGroupsResponse, Operations.ListGroups2Error> {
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
        errorFactory: Operations.ListGroups2Error,
      },
      options,
    );
  }

  /**
   * List Health Events
   *
   * @remarks
   * Lists all health events for a monitor in Amazon CloudWatch Internet Monitor. Returns
   * information for health events including the event start and end times, and the status. Health
   * events that have start times during the time frame that is requested are not included in the
   * list of health events.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListHealthEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listHealthEvents(
    request: Operations.ListHealthEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListHealthEventsOutput, Operations.ListHealthEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi(
          "/v20210603/Monitors/{MonitorName}/HealthEvents",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MonitorName", value: request.monitorName, schema: s.string() }],
        query: [
          { name: "StartTime", value: request.startTime, schema: s.optional(s.string()) },
          { name: "EndTime", value: request.endTime, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "EventStatus", value: request.eventStatus, schema: s.optional(s.string()) },
          { name: "LinkedAccountId", value: request.linkedAccountId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listHealthEventsOutputSchema },
        errorFactory: Operations.ListHealthEventsError,
      },
      options,
    );
  }

  /**
   * List Instrumentation Configurations
   *
   * @remarks
   * Returns all active instrumentation configurations for a service and environment. SDKs use this
   * operation to sync configurations and apply client-side filters locally. Include the previous
   * SyncedAt value to perform incremental syncs. When no changes are detected, the response sets
   * Changed to false and omits configuration details.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInstrumentationConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInstrumentationConfigurations(
    request: Operations.ListInstrumentationConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<InstrumentationConfigurationsPage, Operations.ListInstrumentationConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/list-instrumentation-configurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listInstrumentationConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: instrumentationConfigurationsPageSchema },
        errorFactory: Operations.ListInstrumentationConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Internet Events
   *
   * @remarks
   * Lists internet events that cause performance or availability issues for client locations.
   * Amazon CloudWatch Internet Monitor displays information about recent global health events,
   * called internet events, on a global outages map that is available to all Amazon Web Services
   * customers. You can constrain the list of internet events returned by providing a start time and
   * end time to define a total time frame for events you want to list. Both start time and end time
   * specify the time when an event started. End time is optional. If you don't include it, the
   * default end time is the current time. You can also limit the events returned to a specific
   * status (ACTIVE or RESOLVED) or type (PERFORMANCE or AVAILABILITY).
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInternetEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInternetEvents(
    request: Operations.ListInternetEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInternetEventsOutput, Operations.ListInternetEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi("/v20210603/InternetEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "InternetEventMaxResults",
            value: request.internetEventMaxResults,
            schema: s.optional(s.int()),
          },
          { name: "StartTime", value: request.startTime, schema: s.optional(s.string()) },
          { name: "EndTime", value: request.endTime, schema: s.optional(s.string()) },
          { name: "EventStatus", value: request.eventStatus, schema: s.optional(s.string()) },
          { name: "EventType", value: request.eventType, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInternetEventsOutputSchema },
        errorFactory: Operations.ListInternetEventsError,
      },
      options,
    );
  }

  /**
   * List Links
   *
   * @remarks
   * Use this operation in a source account to return a list of links to monitoring account sinks
   * that this source account has. To find a list of links for one monitoring account sink, use
   * ListAttachedLinks from within the monitoring account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLinksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLinks(
    request: Operations.ListLinksRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListLinksOutput, Operations.ListLinksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/ListLinks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => listLinksRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listLinksOutputSchema },
        errorFactory: Operations.ListLinksError,
      },
      options,
    );
  }

  /**
   * List Log Pattern Sets
   *
   * @remarks
   * Lists the log pattern sets in the specific application.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLogPatternSetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLogPatternSets(
    request: Operations.ListLogPatternSetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListLogPatternSetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#ListLogPatternSets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLogPatternSetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListLogPatternSetsError,
      },
      options,
    );
  }

  /**
   * List Service Dependencies
   *
   * @remarks
   * Returns a list of service dependencies of the service that you specify. A dependency is an
   * infrastructure component that an operation of this service connects with. Dependencies can
   * include Amazon Web Services services, Amazon Web Services resources, and third-party services.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListServiceDependenciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listServiceDependencies(
    request: Operations.ListServiceDependenciesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListServiceDependenciesOutput, Operations.ListServiceDependenciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/service-dependencies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "StartTime", value: request.startTime, schema: s.string() },
          { name: "EndTime", value: request.endTime, schema: s.string() },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => serviceDependenciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listServiceDependenciesOutputSchema },
        errorFactory: Operations.ListServiceDependenciesError,
      },
      options,
    );
  }

  /**
   * List Service Dependents
   *
   * @remarks
   * Returns the list of dependents that invoked the specified service during the provided time
   * range. Dependents include other services, CloudWatch Synthetics canaries, and clients that are
   * instrumented with CloudWatch RUM app monitors.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListServiceDependentsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listServiceDependents(
    request: Operations.ListServiceDependentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListServiceDependentsOutput, Operations.ListServiceDependentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/service-dependents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "StartTime", value: request.startTime, schema: s.string() },
          { name: "EndTime", value: request.endTime, schema: s.string() },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => serviceDependentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listServiceDependentsOutputSchema },
        errorFactory: Operations.ListServiceDependentsError,
      },
      options,
    );
  }

  /**
   * List Service Level Objective Exclusion Windows
   *
   * @remarks
   * Retrieves all exclusion windows configured for a specific SLO.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListServiceLevelObjectiveExclusionWindowsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listServiceLevelObjectiveExclusionWindows(
    request: Operations.ListServiceLevelObjectiveExclusionWindowsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListServiceLevelObjectiveExclusionWindowsOutput,
    Operations.ListServiceLevelObjectiveExclusionWindowsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/slo/{Id}/exclusion-windows"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listServiceLevelObjectiveExclusionWindowsOutputSchema },
        errorFactory: Operations.ListServiceLevelObjectiveExclusionWindowsError,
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
   * @throws {@link Operations.ListServiceLevelObjectivesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listServiceLevelObjectives(
    request: Operations.ListServiceLevelObjectivesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListServiceLevelObjectivesOutput, Operations.ListServiceLevelObjectivesError> {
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
        errorFactory: Operations.ListServiceLevelObjectivesError,
      },
      options,
    );
  }

  /**
   * List Service Operations
   *
   * @remarks
   * Returns a list of the operations of this service that have been discovered by Application
   * Signals. Only the operations that were invoked during the specified time range are returned.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListServiceOperationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listServiceOperations(
    request: Operations.ListServiceOperationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListServiceOperationsOutput, Operations.ListServiceOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/service-operations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "StartTime", value: request.startTime, schema: s.string() },
          { name: "EndTime", value: request.endTime, schema: s.string() },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => serviceOperationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listServiceOperationsOutputSchema },
        errorFactory: Operations.ListServiceOperationsError,
      },
      options,
    );
  }

  /**
   * List Service States
   *
   * @remarks
   * Returns information about the last deployment and other change states of services. This API
   * provides visibility into recent changes that may have affected service performance, helping
   * with troubleshooting and change correlation.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListServiceStatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listServiceStates(
    request: Operations.ListServiceStatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListServiceStatesOutput, Operations.ListServiceStatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/service/states"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => serviceStatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listServiceStatesOutputSchema },
        errorFactory: Operations.ListServiceStatesError,
      },
      options,
    );
  }

  /**
   * List Services
   *
   * @remarks
   * Returns a list of services that have been discovered by Application Signals. A service
   * represents a minimum logical and transactional unit that completes a business function.
   * Services are discovered through Application Signals instrumentation.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListServicesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listServices(
    request: Operations.ListServicesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListServicesOutput, Operations.ListServicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.quaternary("/services"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "StartTime", value: request.startTime, schema: s.string() },
          { name: "EndTime", value: request.endTime, schema: s.string() },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "IncludeLinkedAccounts",
            value: request.includeLinkedAccounts,
            schema: s.optional(s.boolean()),
          },
          { name: "AwsAccountId", value: request.awsAccountId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listServicesOutputSchema },
        errorFactory: Operations.ListServicesError,
      },
      options,
    );
  }

  /**
   * List Sinks
   *
   * @remarks
   * Use this operation in a monitoring account to return the list of sinks created in that account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSinksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSinks(
    request: Operations.ListSinksRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListSinksOutput, Operations.ListSinksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/ListSinks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => listSinksRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listSinksOutputSchema },
        errorFactory: Operations.ListSinksError,
      },
      options,
    );
  }

  /**
   * List Tags Log Group
   *
   * @remarks
   * The ListTagsLogGroup operation is on the path to deprecation. We recommend that you use
   * ListTagsForResource instead. Lists the tags for the specified log group.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsLogGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  listTagsLogGroup(
    request: Operations.ListTagsLogGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsLogGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsLogGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsLogGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsLogGroupError,
      },
      options,
    );
  }

  /**
   * Put Bearer Token Authentication
   *
   * @remarks
   * Enables or disables bearer token authentication for the specified log group. When enabled on a
   * log group, bearer token authentication is enabled on operations until it is explicitly
   * disabled. For information about the parameters that are common to all actions, see Common
   * Parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutBearerTokenAuthenticationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putBearerTokenAuthentication(
    request: Operations.PutBearerTokenAuthenticationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutBearerTokenAuthenticationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutBearerTokenAuthentication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutBearerTokenAuthenticationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutBearerTokenAuthenticationError,
      },
      options,
    );
  }

  /**
   * Put Destination Policy
   *
   * @remarks
   * Creates or updates an access policy associated with an existing destination. An access policy
   * is an IAM policy document that is used to authorize claims to register a subscription filter
   * against a given destination.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutDestinationPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDestinationPolicy(
    request: Operations.PutDestinationPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutDestinationPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutDestinationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutDestinationPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutDestinationPolicyError,
      },
      options,
    );
  }

  /**
   * Put Grouping Configuration
   *
   * @remarks
   * Creates or updates the grouping configuration for this account. This operation allows you to
   * define custom grouping attributes that determine how services are logically grouped based on
   * telemetry attributes, Amazon Web Services tags, or predefined mappings. These grouping
   * attributes can then be used to organize and filter services in the Application Signals console
   * and APIs.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutGroupingConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putGroupingConfiguration(
    request: Operations.PutGroupingConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutGroupingConfigurationOutput, Operations.PutGroupingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.quaternary("/grouping-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupingConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putGroupingConfigurationOutputSchema },
        errorFactory: Operations.PutGroupingConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Log Events
   *
   * @remarks
   * Uploads a batch of log events to the specified log stream. The sequence token is now ignored in
   * PutLogEvents actions. PutLogEvents actions are always accepted and never return
   * InvalidSequenceTokenException or DataAlreadyAcceptedException even if the sequence token is not
   * valid. You can use parallel PutLogEvents actions on the same log stream. The batch of events
   * must satisfy the following constraints: The maximum batch size is 1,048,576 bytes. This size is
   * calculated as the sum of all event messages in UTF-8, plus 26 bytes for each log event. Events
   * more than 2 hours in the future are rejected while processing remaining valid events. Events
   * older than 14 days or preceding the log group's retention period are rejected while processing
   * remaining valid events. The log events in the batch must be in chronological order by their
   * timestamp. The timestamp is the time that the event occurred, expressed as the number of
   * milliseconds after Jan 1, 1970 00:00:00 UTC. (In Amazon Web Services Tools for PowerShell and
   * the Amazon Web Services SDK for .NET, the timestamp is specified in .NET format:
   * yyyy-mm-ddThh:mm:ss. For example, 2017-09-15T13:45:30.) A batch of log events in a single
   * request mu
   *
   * @returns Success
   *
   * @throws {@link Operations.PutLogEventsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putLogEvents(
    request: Operations.PutLogEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutLogEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutLogEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutLogEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutLogEventsError,
      },
      options,
    );
  }

  /**
   * Put Log Group Deletion Protection
   *
   * @remarks
   * Enables or disables deletion protection for the specified log group. When enabled on a log
   * group, deletion protection blocks all deletion operations until it is explicitly disabled. For
   * information about the parameters that are common to all actions, see Common Parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutLogGroupDeletionProtectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putLogGroupDeletionProtection(
    request: Operations.PutLogGroupDeletionProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutLogGroupDeletionProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutLogGroupDeletionProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutLogGroupDeletionProtectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutLogGroupDeletionProtectionError,
      },
      options,
    );
  }

  /**
   * Put Retention Policy
   *
   * @remarks
   * Sets the retention of the specified log group. With a retention policy, you can configure the
   * number of days for which to retain log events in the specified log group. Account-level
   * retention policies created with PutAccountPolicy override the retention that you set with
   * PutRetentionPolicy. If an account-level retention policy applies to the log group, this
   * operation succeeds and CloudWatch Logs saves the retention period that you specify, but the
   * retention period from the account-level policy continues to determine when log events in the
   * log group expire. DescribeLogGroups returns the retention period from the policy in
   * retentionInDays and the name of the policy in retentionPolicyName. The retention period that
   * you set with this operation takes effect if the account-level policy no longer applies to the
   * log group. CloudWatch Logs doesn't immediately delete log events when they reach their
   * retention setting. It typically takes up to 72 hours after that before log events are deleted,
   * but in rare situations might take longer. To illustrate, imagine that you change a log group to
   * have a longer retention setting when it contains log events that are past the expiration date,
   * but haven't
   *
   * @returns Success
   *
   * @throws {@link Operations.PutRetentionPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRetentionPolicy(
    request: Operations.PutRetentionPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutRetentionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRetentionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutRetentionPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutRetentionPolicyError,
      },
      options,
    );
  }

  /**
   * Put Rum Events
   *
   * @remarks
   * Sends telemetry events about your application performance and user behavior to CloudWatch RUM.
   * The code snippet that RUM generates for you to add to your application includes PutRumEvents
   * operations to send this data to RUM. Each PutRumEvents operation can send a batch of events
   * from one user session.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutRumEvents2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRumEvents2(
    request: Operations.PutRumEvents2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.PutRumEvents2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchAppmonitorApi("/appmonitors/{Id}/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appmonitorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.PutRumEvents2Error,
      },
      options,
    );
  }

  /**
   * Put Sink Policy
   *
   * @remarks
   * Creates or updates the resource policy that grants permissions to source accounts to link to
   * the monitoring account sink. When you create a sink policy, you can grant permissions to all
   * accounts in an organization or to individual accounts. You can also use a sink policy to limit
   * the types of data that is shared. The six types of services with their respective resource
   * types that you can allow or deny are: Metrics - Specify with AWS::CloudWatch::Metric Log groups
   * - Specify with AWS::Logs::LogGroup Traces - Specify with AWS::XRay::Trace Application Insights
   * - Applications - Specify with AWS::ApplicationInsights::Application Internet Monitor - Specify
   * with AWS::InternetMonitor::Monitor Application Signals - Specify with
   * AWS::ApplicationSignals::Service and AWS::ApplicationSignals::ServiceLevelObjective See the
   * examples in this section to see how to specify permitted source accounts and data types.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutSinkPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putSinkPolicy(
    request: Operations.PutSinkPolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<PutSinkPolicyOutput, Operations.PutSinkPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/PutSinkPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putSinkPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putSinkPolicyOutputSchema },
        errorFactory: Operations.PutSinkPolicyError,
      },
      options,
    );
  }

  /**
   * Put Storage Tier Policy
   *
   * @remarks
   * Sets the storage tier policy for the account. When you set the storage tier to
   * INTELLIGENT_TIERING, the service automatically moves log data to the most cost-effective
   * storage tier based on access frequency.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutStorageTierPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putStorageTierPolicy(
    request: Operations.PutStorageTierPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutStorageTierPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutStorageTierPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutStorageTierPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutStorageTierPolicyError,
      },
      options,
    );
  }

  /**
   * Report Instrumentation Configuration Status
   *
   * @remarks
   * Reports the status of one or more instrumentation configurations from SDK instances. Use this
   * to record when configurations become ready, hit errors, become active, or are disabled by
   * limits. Report READY, ERROR, and DISABLED when the status changes. Report ACTIVE periodically
   * (for example, every minute) while instrumentation is running.
   *
   * @returns Success
   *
   * @throws {@link Operations.ReportInstrumentationConfigurationStatusError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  reportInstrumentationConfigurationStatus(
    request: Operations.ReportInstrumentationConfigurationStatusRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    ReportInstrumentationConfigurationStatusResponse,
    Operations.ReportInstrumentationConfigurationStatusError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/report-instrumentation-configuration-status"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => reportInstrumentationConfigurationStatusRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: reportInstrumentationConfigurationStatusResponseSchema },
        errorFactory: Operations.ReportInstrumentationConfigurationStatusError,
      },
      options,
    );
  }

  /**
   * Start Canary
   *
   * @remarks
   * Use this operation to run a canary that has already been created. The frequency of the canary
   * runs is determined by the value of the canary's Schedule. To see a canary's schedule, use
   * GetCanary.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartCanaryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startCanary(
    request: Operations.StartCanaryRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StartCanaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canary/{Name}/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StartCanaryError,
      },
      options,
    );
  }

  /**
   * Start Canary Dry Run
   *
   * @remarks
   * Use this operation to start a dry run for a canary that has already been created
   *
   * @returns Success
   *
   * @throws {@link Operations.StartCanaryDryRunError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startCanaryDryRun(
    request: Operations.StartCanaryDryRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StartCanaryDryRunResponse, Operations.StartCanaryDryRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canary/{Name}/dry-run/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => canaryDryRunStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startCanaryDryRunResponseSchema },
        errorFactory: Operations.StartCanaryDryRunError,
      },
      options,
    );
  }

  /**
   * Start Discovery
   *
   * @remarks
   * Enables this Amazon Web Services account to be able to use CloudWatch Application Signals by
   * creating the AWSServiceRoleForCloudWatchApplicationSignals service-linked role. This service-
   * linked role has the following permissions: xray:GetServiceGraph logs:StartQuery
   * logs:GetQueryResults cloudwatch:GetMetricData cloudwatch:ListMetrics tag:GetResources
   * autoscaling:DescribeAutoScalingGroups A service-linked CloudTrail event channel is created to
   * process CloudTrail events and return change event information. This includes last deployment
   * time, userName, eventName, and other event metadata. After completing this step, you still need
   * to instrument your Java and Python applications to send data to Application Signals. For more
   * information, see Enabling Application Signals.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartDiscoveryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDiscovery(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StartDiscoveryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/start-discovery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StartDiscoveryError,
      },
      options,
    );
  }

  /**
   * Start Live Tail
   *
   * @remarks
   * Starts a Live Tail streaming session for one or more log groups. A Live Tail session returns a
   * stream of log events that have been recently ingested in the log groups. For more information,
   * see Use Live Tail to view logs in near real time. The response to this operation is a response
   * stream, over which the server sends live log events and the client receives them. The following
   * objects are sent over the stream: A single LiveTailSessionStart object is sent at the start of
   * the session. Every second, a LiveTailSessionUpdate object is sent. Each of these objects
   * contains an array of the actual log events. If no new log events were ingested in the past
   * second, the LiveTailSessionUpdate object will contain an empty array. The array of log events
   * contained in a LiveTailSessionUpdate can include as many as 500 log events. If the number of
   * log events matching the request exceeds 500 per second, the log events are sampled down to 500
   * log events to be included in each LiveTailSessionUpdate object. If your client consumes the log
   * events slower than the server produces them, CloudWatch Logs buffers up to 10
   * LiveTailSessionUpdate events or 5000 log events, after which it starts dropping the olde
   *
   * @returns Success
   *
   * @throws {@link Operations.StartLiveTailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startLiveTail(
    request: Operations.StartLiveTailRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartLiveTailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartLiveTail"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartLiveTailSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartLiveTailError,
      },
      options,
    );
  }

  /**
   * Start Query
   *
   * @remarks
   * Starts a query of one or more log groups or data sources using CloudWatch Logs Insights. You
   * specify the log groups or data sources and time range to query and the query string to use. You
   * can query up to 10 data sources in a single query. For more information, see CloudWatch Logs
   * Insights Query Syntax. After you run a query using StartQuery, the query results are stored by
   * CloudWatch Logs. You can use GetQueryResults to retrieve the results of a query, using the
   * queryId that StartQuery returns. Interactive queries started with StartQuery share concurrency
   * limits with automated scheduled query executions. Both types of queries count toward the same
   * regional concurrent query quota, so high scheduled query activity may affect the availability
   * of concurrent slots for interactive queries. To specify the log groups to query, a StartQuery
   * operation must include one of the following: Either exactly one of the following parameters:
   * logGroupName, logGroupNames, or logGroupIdentifiers Or the queryString must include a SOURCE
   * command to select log groups for the query. The SOURCE command can select log groups based on
   * log group name prefix, account ID, and log class, or select data sources us
   *
   * @returns Success
   *
   * @throws {@link Operations.StartQueryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startQuery(
    request: Operations.StartQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartQueryError,
      },
      options,
    );
  }

  /**
   * Start Query
   *
   * @remarks
   * Start a query to return data for a specific query type for the Amazon CloudWatch Internet
   * Monitor query interface. Specify a time period for the data that you want returned by using
   * StartTime and EndTime. You filter the query results to return by providing parameters that you
   * specify with FilterParameters. For more information about using the query interface, including
   * examples, see Using the Amazon CloudWatch Internet Monitor query interface in the Amazon
   * CloudWatch Internet Monitor User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartQueryAmazonCloudWatchOperationsApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startQueryAmazonCloudWatchOperationsApi(
    request: Operations.StartQueryAmazonCloudWatchOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<StartQueryOutput, Operations.StartQueryAmazonCloudWatchOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi(
          "/v20210603/Monitors/{MonitorName}/Queries",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MonitorName", value: request.monitorName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v20210603MonitorsQueriesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startQueryOutputSchema },
        errorFactory: Operations.StartQueryAmazonCloudWatchOperationsApiError,
      },
      options,
    );
  }

  /**
   * Stop Canary
   *
   * @remarks
   * Stops the canary to prevent all future runs. If the canary is currently running,the run that is
   * in progress completes on its own, publishes metrics, and uploads artifacts, but it is not
   * recorded in Synthetics as a completed run. You can use StartCanary to start it running again
   * with the canary’s current schedule at any point in the future.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopCanaryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopCanary(
    request: Operations.StopCanaryRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StopCanaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/canary/{Name}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StopCanaryError,
      },
      options,
    );
  }

  /**
   * Stop Query
   *
   * @remarks
   * Stops a CloudWatch Logs Insights query that is in progress. If the query has already ended, the
   * operation returns an error indicating that the specified query is not running. This operation
   * can be used to cancel both interactive queries and individual scheduled query executions. When
   * used with scheduled queries, StopQuery cancels only the specific execution identified by the
   * query ID, not the scheduled query configuration itself.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopQueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopQuery(
    request: Operations.StopQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StopQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StopQueryError,
      },
      options,
    );
  }

  /**
   * Stop Query
   *
   * @remarks
   * Stop a query that is progress for a specific monitor.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopQueryAmazonCloudWatchOperationsApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopQueryAmazonCloudWatchOperationsApi(
    request: Operations.StopQueryAmazonCloudWatchOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StopQueryAmazonCloudWatchOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCloudWatchMonitorsApi(
          "/v20210603/Monitors/{MonitorName}/Queries/{QueryId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "MonitorName", value: request.monitorName, schema: s.string() },
          { name: "QueryId", value: request.queryId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StopQueryAmazonCloudWatchOperationsApiError,
      },
      options,
    );
  }

  /**
   * Update Anomaly
   *
   * @remarks
   * Use this operation to suppress anomaly detection for a specified anomaly or pattern. If you
   * suppress an anomaly, CloudWatch Logs won't report new occurrences of that anomaly and won't
   * update that anomaly with new data. If you suppress a pattern, CloudWatch Logs won't report any
   * anomalies related to that pattern. You must specify either anomalyId or patternId, but you
   * can't specify both parameters in the same operation. If you have previously used this operation
   * to suppress detection of a pattern or anomaly, you can use it again to cause CloudWatch Logs to
   * end the suppression. To do this, use this operation and specify the anomaly or pattern to stop
   * suppressing, and omit the suppressionType and suppressionPeriod parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAnomalyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAnomaly(
    request: Operations.UpdateAnomalyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateAnomalyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAnomaly"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateAnomalySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateAnomalyError,
      },
      options,
    );
  }

  /**
   * Update Component Configuration
   *
   * @remarks
   * Updates the monitoring configurations for the component. The configuration input parameter is
   * an escaped JSON of the configuration and should match the schema of what is returned by
   * DescribeComponentConfigurationRecommendation.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateComponentConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateComponentConfiguration(
    request: Operations.UpdateComponentConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateComponentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCloudWatchApplicationApi("/#UpdateComponentConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateComponentConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateComponentConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Delivery Configuration
   *
   * @remarks
   * Use this operation to update the configuration of a delivery to change either the S3 path
   * pattern or the format of the delivered logs. You can't use this operation to change the source
   * or destination of the delivery.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateDeliveryConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDeliveryConfiguration(
    request: Operations.UpdateDeliveryConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateDeliveryConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDeliveryConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateDeliveryConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateDeliveryConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Link
   *
   * @remarks
   * Use this operation to change what types of data are shared from a source account to its linked
   * monitoring account sink. You can't change the sink or change the monitoring account with this
   * operation. When you update a link, you can optionally specify filters that specify which metric
   * namespaces and which log groups are shared from the source account to the monitoring account.
   * To update the list of tags associated with the sink, use TagResource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateLinkError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudwatchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLink(
    request: Operations.UpdateLinkRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateLinkOutput, Operations.UpdateLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/UpdateLink"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateLinkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateLinkOutputSchema },
        errorFactory: Operations.UpdateLinkError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssociateKmsKeyRequestParams = {
    xAmzTarget: XAmzTargetAssociateKmsKey;
  };

  export class AssociateKmsKeyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateKmsKeyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AssociateResourceRequest = {
    /**
     * Specifies the group. You can specify the group name, the ARN, or the group ID as the
     * GroupIdentifier.
     */
    groupIdentifier: string;
    body?: GroupAssociateRequest;
  };

  export class AssociateResourceError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsServiceQuotaExceededException", SyntheticsServiceQuotaExceededException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateResourceError> = [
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

  export type BatchDeleteInstrumentationConfigurationsRequestParams = {
    body?: BatchDeleteInstrumentationConfigurationsRequest;
  };

  export class BatchDeleteInstrumentationConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteInstrumentationConfigurationsError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchGetServiceLevelObjectiveBudgetReportRequest = {
    body?: BudgetReportRequest;
  };

  export class BatchGetServiceLevelObjectiveBudgetReportError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetServiceLevelObjectiveBudgetReportError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchUpdateExclusionWindowsRequest = {
    body?: ExclusionWindowsRequest;
  };

  export class BatchUpdateExclusionWindowsApiError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateExclusionWindowsApiError> = [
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

  export type CreateInstrumentationConfigurationRequestParams = {
    body?: CreateInstrumentationConfigurationRequest;
  };

  export class CreateInstrumentationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsConflictException", ApplicationSignalsConflictException>
      | Declared<
          "applicationSignalsServiceQuotaExceededException",
          ApplicationSignalsServiceQuotaExceededException
        >
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstrumentationConfigurationError> = [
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

  export type CreateLinkRequestParams = {
    body?: CreateLinkRequest;
  };

  export class CreateLinkError extends ApiError {
    declare readonly payload:
      | Declared<"oamConflictException", OamConflictException>
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamServiceQuotaExceededException", OamServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLinkError> = [
      { on: 409, kind: "oamConflictException", decode: { kind: "json", schema: oamConflictExceptionSchema } },
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "oamServiceQuotaExceededException",
        decode: { kind: "json", schema: oamServiceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type CreateSinkRequestParams = {
    body?: CreateSinkRequest;
  };

  export class CreateSinkError extends ApiError {
    declare readonly payload:
      | Declared<"oamConflictException", OamConflictException>
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamServiceQuotaExceededException", OamServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSinkError> = [
      { on: 409, kind: "oamConflictException", decode: { kind: "json", schema: oamConflictExceptionSchema } },
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "oamServiceQuotaExceededException",
        decode: { kind: "json", schema: oamServiceQuotaExceededExceptionSchema },
      },
    ];
  }

  export class DeleteGroupingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsAccessDeniedException", ApplicationSignalsAccessDeniedException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupingConfigurationError> = [
      {
        on: 403,
        kind: "applicationSignalsAccessDeniedException",
        decode: { kind: "json", schema: applicationSignalsAccessDeniedExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteInstrumentationConfigurationRequestParams = {
    body?: DeleteInstrumentationConfigurationRequest;
  };

  export class DeleteInstrumentationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstrumentationConfigurationError> = [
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

  export type DeleteLinkRequestParams = {
    body?: DeleteLinkRequest;
  };

  export class DeleteLinkError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLinkError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteRetentionPolicyRequestParams = {
    xAmzTarget: XAmzTargetDeleteRetentionPolicy;
  };

  export class DeleteRetentionPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRetentionPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSinkRequestParams = {
    body?: DeleteSinkRequest;
  };

  export class DeleteSinkError extends ApiError {
    declare readonly payload:
      | Declared<"oamConflictException", OamConflictException>
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSinkError> = [
      { on: 409, kind: "oamConflictException", decode: { kind: "json", schema: oamConflictExceptionSchema } },
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeCanaries2Request = {
    body?: CanariesRequest;
  };

  export class DescribeCanaries2Error extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCanaries2Error> = [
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

  export type DescribeCanariesLastRun2Request = {
    body?: CanariesLastRunRequest;
  };

  export class DescribeCanariesLastRun2Error extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCanariesLastRun2Error> = [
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

  export type DescribeComponentConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDescribeComponentConfiguration;
  };

  export class DescribeComponentConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComponentConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeComponentConfigurationRecommendationRequestParams = {
    xAmzTarget: XAmzTargetDescribeComponentConfigurationRecommendation;
  };

  export class DescribeComponentConfigurationRecommendationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComponentConfigurationRecommendationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConfigurationTemplatesRequestParams = {
    xAmzTarget: XAmzTargetDescribeConfigurationTemplates;
  };

  export class DescribeConfigurationTemplatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConfigurationTemplatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFieldIndexesRequestParams = {
    xAmzTarget: XAmzTargetDescribeFieldIndexes;
  };

  export class DescribeFieldIndexesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFieldIndexesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeImportTaskBatchesRequestParams = {
    xAmzTarget: XAmzTargetDescribeImportTaskBatches;
  };

  export class DescribeImportTaskBatchesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeImportTaskBatchesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeObservationRequestParams = {
    xAmzTarget: XAmzTargetDescribeObservation;
  };

  export class DescribeObservationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeObservationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeProblemObservationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeProblemObservations;
  };

  export class DescribeProblemObservationsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProblemObservationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRuntimeVersionsRequest = {
    body?: RuntimeVersionsRequest;
  };

  export class DescribeRuntimeVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRuntimeVersionsError> = [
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

  export type DisassociateKmsKeyRequestParams = {
    xAmzTarget: XAmzTargetDisassociateKmsKey;
  };

  export class DisassociateKmsKeyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateKmsKeyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateResourceRequest = {
    /**
     * Specifies the group. You can specify the group name, the ARN, or the group ID as the
     * GroupIdentifier.
     */
    groupIdentifier: string;
    body?: GroupDisassociateRequest;
  };

  export class DisassociateResourceError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateResourceError> = [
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

  export type FilterLogEventsRequestParams = {
    xAmzTarget: XAmzTargetAmazonCloudWatchOperationsApi;
  };

  export class FilterLogEventsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<FilterLogEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetAppMonitorDataRequest = {
    /** The name of the app monitor that collected the data that you want to retrieve. */
    name: string;
    body?: AppmonitorDataRequest;
  };

  export class GetAppMonitorDataError extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAppMonitorDataError> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "rumResourceNotFoundException",
        decode: { kind: "json", schema: rumResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type GetCanaryRunsRequest = {
    /** The name of the canary that you want to see runs for. */
    name: string;
    body?: CanaryRunsRequest;
  };

  export class GetCanaryRunsError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCanaryRunsError> = [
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

  export type GetHealthEventRequest = {
    /** The name of the monitor. */
    monitorName: string;
    /**
     * The internally-generated identifier of a health event. Because EventID contains the forward
     * slash (“/”) character, you must URL-encode the EventID field in the request URL.
     */
    eventId: string;
    /**
     * The account ID for an account that you've set up cross-account sharing for in Amazon
     * CloudWatch Internet Monitor. You configure cross-account sharing by using Amazon CloudWatch
     * Observability Access Manager. For more information, see Internet Monitor cross-account
     * observability in the Amazon CloudWatch Internet Monitor User Guide.
     */
    linkedAccountId?: string;
  };

  export class GetHealthEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHealthEventError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetInstrumentationConfigurationRequestParams = {
    body?: GetInstrumentationConfigurationRequest;
  };

  export class GetInstrumentationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstrumentationConfigurationError> = [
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

  export type GetInstrumentationConfigurationStatusRequestParams = {
    body?: GetInstrumentationConfigurationStatusRequest;
  };

  export class GetInstrumentationConfigurationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstrumentationConfigurationStatusError> = [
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

  export type GetInternetEventRequest = {
    /** The EventId of the internet event to return information for. */
    eventId: string;
  };

  export class GetInternetEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInternetEventError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetLinkRequestParams = {
    body?: GetLinkRequest;
  };

  export class GetLinkError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLinkError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetLogEventsRequestParams = {
    xAmzTarget: XAmzTargetGetLogEvents;
  };

  export class GetLogEventsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLogEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLogFieldsRequestParams = {
    xAmzTarget: XAmzTargetGetLogFields;
  };

  export class GetLogFieldsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLogFieldsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLogGroupFieldsRequestParams = {
    xAmzTarget: XAmzTargetGetLogGroupFields;
  };

  export class GetLogGroupFieldsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLogGroupFieldsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLogObjectRequestParams = {
    xAmzTarget: XAmzTargetGetLogObject;
  };

  export class GetLogObjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLogObjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetLogRecordRequestParams = {
    xAmzTarget: XAmzTargetGetLogRecord;
  };

  export class GetLogRecordError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLogRecordError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetQueryResultsRequestParams = {
    xAmzTarget: XAmzTargetGetQueryResults;
  };

  export class GetQueryResultsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryResultsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetQueryResultsAmazonCloudWatchOperationsApiRequest = {
    /** The name of the monitor to return data for. */
    monitorName: string;
    /**
     * The ID of the query that you want to return data results for. A QueryId is an
     * internally-generated identifier for a specific query.
     */
    queryId: string;
    /** The token for the next set of results. You receive this token from a previous call. */
    nextToken?: string;
    /** The number of query results that you want to return with this call. */
    maxResults?: number;
  };

  export class GetQueryResultsAmazonCloudWatchOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryResultsAmazonCloudWatchOperationsApiError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetQueryStatusRequest = {
    /** The name of the monitor. */
    monitorName: string;
    /**
     * The ID of the query that you want to return the status for. A QueryId is an
     * internally-generated dentifier for a specific query.
     */
    queryId: string;
  };

  export class GetQueryStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryStatusError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetScheduledQueryHistoryRequestParams = {
    xAmzTarget: XAmzTargetGetScheduledQueryHistory;
  };

  export class GetScheduledQueryHistoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetScheduledQueryHistoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetServiceRequest = {
    /**
     * The start of the time period to retrieve information about. When used in a raw HTTP Query
     * API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested
     * start time will be rounded to the nearest hour.
     */
    startTime: string;
    /**
     * The end of the time period to retrieve information about. When used in a raw HTTP Query API,
     * it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start
     * time will be rounded to the nearest hour.
     */
    endTime: string;
    body?: ServiceRequest;
  };

  export class GetServiceError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetSinkRequestParams = {
    body?: GetSinkRequest;
  };

  export class GetSinkError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSinkError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetSinkPolicyRequestParams = {
    body?: GetSinkPolicyRequest;
  };

  export class GetSinkPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSinkPolicyError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetStorageTierPolicyRequest = {
    xAmzTarget: XAmzTargetGetStorageTierPolicy;
  };

  export class GetStorageTierPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetStorageTierPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAggregateLogGroupSummariesRequestParams = {
    xAmzTarget: XAmzTargetListAggregateLogGroupSummaries;
  };

  export class ListAggregateLogGroupSummariesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAggregateLogGroupSummariesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAnomaliesRequestParams = {
    xAmzTarget: XAmzTargetListAnomalies;
  };

  export class ListAnomaliesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAnomaliesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAppMonitors2Request = {
    /**
     * The maximum number of results to return in one operation. The default is 50. The maximum that
     * you can specify is 100.
     */
    maxResults?: number;
    /** Use the token returned by the previous operation to request the next page of results. */
    nextToken?: string;
  };

  export class ListAppMonitors2Error extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAppMonitors2Error> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type ListAssociatedGroups2Request = {
    /** The ARN of the canary that you want to view groups for. */
    resourceArn: string;
    body?: ResourceGroupsRequest;
  };

  export class ListAssociatedGroups2Error extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssociatedGroups2Error> = [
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

  export type ListAttachedLinksRequestParams = {
    body?: ListAttachedLinksRequest;
  };

  export class ListAttachedLinksError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachedLinksError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListAuditFindingsRequest = {
    /**
     * The start of the time period to retrieve audit findings for. When used in a raw HTTP Query
     * API, it is formatted as epoch time in seconds. For example, 1698778057
     */
    startTime: string;
    /**
     * The end of the time period to retrieve audit findings for. When used in a raw HTTP Query API,
     * it is formatted as epoch time in seconds. For example, 1698778057
     */
    endTime: string;
    body?: AuditFindingsRequest;
  };

  export class ListAuditFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAuditFindingsError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListConfigurationHistoryRequestParams = {
    xAmzTarget: XAmzTargetListConfigurationHistory;
  };

  export class ListConfigurationHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConfigurationHistoryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListEntityEventsRequest = {
    /**
     * The maximum number of change events to return in one operation. If you omit this parameter,
     * the default of 50 is used.
     */
    maxResults?: number;
    /**
     * Include this value, if it was returned by the previous operation, to get the next set of
     * change events.
     */
    nextToken?: string;
    body?: EventsRequest;
  };

  export class ListEntityEventsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntityEventsError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListGroupResourcesRequest = {
    /**
     * Specifies the group to return information for. You can specify the group name, the ARN, or
     * the group ID as the GroupIdentifier.
     */
    groupIdentifier: string;
    body?: GroupResourcesRequest;
  };

  export class ListGroupResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupResourcesError> = [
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

  export type ListGroupingAttributeDefinitionsRequest = {
    /**
     * Include this value, if it was returned by the previous operation, to get the next set of
     * grouping attribute definitions.
     */
    nextToken?: string;
    /**
     * The Amazon Web Services account ID to retrieve grouping attribute definitions for. Use this
     * when accessing grouping configurations from a different account in cross-account monitoring
     * scenarios.
     */
    awsAccountId?: string;
    /**
     * If you are using this operation in a monitoring account, specify true to include grouping
     * attributes from source accounts in the returned data.
     */
    includeLinkedAccounts?: boolean;
  };

  export class ListGroupingAttributeDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsAccessDeniedException", ApplicationSignalsAccessDeniedException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupingAttributeDefinitionsError> = [
      {
        on: 403,
        kind: "applicationSignalsAccessDeniedException",
        decode: { kind: "json", schema: applicationSignalsAccessDeniedExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListGroups2Request = {
    body?: GroupsRequest;
  };

  export class ListGroups2Error extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroups2Error> = [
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

  export type ListHealthEventsRequest = {
    /** The name of the monitor. */
    monitorName: string;
    /** The time when a health event started. */
    startTime?: string;
    /**
     * The time when a health event ended. If the health event is still ongoing, then the end time
     * is not set.
     */
    endTime?: string;
    /** The token for the next set of results. You receive this token from a previous call. */
    nextToken?: string;
    /** The number of health event objects that you want to return with this call. */
    maxResults?: number;
    /** The status of a health event. */
    eventStatus?: string;
    /**
     * The account ID for an account that you've set up cross-account sharing for in Amazon
     * CloudWatch Internet Monitor. You configure cross-account sharing by using Amazon CloudWatch
     * Observability Access Manager. For more information, see Internet Monitor cross-account
     * observability in the Amazon CloudWatch Internet Monitor User Guide.
     */
    linkedAccountId?: string;
  };

  export class ListHealthEventsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHealthEventsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListInstrumentationConfigurationsRequestParams = {
    body?: ListInstrumentationConfigurationsRequest;
  };

  export class ListInstrumentationConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstrumentationConfigurationsError> = [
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

  export type ListInternetEventsRequest = {
    /** The token for the next set of results. You receive this token from a previous call. */
    nextToken?: string;
    /** The number of query results that you want to return with this call. */
    internetEventMaxResults?: number;
    /** The start time of the time window that you want to get a list of internet events for. */
    startTime?: string;
    /** The end time of the time window that you want to get a list of internet events for. */
    endTime?: string;
    /** The status of an internet event. */
    eventStatus?: string;
    /** The type of network impairment. */
    eventType?: string;
  };

  export class ListInternetEventsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInternetEventsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListLinksRequestParams = {
    body?: ListLinksRequest;
  };

  export class ListLinksError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLinksError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListLogPatternSetsRequestParams = {
    xAmzTarget: XAmzTargetListLogPatternSets;
  };

  export class ListLogPatternSetsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLogPatternSetsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListServiceDependenciesRequest = {
    /**
     * The start of the time period to retrieve information about. When used in a raw HTTP Query
     * API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested
     * start time will be rounded to the nearest hour.
     */
    startTime: string;
    /**
     * The end of the time period to retrieve information about. When used in a raw HTTP Query API,
     * it is formatted as be epoch time in seconds. For example: 1698778057 Your requested end time
     * will be rounded to the nearest hour.
     */
    endTime: string;
    /**
     * The maximum number of results to return in one operation. If you omit this parameter, the
     * default of 50 is used.
     */
    maxResults?: number;
    /**
     * Include this value, if it was returned by the previous operation, to get the next set of
     * service dependencies.
     */
    nextToken?: string;
    body?: ServiceDependenciesRequest;
  };

  export class ListServiceDependenciesError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServiceDependenciesError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListServiceDependentsRequest = {
    /**
     * The start of the time period to retrieve information about. When used in a raw HTTP Query
     * API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested
     * start time will be rounded to the nearest hour.
     */
    startTime: string;
    /**
     * The end of the time period to retrieve information about. When used in a raw HTTP Query API,
     * it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start
     * time will be rounded to the nearest hour.
     */
    endTime: string;
    /**
     * The maximum number of results to return in one operation. If you omit this parameter, the
     * default of 50 is used.
     */
    maxResults?: number;
    /**
     * Include this value, if it was returned by the previous operation, to get the next set of
     * service dependents.
     */
    nextToken?: string;
    body?: ServiceDependentsRequest;
  };

  export class ListServiceDependentsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServiceDependentsError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListServiceLevelObjectiveExclusionWindowsRequest = {
    /** The ID of the SLO to list exclusion windows for. */
    id: string;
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
  };

  export class ListServiceLevelObjectiveExclusionWindowsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsResourceNotFoundException", ApplicationSignalsResourceNotFoundException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServiceLevelObjectiveExclusionWindowsError> = [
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

  export type ListServiceLevelObjectivesRequest = {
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

  export class ListServiceLevelObjectivesError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServiceLevelObjectivesError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListServiceOperationsRequest = {
    /**
     * The start of the time period to retrieve information about. When used in a raw HTTP Query
     * API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested
     * start time will be rounded to the nearest hour.
     */
    startTime: string;
    /**
     * The end of the time period to retrieve information about. When used in a raw HTTP Query API,
     * it is formatted as be epoch time in seconds. For example: 1698778057 Your requested end time
     * will be rounded to the nearest hour.
     */
    endTime: string;
    /**
     * The maximum number of results to return in one operation. If you omit this parameter, the
     * default of 50 is used.
     */
    maxResults?: number;
    /**
     * Include this value, if it was returned by the previous operation, to get the next set of
     * service operations.
     */
    nextToken?: string;
    body?: ServiceOperationsRequest;
  };

  export class ListServiceOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServiceOperationsError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListServiceStatesRequest = {
    body?: ServiceStatesRequest;
  };

  export class ListServiceStatesError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServiceStatesError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListServicesRequest = {
    /**
     * The start of the time period to retrieve information about. When used in a raw HTTP Query
     * API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested
     * start time will be rounded to the nearest hour.
     */
    startTime: string;
    /**
     * The end of the time period to retrieve information about. When used in a raw HTTP Query API,
     * it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start
     * time will be rounded to the nearest hour.
     */
    endTime: string;
    /**
     * The maximum number of results to return in one operation. If you omit this parameter, the
     * default of 50 is used.
     */
    maxResults?: number;
    /**
     * Include this value, if it was returned by the previous operation, to get the next set of
     * services.
     */
    nextToken?: string;
    /**
     * If you are using this operation in a monitoring account, specify true to include services
     * from source accounts in the returned data.
     */
    includeLinkedAccounts?: boolean;
    /** Amazon Web Services Account ID. */
    awsAccountId?: string;
  };

  export class ListServicesError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServicesError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSinksRequestParams = {
    body?: ListSinksRequest;
  };

  export class ListSinksError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSinksError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListTagsLogGroupRequestParams = {
    xAmzTarget: XAmzTargetListTagsLogGroup;
  };

  export class ListTagsLogGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsLogGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutBearerTokenAuthenticationRequestParams = {
    xAmzTarget: XAmzTargetPutBearerTokenAuthentication;
  };

  export class PutBearerTokenAuthenticationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutBearerTokenAuthenticationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutDestinationPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutDestinationPolicy;
  };

  export class PutDestinationPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutDestinationPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutGroupingConfigurationRequest = {
    body?: GroupingConfigurationRequest;
  };

  export class PutGroupingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsAccessDeniedException", ApplicationSignalsAccessDeniedException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutGroupingConfigurationError> = [
      {
        on: 403,
        kind: "applicationSignalsAccessDeniedException",
        decode: { kind: "json", schema: applicationSignalsAccessDeniedExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutLogEventsRequestParams = {
    xAmzTarget: XAmzTargetPutLogEvents;
  };

  export class PutLogEventsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutLogEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutLogGroupDeletionProtectionRequestParams = {
    xAmzTarget: XAmzTargetPutLogGroupDeletionProtection;
  };

  export class PutLogGroupDeletionProtectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutLogGroupDeletionProtectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutRetentionPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutRetentionPolicy;
  };

  export class PutRetentionPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRetentionPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutRumEvents2Request = {
    /** The ID of the app monitor that is sending this data. */
    id: string;
    body?: AppmonitorsRequest;
  };

  export class PutRumEvents2Error extends ApiError {
    declare readonly payload:
      | Declared<"rumAccessDeniedException", RumAccessDeniedException>
      | Declared<"rumInternalServerException", RumInternalServerException>
      | Declared<"rumResourceNotFoundException", RumResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"rumValidationException", RumValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRumEvents2Error> = [
      {
        on: 403,
        kind: "rumAccessDeniedException",
        decode: { kind: "json", schema: rumAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "rumInternalServerException",
        decode: { kind: "json", schema: rumInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "rumResourceNotFoundException",
        decode: { kind: "json", schema: rumResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "rumValidationException",
        decode: { kind: "json", schema: rumValidationExceptionSchema },
      },
    ];
  }

  export type PutSinkPolicyRequestParams = {
    body?: PutSinkPolicyRequest;
  };

  export class PutSinkPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutSinkPolicyError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type PutStorageTierPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutStorageTierPolicy;
  };

  export class PutStorageTierPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutStorageTierPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ReportInstrumentationConfigurationStatusRequestParams = {
    body?: ReportInstrumentationConfigurationStatusRequest;
  };

  export class ReportInstrumentationConfigurationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReportInstrumentationConfigurationStatusError> = [
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartCanaryRequest = {
    /** The name of the canary that you want to run. To find canary names, use DescribeCanaries. */
    name: string;
  };

  export class StartCanaryError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartCanaryError> = [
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

  export type StartCanaryDryRunRequest = {
    /**
     * The name of the canary that you want to dry run. To find canary names, use DescribeCanaries.
     */
    name: string;
    body?: CanaryDryRunStartRequest;
  };

  export class StartCanaryDryRunError extends ApiError {
    declare readonly payload:
      | Declared<"syntheticsAccessDeniedException", SyntheticsAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartCanaryDryRunError> = [
      {
        on: 403,
        kind: "syntheticsAccessDeniedException",
        decode: { kind: "json", schema: syntheticsAccessDeniedExceptionSchema },
      },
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

  export class StartDiscoveryError extends ApiError {
    declare readonly payload:
      | Declared<"applicationSignalsAccessDeniedException", ApplicationSignalsAccessDeniedException>
      | Declared<"applicationSignalsThrottlingException", ApplicationSignalsThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDiscoveryError> = [
      {
        on: 403,
        kind: "applicationSignalsAccessDeniedException",
        decode: { kind: "json", schema: applicationSignalsAccessDeniedExceptionSchema },
      },
      {
        on: 429,
        kind: "applicationSignalsThrottlingException",
        decode: { kind: "json", schema: applicationSignalsThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartLiveTailRequestParams = {
    xAmzTarget: XAmzTargetStartLiveTail;
  };

  export class StartLiveTailError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartLiveTailError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartQueryRequestParams = {
    xAmzTarget: XAmzTargetStartQuery;
  };

  export class StartQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartQueryAmazonCloudWatchOperationsApiRequest = {
    /** The name of the monitor to query. */
    monitorName: string;
    body?: V20210603MonitorsQueriesRequest;
  };

  export class StartQueryAmazonCloudWatchOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartQueryAmazonCloudWatchOperationsApiError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StopCanaryRequest = {
    /**
     * The name of the canary that you want to stop. To find the names of your canaries, use
     * ListCanaries.
     */
    name: string;
  };

  export class StopCanaryError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"syntheticsInternalServerException", SyntheticsInternalServerException>
      | Declared<"syntheticsResourceNotFoundException", SyntheticsResourceNotFoundException>
      | Declared<"syntheticsValidationException", SyntheticsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopCanaryError> = [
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

  export type StopQueryRequestParams = {
    xAmzTarget: XAmzTargetStopQuery;
  };

  export class StopQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StopQueryAmazonCloudWatchOperationsApiRequest = {
    /** The name of the monitor. */
    monitorName: string;
    /**
     * The ID of the query that you want to stop. A QueryId is an internally-generated identifier
     * for a specific query.
     */
    queryId: string;
  };

  export class StopQueryAmazonCloudWatchOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"internetmonitorThrottlingException", InternetmonitorThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopQueryAmazonCloudWatchOperationsApiError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "internetmonitorThrottlingException",
        decode: { kind: "json", schema: internetmonitorThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateAnomalyRequestParams = {
    xAmzTarget: XAmzTargetUpdateAnomaly;
  };

  export class UpdateAnomalyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnomalyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateComponentConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateComponentConfiguration;
  };

  export class UpdateComponentConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateComponentConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDeliveryConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateDeliveryConfiguration;
  };

  export class UpdateDeliveryConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDeliveryConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLinkRequestParams = {
    body?: UpdateLinkRequest;
  };

  export class UpdateLinkError extends ApiError {
    declare readonly payload:
      | Declared<"oamInternalServiceFault", OamInternalServiceFault>
      | Declared<"oamInvalidParameterException", OamInvalidParameterException>
      | Declared<"oamResourceNotFoundException", OamResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLinkError> = [
      {
        on: 500,
        kind: "oamInternalServiceFault",
        decode: { kind: "json", schema: oamInternalServiceFaultSchema },
      },
      {
        on: 400,
        kind: "oamInvalidParameterException",
        decode: { kind: "json", schema: oamInvalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "oamResourceNotFoundException",
        decode: { kind: "json", schema: oamResourceNotFoundExceptionSchema },
      },
    ];
  }
}
