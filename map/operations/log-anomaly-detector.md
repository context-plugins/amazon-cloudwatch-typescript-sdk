<!-- Generated file — do not edit; regenerated with the SDK. -->

# LogAnomalyDetector — operations

Accessor: `client.logAnomalyDetector` · Source: `src/resources/log-anomaly-detector.ts` · 5 operations · Request and error types: namespace `LogAnomalyDetector`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLogAnomalyDetector

- **Signature**: `createLogAnomalyDetector(request: LogAnomalyDetector.CreateLogAnomalyDetectorRequestParams, options?: RequestOptions): ApiPromise<undefined, LogAnomalyDetector.CreateLogAnomalyDetectorError>`
- **Wire**: `POST /#CreateLogAnomalyDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogAnomalyDetector.CreateLogAnomalyDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogAnomalyDetector.CreateLogAnomalyDetectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi` | `xAmzTargetAmazonCloudWatchLogAnomalyDetectorApiSchema` | `src/models/xamz-target-amazon-cloud-watch-log-anomaly-detector-api.ts` |

### deleteLogAnomalyDetector

- **Signature**: `deleteLogAnomalyDetector(request: LogAnomalyDetector.DeleteLogAnomalyDetectorRequestParams, options?: RequestOptions): ApiPromise<undefined, LogAnomalyDetector.DeleteLogAnomalyDetectorError>`
- **Wire**: `POST /#DeleteLogAnomalyDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogAnomalyDetector.DeleteLogAnomalyDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogAnomalyDetector.DeleteLogAnomalyDetectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLogAnomalyDetector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLogAnomalyDetector` | `xAmzTargetDeleteLogAnomalyDetectorSchema` | `src/models/xamz-target-delete-log-anomaly-detector.ts` |

### getLogAnomalyDetector

- **Signature**: `getLogAnomalyDetector(request: LogAnomalyDetector.GetLogAnomalyDetectorRequestParams, options?: RequestOptions): ApiPromise<undefined, LogAnomalyDetector.GetLogAnomalyDetectorError>`
- **Wire**: `POST /#GetLogAnomalyDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogAnomalyDetector.GetLogAnomalyDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogAnomalyDetector.GetLogAnomalyDetectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLogAnomalyDetector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLogAnomalyDetector` | `xAmzTargetGetLogAnomalyDetectorSchema` | `src/models/xamz-target-get-log-anomaly-detector.ts` |

### listLogAnomalyDetectors

- **Signature**: `listLogAnomalyDetectors(request: LogAnomalyDetector.ListLogAnomalyDetectorsRequestParams, options?: RequestOptions): ApiPromise<undefined, LogAnomalyDetector.ListLogAnomalyDetectorsError>`
- **Wire**: `POST /#ListLogAnomalyDetectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogAnomalyDetector.ListLogAnomalyDetectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogAnomalyDetector.ListLogAnomalyDetectorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLogAnomalyDetectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLogAnomalyDetectors` | `xAmzTargetListLogAnomalyDetectorsSchema` | `src/models/xamz-target-list-log-anomaly-detectors.ts` |

### updateLogAnomalyDetector

- **Signature**: `updateLogAnomalyDetector(request: LogAnomalyDetector.UpdateLogAnomalyDetectorRequestParams, options?: RequestOptions): ApiPromise<undefined, LogAnomalyDetector.UpdateLogAnomalyDetectorError>`
- **Wire**: `POST /#UpdateLogAnomalyDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LogAnomalyDetector.UpdateLogAnomalyDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogAnomalyDetector.UpdateLogAnomalyDetectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLogAnomalyDetector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLogAnomalyDetector` | `xAmzTargetUpdateLogAnomalyDetectorSchema` | `src/models/xamz-target-update-log-anomaly-detector.ts` |

