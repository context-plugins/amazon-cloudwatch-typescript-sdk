<!-- Generated file — do not edit; regenerated with the SDK. -->

# AppmonitorApi — operations

Accessor: `client.appmonitorApi` · Source: `src/resources/appmonitor-api.ts` · 6 operations · Request and error types: namespace `AppmonitorApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAppMonitor

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAppMonitor(request?: AppmonitorApi.CreateAppMonitorRequest, options?: RequestOptions): ApiPromise<CreateAppMonitorResponse, AppmonitorApi.CreateAppMonitorError>`
- **Wire**: `POST /appmonitor`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAppMonitorResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AppmonitorApi.CreateAppMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"rumServiceQuotaExceededException"` [402] `RumServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppmonitorApi.CreateAppMonitorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AppmonitorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppmonitorRequest` | `appmonitorRequestSchema` | `src/models/appmonitor-request.ts` |
| `CreateAppMonitorResponse` | `createAppMonitorResponseSchema` | `src/models/create-app-monitor-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `RumServiceQuotaExceededException` | `rumServiceQuotaExceededExceptionSchema` | `src/models/rum-service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### deleteAppMonitor

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAppMonitor(request: AppmonitorApi.DeleteAppMonitorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AppmonitorApi.DeleteAppMonitorError>`
- **Wire**: `DELETE /appmonitor/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AppmonitorApi.DeleteAppMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppmonitorApi.DeleteAppMonitorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### getAppMonitor

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAppMonitor(request: AppmonitorApi.GetAppMonitorRequest, options?: RequestOptions): ApiPromise<GetAppMonitorResponse, AppmonitorApi.GetAppMonitorError>`
- **Wire**: `GET /appmonitor/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAppMonitorResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AppmonitorApi.GetAppMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppmonitorApi.GetAppMonitorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAppMonitorResponse` | `getAppMonitorResponseSchema` | `src/models/get-app-monitor-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### listAppMonitors

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAppMonitors(request?: AppmonitorApi.ListAppMonitorsRequest, options?: RequestOptions): ApiPromise<ListAppMonitorsResponse, AppmonitorApi.ListAppMonitorsError>`
- **Wire**: `POST /appmonitors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAppMonitorsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AppmonitorApi.ListAppMonitorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppmonitorApi.ListAppMonitorsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAppMonitorsResponse` | `listAppMonitorsResponseSchema` | `src/models/list-app-monitors-response.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### putRumEvents

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putRumEvents(request: AppmonitorApi.PutRumEventsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AppmonitorApi.PutRumEventsError>`
- **Wire**: `POST /appmonitors/{Id}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AppmonitorApi.PutRumEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppmonitorApi.PutRumEventsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | `Id` | `string` | yes |
| `body` | `body` | — | `AppmonitorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppmonitorsRequest` | `appmonitorsRequestSchema` | `src/models/appmonitors-request.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

### updateAppMonitor

- **Server**: `defaultAmazonCloudWatchAppmonitorApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAppMonitor(request: AppmonitorApi.UpdateAppMonitorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AppmonitorApi.UpdateAppMonitorError>`
- **Wire**: `PATCH /appmonitor/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AppmonitorApi.UpdateAppMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rumAccessDeniedException"` [403] `RumAccessDeniedException` · `"rumConflictException"` [409] `RumConflictException` · `"rumInternalServerException"` [500] `RumInternalServerException` · `"rumResourceNotFoundException"` [404] `RumResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"rumValidationException"` [400] `RumValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AppmonitorApi.UpdateAppMonitorRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `AppmonitorRequestUpdateAppMonitor` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppmonitorRequestUpdateAppMonitor` | `appmonitorRequestUpdateAppMonitorSchema` | `src/models/appmonitor-request-update-app-monitor.ts` |
| `RumAccessDeniedException` | `rumAccessDeniedExceptionSchema` | `src/models/rum-access-denied-exception.ts` |
| `RumConflictException` | `rumConflictExceptionSchema` | `src/models/rum-conflict-exception.ts` |
| `RumInternalServerException` | `rumInternalServerExceptionSchema` | `src/models/rum-internal-server-exception.ts` |
| `RumResourceNotFoundException` | `rumResourceNotFoundExceptionSchema` | `src/models/rum-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `RumValidationException` | `rumValidationExceptionSchema` | `src/models/rum-validation-exception.ts` |

