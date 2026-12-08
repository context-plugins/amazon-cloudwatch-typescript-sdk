<!-- Generated file — do not edit; regenerated with the SDK. -->

# DeliverySourceApi — operations

Accessor: `client.deliverySourceApi` · Source: `src/resources/delivery-source-api.ts` · 4 operations · Request and error types: namespace `DeliverySourceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDeliverySource

- **Signature**: `deleteDeliverySource(request: DeliverySourceApi.DeleteDeliverySourceRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliverySourceApi.DeleteDeliverySourceError>`
- **Wire**: `POST /#DeleteDeliverySource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliverySourceApi.DeleteDeliverySourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliverySourceApi.DeleteDeliverySourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchDeliverySourceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchDeliverySourceApi` | `xAmzTargetAmazonCloudWatchDeliverySourceApiSchema` | `src/models/xamz-target-amazon-cloud-watch-delivery-source-api.ts` |

### describeDeliverySources

- **Signature**: `describeDeliverySources(request: DeliverySourceApi.DescribeDeliverySourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliverySourceApi.DescribeDeliverySourcesError>`
- **Wire**: `POST /#DescribeDeliverySources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliverySourceApi.DescribeDeliverySourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliverySourceApi.DescribeDeliverySourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDeliverySources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDeliverySources` | `xAmzTargetDescribeDeliverySourcesSchema` | `src/models/xamz-target-describe-delivery-sources.ts` |

### getDeliverySource

- **Signature**: `getDeliverySource(request: DeliverySourceApi.GetDeliverySourceRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliverySourceApi.GetDeliverySourceError>`
- **Wire**: `POST /#GetDeliverySource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliverySourceApi.GetDeliverySourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliverySourceApi.GetDeliverySourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDeliverySource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDeliverySource` | `xAmzTargetGetDeliverySourceSchema` | `src/models/xamz-target-get-delivery-source.ts` |

### putDeliverySource

- **Signature**: `putDeliverySource(request: DeliverySourceApi.PutDeliverySourceRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliverySourceApi.PutDeliverySourceError>`
- **Wire**: `POST /#PutDeliverySource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliverySourceApi.PutDeliverySourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliverySourceApi.PutDeliverySourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDeliverySource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDeliverySource` | `xAmzTargetPutDeliverySourceSchema` | `src/models/xamz-target-put-delivery-source.ts` |

