<!-- Generated file — do not edit; regenerated with the SDK. -->

# ImportTask — operations

Accessor: `client.importTask` · Source: `src/resources/import-task.ts` · 3 operations · Request and error types: namespace `ImportTask`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelImportTask

- **Signature**: `cancelImportTask(request: ImportTask.CancelImportTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ImportTask.CancelImportTaskError>`
- **Wire**: `POST /#CancelImportTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ImportTask.CancelImportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ImportTask.CancelImportTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchImportTaskApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchImportTaskApi` | `xAmzTargetAmazonCloudWatchImportTaskApiSchema` | `src/models/xamz-target-amazon-cloud-watch-import-task-api.ts` |

### createImportTask

- **Signature**: `createImportTask(request: ImportTask.CreateImportTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, ImportTask.CreateImportTaskError>`
- **Wire**: `POST /#CreateImportTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ImportTask.CreateImportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ImportTask.CreateImportTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateImportTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateImportTask` | `xAmzTargetCreateImportTaskSchema` | `src/models/xamz-target-create-import-task.ts` |

### describeImportTasks

- **Signature**: `describeImportTasks(request: ImportTask.DescribeImportTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, ImportTask.DescribeImportTasksError>`
- **Wire**: `POST /#DescribeImportTasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ImportTask.DescribeImportTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ImportTask.DescribeImportTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeImportTasks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeImportTasks` | `xAmzTargetDescribeImportTasksSchema` | `src/models/xamz-target-describe-import-tasks.ts` |

