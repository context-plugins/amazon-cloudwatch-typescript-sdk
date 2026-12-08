<!-- Generated file — do not edit; regenerated with the SDK. -->

# LookupTableApi — operations

Accessor: `client.lookupTableApi` · Source: `src/resources/lookup-table-api.ts` · 5 operations · Request and error types: namespace `LookupTableApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLookupTable

- **Signature**: `createLookupTable(request: LookupTableApi.CreateLookupTableRequestParams, options?: RequestOptions): ApiPromise<undefined, LookupTableApi.CreateLookupTableError>`
- **Wire**: `POST /#CreateLookupTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LookupTableApi.CreateLookupTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LookupTableApi.CreateLookupTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonCloudWatchLookupTableApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonCloudWatchLookupTableApi` | `xAmzTargetAmazonCloudWatchLookupTableApiSchema` | `src/models/xamz-target-amazon-cloud-watch-lookup-table-api.ts` |

### deleteLookupTable

- **Signature**: `deleteLookupTable(request: LookupTableApi.DeleteLookupTableRequestParams, options?: RequestOptions): ApiPromise<undefined, LookupTableApi.DeleteLookupTableError>`
- **Wire**: `POST /#DeleteLookupTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LookupTableApi.DeleteLookupTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LookupTableApi.DeleteLookupTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLookupTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLookupTable` | `xAmzTargetDeleteLookupTableSchema` | `src/models/xamz-target-delete-lookup-table.ts` |

### describeLookupTables

- **Signature**: `describeLookupTables(request: LookupTableApi.DescribeLookupTablesRequestParams, options?: RequestOptions): ApiPromise<undefined, LookupTableApi.DescribeLookupTablesError>`
- **Wire**: `POST /#DescribeLookupTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LookupTableApi.DescribeLookupTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LookupTableApi.DescribeLookupTablesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLookupTables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLookupTables` | `xAmzTargetDescribeLookupTablesSchema` | `src/models/xamz-target-describe-lookup-tables.ts` |

### getLookupTable

- **Signature**: `getLookupTable(request: LookupTableApi.GetLookupTableRequestParams, options?: RequestOptions): ApiPromise<undefined, LookupTableApi.GetLookupTableError>`
- **Wire**: `POST /#GetLookupTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LookupTableApi.GetLookupTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LookupTableApi.GetLookupTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLookupTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLookupTable` | `xAmzTargetGetLookupTableSchema` | `src/models/xamz-target-get-lookup-table.ts` |

### updateLookupTable

- **Signature**: `updateLookupTable(request: LookupTableApi.UpdateLookupTableRequestParams, options?: RequestOptions): ApiPromise<undefined, LookupTableApi.UpdateLookupTableError>`
- **Wire**: `POST /#UpdateLookupTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `LookupTableApi.UpdateLookupTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LookupTableApi.UpdateLookupTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLookupTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLookupTable` | `xAmzTargetUpdateLookupTableSchema` | `src/models/xamz-target-update-lookup-table.ts` |

