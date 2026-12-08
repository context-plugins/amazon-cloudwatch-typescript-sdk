<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetricFilterApi — operations

Accessor: `client.metricFilterApi` · Source: `src/resources/metric-filter-api.ts` · 4 operations · Request and error types: namespace `MetricFilterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteMetricFilter

- **Signature**: `deleteMetricFilter(request: MetricFilterApi.DeleteMetricFilterRequestParams, options?: RequestOptions): ApiPromise<undefined, MetricFilterApi.DeleteMetricFilterError>`
- **Wire**: `POST /#DeleteMetricFilter`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricFilterApi.DeleteMetricFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricFilterApi.DeleteMetricFilterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchMetricFilterApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchMetricFilterApi` | `xAmzTargetAmazonCloudWatchMetricFilterApiSchema` | `src/models/xamz-target-amazon-cloud-watch-metric-filter-api.ts` |

### describeMetricFilters

- **Signature**: `describeMetricFilters(request: MetricFilterApi.DescribeMetricFiltersRequestParams, options?: RequestOptions): ApiPromise<undefined, MetricFilterApi.DescribeMetricFiltersError>`
- **Wire**: `POST /#DescribeMetricFilters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricFilterApi.DescribeMetricFiltersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricFilterApi.DescribeMetricFiltersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMetricFilters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMetricFilters` | `xAmzTargetDescribeMetricFiltersSchema` | `src/models/xamz-target-describe-metric-filters.ts` |

### putMetricFilter

- **Signature**: `putMetricFilter(request: MetricFilterApi.PutMetricFilterRequestParams, options?: RequestOptions): ApiPromise<undefined, MetricFilterApi.PutMetricFilterError>`
- **Wire**: `POST /#PutMetricFilter`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricFilterApi.PutMetricFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricFilterApi.PutMetricFilterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutMetricFilter` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutMetricFilter` | `xAmzTargetPutMetricFilterSchema` | `src/models/xamz-target-put-metric-filter.ts` |

### testMetricFilter

- **Signature**: `testMetricFilter(request: MetricFilterApi.TestMetricFilterRequestParams, options?: RequestOptions): ApiPromise<undefined, MetricFilterApi.TestMetricFilterError>`
- **Wire**: `POST /#TestMetricFilter`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `MetricFilterApi.TestMetricFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetricFilterApi.TestMetricFilterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestMetricFilter` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestMetricFilter` | `xAmzTargetTestMetricFilterSchema` | `src/models/xamz-target-test-metric-filter.ts` |

