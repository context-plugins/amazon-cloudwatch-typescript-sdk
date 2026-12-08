<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourceMetricsConfigurationApi — operations

Accessor: `client.resourceMetricsConfigurationApi` · Source: `src/resources/resource-metrics-configuration-api.ts` · 4 operations · Request and error types: namespace `ResourceMetricsConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createResourceMetricsConfiguration

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createResourceMetricsConfiguration(request: ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError>`
- **Wire**: `POST /#CreateResourceMetricsConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi` | `xAmzTargetAmazonCloudWatchResourceMetricsConfigurationApiSchema` | `src/models/xamz-target-amazon-cloud-watch-resource-metrics-configuration-api.ts` |

### deleteResourceMetricsConfiguration

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteResourceMetricsConfiguration(request: ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError>`
- **Wire**: `POST /#DeleteResourceMetricsConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteResourceMetricsConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteResourceMetricsConfiguration` | `xAmzTargetDeleteResourceMetricsConfigurationSchema` | `src/models/xamz-target-delete-resource-metrics-configuration.ts` |

### getResourceMetricsConfiguration

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourceMetricsConfiguration(request: ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError>`
- **Wire**: `POST /#GetResourceMetricsConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetResourceMetricsConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetResourceMetricsConfiguration` | `xAmzTargetGetResourceMetricsConfigurationSchema` | `src/models/xamz-target-get-resource-metrics-configuration.ts` |

### updateResourceMetricsConfiguration

- **Server**: `defaultAmazonCloudWatchAlarmMuteRuleApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateResourceMetricsConfiguration(request: ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError>`
- **Wire**: `POST /#UpdateResourceMetricsConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateResourceMetricsConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateResourceMetricsConfiguration` | `xAmzTargetUpdateResourceMetricsConfigurationSchema` | `src/models/xamz-target-update-resource-metrics-configuration.ts` |

