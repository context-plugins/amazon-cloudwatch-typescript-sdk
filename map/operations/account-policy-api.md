<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccountPolicyApi — operations

Accessor: `client.accountPolicyApi` · Source: `src/resources/account-policy-api.ts` · 3 operations · Request and error types: namespace `AccountPolicyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAccountPolicy

- **Signature**: `deleteAccountPolicy(request: AccountPolicyApi.DeleteAccountPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccountPolicyApi.DeleteAccountPolicyError>`
- **Wire**: `POST /#DeleteAccountPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AccountPolicyApi.DeleteAccountPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountPolicyApi.DeleteAccountPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### describeAccountPolicies

- **Signature**: `describeAccountPolicies(request: AccountPolicyApi.DescribeAccountPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, AccountPolicyApi.DescribeAccountPoliciesError>`
- **Wire**: `POST /#DescribeAccountPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AccountPolicyApi.DescribeAccountPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountPolicyApi.DescribeAccountPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAccountPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAccountPolicies` | `xAmzTargetDescribeAccountPoliciesSchema` | `src/models/xamz-target-describe-account-policies.ts` |

### putAccountPolicy

- **Signature**: `putAccountPolicy(request: AccountPolicyApi.PutAccountPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccountPolicyApi.PutAccountPolicyError>`
- **Wire**: `POST /#PutAccountPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `AccountPolicyApi.PutAccountPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountPolicyApi.PutAccountPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAccountPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAccountPolicy` | `xAmzTargetPutAccountPolicySchema` | `src/models/xamz-target-put-account-policy.ts` |

