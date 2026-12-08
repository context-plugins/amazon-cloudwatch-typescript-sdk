<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataProtectionPolicy — operations

Accessor: `client.dataProtectionPolicy` · Source: `src/resources/data-protection-policy.ts` · 3 operations · Request and error types: namespace `DataProtectionPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDataProtectionPolicy

- **Signature**: `deleteDataProtectionPolicy(request: DataProtectionPolicy.DeleteDataProtectionPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, DataProtectionPolicy.DeleteDataProtectionPolicyError>`
- **Wire**: `POST /#DeleteDataProtectionPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DataProtectionPolicy.DeleteDataProtectionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataProtectionPolicy.DeleteDataProtectionPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchDataProtectionPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchDataProtectionPolicyApi` | `xAmzTargetAmazonCloudWatchDataProtectionPolicyApiSchema` | `src/models/xamz-target-amazon-cloud-watch-data-protection-policy-api.ts` |

### getDataProtectionPolicy

- **Signature**: `getDataProtectionPolicy(request: DataProtectionPolicy.GetDataProtectionPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, DataProtectionPolicy.GetDataProtectionPolicyError>`
- **Wire**: `POST /#GetDataProtectionPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DataProtectionPolicy.GetDataProtectionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataProtectionPolicy.GetDataProtectionPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDataProtectionPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDataProtectionPolicy` | `xAmzTargetGetDataProtectionPolicySchema` | `src/models/xamz-target-get-data-protection-policy.ts` |

### putDataProtectionPolicy

- **Signature**: `putDataProtectionPolicy(request: DataProtectionPolicy.PutDataProtectionPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, DataProtectionPolicy.PutDataProtectionPolicyError>`
- **Wire**: `POST /#PutDataProtectionPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `DataProtectionPolicy.PutDataProtectionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataProtectionPolicy.PutDataProtectionPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDataProtectionPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDataProtectionPolicy` | `xAmzTargetPutDataProtectionPolicySchema` | `src/models/xamz-target-put-data-protection-policy.ts` |

