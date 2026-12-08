<!-- Generated file — do not edit; regenerated with the SDK. -->

# DestinationApi — operations

Accessor: `client.destinationApi` · Source: `src/resources/destination-api.ts` · 3 operations · Request and error types: namespace `DestinationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDestination

- **Signature**: `deleteDestination(request: DestinationApi.DeleteDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, DestinationApi.DeleteDestinationError>`
- **Wire**: `POST /#DeleteDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DestinationApi.DeleteDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationApi.DeleteDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchDestinationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchDestinationApi` | `xAmzTargetAmazonCloudWatchDestinationApiSchema` | `src/models/xamz-target-amazon-cloud-watch-destination-api.ts` |

### describeDestinations

- **Signature**: `describeDestinations(request: DestinationApi.DescribeDestinationsRequestParams, options?: RequestOptions): ApiPromise<undefined, DestinationApi.DescribeDestinationsError>`
- **Wire**: `POST /#DescribeDestinations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DestinationApi.DescribeDestinationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationApi.DescribeDestinationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDestinations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDestinations` | `xAmzTargetDescribeDestinationsSchema` | `src/models/xamz-target-describe-destinations.ts` |

### putDestination

- **Signature**: `putDestination(request: DestinationApi.PutDestinationRequestParams, options?: RequestOptions): ApiPromise<undefined, DestinationApi.PutDestinationError>`
- **Wire**: `POST /#PutDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DestinationApi.PutDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DestinationApi.PutDestinationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDestination` | `xAmzTargetPutDestinationSchema` | `src/models/xamz-target-put-destination.ts` |

