<!-- Generated file — do not edit; regenerated with the SDK. -->

# Monitors — operations

Accessor: `client.monitors` · Source: `src/resources/monitors.ts` · 5 operations · Request and error types: namespace `Monitors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMonitor

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createMonitor(request?: Monitors.CreateMonitorRequest, options?: RequestOptions): ApiPromise<CreateMonitorOutput, Monitors.CreateMonitorError>`
- **Wire**: `POST /v20210603/Monitors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMonitorOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Monitors.CreateMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internetmonitorConflictException"` [409] `InternetmonitorConflictException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.CreateMonitorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V20210603MonitorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V20210603MonitorsRequest` | `v20210603MonitorsRequestSchema` | `src/models/v20210603-monitors-request.ts` |
| `CreateMonitorOutput` | `createMonitorOutputSchema` | `src/models/create-monitor-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternetmonitorConflictException` | `internetmonitorConflictExceptionSchema` | `src/models/internetmonitor-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteMonitor

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteMonitor(request: Monitors.DeleteMonitorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Monitors.DeleteMonitorError>`
- **Wire**: `DELETE /v20210603/Monitors/{MonitorName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Monitors.DeleteMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.DeleteMonitorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMonitor

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMonitor(request: Monitors.GetMonitorRequest, options?: RequestOptions): ApiPromise<GetMonitorOutput, Monitors.GetMonitorError>`
- **Wire**: `GET /v20210603/Monitors/{MonitorName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMonitorOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Monitors.GetMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.GetMonitorRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `linkedAccountId` | `query` | `LinkedAccountId` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMonitorOutput` | `getMonitorOutputSchema` | `src/models/get-monitor-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMonitors

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listMonitors(request?: Monitors.ListMonitorsRequest, options?: RequestOptions): ApiPromise<ListMonitorsOutput, Monitors.ListMonitorsError>`
- **Wire**: `GET /v20210603/Monitors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMonitorsOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Monitors.ListMonitorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.ListMonitorsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `monitorStatus` | `query` | `MonitorStatus` | `string` | no |
| `includeLinkedAccounts` | `query` | `IncludeLinkedAccounts` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMonitorsOutput` | `listMonitorsOutputSchema` | `src/models/list-monitors-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateMonitor

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateMonitor(request: Monitors.UpdateMonitorRequest, options?: RequestOptions): ApiPromise<UpdateMonitorOutput, Monitors.UpdateMonitorError>`
- **Wire**: `PATCH /v20210603/Monitors/{MonitorName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMonitorOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Monitors.UpdateMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorResourceNotFoundException"` [404] `InternetmonitorResourceNotFoundException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.UpdateMonitorRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `body` | `body` | — | `V20210603MonitorsRequestUpdateMonitor` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V20210603MonitorsRequestUpdateMonitor` | `v20210603MonitorsRequestUpdateMonitorSchema` | `src/models/v20210603-monitors-request-update-monitor.ts` |
| `UpdateMonitorOutput` | `updateMonitorOutputSchema` | `src/models/update-monitor-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorResourceNotFoundException` | `internetmonitorResourceNotFoundExceptionSchema` | `src/models/internetmonitor-resource-not-found-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

