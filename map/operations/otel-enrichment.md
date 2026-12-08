<!-- Generated file — do not edit; regenerated with the SDK. -->

# OTelEnrichment — operations

Accessor: `client.oTelEnrichment` · Source: `src/resources/otel-enrichment.ts` · 4 operations · Request and error types: namespace `OTelEnrichment`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getOTelEnrichment

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOTelEnrichment(request: OTelEnrichment.GetOTelEnrichmentRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#GetOTelEnrichment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `OTelEnrichment.GetOTelEnrichmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchOTelEnrichmentApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchOTelEnrichmentApi` | `xAmzTargetAmazonCloudWatchOTelEnrichmentApiSchema` | `src/models/xamz-target-amazon-cloud-watch-otel-enrichment-api.ts` |

### startOTelEnrichment

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startOTelEnrichment(request: OTelEnrichment.StartOTelEnrichmentRequest, options?: RequestOptions): ApiPromise<undefined, OTelEnrichment.StartOTelEnrichmentError>`
- **Wire**: `POST /#StartOTelEnrichment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `OTelEnrichment.StartOTelEnrichmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OTelEnrichment.StartOTelEnrichmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartOTelEnrichment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartOTelEnrichment` | `xAmzTargetStartOTelEnrichmentSchema` | `src/models/xamz-target-start-otel-enrichment.ts` |

### stopOTelEnrichment

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopOTelEnrichment(request: OTelEnrichment.StopOTelEnrichmentRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#StopOTelEnrichment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `OTelEnrichment.StopOTelEnrichmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopOTelEnrichment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopOTelEnrichment` | `xAmzTargetStopOTelEnrichmentSchema` | `src/models/xamz-target-stop-otel-enrichment.ts` |

### updateOTelEnrichment

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateOTelEnrichment(request: OTelEnrichment.UpdateOTelEnrichmentRequest, options?: RequestOptions): ApiPromise<undefined, OTelEnrichment.UpdateOTelEnrichmentError>`
- **Wire**: `POST /#UpdateOTelEnrichment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `OTelEnrichment.UpdateOTelEnrichmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OTelEnrichment.UpdateOTelEnrichmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateOTelEnrichment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateOTelEnrichment` | `xAmzTargetUpdateOTelEnrichmentSchema` | `src/models/xamz-target-update-otel-enrichment.ts` |

