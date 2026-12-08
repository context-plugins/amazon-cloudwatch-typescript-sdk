<!-- Generated file — do not edit; regenerated with the SDK. -->

# DeliveryApi — operations

Accessor: `client.deliveryApi` · Source: `src/resources/delivery-api.ts` · 4 operations · Request and error types: namespace `DeliveryApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDelivery

- **Signature**: `createDelivery(request: DeliveryApi.CreateDeliveryRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryApi.CreateDeliveryError>`
- **Wire**: `POST /#CreateDelivery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryApi.CreateDeliveryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryApi.CreateDeliveryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchDeliveryApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchDeliveryApi` | `xAmzTargetAmazonCloudWatchDeliveryApiSchema` | `src/models/xamz-target-amazon-cloud-watch-delivery-api.ts` |

### deleteDelivery

- **Signature**: `deleteDelivery(request: DeliveryApi.DeleteDeliveryRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryApi.DeleteDeliveryError>`
- **Wire**: `POST /#DeleteDelivery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryApi.DeleteDeliveryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryApi.DeleteDeliveryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDelivery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDelivery` | `xAmzTargetDeleteDeliverySchema` | `src/models/xamz-target-delete-delivery.ts` |

### describeDeliveries

- **Signature**: `describeDeliveries(request: DeliveryApi.DescribeDeliveriesRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryApi.DescribeDeliveriesError>`
- **Wire**: `POST /#DescribeDeliveries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryApi.DescribeDeliveriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryApi.DescribeDeliveriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDeliveries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDeliveries` | `xAmzTargetDescribeDeliveriesSchema` | `src/models/xamz-target-describe-deliveries.ts` |

### getDelivery

- **Signature**: `getDelivery(request: DeliveryApi.GetDeliveryRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryApi.GetDeliveryError>`
- **Wire**: `POST /#GetDelivery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryApi.GetDeliveryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryApi.GetDeliveryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDelivery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDelivery` | `xAmzTargetGetDeliverySchema` | `src/models/xamz-target-get-delivery.ts` |

