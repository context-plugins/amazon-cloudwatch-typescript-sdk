<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetricStream — operations

Accessor: `client.metricStream` · Source: `src/resources/metric-stream.ts` · 6 operations · Request and error types: namespace `MetricStream`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteMetricStream

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteMetricStream(request: MetricStream.DeleteMetricStreamRequest, options?: RequestOptions): ApiPromise<undefined, MetricStream.DeleteMetricStreamError>`
- **Wire**: `POST /#DeleteMetricStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricStream.DeleteMetricStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricStream.DeleteMetricStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchMetricStreamApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchMetricStreamApi` | `xAmzTargetAmazonCloudWatchMetricStreamApiSchema` | `src/models/xamz-target-amazon-cloud-watch-metric-stream-api.ts` |

### getMetricStream

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMetricStream(request: MetricStream.GetMetricStreamRequest, options?: RequestOptions): ApiPromise<undefined, MetricStream.GetMetricStreamError>`
- **Wire**: `POST /#GetMetricStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricStream.GetMetricStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricStream.GetMetricStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMetricStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMetricStream` | `xAmzTargetGetMetricStreamSchema` | `src/models/xamz-target-get-metric-stream.ts` |

### listMetricStreams

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listMetricStreams(request: MetricStream.ListMetricStreamsRequest, options?: RequestOptions): ApiPromise<undefined, MetricStream.ListMetricStreamsError>`
- **Wire**: `POST /#ListMetricStreams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricStream.ListMetricStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricStream.ListMetricStreamsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListMetricStreams` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListMetricStreams` | `xAmzTargetListMetricStreamsSchema` | `src/models/xamz-target-list-metric-streams.ts` |

### putMetricStream

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putMetricStream(request: MetricStream.PutMetricStreamRequest, options?: RequestOptions): ApiPromise<undefined, MetricStream.PutMetricStreamError>`
- **Wire**: `POST /#PutMetricStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricStream.PutMetricStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error429"` [429] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricStream.PutMetricStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutMetricStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutMetricStream` | `xAmzTargetPutMetricStreamSchema` | `src/models/xamz-target-put-metric-stream.ts` |

### startMetricStreams

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startMetricStreams(request: MetricStream.StartMetricStreamsRequest, options?: RequestOptions): ApiPromise<undefined, MetricStream.StartMetricStreamsError>`
- **Wire**: `POST /#StartMetricStreams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricStream.StartMetricStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricStream.StartMetricStreamsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMetricStreams` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMetricStreams` | `xAmzTargetStartMetricStreamsSchema` | `src/models/xamz-target-start-metric-streams.ts` |

### stopMetricStreams

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopMetricStreams(request: MetricStream.StopMetricStreamsRequest, options?: RequestOptions): ApiPromise<undefined, MetricStream.StopMetricStreamsError>`
- **Wire**: `POST /#StopMetricStreams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricStream.StopMetricStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricStream.StopMetricStreamsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopMetricStreams` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopMetricStreams` | `xAmzTargetStopMetricStreamsSchema` | `src/models/xamz-target-stop-metric-streams.ts` |

