<!-- Generated file — do not edit; regenerated with the SDK. -->

# ScheduledQuery — operations

Accessor: `client.scheduledQuery` · Source: `src/resources/scheduled-query.ts` · 5 operations · Request and error types: namespace `ScheduledQuery`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createScheduledQuery

- **Signature**: `createScheduledQuery(request: ScheduledQuery.CreateScheduledQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledQuery.CreateScheduledQueryError>`
- **Wire**: `POST /#CreateScheduledQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ScheduledQuery.CreateScheduledQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledQuery.CreateScheduledQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchScheduledQueryApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchScheduledQueryApi` | `xAmzTargetAmazonCloudWatchScheduledQueryApiSchema` | `src/models/xamz-target-amazon-cloud-watch-scheduled-query-api.ts` |

### deleteScheduledQuery

- **Signature**: `deleteScheduledQuery(request: ScheduledQuery.DeleteScheduledQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledQuery.DeleteScheduledQueryError>`
- **Wire**: `POST /#DeleteScheduledQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ScheduledQuery.DeleteScheduledQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledQuery.DeleteScheduledQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteScheduledQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteScheduledQuery` | `xAmzTargetDeleteScheduledQuerySchema` | `src/models/xamz-target-delete-scheduled-query.ts` |

### getScheduledQuery

- **Signature**: `getScheduledQuery(request: ScheduledQuery.GetScheduledQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledQuery.GetScheduledQueryError>`
- **Wire**: `POST /#GetScheduledQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ScheduledQuery.GetScheduledQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledQuery.GetScheduledQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetScheduledQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetScheduledQuery` | `xAmzTargetGetScheduledQuerySchema` | `src/models/xamz-target-get-scheduled-query.ts` |

### listScheduledQueries

- **Signature**: `listScheduledQueries(request: ScheduledQuery.ListScheduledQueriesRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledQuery.ListScheduledQueriesError>`
- **Wire**: `POST /#ListScheduledQueries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ScheduledQuery.ListScheduledQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledQuery.ListScheduledQueriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListScheduledQueries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListScheduledQueries` | `xAmzTargetListScheduledQueriesSchema` | `src/models/xamz-target-list-scheduled-queries.ts` |

### updateScheduledQuery

- **Signature**: `updateScheduledQuery(request: ScheduledQuery.UpdateScheduledQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledQuery.UpdateScheduledQueryError>`
- **Wire**: `POST /#UpdateScheduledQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ScheduledQuery.UpdateScheduledQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledQuery.UpdateScheduledQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateScheduledQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateScheduledQuery` | `xAmzTargetUpdateScheduledQuerySchema` | `src/models/xamz-target-update-scheduled-query.ts` |

