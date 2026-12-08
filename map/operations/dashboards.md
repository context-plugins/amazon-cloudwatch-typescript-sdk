<!-- Generated file — do not edit; regenerated with the SDK. -->

# Dashboards — operations

Accessor: `client.dashboards` · Source: `src/resources/dashboards.ts` · 4 operations · Request and error types: namespace `Dashboards`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDashboards

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDashboards(request: Dashboards.DeleteDashboardsRequest, options?: RequestOptions): ApiPromise<undefined, Dashboards.DeleteDashboardsError>`
- **Wire**: `POST /#DeleteDashboards`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Dashboards.DeleteDashboardsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.DeleteDashboardsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchDashboardsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchDashboardsApi` | `xAmzTargetAmazonCloudWatchDashboardsApiSchema` | `src/models/xamz-target-amazon-cloud-watch-dashboards-api.ts` |

### getDashboard

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDashboard(request: Dashboards.GetDashboardRequest, options?: RequestOptions): ApiPromise<undefined, Dashboards.GetDashboardError>`
- **Wire**: `POST /#GetDashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Dashboards.GetDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.GetDashboardRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDashboard` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDashboard` | `xAmzTargetGetDashboardSchema` | `src/models/xamz-target-get-dashboard.ts` |

### listDashboards

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDashboards(request: Dashboards.ListDashboardsRequest, options?: RequestOptions): ApiPromise<undefined, Dashboards.ListDashboardsError>`
- **Wire**: `POST /#ListDashboards`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Dashboards.ListDashboardsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.ListDashboardsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDashboards` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDashboards` | `xAmzTargetListDashboardsSchema` | `src/models/xamz-target-list-dashboards.ts` |

### putDashboard

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putDashboard(request: Dashboards.PutDashboardRequest, options?: RequestOptions): ApiPromise<undefined, Dashboards.PutDashboardError>`
- **Wire**: `POST /#PutDashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Dashboards.PutDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.PutDashboardRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDashboard` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDashboard` | `xAmzTargetPutDashboardSchema` | `src/models/xamz-target-put-dashboard.ts` |

