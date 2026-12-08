<!-- Generated file — do not edit; regenerated with the SDK. -->

# IndexPolicyApi — operations

Accessor: `client.indexPolicyApi` · Source: `src/resources/index-policy-api.ts` · 3 operations · Request and error types: namespace `IndexPolicyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteIndexPolicy

- **Signature**: `deleteIndexPolicy(request: IndexPolicyApi.DeleteIndexPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, IndexPolicyApi.DeleteIndexPolicyError>`
- **Wire**: `POST /#DeleteIndexPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `IndexPolicyApi.DeleteIndexPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IndexPolicyApi.DeleteIndexPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchIndexPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchIndexPolicyApi` | `xAmzTargetAmazonCloudWatchIndexPolicyApiSchema` | `src/models/xamz-target-amazon-cloud-watch-index-policy-api.ts` |

### describeIndexPolicies

- **Signature**: `describeIndexPolicies(request: IndexPolicyApi.DescribeIndexPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, IndexPolicyApi.DescribeIndexPoliciesError>`
- **Wire**: `POST /#DescribeIndexPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `IndexPolicyApi.DescribeIndexPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IndexPolicyApi.DescribeIndexPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeIndexPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeIndexPolicies` | `xAmzTargetDescribeIndexPoliciesSchema` | `src/models/xamz-target-describe-index-policies.ts` |

### putIndexPolicy

- **Signature**: `putIndexPolicy(request: IndexPolicyApi.PutIndexPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, IndexPolicyApi.PutIndexPolicyError>`
- **Wire**: `POST /#PutIndexPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `IndexPolicyApi.PutIndexPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IndexPolicyApi.PutIndexPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutIndexPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutIndexPolicy` | `xAmzTargetPutIndexPolicySchema` | `src/models/xamz-target-put-index-policy.ts` |

