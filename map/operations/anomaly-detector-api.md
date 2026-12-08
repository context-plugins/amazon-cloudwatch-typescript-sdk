<!-- Generated file — do not edit; regenerated with the SDK. -->

# AnomalyDetectorApi — operations

Accessor: `client.anomalyDetectorApi` · Source: `src/resources/anomaly-detector-api.ts` · 3 operations · Request and error types: namespace `AnomalyDetectorApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAnomalyDetector

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAnomalyDetector(request: AnomalyDetectorApi.DeleteAnomalyDetectorRequest, options?: RequestOptions): ApiPromise<undefined, AnomalyDetectorApi.DeleteAnomalyDetectorError>`
- **Wire**: `POST /#DeleteAnomalyDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AnomalyDetectorApi.DeleteAnomalyDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyDetectorApi.DeleteAnomalyDetectorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchAnomalyDetectorApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchAnomalyDetectorApi` | `xAmzTargetAmazonCloudWatchAnomalyDetectorApiSchema` | `src/models/xamz-target-amazon-cloud-watch-anomaly-detector-api.ts` |

### describeAnomalyDetectors

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeAnomalyDetectors(request: AnomalyDetectorApi.DescribeAnomalyDetectorsRequest, options?: RequestOptions): ApiPromise<undefined, AnomalyDetectorApi.DescribeAnomalyDetectorsError>`
- **Wire**: `POST /#DescribeAnomalyDetectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AnomalyDetectorApi.DescribeAnomalyDetectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyDetectorApi.DescribeAnomalyDetectorsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAnomalyDetectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAnomalyDetectors` | `xAmzTargetDescribeAnomalyDetectorsSchema` | `src/models/xamz-target-describe-anomaly-detectors.ts` |

### putAnomalyDetector

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putAnomalyDetector(request: AnomalyDetectorApi.PutAnomalyDetectorRequest, options?: RequestOptions): ApiPromise<undefined, AnomalyDetectorApi.PutAnomalyDetectorError>`
- **Wire**: `POST /#PutAnomalyDetector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AnomalyDetectorApi.PutAnomalyDetectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyDetectorApi.PutAnomalyDetectorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAnomalyDetector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAnomalyDetector` | `xAmzTargetPutAnomalyDetectorSchema` | `src/models/xamz-target-put-anomaly-detector.ts` |

