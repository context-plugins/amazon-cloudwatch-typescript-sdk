<!-- Generated file — do not edit; regenerated with the SDK. -->

# Metrics — operations

Accessor: `client.metrics` · Source: `src/resources/metrics.ts` · 8 operations · Request and error types: namespace `Metrics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCreateRumMetricDefinitions

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchCreateRumMetricDefinitions(request: Metrics.BatchCreateRumMetricDefinitionsRequest, options?: RequestOptions): ApiPromise<BatchCreateRumMetricDefinitionsResponse, Metrics.BatchCreateRumMetricDefinitionsApiError>`
- **Wire**: `POST /rummetrics/{AppMonitorName}/metrics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchCreateRumMetricDefinitionsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metrics.BatchCreateRumMetricDefinitionsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"rumServiceQuotaExceededException"` [402] `RumServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.BatchCreateRumMetricDefinitionsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `appMonitorName` | `path` | `AppMonitorName` | `string` | yes |
| `body` | `body` | — | `RummetricsMetricsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RummetricsMetricsRequest` | `rummetricsMetricsRequestSchema` | `src/models/rummetrics-metrics-request.ts` |
| `BatchCreateRumMetricDefinitionsResponse` | `batchCreateRumMetricDefinitionsResponseSchema` | `src/models/batch-create-rum-metric-definitions-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `RumServiceQuotaExceededException` | `rumServiceQuotaExceededExceptionSchema` | `src/models/rum-service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### batchDeleteRumMetricDefinitions

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDeleteRumMetricDefinitions(request: Metrics.BatchDeleteRumMetricDefinitionsRequest, options?: RequestOptions): ApiPromise<BatchDeleteRumMetricDefinitionsResponse, Metrics.BatchDeleteRumMetricDefinitionsApiError>`
- **Wire**: `DELETE /rummetrics/{AppMonitorName}/metrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteRumMetricDefinitionsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metrics.BatchDeleteRumMetricDefinitionsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.BatchDeleteRumMetricDefinitionsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `appMonitorName` | `path` | `AppMonitorName` | `string` | yes |
| `destination` | `query` | — | `string` | yes |
| `metricDefinitionIds` | `query` | — | `string[]` | yes |
| `destinationArn` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchDeleteRumMetricDefinitionsResponse` | `batchDeleteRumMetricDefinitionsResponseSchema` | `src/models/batch-delete-rum-metric-definitions-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### batchGetRumMetricDefinitions

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetRumMetricDefinitions(request: Metrics.BatchGetRumMetricDefinitionsRequest, options?: RequestOptions): ApiPromise<BatchGetRumMetricDefinitionsResponse, Metrics.BatchGetRumMetricDefinitionsError>`
- **Wire**: `GET /rummetrics/{AppMonitorName}/metrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetRumMetricDefinitionsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metrics.BatchGetRumMetricDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.BatchGetRumMetricDefinitionsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `appMonitorName` | `path` | `AppMonitorName` | `string` | yes |
| `destination` | `query` | — | `string` | yes |
| `destinationArn` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetRumMetricDefinitionsResponse` | `batchGetRumMetricDefinitionsResponseSchema` | `src/models/batch-get-rum-metric-definitions-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### getMetricData2

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMetricData2(request: Metrics.GetMetricData2Request, options?: RequestOptions): ApiPromise<undefined, Metrics.GetMetricData2Error>`
- **Wire**: `POST /#GetMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metrics.GetMetricData2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.GetMetricData2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMetricData` | `xAmzTargetGetMetricDataSchema` | `src/models/xamz-target-get-metric-data.ts` |

### getMetricStatistics2

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMetricStatistics2(request: Metrics.GetMetricStatistics2Request, options?: RequestOptions): ApiPromise<undefined, Metrics.GetMetricStatistics2Error>`
- **Wire**: `POST /#GetMetricStatistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metrics.GetMetricStatistics2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.GetMetricStatistics2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMetricStatistics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMetricStatistics` | `xAmzTargetGetMetricStatisticsSchema` | `src/models/xamz-target-get-metric-statistics.ts` |

### listMetrics

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listMetrics(request: Metrics.ListMetricsRequest, options?: RequestOptions): ApiPromise<undefined, Metrics.ListMetricsError>`
- **Wire**: `POST /#ListMetrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metrics.ListMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.ListMetricsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchMetricsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchMetricsApi` | `xAmzTargetAmazonCloudWatchMetricsApiSchema` | `src/models/xamz-target-amazon-cloud-watch-metrics-api.ts` |

### putMetricData2

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putMetricData2(request: Metrics.PutMetricData2Request, options?: RequestOptions): ApiPromise<undefined, Metrics.PutMetricData2Error>`
- **Wire**: `POST /#PutMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metrics.PutMetricData2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.PutMetricData2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutMetricData` | `xAmzTargetPutMetricDataSchema` | `src/models/xamz-target-put-metric-data.ts` |

### updateRumMetricDefinition

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRumMetricDefinition(request: Metrics.UpdateRumMetricDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metrics.UpdateRumMetricDefinitionError>`
- **Wire**: `PATCH /rummetrics/{AppMonitorName}/metrics`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metrics.UpdateRumMetricDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"rumServiceQuotaExceededException"` [402] `RumServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metrics.UpdateRumMetricDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `appMonitorName` | `path` | `AppMonitorName` | `string` | yes |
| `body` | `body` | — | `RummetricsMetricsRequestUpdateRumMetricDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RummetricsMetricsRequestUpdateRumMetricDefinition` | `rummetricsMetricsRequestUpdateRumMetricDefinitionSchema` | `src/models/rummetrics-metrics-request-update-rum-metric-definition.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `RumServiceQuotaExceededException` | `rumServiceQuotaExceededExceptionSchema` | `src/models/rum-service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

