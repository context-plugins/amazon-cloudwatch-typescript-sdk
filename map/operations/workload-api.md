<!-- Generated file — do not edit; regenerated with the SDK. -->

# WorkloadApi — operations

Accessor: `client.workloadApi` · Source: `src/resources/workload-api.ts` · 5 operations · Request and error types: namespace `WorkloadApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addWorkload

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addWorkload(request: WorkloadApi.AddWorkloadRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadApi.AddWorkloadError>`
- **Wire**: `POST /#AddWorkload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `WorkloadApi.AddWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadApi.AddWorkloadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchWorkloadApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchWorkloadApi` | `xAmzTargetAmazonCloudWatchWorkloadApiSchema` | `src/models/xamz-target-amazon-cloud-watch-workload-api.ts` |

### describeWorkload

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeWorkload(request: WorkloadApi.DescribeWorkloadRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadApi.DescribeWorkloadError>`
- **Wire**: `POST /#DescribeWorkload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `WorkloadApi.DescribeWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadApi.DescribeWorkloadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeWorkload` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeWorkload` | `xAmzTargetDescribeWorkloadSchema` | `src/models/xamz-target-describe-workload.ts` |

### listWorkloads

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWorkloads(request: WorkloadApi.ListWorkloadsRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadApi.ListWorkloadsError>`
- **Wire**: `POST /#ListWorkloads`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `WorkloadApi.ListWorkloadsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadApi.ListWorkloadsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListWorkloads` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListWorkloads` | `xAmzTargetListWorkloadsSchema` | `src/models/xamz-target-list-workloads.ts` |

### removeWorkload

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeWorkload(request: WorkloadApi.RemoveWorkloadRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadApi.RemoveWorkloadError>`
- **Wire**: `POST /#RemoveWorkload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `WorkloadApi.RemoveWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadApi.RemoveWorkloadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveWorkload` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveWorkload` | `xAmzTargetRemoveWorkloadSchema` | `src/models/xamz-target-remove-workload.ts` |

### updateWorkload

- **Server**: `defaultAmazonCloudWatchApplicationApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateWorkload(request: WorkloadApi.UpdateWorkloadRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadApi.UpdateWorkloadError>`
- **Wire**: `POST /#UpdateWorkload`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `WorkloadApi.UpdateWorkloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadApi.UpdateWorkloadRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateWorkload` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateWorkload` | `xAmzTargetUpdateWorkloadSchema` | `src/models/xamz-target-update-workload.ts` |

