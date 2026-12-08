<!-- Generated file — do not edit; regenerated with the SDK. -->

# GroupApi — operations

Accessor: `client.groupApi` · Source: `src/resources/group-api.ts` · 5 operations · Request and error types: namespace `GroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudwatch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGroup(request?: GroupApi.CreateGroupRequest, options?: RequestOptions): ApiPromise<CreateGroupResponse, GroupApi.CreateGroupError>`
- **Wire**: `POST /group`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGroupResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `GroupApi.CreateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsServiceQuotaExceededException"` [402] `SyntheticsServiceQuotaExceededException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupApi.CreateGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupRequest` | `groupRequestSchema` | `src/models/group-request.ts` |
| `CreateGroupResponse` | `createGroupResponseSchema` | `src/models/create-group-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsServiceQuotaExceededException` | `syntheticsServiceQuotaExceededExceptionSchema` | `src/models/synthetics-service-quota-exceeded-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### deleteGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGroup(request: GroupApi.DeleteGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, GroupApi.DeleteGroupError>`
- **Wire**: `DELETE /group/{GroupIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `GroupApi.DeleteGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupApi.DeleteGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupIdentifier` | `path` | `GroupIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### getGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGroup(request: GroupApi.GetGroupRequest, options?: RequestOptions): ApiPromise<GetGroupResponse, GroupApi.GetGroupError>`
- **Wire**: `GET /group/{GroupIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGroupResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `GroupApi.GetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupApi.GetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupIdentifier` | `path` | `GroupIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGroupResponse` | `getGroupResponseSchema` | `src/models/get-group-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### listAssociatedGroups

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAssociatedGroups(request: GroupApi.ListAssociatedGroupsRequest, options?: RequestOptions): ApiPromise<ListAssociatedGroupsResponse, GroupApi.ListAssociatedGroupsError>`
- **Wire**: `POST /resource/{ResourceArn}/groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAssociatedGroupsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `GroupApi.ListAssociatedGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsResourceNotFoundException"` [404] `SyntheticsResourceNotFoundException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupApi.ListAssociatedGroupsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `ResourceGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceGroupsRequest` | `resourceGroupsRequestSchema` | `src/models/resource-groups-request.ts` |
| `ListAssociatedGroupsResponse` | `listAssociatedGroupsResponseSchema` | `src/models/list-associated-groups-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsResourceNotFoundException` | `syntheticsResourceNotFoundExceptionSchema` | `src/models/synthetics-resource-not-found-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

### listGroups

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroups(request?: GroupApi.ListGroupsRequest, options?: RequestOptions): ApiPromise<ListGroupsResponse, GroupApi.ListGroupsError>`
- **Wire**: `POST /groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGroupsResponse`
- **Error**: `AmazonCloudwatchError` with `kind: "api"`, an instance of `GroupApi.ListGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"syntheticsInternalServerException"` [500] `SyntheticsInternalServerException` · `"syntheticsValidationException"` [400] `SyntheticsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupApi.ListGroupsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsRequest` | `groupsRequestSchema` | `src/models/groups-request.ts` |
| `ListGroupsResponse` | `listGroupsResponseSchema` | `src/models/list-groups-response.ts` |
| `SyntheticsInternalServerException` | `syntheticsInternalServerExceptionSchema` | `src/models/synthetics-internal-server-exception.ts` |
| `SyntheticsValidationException` | `syntheticsValidationExceptionSchema` | `src/models/synthetics-validation-exception.ts` |

