<!-- Generated file — do not edit; regenerated with the SDK. -->

# DeliveryDestinationApi — operations

Accessor: `client.deliveryDestinationApi` · Source: `src/resources/delivery-destination-api.ts` · 4 operations · Request and error types: namespace `DeliveryDestinationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDeliveryDestination

- **Signature**: `deleteDeliveryDestination(request: DeliveryDestinationApi.DeleteDeliveryDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryDestinationApi.DeleteDeliveryDestinationError>`
- **Wire**: `POST /#DeleteDeliveryDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryDestinationApi.DeleteDeliveryDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryDestinationApi.DeleteDeliveryDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchDeliveryDestinationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchDeliveryDestinationApi` | `xAmzTargetAmazonCloudWatchDeliveryDestinationApiSchema` | `src/models/xamz-target-amazon-cloud-watch-delivery-destination-api.ts` |

### describeDeliveryDestinations

- **Signature**: `describeDeliveryDestinations(request: DeliveryDestinationApi.DescribeDeliveryDestinationsRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryDestinationApi.DescribeDeliveryDestinationsError>`
- **Wire**: `POST /#DescribeDeliveryDestinations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryDestinationApi.DescribeDeliveryDestinationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryDestinationApi.DescribeDeliveryDestinationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDeliveryDestinations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDeliveryDestinations` | `xAmzTargetDescribeDeliveryDestinationsSchema` | `src/models/xamz-target-describe-delivery-destinations.ts` |

### getDeliveryDestination

- **Signature**: `getDeliveryDestination(request: DeliveryDestinationApi.GetDeliveryDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryDestinationApi.GetDeliveryDestinationError>`
- **Wire**: `POST /#GetDeliveryDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryDestinationApi.GetDeliveryDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryDestinationApi.GetDeliveryDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDeliveryDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDeliveryDestination` | `xAmzTargetGetDeliveryDestinationSchema` | `src/models/xamz-target-get-delivery-destination.ts` |

### putDeliveryDestination

- **Signature**: `putDeliveryDestination(request: DeliveryDestinationApi.PutDeliveryDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryDestinationApi.PutDeliveryDestinationError>`
- **Wire**: `POST /#PutDeliveryDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryDestinationApi.PutDeliveryDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryDestinationApi.PutDeliveryDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDeliveryDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDeliveryDestination` | `xAmzTargetPutDeliveryDestinationSchema` | `src/models/xamz-target-put-delivery-destination.ts` |

