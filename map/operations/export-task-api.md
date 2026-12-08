<!-- Generated file — do not edit; regenerated with the SDK. -->

# ExportTaskApi — operations

Accessor: `client.exportTaskApi` · Source: `src/resources/export-task-api.ts` · 3 operations · Request and error types: namespace `ExportTaskApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelExportTask

- **Signature**: `cancelExportTask(request: ExportTaskApi.CancelExportTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ExportTaskApi.CancelExportTaskError>`
- **Wire**: `POST /#CancelExportTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ExportTaskApi.CancelExportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportTaskApi.CancelExportTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchExportTaskApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchExportTaskApi` | `xAmzTargetAmazonCloudWatchExportTaskApiSchema` | `src/models/xamz-target-amazon-cloud-watch-export-task-api.ts` |

### createExportTask

- **Signature**: `createExportTask(request: ExportTaskApi.CreateExportTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ExportTaskApi.CreateExportTaskError>`
- **Wire**: `POST /#CreateExportTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ExportTaskApi.CreateExportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportTaskApi.CreateExportTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateExportTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateExportTask` | `xAmzTargetCreateExportTaskSchema` | `src/models/xamz-target-create-export-task.ts` |

### describeExportTasks

- **Signature**: `describeExportTasks(request: ExportTaskApi.DescribeExportTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ExportTaskApi.DescribeExportTasksError>`
- **Wire**: `POST /#DescribeExportTasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ExportTaskApi.DescribeExportTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportTaskApi.DescribeExportTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeExportTasks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeExportTasks` | `xAmzTargetDescribeExportTasksSchema` | `src/models/xamz-target-describe-export-tasks.ts` |

