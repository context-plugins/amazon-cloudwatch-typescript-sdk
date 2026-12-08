<!-- Generated file — do not edit; regenerated with the SDK. -->

# LogGroupApi — operations

Accessor: `client.logGroupApi` · Source: `src/resources/log-group-api.ts` · 7 operations · Request and error types: namespace `LogGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLogGroup

- **Signature**: `createLogGroup(request: LogGroupApi.CreateLogGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, LogGroupApi.CreateLogGroupError>`
- **Wire**: `POST /#CreateLogGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogGroupApi.CreateLogGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogGroupApi.CreateLogGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchLogGroupApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchLogGroupApi` | `xAmzTargetAmazonCloudWatchLogGroupApiSchema` | `src/models/xamz-target-amazon-cloud-watch-log-group-api.ts` |

### deleteLogGroup

- **Signature**: `deleteLogGroup(request: LogGroupApi.DeleteLogGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, LogGroupApi.DeleteLogGroupError>`
- **Wire**: `POST /#DeleteLogGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogGroupApi.DeleteLogGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogGroupApi.DeleteLogGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLogGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLogGroup` | `xAmzTargetDeleteLogGroupSchema` | `src/models/xamz-target-delete-log-group.ts` |

### describeLogGroups

- **Signature**: `describeLogGroups(request: LogGroupApi.DescribeLogGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, LogGroupApi.DescribeLogGroupsError>`
- **Wire**: `POST /#DescribeLogGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogGroupApi.DescribeLogGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogGroupApi.DescribeLogGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLogGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLogGroups` | `xAmzTargetDescribeLogGroupsSchema` | `src/models/xamz-target-describe-log-groups.ts` |

### listLogGroups

- **Signature**: `listLogGroups(request: LogGroupApi.ListLogGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, LogGroupApi.ListLogGroupsError>`
- **Wire**: `POST /#ListLogGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogGroupApi.ListLogGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogGroupApi.ListLogGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLogGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLogGroups` | `xAmzTargetListLogGroupsSchema` | `src/models/xamz-target-list-log-groups.ts` |

### listLogGroupsForQuery

- **Signature**: `listLogGroupsForQuery(request: LogGroupApi.ListLogGroupsForQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, LogGroupApi.ListLogGroupsForQueryError>`
- **Wire**: `POST /#ListLogGroupsForQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogGroupApi.ListLogGroupsForQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogGroupApi.ListLogGroupsForQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLogGroupsForQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLogGroupsForQuery` | `xAmzTargetListLogGroupsForQuerySchema` | `src/models/xamz-target-list-log-groups-for-query.ts` |

### tagLogGroup

- **Signature**: `tagLogGroup(request: LogGroupApi.TagLogGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, LogGroupApi.TagLogGroupError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#TagLogGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogGroupApi.TagLogGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogGroupApi.TagLogGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagLogGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagLogGroup` | `xAmzTargetTagLogGroupSchema` | `src/models/xamz-target-tag-log-group.ts` |

### untagLogGroup

- **Signature**: `untagLogGroup(request: LogGroupApi.UntagLogGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, LogGroupApi.UntagLogGroupError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#UntagLogGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogGroupApi.UntagLogGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogGroupApi.UntagLogGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagLogGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagLogGroup` | `xAmzTargetUntagLogGroupSchema` | `src/models/xamz-target-untag-log-group.ts` |

