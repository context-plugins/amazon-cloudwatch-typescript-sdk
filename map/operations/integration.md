<!-- Generated file — do not edit; regenerated with the SDK. -->

# Integration — operations

Accessor: `client.integration` · Source: `src/resources/integration.ts` · 4 operations · Request and error types: namespace `Integration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteIntegration

- **Signature**: `deleteIntegration(request: Integration.DeleteIntegrationRequestParams, options?: RequestOptions): ApiPromise<undefined, Integration.DeleteIntegrationError>`
- **Wire**: `POST /#DeleteIntegration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Integration.DeleteIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integration.DeleteIntegrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchIntegrationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchIntegrationApi` | `xAmzTargetAmazonCloudWatchIntegrationApiSchema` | `src/models/xamz-target-amazon-cloud-watch-integration-api.ts` |

### getIntegration

- **Signature**: `getIntegration(request: Integration.GetIntegrationRequestParams, options?: RequestOptions): ApiPromise<undefined, Integration.GetIntegrationError>`
- **Wire**: `POST /#GetIntegration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Integration.GetIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integration.GetIntegrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetIntegration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetIntegration` | `xAmzTargetGetIntegrationSchema` | `src/models/xamz-target-get-integration.ts` |

### listIntegrations

- **Signature**: `listIntegrations(request: Integration.ListIntegrationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Integration.ListIntegrationsError>`
- **Wire**: `POST /#ListIntegrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Integration.ListIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integration.ListIntegrationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIntegrations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIntegrations` | `xAmzTargetListIntegrationsSchema` | `src/models/xamz-target-list-integrations.ts` |

### putIntegration

- **Signature**: `putIntegration(request: Integration.PutIntegrationRequestParams, options?: RequestOptions): ApiPromise<undefined, Integration.PutIntegrationError>`
- **Wire**: `POST /#PutIntegration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `Integration.PutIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Integration.PutIntegrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutIntegration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutIntegration` | `xAmzTargetPutIntegrationSchema` | `src/models/xamz-target-put-integration.ts` |

