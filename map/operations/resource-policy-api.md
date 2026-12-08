<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourcePolicyApi — operations

Accessor: `client.resourcePolicyApi` · Source: `src/resources/resource-policy-api.ts` · 3 operations · Request and error types: namespace `ResourcePolicyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteResourcePolicy2

- **Signature**: `deleteResourcePolicy2(request: ResourcePolicyApi.DeleteResourcePolicy2Request, options?: RequestOptions): ApiPromise<undefined, ResourcePolicyApi.DeleteResourcePolicy2Error>`
- **Wire**: `POST /#DeleteResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ResourcePolicyApi.DeleteResourcePolicy2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicyApi.DeleteResourcePolicy2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchResourcePolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchResourcePolicyApi` | `xAmzTargetAmazonCloudWatchResourcePolicyApiSchema` | `src/models/xamz-target-amazon-cloud-watch-resource-policy-api.ts` |

### describeResourcePolicies

- **Signature**: `describeResourcePolicies(request: ResourcePolicyApi.DescribeResourcePoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, ResourcePolicyApi.DescribeResourcePoliciesError>`
- **Wire**: `POST /#DescribeResourcePolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ResourcePolicyApi.DescribeResourcePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicyApi.DescribeResourcePoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeResourcePolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeResourcePolicies` | `xAmzTargetDescribeResourcePoliciesSchema` | `src/models/xamz-target-describe-resource-policies.ts` |

### putResourcePolicy2

- **Signature**: `putResourcePolicy2(request: ResourcePolicyApi.PutResourcePolicy2Request, options?: RequestOptions): ApiPromise<undefined, ResourcePolicyApi.PutResourcePolicy2Error>`
- **Wire**: `POST /#PutResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `ResourcePolicyApi.PutResourcePolicy2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicyApi.PutResourcePolicy2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutResourcePolicy` | `xAmzTargetPutResourcePolicySchema` | `src/models/xamz-target-put-resource-policy.ts` |

