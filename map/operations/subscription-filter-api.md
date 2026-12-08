<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubscriptionFilterApi — operations

Accessor: `client.subscriptionFilterApi` · Source: `src/resources/subscription-filter-api.ts` · 3 operations · Request and error types: namespace `SubscriptionFilterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteSubscriptionFilter

- **Signature**: `deleteSubscriptionFilter(request: SubscriptionFilterApi.DeleteSubscriptionFilterRequestParams, options?: RequestOptions): ApiPromise<undefined, SubscriptionFilterApi.DeleteSubscriptionFilterError>`
- **Wire**: `POST /#DeleteSubscriptionFilter`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SubscriptionFilterApi.DeleteSubscriptionFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionFilterApi.DeleteSubscriptionFilterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchSubscriptionFilterApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchSubscriptionFilterApi` | `xAmzTargetAmazonCloudWatchSubscriptionFilterApiSchema` | `src/models/xamz-target-amazon-cloud-watch-subscription-filter-api.ts` |

### describeSubscriptionFilters

- **Signature**: `describeSubscriptionFilters(request: SubscriptionFilterApi.DescribeSubscriptionFiltersRequestParams, options?: RequestOptions): ApiPromise<undefined, SubscriptionFilterApi.DescribeSubscriptionFiltersError>`
- **Wire**: `POST /#DescribeSubscriptionFilters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SubscriptionFilterApi.DescribeSubscriptionFiltersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionFilterApi.DescribeSubscriptionFiltersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSubscriptionFilters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSubscriptionFilters` | `xAmzTargetDescribeSubscriptionFiltersSchema` | `src/models/xamz-target-describe-subscription-filters.ts` |

### putSubscriptionFilter

- **Signature**: `putSubscriptionFilter(request: SubscriptionFilterApi.PutSubscriptionFilterRequestParams, options?: RequestOptions): ApiPromise<undefined, SubscriptionFilterApi.PutSubscriptionFilterError>`
- **Wire**: `POST /#PutSubscriptionFilter`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SubscriptionFilterApi.PutSubscriptionFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionFilterApi.PutSubscriptionFilterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutSubscriptionFilter` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutSubscriptionFilter` | `xAmzTargetPutSubscriptionFilterSchema` | `src/models/xamz-target-put-subscription-filter.ts` |

