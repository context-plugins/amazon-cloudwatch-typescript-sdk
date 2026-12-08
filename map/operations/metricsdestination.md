<!-- Generated file — do not edit; regenerated with the SDK. -->

# Metricsdestination — operations

Accessor: `client.metricsdestination` · Source: `src/resources/metricsdestination.ts` · 3 operations · Request and error types: namespace `Metricsdestination`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRumMetricsDestination

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRumMetricsDestination(request: Metricsdestination.DeleteRumMetricsDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metricsdestination.DeleteRumMetricsDestinationError>`
- **Wire**: `DELETE /rummetrics/{AppMonitorName}/metricsdestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metricsdestination.DeleteRumMetricsDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metricsdestination.DeleteRumMetricsDestinationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `appMonitorName` | `path` | `AppMonitorName` | `string` | yes |
| `destination` | `query` | — | `string` | yes |
| `destinationArn` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### listRumMetricsDestinations

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRumMetricsDestinations(request: Metricsdestination.ListRumMetricsDestinationsRequest, options?: RequestOptions): ApiPromise<ListRumMetricsDestinationsResponse, Metricsdestination.ListRumMetricsDestinationsError>`
- **Wire**: `GET /rummetrics/{AppMonitorName}/metricsdestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRumMetricsDestinationsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metricsdestination.ListRumMetricsDestinationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metricsdestination.ListRumMetricsDestinationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `appMonitorName` | `path` | `AppMonitorName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRumMetricsDestinationsResponse` | `listRumMetricsDestinationsResponseSchema` | `src/models/list-rum-metrics-destinations-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### putRumMetricsDestination

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putRumMetricsDestination(request: Metricsdestination.PutRumMetricsDestinationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Metricsdestination.PutRumMetricsDestinationError>`
- **Wire**: `POST /rummetrics/{AppMonitorName}/metricsdestination`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Metricsdestination.PutRumMetricsDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metricsdestination.PutRumMetricsDestinationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `appMonitorName` | `path` | `AppMonitorName` | `string` | yes |
| `body` | `body` | — | `RummetricsMetricsdestinationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RummetricsMetricsdestinationRequest` | `rummetricsMetricsdestinationRequestSchema` | `src/models/rummetrics-metricsdestination-request.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

