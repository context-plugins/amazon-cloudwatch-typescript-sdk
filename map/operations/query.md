<!-- Generated file — do not edit; regenerated with the SDK. -->

# Query — operations

Accessor: `client.query` · Source: `src/resources/query.ts` · 5 operations · Request and error types: namespace `Query`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeQueries

- **Signature**: `describeQueries(request: Query.DescribeQueriesRequestParams, options?: RequestOptions): ApiPromise<undefined, Query.DescribeQueriesError>`
- **Wire**: `POST /#DescribeQueries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Query.DescribeQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Query.DescribeQueriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchQueryApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchQueryApi` | `xAmzTargetAmazonCloudWatchQueryApiSchema` | `src/models/xamz-target-amazon-cloud-watch-query-api.ts` |

### startQuery2

- **Signature**: `startQuery2(request: Query.StartQuery2Request, options?: RequestOptions): ApiPromise<undefined, Query.StartQuery2Error>`
- **Wire**: `POST /#StartQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Query.StartQuery2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Query.StartQuery2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartQuery` | `xAmzTargetStartQuerySchema` | `src/models/xamz-target-start-query.ts` |

### startQueryAmazonCloudWatchQueryApi

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startQueryAmazonCloudWatchQueryApi(request: Query.StartQueryAmazonCloudWatchQueryApiRequest, options?: RequestOptions): ApiPromise<StartQueryOutput, Query.StartQueryAmazonCloudWatchQueryApiError>`
- **Wire**: `POST /v20210603/Monitors/{MonitorName}/Queries`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartQueryOutput`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Query.StartQueryAmazonCloudWatchQueryApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Query.StartQueryAmazonCloudWatchQueryApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `body` | `body` | — | `V20210603MonitorsQueriesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V20210603MonitorsQueriesRequest` | `v20210603MonitorsQueriesRequestSchema` | `src/models/v20210603-monitors-queries-request.ts` |
| `StartQueryOutput` | `startQueryOutputSchema` | `src/models/start-query-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopQuery2

- **Signature**: `stopQuery2(request: Query.StopQuery2Request, options?: RequestOptions): ApiPromise<undefined, Query.StopQuery2Error>`
- **Wire**: `POST /#StopQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Query.StopQuery2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Query.StopQuery2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopQuery` | `xAmzTargetStopQuerySchema` | `src/models/xamz-target-stop-query.ts` |

### stopQueryAmazonCloudWatchQueryApi

- **Server**: `defaultAmazonCloudWatchMonitorsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopQueryAmazonCloudWatchQueryApi(request: Query.StopQueryAmazonCloudWatchQueryApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Query.StopQueryAmazonCloudWatchQueryApiError>`
- **Wire**: `DELETE /v20210603/Monitors/{MonitorName}/Queries/{QueryId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Query.StopQueryAmazonCloudWatchQueryApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"internetmonitorThrottlingException"` [429] `InternetmonitorThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Query.StopQueryAmazonCloudWatchQueryApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `monitorName` | `path` | `MonitorName` | `string` | yes |
| `queryId` | `path` | `QueryId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `InternetmonitorThrottlingException` | `internetmonitorThrottlingExceptionSchema` | `src/models/internetmonitor-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

