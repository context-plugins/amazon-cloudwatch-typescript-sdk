<!-- Generated file — do not edit; regenerated with the SDK. -->

# LogStreamApi — operations

Accessor: `client.logStreamApi` · Source: `src/resources/log-stream-api.ts` · 3 operations · Request and error types: namespace `LogStreamApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLogStream

- **Signature**: `createLogStream(request: LogStreamApi.CreateLogStreamRequestParams, options?: RequestOptions): ApiPromise<undefined, LogStreamApi.CreateLogStreamError>`
- **Wire**: `POST /#CreateLogStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogStreamApi.CreateLogStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.CreateLogStreamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchLogStreamApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchLogStreamApi` | `xAmzTargetAmazonCloudWatchLogStreamApiSchema` | `src/models/xamz-target-amazon-cloud-watch-log-stream-api.ts` |

### deleteLogStream

- **Signature**: `deleteLogStream(request: LogStreamApi.DeleteLogStreamRequestParams, options?: RequestOptions): ApiPromise<undefined, LogStreamApi.DeleteLogStreamError>`
- **Wire**: `POST /#DeleteLogStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogStreamApi.DeleteLogStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.DeleteLogStreamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLogStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLogStream` | `xAmzTargetDeleteLogStreamSchema` | `src/models/xamz-target-delete-log-stream.ts` |

### describeLogStreams

- **Signature**: `describeLogStreams(request: LogStreamApi.DescribeLogStreamsRequestParams, options?: RequestOptions): ApiPromise<undefined, LogStreamApi.DescribeLogStreamsError>`
- **Wire**: `POST /#DescribeLogStreams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogStreamApi.DescribeLogStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogStreamApi.DescribeLogStreamsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLogStreams` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLogStreams` | `xAmzTargetDescribeLogStreamsSchema` | `src/models/xamz-target-describe-log-streams.ts` |

