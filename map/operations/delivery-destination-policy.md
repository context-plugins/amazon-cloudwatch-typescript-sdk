<!-- Generated file — do not edit; regenerated with the SDK. -->

# DeliveryDestinationPolicy — operations

Accessor: `client.deliveryDestinationPolicy` · Source: `src/resources/delivery-destination-policy.ts` · 3 operations · Request and error types: namespace `DeliveryDestinationPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDeliveryDestinationPolicy

- **Signature**: `deleteDeliveryDestinationPolicy(request: DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError>`
- **Wire**: `POST /#DeleteDeliveryDestinationPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi` | `xAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApiSchema` | `src/models/xamz-target-amazon-cloud-watch-delivery-destination-policy-api.ts` |

### getDeliveryDestinationPolicy

- **Signature**: `getDeliveryDestinationPolicy(request: DeliveryDestinationPolicy.GetDeliveryDestinationPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError>`
- **Wire**: `POST /#GetDeliveryDestinationPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryDestinationPolicy.GetDeliveryDestinationPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDeliveryDestinationPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDeliveryDestinationPolicy` | `xAmzTargetGetDeliveryDestinationPolicySchema` | `src/models/xamz-target-get-delivery-destination-policy.ts` |

### putDeliveryDestinationPolicy

- **Signature**: `putDeliveryDestinationPolicy(request: DeliveryDestinationPolicy.PutDeliveryDestinationPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError>`
- **Wire**: `POST /#PutDeliveryDestinationPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryDestinationPolicy.PutDeliveryDestinationPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDeliveryDestinationPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDeliveryDestinationPolicy` | `xAmzTargetPutDeliveryDestinationPolicySchema` | `src/models/xamz-target-put-delivery-destination-policy.ts` |

