<!-- Generated file — do not edit; regenerated with the SDK. -->

# SourceApi — operations

Accessor: `client.sourceApi` · Source: `src/resources/source-api.ts` · 3 operations · Request and error types: namespace `SourceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateSourceToS3TableIntegration

- **Signature**: `associateSourceToS3TableIntegration(request: SourceApi.AssociateSourceToS3TableIntegrationRequestParams, options?: RequestOptions): ApiPromise<undefined, SourceApi.AssociateSourceToS3TableIntegrationError>`
- **Wire**: `POST /#AssociateSourceToS3TableIntegration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SourceApi.AssociateSourceToS3TableIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceApi.AssociateSourceToS3TableIntegrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchSourceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchSourceApi` | `xAmzTargetAmazonCloudWatchSourceApiSchema` | `src/models/xamz-target-amazon-cloud-watch-source-api.ts` |

### disassociateSourceFromS3TableIntegration

- **Signature**: `disassociateSourceFromS3TableIntegration(request: SourceApi.DisassociateSourceFromS3TableIntegrationRequestParams, options?: RequestOptions): ApiPromise<undefined, SourceApi.DisassociateSourceFromS3TableIntegrationError>`
- **Wire**: `POST /#DisassociateSourceFromS3TableIntegration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SourceApi.DisassociateSourceFromS3TableIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceApi.DisassociateSourceFromS3TableIntegrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateSourceFromS3TableIntegration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateSourceFromS3TableIntegration` | `xAmzTargetDisassociateSourceFromS3TableIntegrationSchema` | `src/models/xamz-target-disassociate-source-from-s3-table-integration.ts` |

### listSourcesForS3TableIntegration

- **Signature**: `listSourcesForS3TableIntegration(request: SourceApi.ListSourcesForS3TableIntegrationRequestParams, options?: RequestOptions): ApiPromise<undefined, SourceApi.ListSourcesForS3TableIntegrationError>`
- **Wire**: `POST /#ListSourcesForS3TableIntegration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `SourceApi.ListSourcesForS3TableIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceApi.ListSourcesForS3TableIntegrationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSourcesForS3TableIntegration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSourcesForS3TableIntegration` | `xAmzTargetListSourcesForS3TableIntegrationSchema` | `src/models/xamz-target-list-sources-for-s3-table-integration.ts` |

