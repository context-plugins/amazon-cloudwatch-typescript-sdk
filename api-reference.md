# Reference

> Source: [AmazonCloudwatchClient](src/client.ts)

## AccountPolicyApi

> Source: [AccountPolicyApi](src/resources/account-policy-api.ts)

<details>
<summary><code>deleteAccountPolicy(request: AccountPolicyApi.DeleteAccountPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccountPolicyApi.DeleteAccountPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a CloudWatch Logs account policy. This stops the account-wide policy from applying to log groups or data sources in the account. If you delete a data protection policy or subscription filter policy, any log-group level policies of those types remain in effect. If you delete a retention policy, the log groups that it applied to use their own retention setting, unless another retention policy applies to them. Deleting a retention policy does not restore log events that CloudWatch Logs has already deleted. This operation supports deletion of data source-based field index policies, including facet configurations, in addition to log group-based policies. To use this operation, you must be signed on with the correct permissions depending on the type of policy that you are deleting. To delete a data protection policy, you must have the logs:DeleteDataProtectionPolicy and logs:DeleteAccountPolicy permissions. To delete a subscription filter policy, you must have the logs:DeleteSubscriptionFilter and logs:DeleteAccountPolicy permissions. To delete a transformer policy, you must have the logs:DeleteTransformer and logs:DeleteAccountPolicy permissions. To delete a field index policy, 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountPolicyApi.deleteAccountPolicy({
    xAmzTarget: XAmzTarget.Logs20140328DeleteAccountPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccountPolicyApi.DeleteAccountPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPolicyApi
  .deleteAccountPolicy({ xAmzTarget: XAmzTarget.Logs20140328DeleteAccountPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPolicyApi.deleteAccountPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountPolicyApi.DeleteAccountPolicyError](src/resources/account-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPolicyApi.deleteAccountPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountPolicyApi.DeleteAccountPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountPolicies(request: AccountPolicyApi.DescribeAccountPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccountPolicyApi.DescribeAccountPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all CloudWatch Logs account policies in the account. To use this operation, you must be signed on with the correct permissions depending on the type of policy that you are retrieving information for. To see data protection policies, you must have the logs:GetDataProtectionPolicy and logs:DescribeAccountPolicies permissions. To see subscription filter policies, you must have the logs:DescribeSubscriptionFilters and logs:DescribeAccountPolicies permissions. To see transformer policies, you must have the logs:GetTransformer and logs:DescribeAccountPolicies permissions. To see field index policies, you must have the logs:DescribeIndexPolicies and logs:DescribeAccountPolicies permissions. To see retention policies, you must have the logs:DescribeAccountPolicies permission.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountPolicyApi.describeAccountPolicies({
    xAmzTarget: XAmzTargetDescribeAccountPolicies.Logs20140328DescribeAccountPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccountPolicyApi.DescribeAccountPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPolicyApi
  .describeAccountPolicies({
    xAmzTarget: XAmzTargetDescribeAccountPolicies.Logs20140328DescribeAccountPolicies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAccountPolicies](src/models/xamz-target-describe-account-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPolicyApi.describeAccountPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountPolicyApi.DescribeAccountPoliciesError](src/resources/account-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPolicyApi.describeAccountPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountPolicyApi.DescribeAccountPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccountPolicy(request: AccountPolicyApi.PutAccountPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccountPolicyApi.PutAccountPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an account-level data protection policy, subscription filter policy, field index policy, transformer policy, metric extraction policy, or retention policy that applies to all log groups, a subset of log groups, or a data source name and type combination in the account. Account-level policies are Region-specific: a policy applies only to log groups in the Region where you create it. To apply a policy across multiple Regions, create the policy separately in each Region. PutAccountPolicy is an account-wide administrative operation intended for CloudWatch Logs administrators. Because it affects all log groups (or a broad subset) in the account, you should grant logs:PutAccountPolicy permissions only to administrators who manage logging configuration across the account, not to application teams or individual log group owners. Conflict resolution between account-level and log-group-level policies When both an account-level policy and a log-group-level policy of the same type apply to a log group, the resolution depends on the policy type: Data protection — The two policies are cumulative. Any sensitive term specified in either the account-level or the log-group-level policy is ma

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountPolicyApi.putAccountPolicy({
    xAmzTarget: XAmzTargetPutAccountPolicy.Logs20140328PutAccountPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccountPolicyApi.PutAccountPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPolicyApi
  .putAccountPolicy({ xAmzTarget: XAmzTargetPutAccountPolicy.Logs20140328PutAccountPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAccountPolicy](src/models/xamz-target-put-account-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPolicyApi.putAccountPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountPolicyApi.PutAccountPolicyError](src/resources/account-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPolicyApi.putAccountPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountPolicyApi.PutAccountPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AlarmMuteRule

> Source: [AlarmMuteRule](src/resources/alarm-mute-rule.ts)

<details>
<summary><code>deleteAlarmMuteRule(request: AlarmMuteRule.DeleteAlarmMuteRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific alarm mute rule. When you delete a mute rule, any alarms that are currently being muted by that rule are immediately unmuted. If those alarms are in an ALARM state, their configured actions will trigger. This operation is idempotent. If you delete a mute rule that does not exist, the operation succeeds without returning an error. Permissions To delete a mute rule, you need the cloudwatch:DeleteAlarmMuteRule permission on the alarm mute rule resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarmMuteRule.deleteAlarmMuteRule({
    xAmzTarget: XAmzTargetAmazonCloudWatchAlarmMuteRuleApi.GraniteServiceVersion20100801DeleteAlarmMuteRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarmMuteRule
  .deleteAlarmMuteRule({
    xAmzTarget: XAmzTargetAmazonCloudWatchAlarmMuteRuleApi.GraniteServiceVersion20100801DeleteAlarmMuteRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchAlarmMuteRuleApi](src/models/xamz-target-amazon-cloud-watch-alarm-mute-rule-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarmMuteRule.deleteAlarmMuteRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.alarmMuteRule.deleteAlarmMuteRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAlarmMuteRule(request: AlarmMuteRule.GetAlarmMuteRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, AlarmMuteRule.GetAlarmMuteRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details for a specific alarm mute rule. This operation returns complete information about the mute rule, including its configuration, status, targeted alarms, and metadata. The returned status indicates the current state of the mute rule: SCHEDULED: The mute rule is configured and will become active in the future ACTIVE: The mute rule is currently muting alarm actions EXPIRED: The mute rule has passed its expiration date and will no longer become active Permissions To retrieve details for a mute rule, you need the cloudwatch:GetAlarmMuteRule permission on the alarm mute rule resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarmMuteRule.getAlarmMuteRule({
    xAmzTarget: XAmzTargetGetAlarmMuteRule.GraniteServiceVersion20100801GetAlarmMuteRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AlarmMuteRule.GetAlarmMuteRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarmMuteRule
  .getAlarmMuteRule({ xAmzTarget: XAmzTargetGetAlarmMuteRule.GraniteServiceVersion20100801GetAlarmMuteRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAlarmMuteRule](src/models/xamz-target-get-alarm-mute-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarmMuteRule.getAlarmMuteRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AlarmMuteRule.GetAlarmMuteRuleError](src/resources/alarm-mute-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarmMuteRule.getAlarmMuteRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AlarmMuteRule.GetAlarmMuteRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAlarmMuteRules(request: AlarmMuteRule.ListAlarmMuteRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AlarmMuteRule.ListAlarmMuteRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists alarm mute rules in your Amazon Web Services account and region. You can filter the results by alarm name to find all mute rules targeting a specific alarm, or by status to find rules that are scheduled, active, or expired. This operation supports pagination for accounts with many mute rules. Use the MaxRecords and NextToken parameters to retrieve results in multiple calls. Permissions To list mute rules, you need the cloudwatch:ListAlarmMuteRules permission.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarmMuteRule.listAlarmMuteRules({
    xAmzTarget: XAmzTargetListAlarmMuteRules.GraniteServiceVersion20100801ListAlarmMuteRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type AlarmMuteRule.ListAlarmMuteRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarmMuteRule
  .listAlarmMuteRules({
    xAmzTarget: XAmzTargetListAlarmMuteRules.GraniteServiceVersion20100801ListAlarmMuteRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAlarmMuteRules](src/models/xamz-target-list-alarm-mute-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarmMuteRule.listAlarmMuteRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AlarmMuteRule.ListAlarmMuteRulesError](src/resources/alarm-mute-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarmMuteRule.listAlarmMuteRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AlarmMuteRule.ListAlarmMuteRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAlarmMuteRule(request: AlarmMuteRule.PutAlarmMuteRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, AlarmMuteRule.PutAlarmMuteRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an alarm mute rule. Alarm mute rules automatically mute alarm actions during predefined time windows. When a mute rule is active, targeted alarms continue to evaluate metrics and transition between states, but their configured actions (such as Amazon SNS notifications or Auto Scaling actions) are muted. You can create mute rules with recurring schedules using cron expressions or one-time mute windows using at expressions. Each mute rule can target up to 100 specific alarms by name. If you specify a rule name that already exists, this operation updates the existing rule with the new configuration. Permissions To create or update a mute rule, you must have the cloudwatch:PutAlarmMuteRule permission on two types of resources: the alarm mute rule resource itself, and each alarm that the rule targets. For example, If you want to allow a user to create mute rules that target only specific alarms named "WebServerCPUAlarm" and "DatabaseConnectionAlarm", you would create an IAM policy with one statement granting cloudwatch:PutAlarmMuteRule on the alarm mute rule resource (arn:aws:cloudwatch:[REGION]:123456789012:alarm-mute-rule:*), and another statement granting cloudwatc

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarmMuteRule.putAlarmMuteRule({
    xAmzTarget: XAmzTargetPutAlarmMuteRule.GraniteServiceVersion20100801PutAlarmMuteRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AlarmMuteRule.PutAlarmMuteRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarmMuteRule
  .putAlarmMuteRule({ xAmzTarget: XAmzTargetPutAlarmMuteRule.GraniteServiceVersion20100801PutAlarmMuteRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAlarmMuteRule](src/models/xamz-target-put-alarm-mute-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarmMuteRule.putAlarmMuteRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AlarmMuteRule.PutAlarmMuteRuleError](src/resources/alarm-mute-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarmMuteRule.putAlarmMuteRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AlarmMuteRule.PutAlarmMuteRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Alarms

> Source: [Alarms](src/resources/alarms.ts)

<details>
<summary><code>deleteAlarms(request: Alarms.DeleteAlarmsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Alarms.DeleteAlarmsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified alarms. You can delete up to 100 alarms in one operation. However, this total can include no more than one composite alarm. For example, you could delete 99 metric alarms and one composite alarms with one operation, but you can't delete two composite alarms with one operation. Log alarms cannot be batch deleted. If you specify any incorrect alarm names, the alarms you specify with correct names are still deleted. Other syntax errors might result in no alarms being deleted. To confirm that alarms were deleted successfully, you can use the DescribeAlarms operation after using DeleteAlarms. It is possible to create a loop or cycle of composite alarms, where composite alarm A depends on composite alarm B, and composite alarm B also depends on composite alarm A. In this scenario, you can't delete any composite alarm that is part of the cycle because there is always still a composite alarm that depends on that alarm that you want to delete. To get out of such a situation, you must break the cycle by changing the rule of one of the composite alarms in the cycle to remove a dependency that creates the cycle. The simplest change to make to break a cycle is to change th

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarms.deleteAlarms({
    xAmzTarget: XAmzTargetAmazonCloudWatchAlarmsApi.GraniteServiceVersion20100801DeleteAlarms,
  });
} catch (err) {
  // TODO: Handle 'err' of type Alarms.DeleteAlarmsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarms
  .deleteAlarms({ xAmzTarget: XAmzTargetAmazonCloudWatchAlarmsApi.GraniteServiceVersion20100801DeleteAlarms })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchAlarmsApi](src/models/xamz-target-amazon-cloud-watch-alarms-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarms.deleteAlarms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alarms.DeleteAlarmsError](src/resources/alarms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarms.deleteAlarms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alarms.DeleteAlarmsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAlarms(request: Alarms.DescribeAlarmsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Alarms.DescribeAlarmsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action. To use this operation and return information about composite alarms, you must be signed on with the cloudwatch:DescribeAlarms permission that is scoped to *. You can't return information about composite alarms if your cloudwatch:DescribeAlarms permission has a narrower scope.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarms.describeAlarms({
    xAmzTarget: XAmzTargetDescribeAlarms.GraniteServiceVersion20100801DescribeAlarms,
  });
} catch (err) {
  // TODO: Handle 'err' of type Alarms.DescribeAlarmsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarms
  .describeAlarms({ xAmzTarget: XAmzTargetDescribeAlarms.GraniteServiceVersion20100801DescribeAlarms })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAlarms](src/models/xamz-target-describe-alarms.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarms.describeAlarms(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alarms.DescribeAlarmsError](src/resources/alarms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarms.describeAlarms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alarms.DescribeAlarmsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAlarmsForMetric(request: Alarms.DescribeAlarmsForMetricRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit. This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarms.describeAlarmsForMetric({
    xAmzTarget: XAmzTargetDescribeAlarmsForMetric.GraniteServiceVersion20100801DescribeAlarmsForMetric,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarms
  .describeAlarmsForMetric({
    xAmzTarget: XAmzTargetDescribeAlarmsForMetric.GraniteServiceVersion20100801DescribeAlarmsForMetric,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAlarmsForMetric](src/models/xamz-target-describe-alarms-for-metric.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarms.describeAlarmsForMetric(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.alarms.describeAlarmsForMetric(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMetricAlarm(request: Alarms.PutMetricAlarmRequest, options?: RequestOptions): ApiPromise&lt;undefined, Alarms.PutMetricAlarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an alarm and associates it with the specified metric, metric math expression, anomaly detection model, Metrics Insights query, or PromQL query. For more information about using a Metrics Insights query for an alarm, see Create alarms on Metrics Insights queries. Alarms based on anomaly detection models cannot have Auto Scaling actions. When this operation creates an alarm, the alarm state is immediately set to INSUFFICIENT_DATA. For PromQL alarms, the alarm state is instead immediately set to OK. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed. When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm. If you are an IAM user, you must have Amazon EC2 permissions for some alarm operations: The iam:CreateServiceLinkedRole permission for all alarms with EC2 actions The iam:CreateServiceLinkedRole permissions to create an alarm with Systems Manager OpsItem or response plan actions. The first time you create an alarm in the Amazon Web Services Management Console, the CLI, or by using the PutMetricAlarm API, Clou

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.alarms.putMetricAlarm({
    xAmzTarget: XAmzTargetPutMetricAlarm.GraniteServiceVersion20100801PutMetricAlarm,
  });
} catch (err) {
  // TODO: Handle 'err' of type Alarms.PutMetricAlarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.alarms
  .putMetricAlarm({ xAmzTarget: XAmzTargetPutMetricAlarm.GraniteServiceVersion20100801PutMetricAlarm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutMetricAlarm](src/models/xamz-target-put-metric-alarm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.alarms.putMetricAlarm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Alarms.PutMetricAlarmError](src/resources/alarms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.alarms.putMetricAlarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Alarms.PutMetricAlarmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AmazonCloudwatchApi

> Source: [AmazonCloudwatchApi](src/resources/amazon-cloudwatch-api.ts)

<details>
<summary><code>associateDatasetKmsKey(request: AmazonCloudwatchApi.AssociateDatasetKmsKeyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.AssociateDatasetKmsKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates an Amazon Web Services Key Management Service (Amazon Web Services KMS) customer managed key with the specified dataset. After this operation completes, all data published to the dataset is encrypted at rest using the specified KMS key. Callers must have kms:Decrypt permission on the key to read the encrypted data. Only the default dataset is supported. The default dataset is implicit for every account in every Region — you do not need to create it before calling this operation. You can call AssociateDatasetKmsKey on a dataset that is already associated with a KMS key to replace the existing key with a different one. The caller must have kms:Decrypt permission on both the current key and the new key. If the currently associated key has been deleted, is scheduled for deletion, is pending import, is unavailable, or has been disabled, Amazon CloudWatch does not require kms:Decrypt permission on the current key and the rotation proceeds. If the key was only disabled, consider re-enabling it instead of rotating, because re-enabling allows Amazon CloudWatch to resume decrypting your existing metric data encrypted with that key. The KMS key that you specify must meet all of the

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.associateDatasetKmsKey({
    xAmzTarget:
      XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi.GraniteServiceVersion20100801AssociateDatasetKmsKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.AssociateDatasetKmsKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .associateDatasetKmsKey({
    xAmzTarget:
      XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi.GraniteServiceVersion20100801AssociateDatasetKmsKey,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi](src/models/xamz-target-amazon-cloud-watch-amazon-cloudwatch-api-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.associateDatasetKmsKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.AssociateDatasetKmsKeyError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.associateDatasetKmsKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.AssociateDatasetKmsKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAlarmContributors(request: AmazonCloudwatchApi.DescribeAlarmContributorsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.DescribeAlarmContributorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the information of the current alarm contributors that are in ALARM state. This operation returns details about the individual time series that contribute to the alarm's state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.describeAlarmContributors({
    xAmzTarget: XAmzTargetDescribeAlarmContributors.GraniteServiceVersion20100801DescribeAlarmContributors,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.DescribeAlarmContributorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .describeAlarmContributors({
    xAmzTarget: XAmzTargetDescribeAlarmContributors.GraniteServiceVersion20100801DescribeAlarmContributors,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAlarmContributors](src/models/xamz-target-describe-alarm-contributors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.describeAlarmContributors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.DescribeAlarmContributorsError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.describeAlarmContributors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.DescribeAlarmContributorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAlarmHistory(request: AmazonCloudwatchApi.DescribeAlarmHistoryRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.DescribeAlarmHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned. CloudWatch retains the history of an alarm even if you delete the alarm. To use this operation and return information about a composite alarm, you must be signed on with the cloudwatch:DescribeAlarmHistory permission that is scoped to *. You can't return information about composite alarms if your cloudwatch:DescribeAlarmHistory permission has a narrower scope.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.describeAlarmHistory({
    xAmzTarget: XAmzTargetDescribeAlarmHistory.GraniteServiceVersion20100801DescribeAlarmHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.DescribeAlarmHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .describeAlarmHistory({
    xAmzTarget: XAmzTargetDescribeAlarmHistory.GraniteServiceVersion20100801DescribeAlarmHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAlarmHistory](src/models/xamz-target-describe-alarm-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.describeAlarmHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.DescribeAlarmHistoryError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.describeAlarmHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.DescribeAlarmHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableAlarmActions(request: AmazonCloudwatchApi.DisableAlarmActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.disableAlarmActions({
    xAmzTarget: XAmzTargetDisableAlarmActions.GraniteServiceVersion20100801DisableAlarmActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .disableAlarmActions({
    xAmzTarget: XAmzTargetDisableAlarmActions.GraniteServiceVersion20100801DisableAlarmActions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableAlarmActions](src/models/xamz-target-disable-alarm-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.disableAlarmActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.amazonCloudwatchApi.disableAlarmActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateDatasetKmsKey(request: AmazonCloudwatchApi.DisassociateDatasetKmsKeyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.DisassociateDatasetKmsKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the customer managed Amazon Web Services Key Management Service (Amazon Web Services KMS) key association from the specified dataset. After this operation completes, data that you publish to the dataset is encrypted at rest using an Amazon Web Services owned key managed by Amazon CloudWatch. Only the default dataset is supported. To call this operation, the dataset must currently have a customer managed KMS key associated with it. If the dataset has no associated KMS key, the operation fails with ResourceNotFoundException. Amazon CloudWatch performs a dry-run kms:Decrypt call on the currently associated key as part of this operation. The caller must have kms:Decrypt permission on the currently associated key. If the key is accessible but the caller lacks kms:Decrypt permission, the operation fails with AccessDeniedException. If the currently associated key has been deleted, is scheduled for deletion, is pending import, is unavailable, or has been disabled, Amazon CloudWatch does not require kms:Decrypt permission on that key and the disassociation proceeds. If the key was only disabled, consider re-enabling it instead of disassociating, because re-enabling allows Amazon Clo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.disassociateDatasetKmsKey({
    xAmzTarget: XAmzTargetDisassociateDatasetKmsKey.GraniteServiceVersion20100801DisassociateDatasetKmsKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.DisassociateDatasetKmsKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .disassociateDatasetKmsKey({
    xAmzTarget: XAmzTargetDisassociateDatasetKmsKey.GraniteServiceVersion20100801DisassociateDatasetKmsKey,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateDatasetKmsKey](src/models/xamz-target-disassociate-dataset-kms-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.disassociateDatasetKmsKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.DisassociateDatasetKmsKeyError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.disassociateDatasetKmsKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.DisassociateDatasetKmsKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableAlarmActions(request: AmazonCloudwatchApi.EnableAlarmActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the actions for the specified alarms.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.enableAlarmActions({
    xAmzTarget: XAmzTargetEnableAlarmActions.GraniteServiceVersion20100801EnableAlarmActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .enableAlarmActions({
    xAmzTarget: XAmzTargetEnableAlarmActions.GraniteServiceVersion20100801EnableAlarmActions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableAlarmActions](src/models/xamz-target-enable-alarm-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.enableAlarmActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.amazonCloudwatchApi.enableAlarmActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataset(request: AmazonCloudwatchApi.GetDatasetRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.GetDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified dataset. This includes its identifier, Amazon Resource Name (ARN), and any customer managed Amazon Web Services Key Management Service (Amazon Web Services KMS) key that is currently associated with it. Only the default dataset is supported. The default dataset is implicit for every account in every Region — you can call GetDataset for it without first creating it. If no customer managed KMS key has been associated with the dataset, the response omits the KmsKeyArn field, indicating that data is encrypted at rest using an Amazon Web Services owned key managed by Amazon CloudWatch. To associate a customer managed KMS key with a dataset, use AssociateDatasetKmsKey. To remove the association, use DisassociateDatasetKmsKey.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.getDataset({
    xAmzTarget: XAmzTargetGetDataset.GraniteServiceVersion20100801GetDataset,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.GetDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .getDataset({ xAmzTarget: XAmzTargetGetDataset.GraniteServiceVersion20100801GetDataset })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDataset](src/models/xamz-target-get-dataset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.getDataset(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.GetDatasetError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.getDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.GetDatasetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInsightRuleReport(request: AmazonCloudwatchApi.GetInsightRuleReportRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.GetInsightRuleReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns the time series data collected by a Contributor Insights rule. The data includes the identity and number of contributors to the log group. You can also optionally return one or more statistics about each data point in the time series. These statistics can include the following: UniqueContributors -- the number of unique contributors for each data point. MaxContributorValue -- the value of the top contributor for each data point. The identity of the contributor might change for each data point in the graph. If this rule aggregates by COUNT, the top contributor for each data point is the contributor with the most occurrences in that period. If the rule aggregates by SUM, the top contributor is the contributor with the highest sum in the log field specified by the rule's Value, during that period. SampleCount -- the number of data points matched by the rule. Sum -- the sum of the values from all contributors during the time period represented by that data point. Minimum -- the minimum value from a single observation during the time period represented by that data point. Maximum -- the maximum value from a single observation during the time period represented by 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.getInsightRuleReport({
    xAmzTarget: XAmzTargetGetInsightRuleReport.GraniteServiceVersion20100801GetInsightRuleReport,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.GetInsightRuleReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .getInsightRuleReport({
    xAmzTarget: XAmzTargetGetInsightRuleReport.GraniteServiceVersion20100801GetInsightRuleReport,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInsightRuleReport](src/models/xamz-target-get-insight-rule-report.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.getInsightRuleReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.GetInsightRuleReportError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.getInsightRuleReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.GetInsightRuleReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMetricData(request: AmazonCloudwatchApi.GetMetricDataRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.GetMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can use the GetMetricData API to retrieve CloudWatch metric values. The operation can also include a CloudWatch Metrics Insights query, and one or more metric math functions. A GetMetricData operation that does not include a query can retrieve as many as 500 different metrics in a single request, with a total of as many as 100,800 data points. You can also optionally perform metric math expressions on the values of the returned statistics, to create new time series that represent new insights into your data. For example, using Lambda metrics, you could divide the Errors metric by the Invocations metric to get an error rate time series. For more information about metric math expressions, see Metric Math Syntax and Functions in the Amazon CloudWatch User Guide. If you include a Metrics Insights query, each GetMetricData operation can include only one query. But the same GetMetricData operation can also retrieve other metrics. Metrics Insights queries can query the most recent two weeks of metric data. For alarm condition evaluations, Metrics Insights queries can query only the most recent three hours of metric data. For more information about Metrics Insights, see Query your metr

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.getMetricData({
    xAmzTarget: XAmzTargetGetMetricData.GraniteServiceVersion20100801GetMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.GetMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .getMetricData({ xAmzTarget: XAmzTargetGetMetricData.GraniteServiceVersion20100801GetMetricData })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMetricData](src/models/xamz-target-get-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.getMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.GetMetricDataError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.getMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.GetMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMetricStatistics(request: AmazonCloudwatchApi.GetMetricStatisticsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.GetMetricStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets statistics for the specified metric. The maximum number of data points returned from a single call is 1,440. If you request more than 1,440 data points, CloudWatch returns an error. To reduce the number of data points, you can narrow the specified time range and make multiple requests across adjacent time ranges, or you can increase the specified period. Data points are not returned in chronological order. CloudWatch aggregates data points based on the length of the period that you specify. For example, if you request statistics with a one-hour period, CloudWatch aggregates all data points with time stamps that fall within each one-hour period. Therefore, the number of values aggregated by CloudWatch is larger than the number of data points returned. CloudWatch needs raw data points to calculate percentile statistics. If you publish data using a statistic set instead, you can only retrieve percentile statistics for this data if one of the following conditions is true: The SampleCount value of the statistic set is 1. The Min and the Max values of the statistic set are equal. Percentile statistics are not available for metrics when any of the metric values are negative numbers. 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.getMetricStatistics({
    xAmzTarget: XAmzTargetGetMetricStatistics.GraniteServiceVersion20100801GetMetricStatistics,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.GetMetricStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .getMetricStatistics({
    xAmzTarget: XAmzTargetGetMetricStatistics.GraniteServiceVersion20100801GetMetricStatistics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMetricStatistics](src/models/xamz-target-get-metric-statistics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.getMetricStatistics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.GetMetricStatisticsError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.getMetricStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.GetMetricStatisticsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMetricWidgetImage(request: AmazonCloudwatchApi.GetMetricWidgetImageRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can use the GetMetricWidgetImage API to retrieve a snapshot graph of one or more Amazon CloudWatch metrics as a bitmap image. You can then embed this image into your services and products, such as wiki pages, reports, and documents. You could also retrieve images regularly, such as every minute, and create your own custom live dashboard. GetMetricWidgetImage is not available in the Amazon Web Services GovCloud (US) Regions. In those Regions, calls to this operation fail. For the list of Amazon CloudWatch features that are not available in Amazon Web Services GovCloud (US), see Amazon CloudWatch in Amazon Web Services GovCloud (US). The graph you retrieve can include all CloudWatch metric graph features, including metric math and horizontal and vertical annotations. There is a limit of 20 transactions per second for this API. Each GetMetricWidgetImage action has the following limits: As many as 100 metrics in the graph. Up to 100 KB uncompressed payload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.getMetricWidgetImage({
    xAmzTarget: XAmzTargetGetMetricWidgetImage.GraniteServiceVersion20100801GetMetricWidgetImage,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .getMetricWidgetImage({
    xAmzTarget: XAmzTargetGetMetricWidgetImage.GraniteServiceVersion20100801GetMetricWidgetImage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMetricWidgetImage](src/models/xamz-target-get-metric-widget-image.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.getMetricWidgetImage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.amazonCloudwatchApi.getMetricWidgetImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listManagedInsightRules(request: AmazonCloudwatchApi.ListManagedInsightRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.ListManagedInsightRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list that contains the number of managed Contributor Insights rules in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.listManagedInsightRules({
    xAmzTarget: XAmzTargetListManagedInsightRules.GraniteServiceVersion20100801ListManagedInsightRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.ListManagedInsightRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .listManagedInsightRules({
    xAmzTarget: XAmzTargetListManagedInsightRules.GraniteServiceVersion20100801ListManagedInsightRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListManagedInsightRules](src/models/xamz-target-list-managed-insight-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.listManagedInsightRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.ListManagedInsightRulesError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.listManagedInsightRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.ListManagedInsightRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AmazonCloudwatchApi.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the tags associated with a CloudWatch resource. Currently, alarms, dashboards, metric streams and Contributor Insights rules support tagging.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.GraniteServiceVersion20100801ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.GraniteServiceVersion20100801ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.ListTagsForResourceError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource1(request: AmazonCloudwatchApi.ListTagsForResource1Request, options?: RequestOptions): ApiPromise&lt;ApplicationSignalsListTagsForResourceResponse, AmazonCloudwatchApi.ListTagsForResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the tags associated with a CloudWatch resource. Tags can be assigned to service level objectives.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonCloudwatchApi.listTagsForResource1({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type ApplicationSignalsListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.ListTagsForResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .listTagsForResource1({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApplicationSignalsListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the CloudWatch resource that you want to view tags for. The ARN format of an Application Signals SLO is arn:aws:cloudwatch:Region:account-id:slo:slo-name For more information about ARN format, see Resource Types Defined by Amazon CloudWatch in the Amazon Web Services General Reference. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.listTagsForResource1(request)`

- **OnSuccess**: <code>[ApplicationSignalsListTagsForResourceResponse](src/models/application-signals-list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.ListTagsForResource1Error](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.listTagsForResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApplicationSignalsListTagsForResourceResponse, AmazonCloudwatchApi.ListTagsForResource1Error&gt;</code>, with `result.value` of type <code>[ApplicationSignalsListTagsForResourceResponse](src/models/application-signals-list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApi(request: AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest, options?: RequestOptions): ApiPromise&lt;SyntheticsListTagsForResourceResponse, AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the tags associated with a canary or group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonCloudwatchApi.listTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApi(
    { resourceArn: "some example string" },
  );
  // TODO: Handle 'response' of type SyntheticsListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .listTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApi({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SyntheticsListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the canary or group that you want to view tags for. The ARN format of a canary is arn:aws:synthetics:Region:account-id:canary:canary-name . The ARN format of a group is arn:aws:synthetics:Region:account-id:group:group-name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.listTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApi(request)`

- **OnSuccess**: <code>[SyntheticsListTagsForResourceResponse](src/models/synthetics-list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.listTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SyntheticsListTagsForResourceResponse, AmazonCloudwatchApi.ListTagsForResourceAmazonCloudWatchAmazonCloudwatchApiApiError&gt;</code>, with `result.value` of type <code>[SyntheticsListTagsForResourceResponse](src/models/synthetics-list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCompositeAlarm(request: AmazonCloudwatchApi.PutCompositeAlarmRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.PutCompositeAlarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a composite alarm. When you create a composite alarm, you specify a rule expression for the alarm that takes into account the alarm states of other alarms that you have created. The composite alarm goes into ALARM state only if all conditions of the rule are met. The alarms specified in a composite alarm's rule expression can include metric alarms and other composite alarms. The rule expression of a composite alarm can include as many as 100 underlying alarms. Any single alarm can be included in the rule expressions of as many as 150 composite alarms. Using composite alarms can reduce alarm noise. You can create multiple metric alarms, and also create a composite alarm and set up alerts only for the composite alarm. For example, you could create a composite alarm that goes into ALARM state only when more than one of the underlying metric alarms are in ALARM state. Composite alarms can take the following actions: Notify Amazon SNS topics. Invoke Lambda functions. Create OpsItems in Systems Manager Ops Center. Create incidents in Systems Manager Incident Manager. It is possible to create a loop or cycle of composite alarms, where composite alarm A depends on compos

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.putCompositeAlarm({
    xAmzTarget: XAmzTargetPutCompositeAlarm.GraniteServiceVersion20100801PutCompositeAlarm,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.PutCompositeAlarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .putCompositeAlarm({
    xAmzTarget: XAmzTargetPutCompositeAlarm.GraniteServiceVersion20100801PutCompositeAlarm,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutCompositeAlarm](src/models/xamz-target-put-composite-alarm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.putCompositeAlarm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.PutCompositeAlarmError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.putCompositeAlarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.PutCompositeAlarmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLogAlarm(request: AmazonCloudwatchApi.PutLogAlarmRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.PutLogAlarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a log alarm. A log alarm evaluates the results of a CloudWatch Logs scheduled query against the configured threshold and comparison operator to determine its state. When you create a log alarm, the operation creates a service-managed CloudWatch Logs scheduled query that runs the query string you provide on the schedule you configure. Each scheduled query execution returns one or more aggregated values determined by the AggregationExpression, and each aggregated value is compared against the alarm Threshold to determine the alarm state. The alarm uses M-out-of-N evaluation: if QueryResultsToAlarm out of the most recent QueryResultsToEvaluate query results breach the threshold, the alarm transitions to ALARM. Log alarms support the alarm states (OK, ALARM, INSUFFICIENT_DATA). Configure transition actions using OKActions, AlarmActions, and InsufficientDataActions. If you call this operation with the name of an existing log alarm, the operation replaces the previous configuration of that alarm. Permissions To create or update a log alarm, you must have the cloudwatch:PutLogAlarm permission. The IAM role specified in ScheduledQueryRoleARN must grant the CloudWatch Ala

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.putLogAlarm({
    xAmzTarget: XAmzTargetPutLogAlarm.GraniteServiceVersion20100801PutLogAlarm,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.PutLogAlarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .putLogAlarm({ xAmzTarget: XAmzTargetPutLogAlarm.GraniteServiceVersion20100801PutLogAlarm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutLogAlarm](src/models/xamz-target-put-log-alarm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.putLogAlarm(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.PutLogAlarmError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.putLogAlarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.PutLogAlarmError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putManagedInsightRules(request: AmazonCloudwatchApi.PutManagedInsightRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.PutManagedInsightRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with PutInsightRule. The rules can be enabled, disabled, and deleted using EnableInsightRules, DisableInsightRules, and DeleteInsightRules. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use ListManagedInsightRules to describe all available rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.putManagedInsightRules({
    xAmzTarget: XAmzTargetPutManagedInsightRules.GraniteServiceVersion20100801PutManagedInsightRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.PutManagedInsightRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .putManagedInsightRules({
    xAmzTarget: XAmzTargetPutManagedInsightRules.GraniteServiceVersion20100801PutManagedInsightRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutManagedInsightRules](src/models/xamz-target-put-managed-insight-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.putManagedInsightRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.PutManagedInsightRulesError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.putManagedInsightRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.PutManagedInsightRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMetricAlarm2(request: AmazonCloudwatchApi.PutMetricAlarm2Request, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.PutMetricAlarm2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an alarm and associates it with the specified metric, metric math expression, anomaly detection model, Metrics Insights query, or PromQL query. For more information about using a Metrics Insights query for an alarm, see Create alarms on Metrics Insights queries. Alarms based on anomaly detection models cannot have Auto Scaling actions. When this operation creates an alarm, the alarm state is immediately set to INSUFFICIENT_DATA. For PromQL alarms, the alarm state is instead immediately set to OK. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed. When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm. If you are an IAM user, you must have Amazon EC2 permissions for some alarm operations: The iam:CreateServiceLinkedRole permission for all alarms with EC2 actions The iam:CreateServiceLinkedRole permissions to create an alarm with Systems Manager OpsItem or response plan actions. The first time you create an alarm in the Amazon Web Services Management Console, the CLI, or by using the PutMetricAlarm API, Clou

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.putMetricAlarm2({
    xAmzTarget: XAmzTargetPutMetricAlarm.GraniteServiceVersion20100801PutMetricAlarm,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.PutMetricAlarm2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .putMetricAlarm2({ xAmzTarget: XAmzTargetPutMetricAlarm.GraniteServiceVersion20100801PutMetricAlarm })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutMetricAlarm](src/models/xamz-target-put-metric-alarm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.putMetricAlarm2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.PutMetricAlarm2Error](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.putMetricAlarm2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.PutMetricAlarm2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMetricData(request: AmazonCloudwatchApi.PutMetricDataRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.PutMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Publishes metric data to Amazon CloudWatch. CloudWatch associates the data with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to ListMetrics. You can publish metrics with associated entity data (so that related telemetry can be found and viewed together), or publish metric data by itself. To send entity data with your metrics, use the EntityMetricData parameter. To send metrics without entity data, use the MetricData parameter. The EntityMetricData structure includes MetricData structures for the metric data. You can publish either individual values in the Value field, or arrays of values and the number of times each value occurred during the period by using the Values and Counts fields in the MetricData structure. Using the Values and Counts method enables you to publish up to 150 values per metric with one PutMetricData request, and supports retrieving percentile statistics on this data. Each PutMetricData request is limited to 1 MB in size for HTTP POST requests. You can send a payload compressed by gzip. Each request is also limite

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.putMetricData({
    xAmzTarget: XAmzTargetPutMetricData.GraniteServiceVersion20100801PutMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.PutMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .putMetricData({ xAmzTarget: XAmzTargetPutMetricData.GraniteServiceVersion20100801PutMetricData })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutMetricData](src/models/xamz-target-put-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.putMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.PutMetricDataError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.putMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.PutMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setAlarmState(request: AmazonCloudwatchApi.SetAlarmStateRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.SetAlarmStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Temporarily sets the state of an alarm for testing purposes. When the updated state differs from the previous value, the action configured for the appropriate state is invoked. For example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered, temporarily changing the alarm state to ALARM sends an SNS message. Metric alarms returns to their actual state quickly, often within seconds. Because the metric alarm state change happens quickly, it is typically only visible in the alarm's History tab in the Amazon CloudWatch console or through DescribeAlarmHistory. If you use SetAlarmState on a composite alarm, the composite alarm is not guaranteed to return to its actual state. It returns to its actual state only once any of its children alarms change state. It is also reevaluated if you update its configuration. If an alarm triggers EC2 Auto Scaling policies or application Auto Scaling policies, you must include information in the StateReasonData parameter to enable the policy to take the correct action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.setAlarmState({
    xAmzTarget: XAmzTargetSetAlarmState.GraniteServiceVersion20100801SetAlarmState,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.SetAlarmStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .setAlarmState({ xAmzTarget: XAmzTargetSetAlarmState.GraniteServiceVersion20100801SetAlarmState })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetAlarmState](src/models/xamz-target-set-alarm-state.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.setAlarmState(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.SetAlarmStateError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.setAlarmState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.SetAlarmStateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AmazonCloudwatchApi.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags (key-value pairs) to the specified CloudWatch resource. Currently, the only CloudWatch resources that can be tagged are alarms, dashboards, metric streams and Contributor Insights rules. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with an alarm that already has tags. If you specify a new tag key for the alarm, this tag is appended to the list of tags associated with the alarm. If you specify a tag key that is already associated with the alarm, the new tag value that you specify replaces the previous value for that tag. You can associate as many as 50 tags with a CloudWatch resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.tagResource({
    xAmzTarget: XAmzTargetTagResource.GraniteServiceVersion20100801TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .tagResource({ xAmzTarget: XAmzTargetTagResource.GraniteServiceVersion20100801TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.TagResourceError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource1(request: AmazonCloudwatchApi.TagResource1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.TagResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags (key-value pairs) to the specified resource. Both sinks and links can be tagged. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with a resource that already has tags. If you specify a new tag key for the alarm, this tag is appended to the list of tags associated with the alarm. If you specify a tag key that is already associated with the alarm, the new tag value that you specify replaces the previous value for that tag. You can associate as many as 50 tags with a resource. Unlike tagging permissions in other Amazon Web Services services, to tag or untag links and sinks you must have the oam:ResourceTag permission. The iam:ResourceTag permission does not allow you to tag and untag links and sinks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonCloudwatchApi.tagResource1({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.TagResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .tagResource1({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource that you're adding tags to. The ARN format of a sink is arn:aws:oam:Region:account-id:sink/sink-id The ARN format of a link is arn:aws:oam:Region:account-id:link/link-id For more information about ARN format, see CloudWatch Logs resources and operations. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.tagResource1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.TagResource1Error](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.tagResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.TagResource1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResourceAmazonCloudWatchAmazonCloudwatchApiApi(request: AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags (key-value pairs) to the specified canary or group. Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag. You can associate as many as 50 tags with a canary or group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonCloudwatchApi.tagResourceAmazonCloudWatchAmazonCloudwatchApiApi({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .tagResourceAmazonCloudWatchAmazonCloudwatchApiApi({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the canary or group that you're adding tags to. The ARN format of a canary is arn:aws:synthetics:Region:account-id:canary:canary-name . The ARN format of a group is arn:aws:synthetics:Region:account-id:group:group-name |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.tagResourceAmazonCloudWatchAmazonCloudwatchApiApi(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.tagResourceAmazonCloudWatchAmazonCloudwatchApiApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzs(request?: AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags (key-value pairs) to the specified CloudWatch resource, such as a service level objective. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with an alarm that already has tags. If you specify a new tag key for the alarm, this tag is appended to the list of tags associated with the alarm. If you specify a tag key that is already associated with the alarm, the new tag value that you specify replaces the previous value for that tag. You can associate as many as 50 tags with a CloudWatch resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.amazonCloudwatchApi.tagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzs();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .tagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzs()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TagResourceRequest](src/models/tag-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.tagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzs(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.tagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.TagResourceAmazonCloudWatchAmazonCloudwatchApiApiVariantLlulzsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AmazonCloudwatchApi.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonCloudwatchApi.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified resource. Currently, alarms, dashboards, metric streams and Contributor Insights rules support tagging.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonCloudwatchApi.untagResource({
    xAmzTarget: XAmzTargetUntagResource.GraniteServiceVersion20100801UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.GraniteServiceVersion20100801UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.UntagResourceError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonCloudwatchApi.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResourceAmazonCloudWatchAmazonCloudwatchApiApi(request: AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonCloudwatchApi.untagResourceAmazonCloudWatchAmazonCloudwatchApiApi({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .untagResourceAmazonCloudWatchAmazonCloudwatchApiApi({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the canary or group that you're removing tags from. The ARN format of a canary is arn:aws:synthetics:Region:account-id:canary:canary-name . The ARN format of a group is arn:aws:synthetics:Region:account-id:group:group-name |
| <code>tagKeys</code> | <code>string[]</code> | The list of tag keys to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.untagResourceAmazonCloudWatchAmazonCloudwatchApiApi(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.untagResourceAmazonCloudWatchAmazonCloudwatchApiApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResourceAmazonCloudWatchAmazonCloudwatchApiApiPost(request?: AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonCloudwatchApi.untagResourceAmazonCloudWatchAmazonCloudwatchApiApiPost();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonCloudwatchApi
  .untagResourceAmazonCloudWatchAmazonCloudwatchApiApiPost()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UntagResourceRequest](src/models/untag-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonCloudwatchApi.untagResourceAmazonCloudWatchAmazonCloudwatchApiApiPost(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError](src/resources/amazon-cloudwatch-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonCloudwatchApi.untagResourceAmazonCloudWatchAmazonCloudwatchApiApiPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AmazonCloudwatchApi.UntagResourceAmazonCloudWatchAmazonCloudwatchApiApiPostError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AnomalyDetectorApi

> Source: [AnomalyDetectorApi](src/resources/anomaly-detector-api.ts)

<details>
<summary><code>deleteAnomalyDetector(request: AnomalyDetectorApi.DeleteAnomalyDetectorRequest, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyDetectorApi.DeleteAnomalyDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see Deleting an anomaly detection model in the CloudWatch User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyDetectorApi.deleteAnomalyDetector({
    xAmzTarget:
      XAmzTargetAmazonCloudWatchAnomalyDetectorApi.GraniteServiceVersion20100801DeleteAnomalyDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyDetectorApi.DeleteAnomalyDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyDetectorApi
  .deleteAnomalyDetector({
    xAmzTarget:
      XAmzTargetAmazonCloudWatchAnomalyDetectorApi.GraniteServiceVersion20100801DeleteAnomalyDetector,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchAnomalyDetectorApi](src/models/xamz-target-amazon-cloud-watch-anomaly-detector-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyDetectorApi.deleteAnomalyDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyDetectorApi.DeleteAnomalyDetectorError](src/resources/anomaly-detector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyDetectorApi.deleteAnomalyDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyDetectorApi.DeleteAnomalyDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAnomalyDetectors(request: AnomalyDetectorApi.DescribeAnomalyDetectorsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyDetectorApi.DescribeAnomalyDetectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding METRIC_MATH to the AnomalyDetectorTypes array. This will return all metric math anomaly detectors in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyDetectorApi.describeAnomalyDetectors({
    xAmzTarget: XAmzTargetDescribeAnomalyDetectors.GraniteServiceVersion20100801DescribeAnomalyDetectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyDetectorApi.DescribeAnomalyDetectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyDetectorApi
  .describeAnomalyDetectors({
    xAmzTarget: XAmzTargetDescribeAnomalyDetectors.GraniteServiceVersion20100801DescribeAnomalyDetectors,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAnomalyDetectors](src/models/xamz-target-describe-anomaly-detectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyDetectorApi.describeAnomalyDetectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyDetectorApi.DescribeAnomalyDetectorsError](src/resources/anomaly-detector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyDetectorApi.describeAnomalyDetectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyDetectorApi.DescribeAnomalyDetectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAnomalyDetector(request: AnomalyDetectorApi.PutAnomalyDetectorRequest, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyDetectorApi.PutAnomalyDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed. If you have enabled unified cross-account observability, and this account is a monitoring account, the metric can be in the same account or a source account. You can specify the account ID in the object you specify in the SingleMetricAnomalyDetector parameter. For more information, see CloudWatch Anomaly Detection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyDetectorApi.putAnomalyDetector({
    xAmzTarget: XAmzTargetPutAnomalyDetector.GraniteServiceVersion20100801PutAnomalyDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyDetectorApi.PutAnomalyDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyDetectorApi
  .putAnomalyDetector({
    xAmzTarget: XAmzTargetPutAnomalyDetector.GraniteServiceVersion20100801PutAnomalyDetector,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAnomalyDetector](src/models/xamz-target-put-anomaly-detector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyDetectorApi.putAnomalyDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyDetectorApi.PutAnomalyDetectorError](src/resources/anomaly-detector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyDetectorApi.putAnomalyDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyDetectorApi.PutAnomalyDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Application

> Source: [Application](src/resources/application.ts)

<details>
<summary><code>createApplication(request: Application.CreateApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Application.CreateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an application that is created from a resource group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.application.createApplication({
    xAmzTarget: XAmzTargetAmazonCloudWatchApplicationApi.Ec2WindowsBarleyServiceCreateApplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type Application.CreateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.application
  .createApplication({
    xAmzTarget: XAmzTargetAmazonCloudWatchApplicationApi.Ec2WindowsBarleyServiceCreateApplication,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchApplicationApi](src/models/xamz-target-amazon-cloud-watch-application-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.application.createApplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Application.CreateApplicationError](src/resources/application.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.application.createApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Application.CreateApplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplication(request: Application.DeleteApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Application.DeleteApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified application from monitoring. Does not delete the application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.application.deleteApplication({
    xAmzTarget: XAmzTargetDeleteApplication.Ec2WindowsBarleyServiceDeleteApplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type Application.DeleteApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.application
  .deleteApplication({ xAmzTarget: XAmzTargetDeleteApplication.Ec2WindowsBarleyServiceDeleteApplication })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteApplication](src/models/xamz-target-delete-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.application.deleteApplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Application.DeleteApplicationError](src/resources/application.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.application.deleteApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Application.DeleteApplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeApplication(request: Application.DescribeApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Application.DescribeApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.application.describeApplication({
    xAmzTarget: XAmzTargetDescribeApplication.Ec2WindowsBarleyServiceDescribeApplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type Application.DescribeApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.application
  .describeApplication({
    xAmzTarget: XAmzTargetDescribeApplication.Ec2WindowsBarleyServiceDescribeApplication,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeApplication](src/models/xamz-target-describe-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.application.describeApplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Application.DescribeApplicationError](src/resources/application.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.application.describeApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Application.DescribeApplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplications(request: Application.ListApplicationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Application.ListApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the IDs of the applications that you are monitoring.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.application.listApplications({
    xAmzTarget: XAmzTargetListApplications.Ec2WindowsBarleyServiceListApplications,
  });
} catch (err) {
  // TODO: Handle 'err' of type Application.ListApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.application
  .listApplications({ xAmzTarget: XAmzTargetListApplications.Ec2WindowsBarleyServiceListApplications })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApplications](src/models/xamz-target-list-applications.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.application.listApplications(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Application.ListApplicationsError](src/resources/application.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.application.listApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Application.ListApplicationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApplication(request: Application.UpdateApplicationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Application.UpdateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.application.updateApplication({
    xAmzTarget: XAmzTargetUpdateApplication.Ec2WindowsBarleyServiceUpdateApplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type Application.UpdateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.application
  .updateApplication({ xAmzTarget: XAmzTargetUpdateApplication.Ec2WindowsBarleyServiceUpdateApplication })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateApplication](src/models/xamz-target-update-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.application.updateApplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Application.UpdateApplicationError](src/resources/application.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.application.updateApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Application.UpdateApplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AppmonitorApi

> Source: [AppmonitorApi](src/resources/appmonitor-api.ts)

<details>
<summary><code>createAppMonitor(request?: AppmonitorApi.CreateAppMonitorRequest, options?: RequestOptions): ApiPromise&lt;CreateAppMonitorResponse, AppmonitorApi.CreateAppMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Amazon CloudWatch RUM app monitor, which collects telemetry data from your application and sends that data to RUM. The data includes performance and reliability information such as page load time, client-side errors, and user behavior. You use this operation only to create a new app monitor. To update an existing app monitor, use UpdateAppMonitor instead. After you create an app monitor, sign in to the CloudWatch RUM console to get the JavaScript code snippet to add to your web application. For more information, see How do I find a code snippet that I've already generated?

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.appmonitorApi.createAppMonitor();
  // TODO: Handle 'response' of type CreateAppMonitorResponse
} catch (err) {
  // TODO: Handle 'err' of type AppmonitorApi.CreateAppMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appmonitorApi.createAppMonitor().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAppMonitorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AppmonitorRequest](src/models/appmonitor-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appmonitorApi.createAppMonitor(request)`

- **OnSuccess**: <code>[CreateAppMonitorResponse](src/models/create-app-monitor-response.ts)</code>
- **OnError**: throws <code>[AppmonitorApi.CreateAppMonitorError](src/resources/appmonitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appmonitorApi.createAppMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAppMonitorResponse, AppmonitorApi.CreateAppMonitorError&gt;</code>, with `result.value` of type <code>[CreateAppMonitorResponse](src/models/create-app-monitor-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAppMonitor(request: AppmonitorApi.DeleteAppMonitorRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AppmonitorApi.DeleteAppMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing app monitor. This immediately stops the collection of data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.appmonitorApi.deleteAppMonitor({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AppmonitorApi.DeleteAppMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appmonitorApi.deleteAppMonitor({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the app monitor to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appmonitorApi.deleteAppMonitor(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AppmonitorApi.DeleteAppMonitorError](src/resources/appmonitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appmonitorApi.deleteAppMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AppmonitorApi.DeleteAppMonitorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAppMonitor(request: AppmonitorApi.GetAppMonitorRequest, options?: RequestOptions): ApiPromise&lt;GetAppMonitorResponse, AppmonitorApi.GetAppMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the complete configuration information for one app monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.appmonitorApi.getAppMonitor({ name: "some example string" });
  // TODO: Handle 'response' of type GetAppMonitorResponse
} catch (err) {
  // TODO: Handle 'err' of type AppmonitorApi.GetAppMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appmonitorApi.getAppMonitor({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAppMonitorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The app monitor to retrieve information for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appmonitorApi.getAppMonitor(request)`

- **OnSuccess**: <code>[GetAppMonitorResponse](src/models/get-app-monitor-response.ts)</code>
- **OnError**: throws <code>[AppmonitorApi.GetAppMonitorError](src/resources/appmonitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appmonitorApi.getAppMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAppMonitorResponse, AppmonitorApi.GetAppMonitorError&gt;</code>, with `result.value` of type <code>[GetAppMonitorResponse](src/models/get-app-monitor-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAppMonitors(request?: AppmonitorApi.ListAppMonitorsRequest, options?: RequestOptions): ApiPromise&lt;ListAppMonitorsResponse, AppmonitorApi.ListAppMonitorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the Amazon CloudWatch RUM app monitors in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.appmonitorApi.listAppMonitors();
  // TODO: Handle 'response' of type ListAppMonitorsResponse
} catch (err) {
  // TODO: Handle 'err' of type AppmonitorApi.ListAppMonitorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appmonitorApi.listAppMonitors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAppMonitorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. The default is 50. The maximum that you can specify is 100. |
| <code>nextToken?</code> | <code>string</code> | Use the token returned by the previous operation to request the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appmonitorApi.listAppMonitors(request)`

- **OnSuccess**: <code>[ListAppMonitorsResponse](src/models/list-app-monitors-response.ts)</code>
- **OnError**: throws <code>[AppmonitorApi.ListAppMonitorsError](src/resources/appmonitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appmonitorApi.listAppMonitors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAppMonitorsResponse, AppmonitorApi.ListAppMonitorsError&gt;</code>, with `result.value` of type <code>[ListAppMonitorsResponse](src/models/list-app-monitors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRumEvents(request: AppmonitorApi.PutRumEventsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AppmonitorApi.PutRumEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends telemetry events about your application performance and user behavior to CloudWatch RUM. The code snippet that RUM generates for you to add to your application includes PutRumEvents operations to send this data to RUM. Each PutRumEvents operation can send a batch of events from one user session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.appmonitorApi.putRumEvents({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AppmonitorApi.PutRumEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appmonitorApi.putRumEvents({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the app monitor that is sending this data. |
| <code>body?</code> | <code>[AppmonitorsRequest](src/models/appmonitors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appmonitorApi.putRumEvents(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AppmonitorApi.PutRumEventsError](src/resources/appmonitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appmonitorApi.putRumEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AppmonitorApi.PutRumEventsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAppMonitor(request: AppmonitorApi.UpdateAppMonitorRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AppmonitorApi.UpdateAppMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of an existing app monitor. When you use this operation, only the parts of the app monitor configuration that you specify in this operation are changed. For any parameters that you omit, the existing values are kept. You can't use this operation to change the tags of an existing app monitor. To change the tags of an existing app monitor, use TagResource. To create a new app monitor, use CreateAppMonitor. After you update an app monitor, sign in to the CloudWatch RUM console to get the updated JavaScript code snippet to add to your web application. For more information, see How do I find a code snippet that I've already generated?

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.appmonitorApi.updateAppMonitor({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AppmonitorApi.UpdateAppMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.appmonitorApi.updateAppMonitor({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the app monitor to update. |
| <code>body?</code> | <code>[AppmonitorRequestUpdateAppMonitor](src/models/appmonitor-request-update-app-monitor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.appmonitorApi.updateAppMonitor(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AppmonitorApi.UpdateAppMonitorError](src/resources/appmonitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.appmonitorApi.updateAppMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AppmonitorApi.UpdateAppMonitorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CanaryApi

> Source: [CanaryApi](src/resources/canary-api.ts)

<details>
<summary><code>createCanary(request?: CanaryApi.CreateCanaryRequest, options?: RequestOptions): ApiPromise&lt;CreateCanaryResponse, CanaryApi.CreateCanaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a canary. Canaries are scripts that monitor your endpoints and APIs from the outside-in. Canaries help you check the availability and latency of your web services and troubleshoot anomalies by investigating load time data, screenshots of the UI, logs, and metrics. You can set up a canary to run continuously or just once. Do not use CreateCanary to modify an existing canary. Use UpdateCanary instead. To create canaries, you must have the CloudWatchSyntheticsFullAccess policy. If you are creating a new IAM role for the canary, you also need the iam:CreateRole, iam:CreatePolicy and iam:AttachRolePolicy permissions. For more information, see Necessary Roles and Permissions. Do not include secrets or proprietary information in your canary names. The canary name makes up part of the Amazon Resource Name (ARN) for the canary, and the ARN is included in outbound calls over the internet. For more information, see Security Considerations for Synthetics Canaries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.canaryApi.createCanary();
  // TODO: Handle 'response' of type CreateCanaryResponse
} catch (err) {
  // TODO: Handle 'err' of type CanaryApi.CreateCanaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.canaryApi.createCanary().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCanaryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CanaryRequest](src/models/canary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.canaryApi.createCanary(request)`

- **OnSuccess**: <code>[CreateCanaryResponse](src/models/create-canary-response.ts)</code>
- **OnError**: throws <code>[CanaryApi.CreateCanaryError](src/resources/canary-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.canaryApi.createCanary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCanaryResponse, CanaryApi.CreateCanaryError&gt;</code>, with `result.value` of type <code>[CreateCanaryResponse](src/models/create-canary-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCanary(request: CanaryApi.DeleteCanaryRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CanaryApi.DeleteCanaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes the specified canary. If the canary's ProvisionedResourceCleanup field is set to AUTOMATIC or you specify DeleteLambda in this operation as true, CloudWatch Synthetics also deletes the Lambda functions and layers that are used by the canary. Other resources used and created by the canary are not automatically deleted. After you delete a canary, you should also delete the following: The CloudWatch alarms created for this canary. These alarms have a name of Synthetics-Alarm-first-198-characters-of-canary-name-canaryId-alarm number Amazon S3 objects and buckets, such as the canary's artifact location. IAM roles created for the canary. If they were created in the console, these roles have the name role/service-role/CloudWatchSyntheticsRole-First-21-Characters-of-CanaryName CloudWatch Logs log groups created for the canary. These logs groups have the name /aws/lambda/cwsyn-First-21-Characters-of-CanaryName Before you delete a canary, you might want to use GetCanary to display the information about this canary. Make note of the information returned by this operation so that you can delete these resources after you delete the canary.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.canaryApi.deleteCanary({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CanaryApi.DeleteCanaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.canaryApi.deleteCanary({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the canary that you want to delete. To find the names of your canaries, use DescribeCanaries. |
| <code>deleteLambda?</code> | <code>boolean</code> | Specifies whether to also delete the Lambda functions and layers used by this canary. The default is false. Your setting for this parameter is used only if the canary doesn't have AUTOMATIC for its ProvisionedResourceCleanup field. If that field is set to AUTOMATIC, then the Lambda functions and layers will be deleted when this canary is deleted. Type: Boolean |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.canaryApi.deleteCanary(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CanaryApi.DeleteCanaryError](src/resources/canary-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.canaryApi.deleteCanary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CanaryApi.DeleteCanaryError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCanaries(request?: CanaryApi.DescribeCanariesRequest, options?: RequestOptions): ApiPromise&lt;DescribeCanariesResponse, CanaryApi.DescribeCanariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns a list of the canaries in your account, along with full details about each canary. This operation supports resource-level authorization using an IAM policy and the Names parameter. If you specify the Names parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response. You are required to use the Names parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see Limiting a user to viewing specific canaries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.canaryApi.describeCanaries();
  // TODO: Handle 'response' of type DescribeCanariesResponse
} catch (err) {
  // TODO: Handle 'err' of type CanaryApi.DescribeCanariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.canaryApi.describeCanaries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeCanariesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CanariesRequest](src/models/canaries-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.canaryApi.describeCanaries(request)`

- **OnSuccess**: <code>[DescribeCanariesResponse](src/models/describe-canaries-response.ts)</code>
- **OnError**: throws <code>[CanaryApi.DescribeCanariesError](src/resources/canary-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.canaryApi.describeCanaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeCanariesResponse, CanaryApi.DescribeCanariesError&gt;</code>, with `result.value` of type <code>[DescribeCanariesResponse](src/models/describe-canaries-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCanariesLastRun(request?: CanaryApi.DescribeCanariesLastRunRequest, options?: RequestOptions): ApiPromise&lt;DescribeCanariesLastRunResponse, CanaryApi.DescribeCanariesLastRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to see information from the most recent run of each canary that you have created. This operation supports resource-level authorization using an IAM policy and the Names parameter. If you specify the Names parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response. You are required to use the Names parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see Limiting a user to viewing specific canaries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.canaryApi.describeCanariesLastRun();
  // TODO: Handle 'response' of type DescribeCanariesLastRunResponse
} catch (err) {
  // TODO: Handle 'err' of type CanaryApi.DescribeCanariesLastRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.canaryApi.describeCanariesLastRun().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeCanariesLastRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CanariesLastRunRequest](src/models/canaries-last-run-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.canaryApi.describeCanariesLastRun(request)`

- **OnSuccess**: <code>[DescribeCanariesLastRunResponse](src/models/describe-canaries-last-run-response.ts)</code>
- **OnError**: throws <code>[CanaryApi.DescribeCanariesLastRunError](src/resources/canary-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.canaryApi.describeCanariesLastRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeCanariesLastRunResponse, CanaryApi.DescribeCanariesLastRunError&gt;</code>, with `result.value` of type <code>[DescribeCanariesLastRunResponse](src/models/describe-canaries-last-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCanary(request: CanaryApi.GetCanaryRequest, options?: RequestOptions): ApiPromise&lt;GetCanaryResponse, CanaryApi.GetCanaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves complete information about one canary. You must specify the name of the canary that you want. To get a list of canaries and their names, use DescribeCanaries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.canaryApi.getCanary({ name: "some example string" });
  // TODO: Handle 'response' of type GetCanaryResponse
} catch (err) {
  // TODO: Handle 'err' of type CanaryApi.GetCanaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.canaryApi.getCanary({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCanaryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the canary that you want details for. |
| <code>dryRunId?</code> | <code>string</code> | The DryRunId associated with an existing canary’s dry run. You can use this DryRunId to retrieve information about the dry run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.canaryApi.getCanary(request)`

- **OnSuccess**: <code>[GetCanaryResponse](src/models/get-canary-response.ts)</code>
- **OnError**: throws <code>[CanaryApi.GetCanaryError](src/resources/canary-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.canaryApi.getCanary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCanaryResponse, CanaryApi.GetCanaryError&gt;</code>, with `result.value` of type <code>[GetCanaryResponse](src/models/get-canary-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCanary(request: CanaryApi.UpdateCanaryRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CanaryApi.UpdateCanaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of a canary that has already been created. For multibrowser canaries, you can add or remove browsers by updating the browserConfig list in the update call. For example: To add Firefox to a canary that currently uses Chrome, specify browserConfigs as [CHROME, FIREFOX] To remove Firefox and keep only Chrome, specify browserConfigs as [CHROME] You can't use this operation to update the tags of an existing canary. To change the tags of an existing canary, use TagResource. When you use the dryRunId field when updating a canary, the only other field you can provide is the Schedule. Adding any other field will thrown an exception.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.canaryApi.updateCanary({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CanaryApi.UpdateCanaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.canaryApi.updateCanary({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the canary that you want to update. To find the names of your canaries, use DescribeCanaries. You cannot change the name of a canary that has already been created. |
| <code>body?</code> | <code>[CanaryRequestUpdateCanary](src/models/canary-request-update-canary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.canaryApi.updateCanary(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CanaryApi.UpdateCanaryError](src/resources/canary-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.canaryApi.updateCanary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CanaryApi.UpdateCanaryError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Component

> Source: [Component](src/resources/component.ts)

<details>
<summary><code>createComponent(request: Component.CreateComponentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Component.CreateComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a custom component by grouping similar standalone instances to monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.component.createComponent({
    xAmzTarget: XAmzTargetAmazonCloudWatchComponentApi.Ec2WindowsBarleyServiceCreateComponent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Component.CreateComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.component
  .createComponent({
    xAmzTarget: XAmzTargetAmazonCloudWatchComponentApi.Ec2WindowsBarleyServiceCreateComponent,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchComponentApi](src/models/xamz-target-amazon-cloud-watch-component-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.component.createComponent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Component.CreateComponentError](src/resources/component.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.component.createComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Component.CreateComponentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteComponent(request: Component.DeleteComponentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Component.DeleteComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Ungroups a custom component. When you ungroup custom components, all applicable monitors that are set up for the component are removed and the instances revert to their standalone status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.component.deleteComponent({
    xAmzTarget: XAmzTargetDeleteComponent.Ec2WindowsBarleyServiceDeleteComponent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Component.DeleteComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.component
  .deleteComponent({ xAmzTarget: XAmzTargetDeleteComponent.Ec2WindowsBarleyServiceDeleteComponent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteComponent](src/models/xamz-target-delete-component.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.component.deleteComponent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Component.DeleteComponentError](src/resources/component.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.component.deleteComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Component.DeleteComponentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeComponent(request: Component.DescribeComponentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Component.DescribeComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a component and lists the resources that are grouped together in a component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.component.describeComponent({
    xAmzTarget: XAmzTargetDescribeComponent.Ec2WindowsBarleyServiceDescribeComponent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Component.DescribeComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.component
  .describeComponent({ xAmzTarget: XAmzTargetDescribeComponent.Ec2WindowsBarleyServiceDescribeComponent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeComponent](src/models/xamz-target-describe-component.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.component.describeComponent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Component.DescribeComponentError](src/resources/component.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.component.describeComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Component.DescribeComponentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComponents(request: Component.ListComponentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Component.ListComponentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the auto-grouped, standalone, and custom components of the application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.component.listComponents({
    xAmzTarget: XAmzTargetListComponents.Ec2WindowsBarleyServiceListComponents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Component.ListComponentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.component
  .listComponents({ xAmzTarget: XAmzTargetListComponents.Ec2WindowsBarleyServiceListComponents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListComponents](src/models/xamz-target-list-components.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.component.listComponents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Component.ListComponentsError](src/resources/component.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.component.listComponents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Component.ListComponentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateComponent(request: Component.UpdateComponentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Component.UpdateComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the custom component name and/or the list of resources that make up the component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.component.updateComponent({
    xAmzTarget: XAmzTargetUpdateComponent.Ec2WindowsBarleyServiceUpdateComponent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Component.UpdateComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.component
  .updateComponent({ xAmzTarget: XAmzTargetUpdateComponent.Ec2WindowsBarleyServiceUpdateComponent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateComponent](src/models/xamz-target-update-component.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.component.updateComponent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Component.UpdateComponentError](src/resources/component.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.component.updateComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Component.UpdateComponentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Dashboards

> Source: [Dashboards](src/resources/dashboards.ts)

<details>
<summary><code>deleteDashboards(request: Dashboards.DeleteDashboardsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Dashboards.DeleteDashboardsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, the operation attempts to delete as many dashboards as possible.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboards.deleteDashboards({
    xAmzTarget: XAmzTargetAmazonCloudWatchDashboardsApi.GraniteServiceVersion20100801DeleteDashboards,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.DeleteDashboardsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards
  .deleteDashboards({
    xAmzTarget: XAmzTargetAmazonCloudWatchDashboardsApi.GraniteServiceVersion20100801DeleteDashboards,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchDashboardsApi](src/models/xamz-target-amazon-cloud-watch-dashboards-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.deleteDashboards(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboards.DeleteDashboardsError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.deleteDashboards(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboards.DeleteDashboardsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDashboard(request: Dashboards.GetDashboardRequest, options?: RequestOptions): ApiPromise&lt;undefined, Dashboards.GetDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays the details of the dashboard that you specify. To copy an existing dashboard, use GetDashboard, and then use the data returned within DashboardBody as the template for the new dashboard when you call PutDashboard to create the copy. You might have recently enabled an opt-in Region (Region that is disabled by default) for your account. In that Region, GetDashboard can return an access denied error for up to 24 hours after you enable the Region. This delay occurs while dashboard data propagates. The error does not indicate a problem with your permissions. Because dashboards are global, you can call GetDashboard in any other enabled Region, or retry after propagation completes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboards.getDashboard({
    xAmzTarget: XAmzTargetGetDashboard.GraniteServiceVersion20100801GetDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.GetDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards
  .getDashboard({ xAmzTarget: XAmzTargetGetDashboard.GraniteServiceVersion20100801GetDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDashboard](src/models/xamz-target-get-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.getDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboards.GetDashboardError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.getDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboards.GetDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDashboards(request: Dashboards.ListDashboardsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Dashboards.ListDashboardsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the dashboards for your account. If you include DashboardNamePrefix, only those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in your account are listed. ListDashboards returns up to 1000 results on one page. If there are more than 1000 dashboards, you can call ListDashboards again and include the value you received for NextToken in the first call, to receive the next 1000 results. You might have recently enabled an opt-in Region (Region that is disabled by default) for your account. In that Region, ListDashboards can return an access denied error for up to 24 hours after you enable the Region. This delay occurs while dashboard data propagates. The error does not indicate a problem with your permissions. Because dashboards are global, you can call ListDashboards in any other enabled Region, or retry after propagation completes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboards.listDashboards({
    xAmzTarget: XAmzTargetListDashboards.GraniteServiceVersion20100801ListDashboards,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.ListDashboardsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards
  .listDashboards({ xAmzTarget: XAmzTargetListDashboards.GraniteServiceVersion20100801ListDashboards })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDashboards](src/models/xamz-target-list-dashboards.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.listDashboards(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboards.ListDashboardsError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.listDashboards(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboards.ListDashboardsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDashboard(request: Dashboards.PutDashboardRequest, options?: RequestOptions): ApiPromise&lt;undefined, Dashboards.PutDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a dashboard if it does not already exist, or updates an existing dashboard. If you update a dashboard, the entire contents are replaced with what you specify here. All dashboards in your account are global, not region-specific. A simple way to create a dashboard using PutDashboard is to copy an existing dashboard. To copy an existing dashboard using the console, you can load the dashboard and then use the View/edit source command in the Actions menu to display the JSON block for that dashboard. Another way to copy a dashboard is to use GetDashboard, and then use the data returned within DashboardBody as the template for the new dashboard when you call PutDashboard. When you create a dashboard with PutDashboard, a good practice is to add a text widget at the top of the dashboard with a message that the dashboard was created by script and should not be changed in the console. This message could also point console users to the location of the DashboardBody script or the CloudFormation template used to create the dashboard.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboards.putDashboard({
    xAmzTarget: XAmzTargetPutDashboard.GraniteServiceVersion20100801PutDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.PutDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards
  .putDashboard({ xAmzTarget: XAmzTargetPutDashboard.GraniteServiceVersion20100801PutDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDashboard](src/models/xamz-target-put-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.putDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboards.PutDashboardError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.putDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboards.PutDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataProtectionPolicy

> Source: [DataProtectionPolicy](src/resources/data-protection-policy.ts)

<details>
<summary><code>deleteDataProtectionPolicy(request: DataProtectionPolicy.DeleteDataProtectionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataProtectionPolicy.DeleteDataProtectionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the data protection policy from the specified log group. For more information about data protection policies, see PutDataProtectionPolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataProtectionPolicy.deleteDataProtectionPolicy({
    xAmzTarget: XAmzTargetAmazonCloudWatchDataProtectionPolicyApi.Logs20140328DeleteDataProtectionPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataProtectionPolicy.DeleteDataProtectionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProtectionPolicy
  .deleteDataProtectionPolicy({
    xAmzTarget: XAmzTargetAmazonCloudWatchDataProtectionPolicyApi.Logs20140328DeleteDataProtectionPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchDataProtectionPolicyApi](src/models/xamz-target-amazon-cloud-watch-data-protection-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProtectionPolicy.deleteDataProtectionPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataProtectionPolicy.DeleteDataProtectionPolicyError](src/resources/data-protection-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProtectionPolicy.deleteDataProtectionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataProtectionPolicy.DeleteDataProtectionPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataProtectionPolicy(request: DataProtectionPolicy.GetDataProtectionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataProtectionPolicy.GetDataProtectionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a log group data protection policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataProtectionPolicy.getDataProtectionPolicy({
    xAmzTarget: XAmzTargetGetDataProtectionPolicy.Logs20140328GetDataProtectionPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataProtectionPolicy.GetDataProtectionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProtectionPolicy
  .getDataProtectionPolicy({
    xAmzTarget: XAmzTargetGetDataProtectionPolicy.Logs20140328GetDataProtectionPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDataProtectionPolicy](src/models/xamz-target-get-data-protection-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProtectionPolicy.getDataProtectionPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataProtectionPolicy.GetDataProtectionPolicyError](src/resources/data-protection-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProtectionPolicy.getDataProtectionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataProtectionPolicy.GetDataProtectionPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDataProtectionPolicy(request: DataProtectionPolicy.PutDataProtectionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DataProtectionPolicy.PutDataProtectionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data protection policy for the specified log group. A data protection policy can help safeguard sensitive data that's ingested by the log group by auditing and masking the sensitive log data. Sensitive data is detected and masked when it is ingested into the log group. When you set a data protection policy, log events ingested into the log group before that time are not masked. By default, when a user views a log event that includes masked data, the sensitive data is replaced by asterisks. A user who has the logs:Unmask permission can use a GetLogEvents or FilterLogEvents operation with the unmask parameter set to true to view the unmasked log events. Users with the logs:Unmask can also view unmasked data in the CloudWatch Logs console by running a CloudWatch Logs Insights query with the unmask query command. For more information, including a list of types of data that can be audited and masked, see Protect sensitive log data with masking. The PutDataProtectionPolicy operation applies to only the specified log group. You can also use PutAccountPolicy to create an account-level data protection policy that applies to all log groups in the account, including both existing lo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataProtectionPolicy.putDataProtectionPolicy({
    xAmzTarget: XAmzTargetPutDataProtectionPolicy.Logs20140328PutDataProtectionPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataProtectionPolicy.PutDataProtectionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProtectionPolicy
  .putDataProtectionPolicy({
    xAmzTarget: XAmzTargetPutDataProtectionPolicy.Logs20140328PutDataProtectionPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDataProtectionPolicy](src/models/xamz-target-put-data-protection-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProtectionPolicy.putDataProtectionPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataProtectionPolicy.PutDataProtectionPolicyError](src/resources/data-protection-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProtectionPolicy.putDataProtectionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataProtectionPolicy.PutDataProtectionPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DeliveryApi

> Source: [DeliveryApi](src/resources/delivery-api.ts)

<details>
<summary><code>createDelivery(request: DeliveryApi.CreateDeliveryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryApi.CreateDeliveryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a delivery. A delivery is a connection between a logical delivery source and a logical delivery destination that you have already created. Only some Amazon Web Services services support being configured as a delivery source using this operation. These services are listed as Supported [V2 Permissions] in the table at Enabling logging from Amazon Web Services services. A delivery destination can represent a log group in CloudWatch Logs, an Amazon S3 bucket, a delivery stream in Firehose, or X-Ray. To configure logs delivery between a supported Amazon Web Services service and a destination, you must do the following: Create a delivery source, which is a logical object that represents the resource that is actually sending the logs. For more information, see PutDeliverySource. Create a delivery destination, which is a logical object that represents the actual delivery destination. For more information, see PutDeliveryDestination. If you are delivering logs cross-account, you must use PutDeliveryDestinationPolicy in the destination account to assign an IAM policy to the destination. This policy allows delivery to that destination. Use CreateDelivery to create a delivery by pairin

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryApi.createDelivery({
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliveryApi.Logs20140328CreateDelivery,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryApi.CreateDeliveryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryApi
  .createDelivery({ xAmzTarget: XAmzTargetAmazonCloudWatchDeliveryApi.Logs20140328CreateDelivery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchDeliveryApi](src/models/xamz-target-amazon-cloud-watch-delivery-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryApi.createDelivery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryApi.CreateDeliveryError](src/resources/delivery-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryApi.createDelivery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryApi.CreateDeliveryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDelivery(request: DeliveryApi.DeleteDeliveryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryApi.DeleteDeliveryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a delivery. A delivery is a connection between a logical delivery source and a logical delivery destination. Deleting a delivery only deletes the connection between the delivery source and delivery destination. It does not delete the delivery destination or the delivery source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryApi.deleteDelivery({
    xAmzTarget: XAmzTargetDeleteDelivery.Logs20140328DeleteDelivery,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryApi.DeleteDeliveryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryApi
  .deleteDelivery({ xAmzTarget: XAmzTargetDeleteDelivery.Logs20140328DeleteDelivery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDelivery](src/models/xamz-target-delete-delivery.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryApi.deleteDelivery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryApi.DeleteDeliveryError](src/resources/delivery-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryApi.deleteDelivery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryApi.DeleteDeliveryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDeliveries(request: DeliveryApi.DescribeDeliveriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryApi.DescribeDeliveriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the deliveries that have been created in the account. A delivery is a connection between a delivery source and a delivery destination . A delivery source represents an Amazon Web Services resource that sends logs to an logs delivery destination. The destination can be CloudWatch Logs, Amazon S3, Firehose or X-Ray. Only some Amazon Web Services services support being configured as a delivery source. These services are listed in Enable logging from Amazon Web Services services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryApi.describeDeliveries({
    xAmzTarget: XAmzTargetDescribeDeliveries.Logs20140328DescribeDeliveries,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryApi.DescribeDeliveriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryApi
  .describeDeliveries({ xAmzTarget: XAmzTargetDescribeDeliveries.Logs20140328DescribeDeliveries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDeliveries](src/models/xamz-target-describe-deliveries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryApi.describeDeliveries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryApi.DescribeDeliveriesError](src/resources/delivery-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryApi.describeDeliveries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryApi.DescribeDeliveriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDelivery(request: DeliveryApi.GetDeliveryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryApi.GetDeliveryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns complete information about one logical delivery. A delivery is a connection between a delivery source and a delivery destination . A delivery source represents an Amazon Web Services resource that sends logs to an logs delivery destination. The destination can be CloudWatch Logs, Amazon S3, or Firehose. Only some Amazon Web Services services support being configured as a delivery source. These services are listed in Enable logging from Amazon Web Services services. You need to specify the delivery id in this operation. You can find the IDs of the deliveries in your account with the DescribeDeliveries operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryApi.getDelivery({ xAmzTarget: XAmzTargetGetDelivery.Logs20140328GetDelivery });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryApi.GetDeliveryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryApi
  .getDelivery({ xAmzTarget: XAmzTargetGetDelivery.Logs20140328GetDelivery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDelivery](src/models/xamz-target-get-delivery.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryApi.getDelivery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryApi.GetDeliveryError](src/resources/delivery-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryApi.getDelivery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryApi.GetDeliveryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DeliveryDestinationApi

> Source: [DeliveryDestinationApi](src/resources/delivery-destination-api.ts)

<details>
<summary><code>deleteDeliveryDestination(request: DeliveryDestinationApi.DeleteDeliveryDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryDestinationApi.DeleteDeliveryDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a delivery destination. A delivery is a connection between a logical delivery source and a logical delivery destination. You can't delete a delivery destination if any current deliveries are associated with it. To find whether any deliveries are associated with this delivery destination, use the DescribeDeliveries operation and check the deliveryDestinationArn field in the results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryDestinationApi.deleteDeliveryDestination({
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliveryDestinationApi.Logs20140328DeleteDeliveryDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryDestinationApi.DeleteDeliveryDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryDestinationApi
  .deleteDeliveryDestination({
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliveryDestinationApi.Logs20140328DeleteDeliveryDestination,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchDeliveryDestinationApi](src/models/xamz-target-amazon-cloud-watch-delivery-destination-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryDestinationApi.deleteDeliveryDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryDestinationApi.DeleteDeliveryDestinationError](src/resources/delivery-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryDestinationApi.deleteDeliveryDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryDestinationApi.DeleteDeliveryDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDeliveryDestinations(request: DeliveryDestinationApi.DescribeDeliveryDestinationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryDestinationApi.DescribeDeliveryDestinationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the delivery destinations that have been created in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryDestinationApi.describeDeliveryDestinations({
    xAmzTarget: XAmzTargetDescribeDeliveryDestinations.Logs20140328DescribeDeliveryDestinations,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryDestinationApi.DescribeDeliveryDestinationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryDestinationApi
  .describeDeliveryDestinations({
    xAmzTarget: XAmzTargetDescribeDeliveryDestinations.Logs20140328DescribeDeliveryDestinations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDeliveryDestinations](src/models/xamz-target-describe-delivery-destinations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryDestinationApi.describeDeliveryDestinations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryDestinationApi.DescribeDeliveryDestinationsError](src/resources/delivery-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryDestinationApi.describeDeliveryDestinations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryDestinationApi.DescribeDeliveryDestinationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeliveryDestination(request: DeliveryDestinationApi.GetDeliveryDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryDestinationApi.GetDeliveryDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves complete information about one delivery destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryDestinationApi.getDeliveryDestination({
    xAmzTarget: XAmzTargetGetDeliveryDestination.Logs20140328GetDeliveryDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryDestinationApi.GetDeliveryDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryDestinationApi
  .getDeliveryDestination({ xAmzTarget: XAmzTargetGetDeliveryDestination.Logs20140328GetDeliveryDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDeliveryDestination](src/models/xamz-target-get-delivery-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryDestinationApi.getDeliveryDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryDestinationApi.GetDeliveryDestinationError](src/resources/delivery-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryDestinationApi.getDeliveryDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryDestinationApi.GetDeliveryDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDeliveryDestination(request: DeliveryDestinationApi.PutDeliveryDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryDestinationApi.PutDeliveryDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a logical delivery destination. A delivery destination is an Amazon Web Services resource that represents an Amazon Web Services service that logs can be sent to. CloudWatch Logs, Amazon S3, and Firehose are supported as logs delivery destinations and X-Ray as the trace delivery destination. To configure logs delivery between a supported Amazon Web Services service and a destination, you must do the following: Create a delivery source, which is a logical object that represents the resource that is actually sending the logs. For more information, see PutDeliverySource. Use PutDeliveryDestination to create a delivery destination in the same account of the actual delivery destination. The delivery destination that you create is a logical object that represents the actual delivery destination. If you are delivering logs cross-account, you must use PutDeliveryDestinationPolicy in the destination account to assign an IAM policy to the destination. This policy allows delivery to that destination. Use CreateDelivery to create a delivery by pairing exactly one delivery source and one delivery destination. For more information, see CreateDelivery. You can configure a singl

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryDestinationApi.putDeliveryDestination({
    xAmzTarget: XAmzTargetPutDeliveryDestination.Logs20140328PutDeliveryDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryDestinationApi.PutDeliveryDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryDestinationApi
  .putDeliveryDestination({ xAmzTarget: XAmzTargetPutDeliveryDestination.Logs20140328PutDeliveryDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDeliveryDestination](src/models/xamz-target-put-delivery-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryDestinationApi.putDeliveryDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryDestinationApi.PutDeliveryDestinationError](src/resources/delivery-destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryDestinationApi.putDeliveryDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryDestinationApi.PutDeliveryDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DeliveryDestinationPolicy

> Source: [DeliveryDestinationPolicy](src/resources/delivery-destination-policy.ts)

<details>
<summary><code>deleteDeliveryDestinationPolicy(request: DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a delivery destination policy. For more information about these policies, see PutDeliveryDestinationPolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryDestinationPolicy.deleteDeliveryDestinationPolicy({
    xAmzTarget:
      XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi.Logs20140328DeleteDeliveryDestinationPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryDestinationPolicy
  .deleteDeliveryDestinationPolicy({
    xAmzTarget:
      XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi.Logs20140328DeleteDeliveryDestinationPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchDeliveryDestinationPolicyApi](src/models/xamz-target-amazon-cloud-watch-delivery-destination-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryDestinationPolicy.deleteDeliveryDestinationPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError](src/resources/delivery-destination-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryDestinationPolicy.deleteDeliveryDestinationPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryDestinationPolicy.DeleteDeliveryDestinationPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeliveryDestinationPolicy(request: DeliveryDestinationPolicy.GetDeliveryDestinationPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the delivery destination policy assigned to the delivery destination that you specify. For more information about delivery destinations and their policies, see PutDeliveryDestinationPolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryDestinationPolicy.getDeliveryDestinationPolicy({
    xAmzTarget: XAmzTargetGetDeliveryDestinationPolicy.Logs20140328GetDeliveryDestinationPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryDestinationPolicy
  .getDeliveryDestinationPolicy({
    xAmzTarget: XAmzTargetGetDeliveryDestinationPolicy.Logs20140328GetDeliveryDestinationPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDeliveryDestinationPolicy](src/models/xamz-target-get-delivery-destination-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryDestinationPolicy.getDeliveryDestinationPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError](src/resources/delivery-destination-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryDestinationPolicy.getDeliveryDestinationPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryDestinationPolicy.GetDeliveryDestinationPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDeliveryDestinationPolicy(request: DeliveryDestinationPolicy.PutDeliveryDestinationPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and assigns an IAM policy that grants permissions to CloudWatch Logs to deliver logs cross-account to a specified destination in this account. To configure the delivery of logs from an Amazon Web Services service in another account to a logs delivery destination in the current account, you must do the following: Create a delivery source, which is a logical object that represents the resource that is actually sending the logs. For more information, see PutDeliverySource. Create a delivery destination, which is a logical object that represents the actual delivery destination. For more information, see PutDeliveryDestination. Use this operation in the destination account to assign an IAM policy to the destination. This policy allows delivery to that destination. Create a delivery by pairing exactly one delivery source and one delivery destination. For more information, see CreateDelivery. Only some Amazon Web Services services support being configured as a delivery source. These services are listed as Supported [V2 Permissions] in the table at Enabling logging from Amazon Web Services services. The contents of the policy must include two statements. One statement enables gener

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryDestinationPolicy.putDeliveryDestinationPolicy({
    xAmzTarget: XAmzTargetPutDeliveryDestinationPolicy.Logs20140328PutDeliveryDestinationPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryDestinationPolicy
  .putDeliveryDestinationPolicy({
    xAmzTarget: XAmzTargetPutDeliveryDestinationPolicy.Logs20140328PutDeliveryDestinationPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDeliveryDestinationPolicy](src/models/xamz-target-put-delivery-destination-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryDestinationPolicy.putDeliveryDestinationPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError](src/resources/delivery-destination-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryDestinationPolicy.putDeliveryDestinationPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryDestinationPolicy.PutDeliveryDestinationPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DeliverySourceApi

> Source: [DeliverySourceApi](src/resources/delivery-source-api.ts)

<details>
<summary><code>deleteDeliverySource(request: DeliverySourceApi.DeleteDeliverySourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliverySourceApi.DeleteDeliverySourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a delivery source. A delivery is a connection between a logical delivery source and a logical delivery destination. You can't delete a delivery source if any current deliveries are associated with it. To find whether any deliveries are associated with this delivery source, use the DescribeDeliveries operation and check the deliverySourceName field in the results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliverySourceApi.deleteDeliverySource({
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliverySourceApi.Logs20140328DeleteDeliverySource,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliverySourceApi.DeleteDeliverySourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliverySourceApi
  .deleteDeliverySource({
    xAmzTarget: XAmzTargetAmazonCloudWatchDeliverySourceApi.Logs20140328DeleteDeliverySource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchDeliverySourceApi](src/models/xamz-target-amazon-cloud-watch-delivery-source-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliverySourceApi.deleteDeliverySource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliverySourceApi.DeleteDeliverySourceError](src/resources/delivery-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliverySourceApi.deleteDeliverySource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliverySourceApi.DeleteDeliverySourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDeliverySources(request: DeliverySourceApi.DescribeDeliverySourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliverySourceApi.DescribeDeliverySourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the delivery sources that have been created in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliverySourceApi.describeDeliverySources({
    xAmzTarget: XAmzTargetDescribeDeliverySources.Logs20140328DescribeDeliverySources,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliverySourceApi.DescribeDeliverySourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliverySourceApi
  .describeDeliverySources({
    xAmzTarget: XAmzTargetDescribeDeliverySources.Logs20140328DescribeDeliverySources,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDeliverySources](src/models/xamz-target-describe-delivery-sources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliverySourceApi.describeDeliverySources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliverySourceApi.DescribeDeliverySourcesError](src/resources/delivery-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliverySourceApi.describeDeliverySources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliverySourceApi.DescribeDeliverySourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeliverySource(request: DeliverySourceApi.GetDeliverySourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliverySourceApi.GetDeliverySourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves complete information about one delivery source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliverySourceApi.getDeliverySource({
    xAmzTarget: XAmzTargetGetDeliverySource.Logs20140328GetDeliverySource,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliverySourceApi.GetDeliverySourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliverySourceApi
  .getDeliverySource({ xAmzTarget: XAmzTargetGetDeliverySource.Logs20140328GetDeliverySource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDeliverySource](src/models/xamz-target-get-delivery-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliverySourceApi.getDeliverySource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliverySourceApi.GetDeliverySourceError](src/resources/delivery-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliverySourceApi.getDeliverySource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliverySourceApi.GetDeliverySourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDeliverySource(request: DeliverySourceApi.PutDeliverySourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DeliverySourceApi.PutDeliverySourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a logical delivery source. A delivery source represents an Amazon Web Services resource that sends logs to an logs delivery destination. The destination can be CloudWatch Logs, Amazon S3, Firehose or X-Ray for sending traces. To configure logs delivery between a delivery destination and an Amazon Web Services service that is supported as a delivery source, you must do the following: Use PutDeliverySource to create a delivery source, which is a logical object that represents the resource that is actually sending the logs. Use PutDeliveryDestination to create a delivery destination, which is a logical object that represents the actual delivery destination. For more information, see PutDeliveryDestination. If you are delivering logs cross-account, you must use PutDeliveryDestinationPolicy in the destination account to assign an IAM policy to the destination. This policy allows delivery to that destination. Use CreateDelivery to create a delivery by pairing exactly one delivery source and one delivery destination. For more information, see CreateDelivery. You can configure a single delivery source to send logs to multiple destinations by creating multiple deliveries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliverySourceApi.putDeliverySource({
    xAmzTarget: XAmzTargetPutDeliverySource.Logs20140328PutDeliverySource,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliverySourceApi.PutDeliverySourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliverySourceApi
  .putDeliverySource({ xAmzTarget: XAmzTargetPutDeliverySource.Logs20140328PutDeliverySource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDeliverySource](src/models/xamz-target-put-delivery-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliverySourceApi.putDeliverySource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliverySourceApi.PutDeliverySourceError](src/resources/delivery-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliverySourceApi.putDeliverySource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliverySourceApi.PutDeliverySourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DestinationApi

> Source: [DestinationApi](src/resources/destination-api.ts)

<details>
<summary><code>deleteDestination(request: DestinationApi.DeleteDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DestinationApi.DeleteDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified destination, and eventually disables all the subscription filters that publish to it. This operation does not delete the physical resource encapsulated by the destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.destinationApi.deleteDestination({
    xAmzTarget: XAmzTargetAmazonCloudWatchDestinationApi.Logs20140328DeleteDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type DestinationApi.DeleteDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationApi
  .deleteDestination({ xAmzTarget: XAmzTargetAmazonCloudWatchDestinationApi.Logs20140328DeleteDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchDestinationApi](src/models/xamz-target-amazon-cloud-watch-destination-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationApi.deleteDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DestinationApi.DeleteDestinationError](src/resources/destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationApi.deleteDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DestinationApi.DeleteDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDestinations(request: DestinationApi.DescribeDestinationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DestinationApi.DescribeDestinationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all your destinations. The results are ASCII-sorted by destination name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.destinationApi.describeDestinations({
    xAmzTarget: XAmzTargetDescribeDestinations.Logs20140328DescribeDestinations,
  });
} catch (err) {
  // TODO: Handle 'err' of type DestinationApi.DescribeDestinationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationApi
  .describeDestinations({ xAmzTarget: XAmzTargetDescribeDestinations.Logs20140328DescribeDestinations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDestinations](src/models/xamz-target-describe-destinations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationApi.describeDestinations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DestinationApi.DescribeDestinationsError](src/resources/destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationApi.describeDestinations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DestinationApi.DescribeDestinationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDestination(request: DestinationApi.PutDestinationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DestinationApi.PutDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a destination. This operation is used only to create destinations for cross-account subscriptions. A destination encapsulates a physical resource (such as an Amazon Kinesis stream). With a destination, you can subscribe to a real-time stream of log events for a different account, ingested using PutLogEvents. Through an access policy, a destination controls what is written to it. By default, PutDestination does not set any access policy with the destination, which means a cross-account user cannot call PutSubscriptionFilter against this destination. To enable this, the destination owner must call PutDestinationPolicy after PutDestination. To perform a PutDestination operation, you must also have the iam:PassRole permission.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.destinationApi.putDestination({
    xAmzTarget: XAmzTargetPutDestination.Logs20140328PutDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type DestinationApi.PutDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.destinationApi
  .putDestination({ xAmzTarget: XAmzTargetPutDestination.Logs20140328PutDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDestination](src/models/xamz-target-put-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.destinationApi.putDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DestinationApi.PutDestinationError](src/resources/destination-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.destinationApi.putDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DestinationApi.PutDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ExportTaskApi

> Source: [ExportTaskApi](src/resources/export-task-api.ts)

<details>
<summary><code>cancelExportTask(request: ExportTaskApi.CancelExportTaskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExportTaskApi.CancelExportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the specified export task. The task must be in the PENDING or RUNNING state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportTaskApi.cancelExportTask({
    xAmzTarget: XAmzTargetAmazonCloudWatchExportTaskApi.Logs20140328CancelExportTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportTaskApi.CancelExportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportTaskApi
  .cancelExportTask({ xAmzTarget: XAmzTargetAmazonCloudWatchExportTaskApi.Logs20140328CancelExportTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchExportTaskApi](src/models/xamz-target-amazon-cloud-watch-export-task-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportTaskApi.cancelExportTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportTaskApi.CancelExportTaskError](src/resources/export-task-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportTaskApi.cancelExportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportTaskApi.CancelExportTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createExportTask(request: ExportTaskApi.CreateExportTaskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExportTaskApi.CreateExportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an export task so that you can efficiently export data from a log group to an Amazon S3 bucket. When you perform a CreateExportTask operation, you must use credentials that have permission to write to the S3 bucket that you specify as the destination. Exporting log data to S3 buckets that are encrypted by KMS is supported. Exporting log data to Amazon S3 buckets that have S3 Object Lock enabled with a retention period is also supported. Exporting to S3 buckets that are encrypted with AES-256 is supported. This is an asynchronous call. If all the required information is provided, this operation initiates an export task and responds with the ID of the task. After the task has started, you can use DescribeExportTasks to get the status of the export task. Each account can only have one active (RUNNING or PENDING) export task at a time. To cancel an export task, use CancelExportTask. You can export logs from multiple log groups or multiple time ranges to the same S3 bucket. To separate log data for each export task, specify a prefix to be used as the Amazon S3 key prefix for all exported objects. We recommend that you don't regularly export to Amazon S3 as a way to continuously 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportTaskApi.createExportTask({
    xAmzTarget: XAmzTargetCreateExportTask.Logs20140328CreateExportTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportTaskApi.CreateExportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportTaskApi
  .createExportTask({ xAmzTarget: XAmzTargetCreateExportTask.Logs20140328CreateExportTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateExportTask](src/models/xamz-target-create-export-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportTaskApi.createExportTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportTaskApi.CreateExportTaskError](src/resources/export-task-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportTaskApi.createExportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportTaskApi.CreateExportTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeExportTasks(request: ExportTaskApi.DescribeExportTasksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExportTaskApi.DescribeExportTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the specified export tasks. You can list all your export tasks or filter the results based on task ID or task status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportTaskApi.describeExportTasks({
    xAmzTarget: XAmzTargetDescribeExportTasks.Logs20140328DescribeExportTasks,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportTaskApi.DescribeExportTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportTaskApi
  .describeExportTasks({ xAmzTarget: XAmzTargetDescribeExportTasks.Logs20140328DescribeExportTasks })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeExportTasks](src/models/xamz-target-describe-export-tasks.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportTaskApi.describeExportTasks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportTaskApi.DescribeExportTasksError](src/resources/export-task-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportTaskApi.describeExportTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportTaskApi.DescribeExportTasksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GroupApi

> Source: [GroupApi](src/resources/group-api.ts)

<details>
<summary><code>createGroup(request?: GroupApi.CreateGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateGroupResponse, GroupApi.CreateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a group which you can use to associate canaries with each other, including cross-Region canaries. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. Groups are global resources. When you create a group, it is replicated across Amazon Web Services Regions, and you can view it and add canaries to it from any Region. Although the group ARN format reflects the Region name where it was created, a group is not constrained to any Region. This means that you can put canaries from multiple Regions into the same group, and then use that group to view and manage all of those canaries in a single view. Groups are supported in all Regions except the Regions that are disabled by default. For more information about these Regions, see Enabling a Region. Each group can contain as many as 10 canaries. You can have as many as 20 groups in your account. Any single canary can be a member of up to 10 groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupApi.createGroup();
  // TODO: Handle 'response' of type CreateGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type GroupApi.CreateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupApi.createGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GroupRequest](src/models/group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupApi.createGroup(request)`

- **OnSuccess**: <code>[CreateGroupResponse](src/models/create-group-response.ts)</code>
- **OnError**: throws <code>[GroupApi.CreateGroupError](src/resources/group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupApi.createGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGroupResponse, GroupApi.CreateGroupError&gt;</code>, with `result.value` of type <code>[CreateGroupResponse](src/models/create-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroup(request: GroupApi.DeleteGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, GroupApi.DeleteGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a group. The group doesn't need to be empty to be deleted. If there are canaries in the group, they are not deleted when you delete the group. Groups are a global resource that appear in all Regions, but the request to delete a group must be made from its home Region. You can find the home Region of a group within its ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupApi.deleteGroup({ groupIdentifier: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type GroupApi.DeleteGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupApi.deleteGroup({ groupIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupIdentifier</code> | <code>string</code> | Specifies which group to delete. You can specify the group name, the ARN, or the group ID as the GroupIdentifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupApi.deleteGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[GroupApi.DeleteGroupError](src/resources/group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupApi.deleteGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, GroupApi.DeleteGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroup(request: GroupApi.GetGroupRequest, options?: RequestOptions): ApiPromise&lt;GetGroupResponse, GroupApi.GetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one group. Groups are a global resource, so you can use this operation from any Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupApi.getGroup({ groupIdentifier: "some example string" });
  // TODO: Handle 'response' of type GetGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type GroupApi.GetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupApi.getGroup({ groupIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupIdentifier</code> | <code>string</code> | Specifies the group to return information for. You can specify the group name, the ARN, or the group ID as the GroupIdentifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupApi.getGroup(request)`

- **OnSuccess**: <code>[GetGroupResponse](src/models/get-group-response.ts)</code>
- **OnError**: throws <code>[GroupApi.GetGroupError](src/resources/group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupApi.getGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGroupResponse, GroupApi.GetGroupError&gt;</code>, with `result.value` of type <code>[GetGroupResponse](src/models/get-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssociatedGroups(request: GroupApi.ListAssociatedGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListAssociatedGroupsResponse, GroupApi.ListAssociatedGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the groups that the specified canary is associated with. The canary that you specify must be in the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupApi.listAssociatedGroups({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListAssociatedGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type GroupApi.ListAssociatedGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupApi
  .listAssociatedGroups({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssociatedGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the canary that you want to view groups for. |
| <code>body?</code> | <code>[ResourceGroupsRequest](src/models/resource-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupApi.listAssociatedGroups(request)`

- **OnSuccess**: <code>[ListAssociatedGroupsResponse](src/models/list-associated-groups-response.ts)</code>
- **OnError**: throws <code>[GroupApi.ListAssociatedGroupsError](src/resources/group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupApi.listAssociatedGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssociatedGroupsResponse, GroupApi.ListAssociatedGroupsError&gt;</code>, with `result.value` of type <code>[ListAssociatedGroupsResponse](src/models/list-associated-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroups(request?: GroupApi.ListGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListGroupsResponse, GroupApi.ListGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The groups from all Regions are returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupApi.listGroups();
  // TODO: Handle 'response' of type ListGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type GroupApi.ListGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupApi.listGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GroupsRequest](src/models/groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupApi.listGroups(request)`

- **OnSuccess**: <code>[ListGroupsResponse](src/models/list-groups-response.ts)</code>
- **OnError**: throws <code>[GroupApi.ListGroupsError](src/resources/group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupApi.listGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupsResponse, GroupApi.ListGroupsError&gt;</code>, with `result.value` of type <code>[ListGroupsResponse](src/models/list-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ImportTask

> Source: [ImportTask](src/resources/import-task.ts)

<details>
<summary><code>cancelImportTask(request: ImportTask.CancelImportTaskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ImportTask.CancelImportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an active import task and stops importing data from the CloudTrail Lake Event Data Store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.importTask.cancelImportTask({
    xAmzTarget: XAmzTargetAmazonCloudWatchImportTaskApi.Logs20140328CancelImportTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ImportTask.CancelImportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.importTask
  .cancelImportTask({ xAmzTarget: XAmzTargetAmazonCloudWatchImportTaskApi.Logs20140328CancelImportTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchImportTaskApi](src/models/xamz-target-amazon-cloud-watch-import-task-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.importTask.cancelImportTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ImportTask.CancelImportTaskError](src/resources/import-task.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.importTask.cancelImportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ImportTask.CancelImportTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createImportTask(request: ImportTask.CreateImportTaskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ImportTask.CreateImportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an import from a data source to CloudWatch Log and creates a managed log group as the destination for the imported data. Currently, CloudTrail Event Data Store is the only supported data source. The import task must satisfy the following constraints: The specified source must be in an ACTIVE state. The API caller must have permissions to access the data in the provided source and to perform iam:PassRole on the provided import role which has the same permissions, as described below. The provided IAM role must trust the "cloudtrail.amazonaws.com" principal and have the following permissions: cloudtrail:GetEventDataStoreData logs:CreateLogGroup logs:CreateLogStream logs:PutResourcePolicy (If source has an associated Amazon Web Services KMS Key) kms:Decrypt (If source has an associated Amazon Web Services KMS Key) kms:GenerateDataKey Example IAM policy for provided import role: [ { "Effect": "Allow", "Action": "iam:PassRole", "Resource": "arn:aws:iam::123456789012:role/apiCallerCredentials", "Condition": { "StringLike": { "iam:AssociatedResourceARN": "arn:aws:logs:us-east-1:123456789012:log-group:aws/cloudtrail/f1d45bff-d0e3-4868-b5d9-2eb678aa32fb:*" } } }, { "Effect": "Allow", 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.importTask.createImportTask({
    xAmzTarget: XAmzTargetCreateImportTask.Logs20140328CreateImportTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ImportTask.CreateImportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.importTask
  .createImportTask({ xAmzTarget: XAmzTargetCreateImportTask.Logs20140328CreateImportTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateImportTask](src/models/xamz-target-create-import-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.importTask.createImportTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ImportTask.CreateImportTaskError](src/resources/import-task.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.importTask.createImportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ImportTask.CreateImportTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeImportTasks(request: ImportTask.DescribeImportTasksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ImportTask.DescribeImportTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists and describes import tasks, with optional filtering by import status and source ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.importTask.describeImportTasks({
    xAmzTarget: XAmzTargetDescribeImportTasks.Logs20140328DescribeImportTasks,
  });
} catch (err) {
  // TODO: Handle 'err' of type ImportTask.DescribeImportTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.importTask
  .describeImportTasks({ xAmzTarget: XAmzTargetDescribeImportTasks.Logs20140328DescribeImportTasks })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeImportTasks](src/models/xamz-target-describe-import-tasks.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.importTask.describeImportTasks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ImportTask.DescribeImportTasksError](src/resources/import-task.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.importTask.describeImportTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ImportTask.DescribeImportTasksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## IndexPolicyApi

> Source: [IndexPolicyApi](src/resources/index-policy-api.ts)

<details>
<summary><code>deleteIndexPolicy(request: IndexPolicyApi.DeleteIndexPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IndexPolicyApi.DeleteIndexPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a log-group level field index policy that was applied to a single log group. The indexing of the log events that happened before you delete the policy will still be used for as many as 30 days to improve CloudWatch Logs Insights queries. If the deleted policy included facet configurations, those facets will no longer be available for interactive exploration in the CloudWatch Logs Insights console for this log group. However, facet data is retained for up to 30 days. You can't use this operation to delete an account-level index policy. Instead, use DeleteAccountPolicy. If you delete a log-group level field index policy and there is an account-level field index policy, in a few minutes the log group begins using that account-wide policy to index new incoming log events. This operation only affects log group-level policies, including any facet configurations, and preserves any data source-based account policies that may apply to the log group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.indexPolicyApi.deleteIndexPolicy({
    xAmzTarget: XAmzTargetAmazonCloudWatchIndexPolicyApi.Logs20140328DeleteIndexPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type IndexPolicyApi.DeleteIndexPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexPolicyApi
  .deleteIndexPolicy({ xAmzTarget: XAmzTargetAmazonCloudWatchIndexPolicyApi.Logs20140328DeleteIndexPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchIndexPolicyApi](src/models/xamz-target-amazon-cloud-watch-index-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexPolicyApi.deleteIndexPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IndexPolicyApi.DeleteIndexPolicyError](src/resources/index-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexPolicyApi.deleteIndexPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IndexPolicyApi.DeleteIndexPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeIndexPolicies(request: IndexPolicyApi.DescribeIndexPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IndexPolicyApi.DescribeIndexPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the field index policies of the specified log group. For more information about field index policies, see PutIndexPolicy. If a specified log group has a log-group level index policy, that policy is returned by this operation. If a specified log group doesn't have a log-group level index policy, but an account-wide index policy applies to it, that account-wide policy is returned by this operation. To find information about only account-level policies, use DescribeAccountPolicies instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.indexPolicyApi.describeIndexPolicies({
    xAmzTarget: XAmzTargetDescribeIndexPolicies.Logs20140328DescribeIndexPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type IndexPolicyApi.DescribeIndexPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexPolicyApi
  .describeIndexPolicies({ xAmzTarget: XAmzTargetDescribeIndexPolicies.Logs20140328DescribeIndexPolicies })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeIndexPolicies](src/models/xamz-target-describe-index-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexPolicyApi.describeIndexPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IndexPolicyApi.DescribeIndexPoliciesError](src/resources/index-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexPolicyApi.describeIndexPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IndexPolicyApi.DescribeIndexPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putIndexPolicy(request: IndexPolicyApi.PutIndexPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IndexPolicyApi.PutIndexPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a field index policy for the specified log group. Only log groups in the Standard log class support field index policies. For more information about log classes, see Log classes. You can use field index policies to create field indexes on fields found in log events in the log group. Creating field indexes speeds up and lowers the costs for CloudWatch Logs Insights queries that reference those field indexes, because these queries attempt to skip the processing of log events that are known to not match the indexed field. Good fields to index are fields that you often need to query for and fields or values that match only a small fraction of the total log events. Common examples of indexes include request ID, session ID, userID, and instance IDs. For more information, see Create field indexes to improve query performance and reduce costs. You can configure indexed fields as facets to enable interactive exploration and filtering of your logs in the CloudWatch Logs Insights console. Facets allow you to view value distributions and counts for indexed fields without running queries. When you create a field index, you can optionally set it as a facet to enable this inter

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.indexPolicyApi.putIndexPolicy({
    xAmzTarget: XAmzTargetPutIndexPolicy.Logs20140328PutIndexPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type IndexPolicyApi.PutIndexPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.indexPolicyApi
  .putIndexPolicy({ xAmzTarget: XAmzTargetPutIndexPolicy.Logs20140328PutIndexPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutIndexPolicy](src/models/xamz-target-put-index-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.indexPolicyApi.putIndexPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IndexPolicyApi.PutIndexPolicyError](src/resources/index-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.indexPolicyApi.putIndexPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IndexPolicyApi.PutIndexPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InsightRuleApi

> Source: [InsightRuleApi](src/resources/insight-rule-api.ts)

<details>
<summary><code>deleteInsightRules(request: InsightRuleApi.DeleteInsightRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, InsightRuleApi.DeleteInsightRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes the specified Contributor Insights rules. If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.insightRuleApi.deleteInsightRules({
    xAmzTarget: XAmzTargetAmazonCloudWatchInsightRuleApi.GraniteServiceVersion20100801DeleteInsightRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type InsightRuleApi.DeleteInsightRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightRuleApi
  .deleteInsightRules({
    xAmzTarget: XAmzTargetAmazonCloudWatchInsightRuleApi.GraniteServiceVersion20100801DeleteInsightRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchInsightRuleApi](src/models/xamz-target-amazon-cloud-watch-insight-rule-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightRuleApi.deleteInsightRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InsightRuleApi.DeleteInsightRulesError](src/resources/insight-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightRuleApi.deleteInsightRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InsightRuleApi.DeleteInsightRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInsightRules(request: InsightRuleApi.DescribeInsightRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, InsightRuleApi.DescribeInsightRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all the Contributor Insights rules in your account. For more information about Contributor Insights, see Using Contributor Insights to Analyze High-Cardinality Data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.insightRuleApi.describeInsightRules({
    xAmzTarget: XAmzTargetDescribeInsightRules.GraniteServiceVersion20100801DescribeInsightRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type InsightRuleApi.DescribeInsightRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightRuleApi
  .describeInsightRules({
    xAmzTarget: XAmzTargetDescribeInsightRules.GraniteServiceVersion20100801DescribeInsightRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeInsightRules](src/models/xamz-target-describe-insight-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightRuleApi.describeInsightRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InsightRuleApi.DescribeInsightRulesError](src/resources/insight-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightRuleApi.describeInsightRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InsightRuleApi.DescribeInsightRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableInsightRules(request: InsightRuleApi.DisableInsightRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, InsightRuleApi.DisableInsightRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.insightRuleApi.disableInsightRules({
    xAmzTarget: XAmzTargetDisableInsightRules.GraniteServiceVersion20100801DisableInsightRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type InsightRuleApi.DisableInsightRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightRuleApi
  .disableInsightRules({
    xAmzTarget: XAmzTargetDisableInsightRules.GraniteServiceVersion20100801DisableInsightRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableInsightRules](src/models/xamz-target-disable-insight-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightRuleApi.disableInsightRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InsightRuleApi.DisableInsightRulesError](src/resources/insight-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightRuleApi.disableInsightRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InsightRuleApi.DisableInsightRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableInsightRules(request: InsightRuleApi.EnableInsightRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, InsightRuleApi.EnableInsightRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.insightRuleApi.enableInsightRules({
    xAmzTarget: XAmzTargetEnableInsightRules.GraniteServiceVersion20100801EnableInsightRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type InsightRuleApi.EnableInsightRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightRuleApi
  .enableInsightRules({
    xAmzTarget: XAmzTargetEnableInsightRules.GraniteServiceVersion20100801EnableInsightRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableInsightRules](src/models/xamz-target-enable-insight-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightRuleApi.enableInsightRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InsightRuleApi.EnableInsightRulesError](src/resources/insight-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightRuleApi.enableInsightRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InsightRuleApi.EnableInsightRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putInsightRule(request: InsightRuleApi.PutInsightRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, InsightRuleApi.PutInsightRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see Using Contributor Insights to Analyze High-Cardinality Data. If you create a rule, delete it, and then re-create it with the same name, historical data from the first time the rule was created might not be available.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.insightRuleApi.putInsightRule({
    xAmzTarget: XAmzTargetPutInsightRule.GraniteServiceVersion20100801PutInsightRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type InsightRuleApi.PutInsightRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insightRuleApi
  .putInsightRule({ xAmzTarget: XAmzTargetPutInsightRule.GraniteServiceVersion20100801PutInsightRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutInsightRule](src/models/xamz-target-put-insight-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insightRuleApi.putInsightRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InsightRuleApi.PutInsightRuleError](src/resources/insight-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insightRuleApi.putInsightRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InsightRuleApi.PutInsightRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Integration

> Source: [Integration](src/resources/integration.ts)

<details>
<summary><code>deleteIntegration(request: Integration.DeleteIntegrationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Integration.DeleteIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the integration between CloudWatch Logs and OpenSearch Service. If your integration has active vended logs dashboards, you must specify true for the force parameter, otherwise the operation will fail. If you delete the integration by setting force to true, all your vended logs dashboards powered by OpenSearch Service will be deleted and the data that was on them will no longer be accessible.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.integration.deleteIntegration({
    xAmzTarget: XAmzTargetAmazonCloudWatchIntegrationApi.Logs20140328DeleteIntegration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Integration.DeleteIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integration
  .deleteIntegration({ xAmzTarget: XAmzTargetAmazonCloudWatchIntegrationApi.Logs20140328DeleteIntegration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchIntegrationApi](src/models/xamz-target-amazon-cloud-watch-integration-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integration.deleteIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Integration.DeleteIntegrationError](src/resources/integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integration.deleteIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Integration.DeleteIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntegration(request: Integration.GetIntegrationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Integration.GetIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one integration between CloudWatch Logs and OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.integration.getIntegration({
    xAmzTarget: XAmzTargetGetIntegration.Logs20140328GetIntegration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Integration.GetIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integration
  .getIntegration({ xAmzTarget: XAmzTargetGetIntegration.Logs20140328GetIntegration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetIntegration](src/models/xamz-target-get-integration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integration.getIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Integration.GetIntegrationError](src/resources/integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integration.getIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Integration.GetIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIntegrations(request: Integration.ListIntegrationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Integration.ListIntegrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of integrations between CloudWatch Logs and other services in this account. Currently, only one integration can be created in an account, and this integration must be with OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.integration.listIntegrations({
    xAmzTarget: XAmzTargetListIntegrations.Logs20140328ListIntegrations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Integration.ListIntegrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integration
  .listIntegrations({ xAmzTarget: XAmzTargetListIntegrations.Logs20140328ListIntegrations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIntegrations](src/models/xamz-target-list-integrations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integration.listIntegrations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Integration.ListIntegrationsError](src/resources/integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integration.listIntegrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Integration.ListIntegrationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putIntegration(request: Integration.PutIntegrationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Integration.PutIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an integration between CloudWatch Logs and another service in this account. Currently, only integrations with OpenSearch Service are supported, and currently you can have only one integration in your account. Integrating with OpenSearch Service makes it possible for you to create curated vended logs dashboards, powered by OpenSearch Service analytics. For more information, see Vended log dashboards powered by Amazon OpenSearch Service. You can use this operation only to create a new integration. You can't modify an existing integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.integration.putIntegration({
    xAmzTarget: XAmzTargetPutIntegration.Logs20140328PutIntegration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Integration.PutIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.integration
  .putIntegration({ xAmzTarget: XAmzTargetPutIntegration.Logs20140328PutIntegration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutIntegration](src/models/xamz-target-put-integration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.integration.putIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Integration.PutIntegrationError](src/resources/integration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.integration.putIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Integration.PutIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LogAnomalyDetector

> Source: [LogAnomalyDetector](src/resources/log-anomaly-detector.ts)

<details>
<summary><code>createLogAnomalyDetector(request: LogAnomalyDetector.CreateLogAnomalyDetectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogAnomalyDetector.CreateLogAnomalyDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an anomaly detector that regularly scans one or more log groups and look for patterns and anomalies in the logs. An anomaly detector can help surface issues by automatically discovering anomalies in your log event traffic. An anomaly detector uses machine learning algorithms to scan log events and find patterns. A pattern is a shared text structure that recurs among your log fields. Patterns provide a useful tool for analyzing large sets of logs because a large number of log events can often be compressed into a few patterns. The anomaly detector uses pattern recognition to find anomalies, which are unusual log events. It uses the evaluationFrequency to compare current log events and patterns with trained baselines. Fields within a pattern are called tokens. Fields that vary within a pattern, such as a request ID or timestamp, are referred to as dynamic tokens and represented by . The following is an example of a pattern: [INFO] Request time: ms This pattern represents log events like [INFO] Request time: 327 ms and other similar log events that differ only by the number, in this csse 327. When the pattern is displayed, the different numbers are replaced by Any parts of log

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logAnomalyDetector.createLogAnomalyDetector({
    xAmzTarget: XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi.Logs20140328CreateLogAnomalyDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogAnomalyDetector.CreateLogAnomalyDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logAnomalyDetector
  .createLogAnomalyDetector({
    xAmzTarget: XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi.Logs20140328CreateLogAnomalyDetector,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchLogAnomalyDetectorApi](src/models/xamz-target-amazon-cloud-watch-log-anomaly-detector-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logAnomalyDetector.createLogAnomalyDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogAnomalyDetector.CreateLogAnomalyDetectorError](src/resources/log-anomaly-detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logAnomalyDetector.createLogAnomalyDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogAnomalyDetector.CreateLogAnomalyDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLogAnomalyDetector(request: LogAnomalyDetector.DeleteLogAnomalyDetectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogAnomalyDetector.DeleteLogAnomalyDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified CloudWatch Logs anomaly detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logAnomalyDetector.deleteLogAnomalyDetector({
    xAmzTarget: XAmzTargetDeleteLogAnomalyDetector.Logs20140328DeleteLogAnomalyDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogAnomalyDetector.DeleteLogAnomalyDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logAnomalyDetector
  .deleteLogAnomalyDetector({
    xAmzTarget: XAmzTargetDeleteLogAnomalyDetector.Logs20140328DeleteLogAnomalyDetector,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLogAnomalyDetector](src/models/xamz-target-delete-log-anomaly-detector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logAnomalyDetector.deleteLogAnomalyDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogAnomalyDetector.DeleteLogAnomalyDetectorError](src/resources/log-anomaly-detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logAnomalyDetector.deleteLogAnomalyDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogAnomalyDetector.DeleteLogAnomalyDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogAnomalyDetector(request: LogAnomalyDetector.GetLogAnomalyDetectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogAnomalyDetector.GetLogAnomalyDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the log anomaly detector that you specify. The KMS key ARN detected is valid.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logAnomalyDetector.getLogAnomalyDetector({
    xAmzTarget: XAmzTargetGetLogAnomalyDetector.Logs20140328GetLogAnomalyDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogAnomalyDetector.GetLogAnomalyDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logAnomalyDetector
  .getLogAnomalyDetector({ xAmzTarget: XAmzTargetGetLogAnomalyDetector.Logs20140328GetLogAnomalyDetector })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLogAnomalyDetector](src/models/xamz-target-get-log-anomaly-detector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logAnomalyDetector.getLogAnomalyDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogAnomalyDetector.GetLogAnomalyDetectorError](src/resources/log-anomaly-detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logAnomalyDetector.getLogAnomalyDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogAnomalyDetector.GetLogAnomalyDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLogAnomalyDetectors(request: LogAnomalyDetector.ListLogAnomalyDetectorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogAnomalyDetector.ListLogAnomalyDetectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the log anomaly detectors in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logAnomalyDetector.listLogAnomalyDetectors({
    xAmzTarget: XAmzTargetListLogAnomalyDetectors.Logs20140328ListLogAnomalyDetectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogAnomalyDetector.ListLogAnomalyDetectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logAnomalyDetector
  .listLogAnomalyDetectors({
    xAmzTarget: XAmzTargetListLogAnomalyDetectors.Logs20140328ListLogAnomalyDetectors,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLogAnomalyDetectors](src/models/xamz-target-list-log-anomaly-detectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logAnomalyDetector.listLogAnomalyDetectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogAnomalyDetector.ListLogAnomalyDetectorsError](src/resources/log-anomaly-detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logAnomalyDetector.listLogAnomalyDetectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogAnomalyDetector.ListLogAnomalyDetectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLogAnomalyDetector(request: LogAnomalyDetector.UpdateLogAnomalyDetectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogAnomalyDetector.UpdateLogAnomalyDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing log anomaly detector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logAnomalyDetector.updateLogAnomalyDetector({
    xAmzTarget: XAmzTargetUpdateLogAnomalyDetector.Logs20140328UpdateLogAnomalyDetector,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogAnomalyDetector.UpdateLogAnomalyDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logAnomalyDetector
  .updateLogAnomalyDetector({
    xAmzTarget: XAmzTargetUpdateLogAnomalyDetector.Logs20140328UpdateLogAnomalyDetector,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLogAnomalyDetector](src/models/xamz-target-update-log-anomaly-detector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logAnomalyDetector.updateLogAnomalyDetector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogAnomalyDetector.UpdateLogAnomalyDetectorError](src/resources/log-anomaly-detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logAnomalyDetector.updateLogAnomalyDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogAnomalyDetector.UpdateLogAnomalyDetectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LogGroupApi

> Source: [LogGroupApi](src/resources/log-group-api.ts)

<details>
<summary><code>createLogGroup(request: LogGroupApi.CreateLogGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogGroupApi.CreateLogGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a log group with the specified name. You can create up to 1,000,000 log groups per Region per account. You must use the following guidelines when naming a log group: Log group names must be unique within a Region for an Amazon Web Services account. Log group names can be between 1 and 512 characters long. Log group names consist of the following characters: a-z, A-Z, 0-9, '_' (underscore), '-' (hyphen), '/' (forward slash), '.' (period), and '#' (number sign) Log group names can't start with the string aws/ When you create a log group, by default the log events in the log group do not expire. To set a retention policy so that events expire and are deleted after a specified time, use PutRetentionPolicy. If you associate an KMS key with the log group, ingested data is encrypted using the KMS key. This association is stored as long as the data encrypted with the KMS key is still within CloudWatch Logs. This enables CloudWatch Logs to decrypt this data whenever it is requested. If you attempt to associate a KMS key with the log group but the KMS key does not exist or the KMS key is disabled, you receive an InvalidParameterException error. CloudWatch Logs supports only symmetric

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logGroupApi.createLogGroup({
    xAmzTarget: XAmzTargetAmazonCloudWatchLogGroupApi.Logs20140328CreateLogGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogGroupApi.CreateLogGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logGroupApi
  .createLogGroup({ xAmzTarget: XAmzTargetAmazonCloudWatchLogGroupApi.Logs20140328CreateLogGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchLogGroupApi](src/models/xamz-target-amazon-cloud-watch-log-group-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logGroupApi.createLogGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogGroupApi.CreateLogGroupError](src/resources/log-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logGroupApi.createLogGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogGroupApi.CreateLogGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLogGroup(request: LogGroupApi.DeleteLogGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogGroupApi.DeleteLogGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified log group and permanently deletes all the archived log events associated with the log group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logGroupApi.deleteLogGroup({
    xAmzTarget: XAmzTargetDeleteLogGroup.Logs20140328DeleteLogGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogGroupApi.DeleteLogGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logGroupApi
  .deleteLogGroup({ xAmzTarget: XAmzTargetDeleteLogGroup.Logs20140328DeleteLogGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLogGroup](src/models/xamz-target-delete-log-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logGroupApi.deleteLogGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogGroupApi.DeleteLogGroupError](src/resources/log-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logGroupApi.deleteLogGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogGroupApi.DeleteLogGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLogGroups(request: LogGroupApi.DescribeLogGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogGroupApi.DescribeLogGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about log groups, including data sources that ingest into each log group. You can return all your log groups or filter the results by prefix. The results are ASCII-sorted by log group name. If an account-level retention policy applies to a log group, retentionInDays shows the retention period from that policy, and retentionPolicyName shows the name of the policy. CloudWatch Logs doesn't support IAM policies that control access to the DescribeLogGroups action by using the aws:ResourceTag/key-name condition key. Other CloudWatch Logs actions do support the use of the aws:ResourceTag/key-name condition key to control access. For more information about using tags to control access, see Controlling access to Amazon Web Services resources using tags. If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see CloudWatch cross-account observability.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logGroupApi.describeLogGroups({
    xAmzTarget: XAmzTargetDescribeLogGroups.Logs20140328DescribeLogGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogGroupApi.DescribeLogGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logGroupApi
  .describeLogGroups({ xAmzTarget: XAmzTargetDescribeLogGroups.Logs20140328DescribeLogGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeLogGroups](src/models/xamz-target-describe-log-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logGroupApi.describeLogGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogGroupApi.DescribeLogGroupsError](src/resources/log-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logGroupApi.describeLogGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogGroupApi.DescribeLogGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLogGroups(request: LogGroupApi.ListLogGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogGroupApi.ListLogGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of log groups in the Region in your account. If you are performing this action in a monitoring account, you can choose to also return log groups from source accounts that are linked to the monitoring account. For more information about using cross-account observability to set up monitoring accounts and source accounts, see CloudWatch cross-account observability. You can optionally filter the results by log group class, log group name pattern, field indexes, data sources, field index names, or log group tags. If you specify more than one filter type, the results include log groups that satisfy all filters. This operation is paginated. By default, your first use of this operation returns 50 results, and includes a token to use in a subsequent operation to return more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logGroupApi.listLogGroups({ xAmzTarget: XAmzTargetListLogGroups.Logs20140328ListLogGroups });
} catch (err) {
  // TODO: Handle 'err' of type LogGroupApi.ListLogGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logGroupApi
  .listLogGroups({ xAmzTarget: XAmzTargetListLogGroups.Logs20140328ListLogGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLogGroups](src/models/xamz-target-list-log-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logGroupApi.listLogGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogGroupApi.ListLogGroupsError](src/resources/log-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logGroupApi.listLogGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogGroupApi.ListLogGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLogGroupsForQuery(request: LogGroupApi.ListLogGroupsForQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogGroupApi.ListLogGroupsForQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the log groups that were analyzed during a single CloudWatch Logs Insights query. This can be useful for queries that use log group name prefixes or the filterIndex command, because the log groups are dynamically selected in these cases. For more information about field indexes, see Create field indexes to improve query performance and reduce costs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logGroupApi.listLogGroupsForQuery({
    xAmzTarget: XAmzTargetListLogGroupsForQuery.Logs20140328ListLogGroupsForQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogGroupApi.ListLogGroupsForQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logGroupApi
  .listLogGroupsForQuery({ xAmzTarget: XAmzTargetListLogGroupsForQuery.Logs20140328ListLogGroupsForQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLogGroupsForQuery](src/models/xamz-target-list-log-groups-for-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logGroupApi.listLogGroupsForQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogGroupApi.ListLogGroupsForQueryError](src/resources/log-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logGroupApi.listLogGroupsForQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogGroupApi.ListLogGroupsForQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagLogGroup(request: LogGroupApi.TagLogGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogGroupApi.TagLogGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The TagLogGroup operation is on the path to deprecation. We recommend that you use TagResource instead. Adds or updates the specified tags for the specified log group. To list the tags for a log group, use ListTagsForResource. To remove tags, use UntagResource. For more information about tags, see Tag Log Groups in Amazon CloudWatch Logs in the Amazon CloudWatch Logs User Guide. CloudWatch Logs doesn't support IAM policies that prevent users from assigning specified tags to log groups using the aws:Resource/key-name or aws:TagKeys condition keys. For more information about using tags to control access, see Controlling access to Amazon Web Services resources using tags.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logGroupApi.tagLogGroup({ xAmzTarget: XAmzTargetTagLogGroup.Logs20140328TagLogGroup });
} catch (err) {
  // TODO: Handle 'err' of type LogGroupApi.TagLogGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logGroupApi
  .tagLogGroup({ xAmzTarget: XAmzTargetTagLogGroup.Logs20140328TagLogGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagLogGroup](src/models/xamz-target-tag-log-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logGroupApi.tagLogGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogGroupApi.TagLogGroupError](src/resources/log-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logGroupApi.tagLogGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogGroupApi.TagLogGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagLogGroup(request: LogGroupApi.UntagLogGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogGroupApi.UntagLogGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The UntagLogGroup operation is on the path to deprecation. We recommend that you use UntagResource instead. Removes the specified tags from the specified log group. To list the tags for a log group, use ListTagsForResource. To add tags, use TagResource. When using IAM policies to control tag management for CloudWatch Logs log groups, the condition keys aws:Resource/key-name and aws:TagKeys cannot be used to restrict which tags users can assign.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logGroupApi.untagLogGroup({ xAmzTarget: XAmzTargetUntagLogGroup.Logs20140328UntagLogGroup });
} catch (err) {
  // TODO: Handle 'err' of type LogGroupApi.UntagLogGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logGroupApi
  .untagLogGroup({ xAmzTarget: XAmzTargetUntagLogGroup.Logs20140328UntagLogGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagLogGroup](src/models/xamz-target-untag-log-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logGroupApi.untagLogGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogGroupApi.UntagLogGroupError](src/resources/log-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logGroupApi.untagLogGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogGroupApi.UntagLogGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LogPatternApi

> Source: [LogPatternApi](src/resources/log-pattern-api.ts)

<details>
<summary><code>createLogPattern(request: LogPatternApi.CreateLogPatternRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogPatternApi.CreateLogPatternError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an log pattern to a LogPatternSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logPatternApi.createLogPattern({
    xAmzTarget: XAmzTargetAmazonCloudWatchLogPatternApi.Ec2WindowsBarleyServiceCreateLogPattern,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogPatternApi.CreateLogPatternError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logPatternApi
  .createLogPattern({
    xAmzTarget: XAmzTargetAmazonCloudWatchLogPatternApi.Ec2WindowsBarleyServiceCreateLogPattern,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchLogPatternApi](src/models/xamz-target-amazon-cloud-watch-log-pattern-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logPatternApi.createLogPattern(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogPatternApi.CreateLogPatternError](src/resources/log-pattern-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logPatternApi.createLogPattern(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogPatternApi.CreateLogPatternError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLogPattern(request: LogPatternApi.DeleteLogPatternRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogPatternApi.DeleteLogPatternError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified log pattern from a LogPatternSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logPatternApi.deleteLogPattern({
    xAmzTarget: XAmzTargetDeleteLogPattern.Ec2WindowsBarleyServiceDeleteLogPattern,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogPatternApi.DeleteLogPatternError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logPatternApi
  .deleteLogPattern({ xAmzTarget: XAmzTargetDeleteLogPattern.Ec2WindowsBarleyServiceDeleteLogPattern })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLogPattern](src/models/xamz-target-delete-log-pattern.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logPatternApi.deleteLogPattern(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogPatternApi.DeleteLogPatternError](src/resources/log-pattern-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logPatternApi.deleteLogPattern(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogPatternApi.DeleteLogPatternError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLogPattern(request: LogPatternApi.DescribeLogPatternRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogPatternApi.DescribeLogPatternError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe a specific log pattern from a LogPatternSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logPatternApi.describeLogPattern({
    xAmzTarget: XAmzTargetDescribeLogPattern.Ec2WindowsBarleyServiceDescribeLogPattern,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogPatternApi.DescribeLogPatternError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logPatternApi
  .describeLogPattern({ xAmzTarget: XAmzTargetDescribeLogPattern.Ec2WindowsBarleyServiceDescribeLogPattern })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeLogPattern](src/models/xamz-target-describe-log-pattern.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logPatternApi.describeLogPattern(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogPatternApi.DescribeLogPatternError](src/resources/log-pattern-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logPatternApi.describeLogPattern(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogPatternApi.DescribeLogPatternError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLogPatterns(request: LogPatternApi.ListLogPatternsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogPatternApi.ListLogPatternsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the log patterns in the specific log LogPatternSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logPatternApi.listLogPatterns({
    xAmzTarget: XAmzTargetListLogPatterns.Ec2WindowsBarleyServiceListLogPatterns,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogPatternApi.ListLogPatternsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logPatternApi
  .listLogPatterns({ xAmzTarget: XAmzTargetListLogPatterns.Ec2WindowsBarleyServiceListLogPatterns })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLogPatterns](src/models/xamz-target-list-log-patterns.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logPatternApi.listLogPatterns(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogPatternApi.ListLogPatternsError](src/resources/log-pattern-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logPatternApi.listLogPatterns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogPatternApi.ListLogPatternsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLogPattern(request: LogPatternApi.UpdateLogPatternRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogPatternApi.UpdateLogPatternError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a log pattern to a LogPatternSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logPatternApi.updateLogPattern({
    xAmzTarget: XAmzTargetUpdateLogPattern.Ec2WindowsBarleyServiceUpdateLogPattern,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogPatternApi.UpdateLogPatternError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logPatternApi
  .updateLogPattern({ xAmzTarget: XAmzTargetUpdateLogPattern.Ec2WindowsBarleyServiceUpdateLogPattern })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLogPattern](src/models/xamz-target-update-log-pattern.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logPatternApi.updateLogPattern(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogPatternApi.UpdateLogPatternError](src/resources/log-pattern-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logPatternApi.updateLogPattern(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogPatternApi.UpdateLogPatternError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LogStreamApi

> Source: [LogStreamApi](src/resources/log-stream-api.ts)

<details>
<summary><code>createLogStream(request: LogStreamApi.CreateLogStreamRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogStreamApi.CreateLogStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a log stream for the specified log group. A log stream is a sequence of log events that originate from a single source, such as an application instance or a resource that is being monitored. There is no limit on the number of log streams that you can create for a log group. There is a limit of 50 TPS on CreateLogStream operations, after which transactions are throttled. You must use the following guidelines when naming a log stream: Log stream names must be unique within the log group. Log stream names can be between 1 and 512 characters long. Don't use ':' (colon) or '*' (asterisk) characters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logStreamApi.createLogStream({
    xAmzTarget: XAmzTargetAmazonCloudWatchLogStreamApi.Logs20140328CreateLogStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.CreateLogStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi
  .createLogStream({ xAmzTarget: XAmzTargetAmazonCloudWatchLogStreamApi.Logs20140328CreateLogStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchLogStreamApi](src/models/xamz-target-amazon-cloud-watch-log-stream-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.createLogStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogStreamApi.CreateLogStreamError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.createLogStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogStreamApi.CreateLogStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLogStream(request: LogStreamApi.DeleteLogStreamRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogStreamApi.DeleteLogStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified log stream and permanently deletes all the archived log events associated with the log stream.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logStreamApi.deleteLogStream({
    xAmzTarget: XAmzTargetDeleteLogStream.Logs20140328DeleteLogStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.DeleteLogStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi
  .deleteLogStream({ xAmzTarget: XAmzTargetDeleteLogStream.Logs20140328DeleteLogStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLogStream](src/models/xamz-target-delete-log-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.deleteLogStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogStreamApi.DeleteLogStreamError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.deleteLogStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogStreamApi.DeleteLogStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLogStreams(request: LogStreamApi.DescribeLogStreamsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LogStreamApi.DescribeLogStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the log streams for the specified log group. You can list all the log streams or filter the results by prefix. You can also control how the results are ordered. You can specify the log group to search by using either logGroupIdentifier or logGroupName. You must include one of these two parameters, but you can't include both. This operation has a limit of 25 transactions per second, after which transactions are throttled. If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see CloudWatch cross-account observability.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.logStreamApi.describeLogStreams({
    xAmzTarget: XAmzTargetDescribeLogStreams.Logs20140328DescribeLogStreams,
  });
} catch (err) {
  // TODO: Handle 'err' of type LogStreamApi.DescribeLogStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logStreamApi
  .describeLogStreams({ xAmzTarget: XAmzTargetDescribeLogStreams.Logs20140328DescribeLogStreams })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeLogStreams](src/models/xamz-target-describe-log-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logStreamApi.describeLogStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LogStreamApi.DescribeLogStreamsError](src/resources/log-stream-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logStreamApi.describeLogStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LogStreamApi.DescribeLogStreamsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LookupTableApi

> Source: [LookupTableApi](src/resources/lookup-table-api.ts)

<details>
<summary><code>createLookupTable(request: LookupTableApi.CreateLookupTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LookupTableApi.CreateLookupTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a lookup table by uploading CSV data or from CloudWatch Logs query results. You can use lookup tables to enrich log data in CloudWatch Logs queries with reference data such as user details, application names, or error descriptions. The table name must be unique within your account and Region. You must specify either tableBody or queryId, but not both. If you use tableBody, the CSV content must include a header row with column names, use UTF-8 encoding, and not exceed 10 MB.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lookupTableApi.createLookupTable({
    xAmzTarget: XAmzTargetAmazonCloudWatchLookupTableApi.Logs20140328CreateLookupTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type LookupTableApi.CreateLookupTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lookupTableApi
  .createLookupTable({ xAmzTarget: XAmzTargetAmazonCloudWatchLookupTableApi.Logs20140328CreateLookupTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchLookupTableApi](src/models/xamz-target-amazon-cloud-watch-lookup-table-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lookupTableApi.createLookupTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LookupTableApi.CreateLookupTableError](src/resources/lookup-table-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lookupTableApi.createLookupTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LookupTableApi.CreateLookupTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLookupTable(request: LookupTableApi.DeleteLookupTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LookupTableApi.DeleteLookupTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a lookup table permanently. This operation cannot be undone. Queries that reference a deleted table will return an error. Before deleting a lookup table, review any saved queries or dashboards that may reference it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lookupTableApi.deleteLookupTable({
    xAmzTarget: XAmzTargetDeleteLookupTable.Logs20140328DeleteLookupTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type LookupTableApi.DeleteLookupTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lookupTableApi
  .deleteLookupTable({ xAmzTarget: XAmzTargetDeleteLookupTable.Logs20140328DeleteLookupTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLookupTable](src/models/xamz-target-delete-lookup-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lookupTableApi.deleteLookupTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LookupTableApi.DeleteLookupTableError](src/resources/lookup-table-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lookupTableApi.deleteLookupTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LookupTableApi.DeleteLookupTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLookupTables(request: LookupTableApi.DescribeLookupTablesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LookupTableApi.DescribeLookupTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves metadata about lookup tables in your account. You can optionally filter the results by table name prefix. Results are sorted by table name in ascending order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lookupTableApi.describeLookupTables({
    xAmzTarget: XAmzTargetDescribeLookupTables.Logs20140328DescribeLookupTables,
  });
} catch (err) {
  // TODO: Handle 'err' of type LookupTableApi.DescribeLookupTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lookupTableApi
  .describeLookupTables({ xAmzTarget: XAmzTargetDescribeLookupTables.Logs20140328DescribeLookupTables })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeLookupTables](src/models/xamz-target-describe-lookup-tables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lookupTableApi.describeLookupTables(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LookupTableApi.DescribeLookupTablesError](src/resources/lookup-table-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lookupTableApi.describeLookupTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LookupTableApi.DescribeLookupTablesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLookupTable(request: LookupTableApi.GetLookupTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LookupTableApi.GetLookupTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the full content of a lookup table, including the CSV data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lookupTableApi.getLookupTable({
    xAmzTarget: XAmzTargetGetLookupTable.Logs20140328GetLookupTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type LookupTableApi.GetLookupTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lookupTableApi
  .getLookupTable({ xAmzTarget: XAmzTargetGetLookupTable.Logs20140328GetLookupTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLookupTable](src/models/xamz-target-get-lookup-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lookupTableApi.getLookupTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LookupTableApi.GetLookupTableError](src/resources/lookup-table-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lookupTableApi.getLookupTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LookupTableApi.GetLookupTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLookupTable(request: LookupTableApi.UpdateLookupTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LookupTableApi.UpdateLookupTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing lookup table by replacing all of its content with new CSV data or CloudWatch Logs query results. After the update completes, queries that use this table use the new data. This is a full replacement operation. All existing content is replaced. You must specify either tableBody or queryId, but not both.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lookupTableApi.updateLookupTable({
    xAmzTarget: XAmzTargetUpdateLookupTable.Logs20140328UpdateLookupTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type LookupTableApi.UpdateLookupTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lookupTableApi
  .updateLookupTable({ xAmzTarget: XAmzTargetUpdateLookupTable.Logs20140328UpdateLookupTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLookupTable](src/models/xamz-target-update-lookup-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lookupTableApi.updateLookupTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LookupTableApi.UpdateLookupTableError](src/resources/lookup-table-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lookupTableApi.updateLookupTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LookupTableApi.UpdateLookupTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MetricFilterApi

> Source: [MetricFilterApi](src/resources/metric-filter-api.ts)

<details>
<summary><code>deleteMetricFilter(request: MetricFilterApi.DeleteMetricFilterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MetricFilterApi.DeleteMetricFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified metric filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricFilterApi.deleteMetricFilter({
    xAmzTarget: XAmzTargetAmazonCloudWatchMetricFilterApi.Logs20140328DeleteMetricFilter,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricFilterApi.DeleteMetricFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricFilterApi
  .deleteMetricFilter({
    xAmzTarget: XAmzTargetAmazonCloudWatchMetricFilterApi.Logs20140328DeleteMetricFilter,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchMetricFilterApi](src/models/xamz-target-amazon-cloud-watch-metric-filter-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricFilterApi.deleteMetricFilter(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricFilterApi.DeleteMetricFilterError](src/resources/metric-filter-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricFilterApi.deleteMetricFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricFilterApi.DeleteMetricFilterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetricFilters(request: MetricFilterApi.DescribeMetricFiltersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MetricFilterApi.DescribeMetricFiltersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the specified metric filters. You can list all of the metric filters or filter the results by log name, prefix, metric name, or metric namespace. The results are ASCII-sorted by filter name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricFilterApi.describeMetricFilters({
    xAmzTarget: XAmzTargetDescribeMetricFilters.Logs20140328DescribeMetricFilters,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricFilterApi.DescribeMetricFiltersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricFilterApi
  .describeMetricFilters({ xAmzTarget: XAmzTargetDescribeMetricFilters.Logs20140328DescribeMetricFilters })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMetricFilters](src/models/xamz-target-describe-metric-filters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricFilterApi.describeMetricFilters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricFilterApi.DescribeMetricFiltersError](src/resources/metric-filter-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricFilterApi.describeMetricFilters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricFilterApi.DescribeMetricFiltersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMetricFilter(request: MetricFilterApi.PutMetricFilterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MetricFilterApi.PutMetricFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a metric filter and associates it with the specified log group. With metric filters, you can configure rules to extract metric data from log events ingested through PutLogEvents. The maximum number of metric filters that can be associated with a log group is 100. Using regular expressions in filter patterns is supported. For these filters, there is a quota of two regular expression patterns within a single filter pattern. There is also a quota of five regular expression patterns per log group. For more information about using regular expressions in filter patterns, see Filter pattern syntax for metric filters, subscription filters, filter log events, and Live Tail. When you create a metric filter, you can also optionally assign a unit and dimensions to the metric that is created. Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as IPAddress or requestID as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. CloudWatch Logs might disable a metric filter if it generates 1,000 different na

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricFilterApi.putMetricFilter({
    xAmzTarget: XAmzTargetPutMetricFilter.Logs20140328PutMetricFilter,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricFilterApi.PutMetricFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricFilterApi
  .putMetricFilter({ xAmzTarget: XAmzTargetPutMetricFilter.Logs20140328PutMetricFilter })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutMetricFilter](src/models/xamz-target-put-metric-filter.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricFilterApi.putMetricFilter(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricFilterApi.PutMetricFilterError](src/resources/metric-filter-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricFilterApi.putMetricFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricFilterApi.PutMetricFilterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testMetricFilter(request: MetricFilterApi.TestMetricFilterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MetricFilterApi.TestMetricFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests the filter pattern of a metric filter against a sample of log event messages. You can use this operation to validate the correctness of a metric filter pattern.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricFilterApi.testMetricFilter({
    xAmzTarget: XAmzTargetTestMetricFilter.Logs20140328TestMetricFilter,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricFilterApi.TestMetricFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricFilterApi
  .testMetricFilter({ xAmzTarget: XAmzTargetTestMetricFilter.Logs20140328TestMetricFilter })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestMetricFilter](src/models/xamz-target-test-metric-filter.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricFilterApi.testMetricFilter(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricFilterApi.TestMetricFilterError](src/resources/metric-filter-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricFilterApi.testMetricFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricFilterApi.TestMetricFilterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MetricStream

> Source: [MetricStream](src/resources/metric-stream.ts)

<details>
<summary><code>deleteMetricStream(request: MetricStream.DeleteMetricStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetricStream.DeleteMetricStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes the metric stream that you specify.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricStream.deleteMetricStream({
    xAmzTarget: XAmzTargetAmazonCloudWatchMetricStreamApi.GraniteServiceVersion20100801DeleteMetricStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricStream.DeleteMetricStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricStream
  .deleteMetricStream({
    xAmzTarget: XAmzTargetAmazonCloudWatchMetricStreamApi.GraniteServiceVersion20100801DeleteMetricStream,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchMetricStreamApi](src/models/xamz-target-amazon-cloud-watch-metric-stream-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricStream.deleteMetricStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricStream.DeleteMetricStreamError](src/resources/metric-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricStream.deleteMetricStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricStream.DeleteMetricStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMetricStream(request: MetricStream.GetMetricStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetricStream.GetMetricStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the metric stream that you specify.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricStream.getMetricStream({
    xAmzTarget: XAmzTargetGetMetricStream.GraniteServiceVersion20100801GetMetricStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricStream.GetMetricStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricStream
  .getMetricStream({ xAmzTarget: XAmzTargetGetMetricStream.GraniteServiceVersion20100801GetMetricStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMetricStream](src/models/xamz-target-get-metric-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricStream.getMetricStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricStream.GetMetricStreamError](src/resources/metric-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricStream.getMetricStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricStream.GetMetricStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMetricStreams(request: MetricStream.ListMetricStreamsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetricStream.ListMetricStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of metric streams in this account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricStream.listMetricStreams({
    xAmzTarget: XAmzTargetListMetricStreams.GraniteServiceVersion20100801ListMetricStreams,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricStream.ListMetricStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricStream
  .listMetricStreams({
    xAmzTarget: XAmzTargetListMetricStreams.GraniteServiceVersion20100801ListMetricStreams,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListMetricStreams](src/models/xamz-target-list-metric-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricStream.listMetricStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricStream.ListMetricStreamsError](src/resources/metric-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricStream.listMetricStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricStream.ListMetricStreamsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMetricStream(request: MetricStream.PutMetricStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetricStream.PutMetricStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions. For more information, see Using Metric Streams. To create a metric stream, you must be signed in to an account that has the iam:PassRole permission and either the CloudWatchFullAccess policy or the cloudwatch:PutMetricStream permission. When you create or update a metric stream, you choose one of the following: Stream metrics from all metric namespaces in the account. Stream metrics from all metric namespaces in the account, except for the namespaces that you list in ExcludeFilters. Stream metrics from only the metric namespaces that you list in IncludeFilters. By default, a metric stream always sends the MAX, MIN, SUM, and SAMPLECOUNT statistics for each metric that is streamed. You can use the StatisticsConfigurations parameter to have the metric stream send additional statistics in the stream. Streaming additional statistics incurs additional costs. For more information, see Amazon CloudWatch Pricing. When you use PutMetricStream to create a new metric stream, the stream is created in the runni

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricStream.putMetricStream({
    xAmzTarget: XAmzTargetPutMetricStream.GraniteServiceVersion20100801PutMetricStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricStream.PutMetricStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricStream
  .putMetricStream({ xAmzTarget: XAmzTargetPutMetricStream.GraniteServiceVersion20100801PutMetricStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutMetricStream](src/models/xamz-target-put-metric-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricStream.putMetricStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricStream.PutMetricStreamError](src/resources/metric-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricStream.putMetricStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricStream.PutMetricStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMetricStreams(request: MetricStream.StartMetricStreamsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetricStream.StartMetricStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the streaming of metrics for one or more of your metric streams.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricStream.startMetricStreams({
    xAmzTarget: XAmzTargetStartMetricStreams.GraniteServiceVersion20100801StartMetricStreams,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricStream.StartMetricStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricStream
  .startMetricStreams({
    xAmzTarget: XAmzTargetStartMetricStreams.GraniteServiceVersion20100801StartMetricStreams,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMetricStreams](src/models/xamz-target-start-metric-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricStream.startMetricStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricStream.StartMetricStreamsError](src/resources/metric-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricStream.startMetricStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricStream.StartMetricStreamsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopMetricStreams(request: MetricStream.StopMetricStreamsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetricStream.StopMetricStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the streaming of metrics for one or more of your metric streams.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metricStream.stopMetricStreams({
    xAmzTarget: XAmzTargetStopMetricStreams.GraniteServiceVersion20100801StopMetricStreams,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetricStream.StopMetricStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricStream
  .stopMetricStreams({
    xAmzTarget: XAmzTargetStopMetricStreams.GraniteServiceVersion20100801StopMetricStreams,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopMetricStreams](src/models/xamz-target-stop-metric-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricStream.stopMetricStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetricStream.StopMetricStreamsError](src/resources/metric-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricStream.stopMetricStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetricStream.StopMetricStreamsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Metrics

> Source: [Metrics](src/resources/metrics.ts)

<details>
<summary><code>batchCreateRumMetricDefinitions(request: Metrics.BatchCreateRumMetricDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;BatchCreateRumMetricDefinitionsResponse, Metrics.BatchCreateRumMetricDefinitionsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specifies the extended metrics and custom metrics that you want a CloudWatch RUM app monitor to send to a destination. Valid destinations include CloudWatch and Evidently. By default, RUM app monitors send some metrics to CloudWatch. These default metrics are listed in CloudWatch metrics that you can collect with CloudWatch RUM. In addition to these default metrics, you can choose to send extended metrics, custom metrics, or both. Extended metrics let you send metrics with additional dimensions that aren't included in the default metrics. You can also send extended metrics to both Evidently and CloudWatch. The valid dimension names for the additional dimensions for extended metrics are BrowserName, CountryCode, DeviceType, FileType, OSName, and PageId. For more information, see Extended metrics that you can send to CloudWatch and CloudWatch Evidently. Custom metrics are metrics that you define. You can send custom metrics to CloudWatch. CloudWatch Evidently, or both. With custom metrics, you can use any metric name and namespace. To derive the metrics, you can use any custom events, built-in events, custom attributes, or default attributes. You can't send custom metrics to the AWS/

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.batchCreateRumMetricDefinitions({
    appMonitorName: "some example string",
  });
  // TODO: Handle 'response' of type BatchCreateRumMetricDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Metrics.BatchCreateRumMetricDefinitionsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics
  .batchCreateRumMetricDefinitions({ appMonitorName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchCreateRumMetricDefinitionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appMonitorName</code> | <code>string</code> | The name of the CloudWatch RUM app monitor that is to send the metrics. |
| <code>body?</code> | <code>[RummetricsMetricsRequest](src/models/rummetrics-metrics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.batchCreateRumMetricDefinitions(request)`

- **OnSuccess**: <code>[BatchCreateRumMetricDefinitionsResponse](src/models/batch-create-rum-metric-definitions-response.ts)</code>
- **OnError**: throws <code>[Metrics.BatchCreateRumMetricDefinitionsApiError](src/resources/metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metrics.batchCreateRumMetricDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchCreateRumMetricDefinitionsResponse, Metrics.BatchCreateRumMetricDefinitionsApiError&gt;</code>, with `result.value` of type <code>[BatchCreateRumMetricDefinitionsResponse](src/models/batch-create-rum-metric-definitions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteRumMetricDefinitions(request: Metrics.BatchDeleteRumMetricDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;BatchDeleteRumMetricDefinitionsResponse, Metrics.BatchDeleteRumMetricDefinitionsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified metrics from being sent to an extended metrics destination. If some metric definition IDs specified in a BatchDeleteRumMetricDefinitions operations are not valid, those metric definitions fail and return errors, but all valid metric definition IDs in the same operation are still deleted. The maximum number of metric definitions that you can specify in one BatchDeleteRumMetricDefinitions operation is 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.batchDeleteRumMetricDefinitions({
    appMonitorName: "some example string",
    destination: "some example string",
    metricDefinitionIds: ["some example string"],
  });
  // TODO: Handle 'response' of type BatchDeleteRumMetricDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Metrics.BatchDeleteRumMetricDefinitionsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics
  .batchDeleteRumMetricDefinitions({
    appMonitorName: "some example string",
    destination: "some example string",
    metricDefinitionIds: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteRumMetricDefinitionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appMonitorName</code> | <code>string</code> | The name of the CloudWatch RUM app monitor that is sending these metrics. |
| <code>destination</code> | <code>string</code> | Defines the destination where you want to stop sending the specified metrics. Valid values are CloudWatch and Evidently. If you specify Evidently, you must also specify the ARN of the CloudWatchEvidently experiment that is to be the destination and an IAM role that has permission to write to the experiment. |
| <code>metricDefinitionIds</code> | <code>string[]</code> | An array of structures which define the metrics that you want to stop sending. |
| <code>destinationArn?</code> | <code>string</code> | This parameter is required if Destination is Evidently. If Destination is CloudWatch, do not use this parameter. This parameter specifies the ARN of the Evidently experiment that was receiving the metrics that are being deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.batchDeleteRumMetricDefinitions(request)`

- **OnSuccess**: <code>[BatchDeleteRumMetricDefinitionsResponse](src/models/batch-delete-rum-metric-definitions-response.ts)</code>
- **OnError**: throws <code>[Metrics.BatchDeleteRumMetricDefinitionsApiError](src/resources/metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metrics.batchDeleteRumMetricDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteRumMetricDefinitionsResponse, Metrics.BatchDeleteRumMetricDefinitionsApiError&gt;</code>, with `result.value` of type <code>[BatchDeleteRumMetricDefinitionsResponse](src/models/batch-delete-rum-metric-definitions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetRumMetricDefinitions(request: Metrics.BatchGetRumMetricDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;BatchGetRumMetricDefinitionsResponse, Metrics.BatchGetRumMetricDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the list of metrics and dimensions that a RUM app monitor is sending to a single destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.batchGetRumMetricDefinitions({
    appMonitorName: "some example string",
    destination: "some example string",
  });
  // TODO: Handle 'response' of type BatchGetRumMetricDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Metrics.BatchGetRumMetricDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics
  .batchGetRumMetricDefinitions({ appMonitorName: "some example string", destination: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetRumMetricDefinitionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appMonitorName</code> | <code>string</code> | The name of the CloudWatch RUM app monitor that is sending the metrics. |
| <code>destination</code> | <code>string</code> | The type of destination that you want to view metrics for. Valid values are CloudWatch and Evidently. |
| <code>destinationArn?</code> | <code>string</code> | This parameter is required if Destination is Evidently. If Destination is CloudWatch, do not use this parameter. This parameter specifies the ARN of the Evidently experiment that corresponds to the destination. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. The default is 50. The maximum that you can specify is 100. To retrieve the remaining results, make another call with the returned NextToken value. |
| <code>nextToken?</code> | <code>string</code> | Use the token returned by the previous operation to request the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.batchGetRumMetricDefinitions(request)`

- **OnSuccess**: <code>[BatchGetRumMetricDefinitionsResponse](src/models/batch-get-rum-metric-definitions-response.ts)</code>
- **OnError**: throws <code>[Metrics.BatchGetRumMetricDefinitionsError](src/resources/metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metrics.batchGetRumMetricDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetRumMetricDefinitionsResponse, Metrics.BatchGetRumMetricDefinitionsError&gt;</code>, with `result.value` of type <code>[BatchGetRumMetricDefinitionsResponse](src/models/batch-get-rum-metric-definitions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMetricData2(request: Metrics.GetMetricData2Request, options?: RequestOptions): ApiPromise&lt;undefined, Metrics.GetMetricData2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can use the GetMetricData API to retrieve CloudWatch metric values. The operation can also include a CloudWatch Metrics Insights query, and one or more metric math functions. A GetMetricData operation that does not include a query can retrieve as many as 500 different metrics in a single request, with a total of as many as 100,800 data points. You can also optionally perform metric math expressions on the values of the returned statistics, to create new time series that represent new insights into your data. For example, using Lambda metrics, you could divide the Errors metric by the Invocations metric to get an error rate time series. For more information about metric math expressions, see Metric Math Syntax and Functions in the Amazon CloudWatch User Guide. If you include a Metrics Insights query, each GetMetricData operation can include only one query. But the same GetMetricData operation can also retrieve other metrics. Metrics Insights queries can query the most recent two weeks of metric data. For alarm condition evaluations, Metrics Insights queries can query only the most recent three hours of metric data. For more information about Metrics Insights, see Query your metr

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metrics.getMetricData2({
    xAmzTarget: XAmzTargetGetMetricData.GraniteServiceVersion20100801GetMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Metrics.GetMetricData2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics
  .getMetricData2({ xAmzTarget: XAmzTargetGetMetricData.GraniteServiceVersion20100801GetMetricData })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMetricData](src/models/xamz-target-get-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.getMetricData2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Metrics.GetMetricData2Error](src/resources/metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metrics.getMetricData2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Metrics.GetMetricData2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMetricStatistics2(request: Metrics.GetMetricStatistics2Request, options?: RequestOptions): ApiPromise&lt;undefined, Metrics.GetMetricStatistics2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets statistics for the specified metric. The maximum number of data points returned from a single call is 1,440. If you request more than 1,440 data points, CloudWatch returns an error. To reduce the number of data points, you can narrow the specified time range and make multiple requests across adjacent time ranges, or you can increase the specified period. Data points are not returned in chronological order. CloudWatch aggregates data points based on the length of the period that you specify. For example, if you request statistics with a one-hour period, CloudWatch aggregates all data points with time stamps that fall within each one-hour period. Therefore, the number of values aggregated by CloudWatch is larger than the number of data points returned. CloudWatch needs raw data points to calculate percentile statistics. If you publish data using a statistic set instead, you can only retrieve percentile statistics for this data if one of the following conditions is true: The SampleCount value of the statistic set is 1. The Min and the Max values of the statistic set are equal. Percentile statistics are not available for metrics when any of the metric values are negative numbers. 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metrics.getMetricStatistics2({
    xAmzTarget: XAmzTargetGetMetricStatistics.GraniteServiceVersion20100801GetMetricStatistics,
  });
} catch (err) {
  // TODO: Handle 'err' of type Metrics.GetMetricStatistics2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics
  .getMetricStatistics2({
    xAmzTarget: XAmzTargetGetMetricStatistics.GraniteServiceVersion20100801GetMetricStatistics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMetricStatistics](src/models/xamz-target-get-metric-statistics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.getMetricStatistics2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Metrics.GetMetricStatistics2Error](src/resources/metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metrics.getMetricStatistics2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Metrics.GetMetricStatistics2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMetrics(request: Metrics.ListMetricsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Metrics.ListMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the specified metrics. You can use the returned metrics with GetMetricData or GetMetricStatistics to get statistical data. Up to 500 results are returned for any one call. To retrieve additional results, use the returned token with subsequent calls. After you create a metric, allow up to 15 minutes for the metric to appear. To see metric statistics sooner, use GetMetricData or GetMetricStatistics. If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view metrics from the linked source accounts. For more information, see CloudWatch cross-account observability. ListMetrics doesn't return information about metrics if those metrics haven't reported data in the past two weeks. To retrieve those metrics, use GetMetricData or GetMetricStatistics.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metrics.listMetrics({
    xAmzTarget: XAmzTargetAmazonCloudWatchMetricsApi.GraniteServiceVersion20100801ListMetrics,
  });
} catch (err) {
  // TODO: Handle 'err' of type Metrics.ListMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics
  .listMetrics({ xAmzTarget: XAmzTargetAmazonCloudWatchMetricsApi.GraniteServiceVersion20100801ListMetrics })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchMetricsApi](src/models/xamz-target-amazon-cloud-watch-metrics-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.listMetrics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Metrics.ListMetricsError](src/resources/metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metrics.listMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Metrics.ListMetricsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMetricData2(request: Metrics.PutMetricData2Request, options?: RequestOptions): ApiPromise&lt;undefined, Metrics.PutMetricData2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Publishes metric data to Amazon CloudWatch. CloudWatch associates the data with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to ListMetrics. You can publish metrics with associated entity data (so that related telemetry can be found and viewed together), or publish metric data by itself. To send entity data with your metrics, use the EntityMetricData parameter. To send metrics without entity data, use the MetricData parameter. The EntityMetricData structure includes MetricData structures for the metric data. You can publish either individual values in the Value field, or arrays of values and the number of times each value occurred during the period by using the Values and Counts fields in the MetricData structure. Using the Values and Counts method enables you to publish up to 150 values per metric with one PutMetricData request, and supports retrieving percentile statistics on this data. Each PutMetricData request is limited to 1 MB in size for HTTP POST requests. You can send a payload compressed by gzip. Each request is also limite

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metrics.putMetricData2({
    xAmzTarget: XAmzTargetPutMetricData.GraniteServiceVersion20100801PutMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Metrics.PutMetricData2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics
  .putMetricData2({ xAmzTarget: XAmzTargetPutMetricData.GraniteServiceVersion20100801PutMetricData })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutMetricData](src/models/xamz-target-put-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.putMetricData2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Metrics.PutMetricData2Error](src/resources/metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metrics.putMetricData2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Metrics.PutMetricData2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRumMetricDefinition(request: Metrics.UpdateRumMetricDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Metrics.UpdateRumMetricDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies one existing metric definition for CloudWatch RUM extended metrics. For more information about extended metrics, see BatchCreateRumMetricsDefinitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.updateRumMetricDefinition({ appMonitorName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Metrics.UpdateRumMetricDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics
  .updateRumMetricDefinition({ appMonitorName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appMonitorName</code> | <code>string</code> | The name of the CloudWatch RUM app monitor that sends these metrics. |
| <code>body?</code> | <code>[RummetricsMetricsRequestUpdateRumMetricDefinition](src/models/rummetrics-metrics-request-update-rum-metric-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.updateRumMetricDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Metrics.UpdateRumMetricDefinitionError](src/resources/metrics.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metrics.updateRumMetricDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Metrics.UpdateRumMetricDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Metricsdestination

> Source: [Metricsdestination](src/resources/metricsdestination.ts)

<details>
<summary><code>deleteRumMetricsDestination(request: Metricsdestination.DeleteRumMetricsDestinationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Metricsdestination.DeleteRumMetricsDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a destination for CloudWatch RUM extended metrics, so that the specified app monitor stops sending extended metrics to that destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metricsdestination.deleteRumMetricsDestination({
    appMonitorName: "some example string",
    destination: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Metricsdestination.DeleteRumMetricsDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricsdestination
  .deleteRumMetricsDestination({ appMonitorName: "some example string", destination: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appMonitorName</code> | <code>string</code> | The name of the app monitor that is sending metrics to the destination that you want to delete. |
| <code>destination</code> | <code>string</code> | The type of destination to delete. Valid values are CloudWatch and Evidently. |
| <code>destinationArn?</code> | <code>string</code> | This parameter is required if Destination is Evidently. If Destination is CloudWatch, do not use this parameter. This parameter specifies the ARN of the Evidently experiment that corresponds to the destination to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricsdestination.deleteRumMetricsDestination(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Metricsdestination.DeleteRumMetricsDestinationError](src/resources/metricsdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricsdestination.deleteRumMetricsDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Metricsdestination.DeleteRumMetricsDestinationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRumMetricsDestinations(request: Metricsdestination.ListRumMetricsDestinationsRequest, options?: RequestOptions): ApiPromise&lt;ListRumMetricsDestinationsResponse, Metricsdestination.ListRumMetricsDestinationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of destinations that you have created to receive RUM extended metrics, for the specified app monitor. For more information about extended metrics, see AddRumMetrics.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metricsdestination.listRumMetricsDestinations({
    appMonitorName: "some example string",
  });
  // TODO: Handle 'response' of type ListRumMetricsDestinationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Metricsdestination.ListRumMetricsDestinationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricsdestination
  .listRumMetricsDestinations({ appMonitorName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRumMetricsDestinationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appMonitorName</code> | <code>string</code> | The name of the app monitor associated with the destinations that you want to retrieve. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. The default is 50. The maximum that you can specify is 100. To retrieve the remaining results, make another call with the returned NextToken value. |
| <code>nextToken?</code> | <code>string</code> | Use the token returned by the previous operation to request the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricsdestination.listRumMetricsDestinations(request)`

- **OnSuccess**: <code>[ListRumMetricsDestinationsResponse](src/models/list-rum-metrics-destinations-response.ts)</code>
- **OnError**: throws <code>[Metricsdestination.ListRumMetricsDestinationsError](src/resources/metricsdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricsdestination.listRumMetricsDestinations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRumMetricsDestinationsResponse, Metricsdestination.ListRumMetricsDestinationsError&gt;</code>, with `result.value` of type <code>[ListRumMetricsDestinationsResponse](src/models/list-rum-metrics-destinations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRumMetricsDestination(request: Metricsdestination.PutRumMetricsDestinationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Metricsdestination.PutRumMetricsDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a destination to receive extended metrics from CloudWatch RUM. You can send extended metrics to CloudWatch or to a CloudWatch Evidently experiment. For more information about extended metrics, see BatchCreateRumMetricDefinitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metricsdestination.putRumMetricsDestination({
    appMonitorName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Metricsdestination.PutRumMetricsDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metricsdestination
  .putRumMetricsDestination({ appMonitorName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appMonitorName</code> | <code>string</code> | The name of the CloudWatch RUM app monitor that will send the metrics. |
| <code>body?</code> | <code>[RummetricsMetricsdestinationRequest](src/models/rummetrics-metricsdestination-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metricsdestination.putRumMetricsDestination(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Metricsdestination.PutRumMetricsDestinationError](src/resources/metricsdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metricsdestination.putRumMetricsDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Metricsdestination.PutRumMetricsDestinationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Monitors

> Source: [Monitors](src/resources/monitors.ts)

<details>
<summary><code>createMonitor(request?: Monitors.CreateMonitorRequest, options?: RequestOptions): ApiPromise&lt;CreateMonitorOutput, Monitors.CreateMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a monitor in Amazon CloudWatch Internet Monitor. A monitor is built based on information from the application resources that you add: VPCs, Network Load Balancers (NLBs), Amazon CloudFront distributions, and Amazon WorkSpaces directories. Internet Monitor then publishes internet measurements from Amazon Web Services that are specific to the city-networks. That is, the locations and ASNs (typically internet service providers or ISPs), where clients access your application. For more information, see Using Amazon CloudWatch Internet Monitor in the Amazon CloudWatch User Guide. When you create a monitor, you choose the percentage of traffic that you want to monitor. You can also set a maximum limit for the number of city-networks where client traffic is monitored, that caps the total traffic that Internet Monitor monitors. A city-network maximum is the limit of city-networks, but you only pay for the number of city-networks that are actually monitored. You can update your monitor at any time to change the percentage of traffic to monitor or the city-networks maximum. For more information, see Choosing a city-network maximum value in the Amazon CloudWatch User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.createMonitor();
  // TODO: Handle 'response' of type CreateMonitorOutput
} catch (err) {
  // TODO: Handle 'err' of type Monitors.CreateMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.createMonitor().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMonitorOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[V20210603MonitorsRequest](src/models/v20210603-monitors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.createMonitor(request)`

- **OnSuccess**: <code>[CreateMonitorOutput](src/models/create-monitor-output.ts)</code>
- **OnError**: throws <code>[Monitors.CreateMonitorError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.createMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMonitorOutput, Monitors.CreateMonitorError&gt;</code>, with `result.value` of type <code>[CreateMonitorOutput](src/models/create-monitor-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMonitor(request: Monitors.DeleteMonitorRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Monitors.DeleteMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a monitor in Amazon CloudWatch Internet Monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.deleteMonitor({ monitorName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Monitors.DeleteMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.deleteMonitor({ monitorName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.deleteMonitor(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Monitors.DeleteMonitorError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.deleteMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Monitors.DeleteMonitorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMonitor(request: Monitors.GetMonitorRequest, options?: RequestOptions): ApiPromise&lt;GetMonitorOutput, Monitors.GetMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a monitor in Amazon CloudWatch Internet Monitor based on a monitor name. The information returned includes the Amazon Resource Name (ARN), create time, modified time, resources included in the monitor, and status information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.getMonitor({ monitorName: "some example string" });
  // TODO: Handle 'response' of type GetMonitorOutput
} catch (err) {
  // TODO: Handle 'err' of type Monitors.GetMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.getMonitor({ monitorName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMonitorOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor. |
| <code>linkedAccountId?</code> | <code>string</code> | The account ID for an account that you've set up cross-account sharing for in Amazon CloudWatch Internet Monitor. You configure cross-account sharing by using Amazon CloudWatch Observability Access Manager. For more information, see Internet Monitor cross-account observability in the Amazon CloudWatch Internet Monitor User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.getMonitor(request)`

- **OnSuccess**: <code>[GetMonitorOutput](src/models/get-monitor-output.ts)</code>
- **OnError**: throws <code>[Monitors.GetMonitorError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.getMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMonitorOutput, Monitors.GetMonitorError&gt;</code>, with `result.value` of type <code>[GetMonitorOutput](src/models/get-monitor-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMonitors(request?: Monitors.ListMonitorsRequest, options?: RequestOptions): ApiPromise&lt;ListMonitorsOutput, Monitors.ListMonitorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of your monitors for Amazon CloudWatch Internet Monitor and their statuses, along with the Amazon Resource Name (ARN) and name of each monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.listMonitors();
  // TODO: Handle 'response' of type ListMonitorsOutput
} catch (err) {
  // TODO: Handle 'err' of type Monitors.ListMonitorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.listMonitors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMonitorsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. You receive this token from a previous call. |
| <code>maxResults?</code> | <code>number</code> | The number of monitor objects that you want to return with this call. |
| <code>monitorStatus?</code> | <code>string</code> | The status of a monitor. This includes the status of the data processing for the monitor and the status of the monitor itself. For information about the statuses for a monitor, see Monitor. |
| <code>includeLinkedAccounts?</code> | <code>boolean</code> | A boolean option that you can set to TRUE to include monitors for linked accounts in a list of monitors, when you've set up cross-account sharing in Amazon CloudWatch Internet Monitor. You configure cross-account sharing by using Amazon CloudWatch Observability Access Manager. For more information, see Internet Monitor cross-account observability in the Amazon CloudWatch Internet Monitor User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.listMonitors(request)`

- **OnSuccess**: <code>[ListMonitorsOutput](src/models/list-monitors-output.ts)</code>
- **OnError**: throws <code>[Monitors.ListMonitorsError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.listMonitors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMonitorsOutput, Monitors.ListMonitorsError&gt;</code>, with `result.value` of type <code>[ListMonitorsOutput](src/models/list-monitors-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMonitor(request: Monitors.UpdateMonitorRequest, options?: RequestOptions): ApiPromise&lt;UpdateMonitorOutput, Monitors.UpdateMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a monitor. You can update a monitor to change the percentage of traffic to monitor or the maximum number of city-networks (locations and ASNs), to add or remove resources, or to change the status of the monitor. Note that you can't change the name of a monitor. The city-network maximum that you choose is the limit, but you only pay for the number of city-networks that are actually monitored. For more information, see Choosing a city-network maximum value in the Amazon CloudWatch User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.updateMonitor({ monitorName: "some example string" });
  // TODO: Handle 'response' of type UpdateMonitorOutput
} catch (err) {
  // TODO: Handle 'err' of type Monitors.UpdateMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.updateMonitor({ monitorName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMonitorOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor. |
| <code>body?</code> | <code>[V20210603MonitorsRequestUpdateMonitor](src/models/v20210603-monitors-request-update-monitor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.updateMonitor(request)`

- **OnSuccess**: <code>[UpdateMonitorOutput](src/models/update-monitor-output.ts)</code>
- **OnError**: throws <code>[Monitors.UpdateMonitorError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.updateMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMonitorOutput, Monitors.UpdateMonitorError&gt;</code>, with `result.value` of type <code>[UpdateMonitorOutput](src/models/update-monitor-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## OTelEnrichment

> Source: [OTelEnrichment](src/resources/otel-enrichment.ts)

<details>
<summary><code>getOTelEnrichment(request: OTelEnrichment.GetOTelEnrichmentRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current status of vended metric enrichment for the account, including whether CloudWatch vended metrics are enriched with resource ARN and resource tag labels and queryable using PromQL. For the list of supported resources, see Supported Amazon Web Services infrastructure metrics.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.oTelEnrichment.getOTelEnrichment({
    xAmzTarget: XAmzTargetAmazonCloudWatchOTelEnrichmentApi.GraniteServiceVersion20100801GetOTelEnrichment,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.oTelEnrichment
  .getOTelEnrichment({
    xAmzTarget: XAmzTargetAmazonCloudWatchOTelEnrichmentApi.GraniteServiceVersion20100801GetOTelEnrichment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchOTelEnrichmentApi](src/models/xamz-target-amazon-cloud-watch-otel-enrichment-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.oTelEnrichment.getOTelEnrichment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.oTelEnrichment.getOTelEnrichment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startOTelEnrichment(request: OTelEnrichment.StartOTelEnrichmentRequest, options?: RequestOptions): ApiPromise&lt;undefined, OTelEnrichment.StartOTelEnrichmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web Services resources in the account. Once enabled, metrics that contain a resource identifier dimension (for example, EC2 CPUUtilization with an InstanceId dimension) are enriched with resource ARN and resource tag labels and become queryable using PromQL. Before calling this operation, you must enable resource tags on telemetry for your account. For more information, see Enable resource tags on telemetry. Optionally, IncludeFilters and ExcludeFilters limit enrichment to a subset of the account's metrics. These filters are stored only when this operation starts enrichment. Calling StartOTelEnrichment for an account where enrichment is already running has no effect and does not modify the filters that are applied. To change them, use UpdateOTelEnrichment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.oTelEnrichment.startOTelEnrichment({
    xAmzTarget: XAmzTargetStartOTelEnrichment.GraniteServiceVersion20100801StartOTelEnrichment,
  });
} catch (err) {
  // TODO: Handle 'err' of type OTelEnrichment.StartOTelEnrichmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.oTelEnrichment
  .startOTelEnrichment({
    xAmzTarget: XAmzTargetStartOTelEnrichment.GraniteServiceVersion20100801StartOTelEnrichment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartOTelEnrichment](src/models/xamz-target-start-otel-enrichment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.oTelEnrichment.startOTelEnrichment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OTelEnrichment.StartOTelEnrichmentError](src/resources/otel-enrichment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.oTelEnrichment.startOTelEnrichment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OTelEnrichment.StartOTelEnrichmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopOTelEnrichment(request: OTelEnrichment.StopOTelEnrichmentRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web Services resources in the account. After disabling, these metrics are no longer enriched with resource ARN and resource tag labels, and cannot be queried using PromQL.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.oTelEnrichment.stopOTelEnrichment({
    xAmzTarget: XAmzTargetStopOTelEnrichment.GraniteServiceVersion20100801StopOTelEnrichment,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.oTelEnrichment
  .stopOTelEnrichment({
    xAmzTarget: XAmzTargetStopOTelEnrichment.GraniteServiceVersion20100801StopOTelEnrichment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopOTelEnrichment](src/models/xamz-target-stop-otel-enrichment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.oTelEnrichment.stopOTelEnrichment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.oTelEnrichment.stopOTelEnrichment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOTelEnrichment(request: OTelEnrichment.UpdateOTelEnrichmentRequest, options?: RequestOptions): ApiPromise&lt;undefined, OTelEnrichment.UpdateOTelEnrichmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the filters that determine which CloudWatch vended metrics are enriched with resource ARN and resource tag labels for the account. Enrichment must already be running for the account. If it is not, this operation returns a ResourceNotFoundException. To start enrichment, use StartOTelEnrichment. The filters in the request completely replace the stored filters; they are not merged with them. IncludeFilters and ExcludeFilters are replaced as a pair, so a request that specifies only IncludeFilters also clears the stored ExcludeFilters, and a request that specifies neither clears both.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.oTelEnrichment.updateOTelEnrichment({
    xAmzTarget: XAmzTargetUpdateOTelEnrichment.GraniteServiceVersion20100801UpdateOTelEnrichment,
  });
} catch (err) {
  // TODO: Handle 'err' of type OTelEnrichment.UpdateOTelEnrichmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.oTelEnrichment
  .updateOTelEnrichment({
    xAmzTarget: XAmzTargetUpdateOTelEnrichment.GraniteServiceVersion20100801UpdateOTelEnrichment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateOTelEnrichment](src/models/xamz-target-update-otel-enrichment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.oTelEnrichment.updateOTelEnrichment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OTelEnrichment.UpdateOTelEnrichmentError](src/resources/otel-enrichment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.oTelEnrichment.updateOTelEnrichment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OTelEnrichment.UpdateOTelEnrichmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>associateKmsKey(request: Operations.AssociateKmsKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssociateKmsKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified KMS key with either one log group in the account, or with all stored CloudWatch Logs query insights results in the account. When you use AssociateKmsKey, you specify either the logGroupName parameter or the resourceIdentifier parameter. You can't specify both of those parameters in the same operation. Specify the logGroupName parameter to cause log events ingested into that log group to be encrypted with that key. Only the log events ingested after the key is associated are encrypted with that key. Associating a KMS key with a log group overrides any existing associations between the log group and a KMS key. After a KMS key is associated with a log group, all newly ingested data for the log group is encrypted using the KMS key. This association is stored as long as the data encrypted with the KMS key is still within CloudWatch Logs. This enables CloudWatch Logs to decrypt this data whenever it is requested. Associating a key with a log group does not cause the results of queries of that log group to be encrypted with that key. To have query results encrypted with a KMS key, you must use an AssociateKmsKey operation with the resourceIdentifier parameter that

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.associateKmsKey({
    xAmzTarget: XAmzTargetAssociateKmsKey.Logs20140328AssociateKmsKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateKmsKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateKmsKey({ xAmzTarget: XAmzTargetAssociateKmsKey.Logs20140328AssociateKmsKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAssociateKmsKey](src/models/xamz-target-associate-kms-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateKmsKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssociateKmsKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateKmsKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssociateKmsKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateResource(request: Operations.AssociateResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.AssociateResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a canary with a group. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. You must run this operation in the Region where the canary exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.associateResource({ groupIdentifier: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateResource({ groupIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupIdentifier</code> | <code>string</code> | Specifies the group. You can specify the group name, the ARN, or the group ID as the GroupIdentifier. |
| <code>body?</code> | <code>[GroupAssociateRequest](src/models/group-associate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.AssociateResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.AssociateResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteInstrumentationConfigurations(request?: Operations.BatchDeleteInstrumentationConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;BatchDeleteInstrumentationConfigurationsResponse, Operations.BatchDeleteInstrumentationConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes multiple instrumentation configurations in a single request. Supports two mutually exclusive selection methods: - By scope: Delete all configurations matching a Service + Environment + InstrumentationType - By ARN list: Delete specific configurations by providing a list of resource ARNs

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchDeleteInstrumentationConfigurations();
  // TODO: Handle 'response' of type BatchDeleteInstrumentationConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchDeleteInstrumentationConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchDeleteInstrumentationConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteInstrumentationConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchDeleteInstrumentationConfigurationsRequest](src/models/batch-delete-instrumentation-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchDeleteInstrumentationConfigurations(request)`

- **OnSuccess**: <code>[BatchDeleteInstrumentationConfigurationsResponse](src/models/batch-delete-instrumentation-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchDeleteInstrumentationConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchDeleteInstrumentationConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteInstrumentationConfigurationsResponse, Operations.BatchDeleteInstrumentationConfigurationsError&gt;</code>, with `result.value` of type <code>[BatchDeleteInstrumentationConfigurationsResponse](src/models/batch-delete-instrumentation-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetServiceLevelObjectiveBudgetReport(request?: Operations.BatchGetServiceLevelObjectiveBudgetReportRequest, options?: RequestOptions): ApiPromise&lt;BatchGetServiceLevelObjectiveBudgetReportOutput, Operations.BatchGetServiceLevelObjectiveBudgetReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to retrieve one or more service level objective (SLO) budget reports. An error budget is the amount of time or requests in an unhealthy state that your service can accumulate during an interval before your overall SLO budget health is breached and the SLO is considered to be unmet. For example, an SLO with a threshold of 99.95% and a monthly interval translates to an error budget of 21.9 minutes of downtime in a 30-day month. Budget reports include a health indicator, the attainment value, and remaining budget. For more information about SLO error budgets, see SLO concepts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetServiceLevelObjectiveBudgetReport();
  // TODO: Handle 'response' of type BatchGetServiceLevelObjectiveBudgetReportOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetServiceLevelObjectiveBudgetReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchGetServiceLevelObjectiveBudgetReport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetServiceLevelObjectiveBudgetReportOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BudgetReportRequest](src/models/budget-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetServiceLevelObjectiveBudgetReport(request)`

- **OnSuccess**: <code>[BatchGetServiceLevelObjectiveBudgetReportOutput](src/models/batch-get-service-level-objective-budget-report-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetServiceLevelObjectiveBudgetReportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetServiceLevelObjectiveBudgetReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetServiceLevelObjectiveBudgetReportOutput, Operations.BatchGetServiceLevelObjectiveBudgetReportError&gt;</code>, with `result.value` of type <code>[BatchGetServiceLevelObjectiveBudgetReportOutput](src/models/batch-get-service-level-objective-budget-report-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateExclusionWindows(request?: Operations.BatchUpdateExclusionWindowsRequest, options?: RequestOptions): ApiPromise&lt;BatchUpdateExclusionWindowsOutput, Operations.BatchUpdateExclusionWindowsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add or remove time window exclusions for one or more Service Level Objectives (SLOs).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchUpdateExclusionWindows();
  // TODO: Handle 'response' of type BatchUpdateExclusionWindowsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchUpdateExclusionWindowsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchUpdateExclusionWindows().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchUpdateExclusionWindowsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ExclusionWindowsRequest](src/models/exclusion-windows-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchUpdateExclusionWindows(request)`

- **OnSuccess**: <code>[BatchUpdateExclusionWindowsOutput](src/models/batch-update-exclusion-windows-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchUpdateExclusionWindowsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchUpdateExclusionWindows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchUpdateExclusionWindowsOutput, Operations.BatchUpdateExclusionWindowsApiError&gt;</code>, with `result.value` of type <code>[BatchUpdateExclusionWindowsOutput](src/models/batch-update-exclusion-windows-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInstrumentationConfiguration(request?: Operations.CreateInstrumentationConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateInstrumentationConfigurationResponse, Operations.CreateInstrumentationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a dynamic instrumentation configuration for a specific code or endpoint location within a service and environment. Configurations are immutable after creation. For BREAKPOINT type configurations, they expire after 24 hours unless a shorter expiration is provided. For PROBE type configurations, they persist until explicitly deleted; an expiration cannot be set for PROBE configurations. If a configuration already exists for the same service, environment, signal type, and location, this operation returns a conflict instead of overwriting it. Use attribute filters and capture settings to control where the instrumentation runs and which data is collected.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createInstrumentationConfiguration();
  // TODO: Handle 'response' of type CreateInstrumentationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateInstrumentationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createInstrumentationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateInstrumentationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateInstrumentationConfigurationRequest](src/models/create-instrumentation-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createInstrumentationConfiguration(request)`

- **OnSuccess**: <code>[CreateInstrumentationConfigurationResponse](src/models/create-instrumentation-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateInstrumentationConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createInstrumentationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateInstrumentationConfigurationResponse, Operations.CreateInstrumentationConfigurationError&gt;</code>, with `result.value` of type <code>[CreateInstrumentationConfigurationResponse](src/models/create-instrumentation-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLink(request?: Operations.CreateLinkRequestParams, options?: RequestOptions): ApiPromise&lt;CreateLinkOutput, Operations.CreateLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a link between a source account and a sink that you have created in a monitoring account. After the link is created, data is sent from the source account to the monitoring account. When you create a link, you can optionally specify filters that specify which metric namespaces and which log groups are shared from the source account to the monitoring account. Before you create a link, you must create a sink in the monitoring account and create a sink policy in that account. The sink policy must permit the source account to link to it. You can grant permission to source accounts by granting permission to an entire organization or to individual accounts. For more information, see CreateSink and PutSinkPolicy. Each monitoring account can be linked to as many as 100,000 source accounts. Each source account can be linked to as many as five monitoring accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createLink();
  // TODO: Handle 'response' of type CreateLinkOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createLink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLinkOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateLinkRequest](src/models/create-link-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createLink(request)`

- **OnSuccess**: <code>[CreateLinkOutput](src/models/create-link-output.ts)</code>
- **OnError**: throws <code>[Operations.CreateLinkError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLinkOutput, Operations.CreateLinkError&gt;</code>, with `result.value` of type <code>[CreateLinkOutput](src/models/create-link-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSink(request?: Operations.CreateSinkRequestParams, options?: RequestOptions): ApiPromise&lt;CreateSinkOutput, Operations.CreateSinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this to create a sink in the current account, so that it can be used as a monitoring account in CloudWatch cross-account observability. A sink is a resource that represents an attachment point in a monitoring account. Source accounts can link to the sink to send observability data. After you create a sink, you must create a sink policy that allows source accounts to attach to it. For more information, see PutSinkPolicy. Each account can contain one sink per Region. If you delete a sink, you can then create a new one in that Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createSink();
  // TODO: Handle 'response' of type CreateSinkOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateSinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createSink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSinkOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateSinkRequest](src/models/create-sink-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createSink(request)`

- **OnSuccess**: <code>[CreateSinkOutput](src/models/create-sink-output.ts)</code>
- **OnError**: throws <code>[Operations.CreateSinkError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createSink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSinkOutput, Operations.CreateSinkError&gt;</code>, with `result.value` of type <code>[CreateSinkOutput](src/models/create-sink-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroupingConfiguration(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteGroupingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the grouping configuration for this account. This removes all custom grouping attribute definitions that were previously configured.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteGroupingConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteGroupingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteGroupingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteGroupingConfiguration()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteGroupingConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteGroupingConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteGroupingConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInstrumentationConfiguration(request?: Operations.DeleteInstrumentationConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;DeleteInstrumentationConfigurationResponse, Operations.DeleteInstrumentationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified instrumentation configuration. SDKs remove the instrumentation during their next sync after the configuration is deleted or expires.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteInstrumentationConfiguration();
  // TODO: Handle 'response' of type DeleteInstrumentationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteInstrumentationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteInstrumentationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteInstrumentationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteInstrumentationConfigurationRequest](src/models/delete-instrumentation-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteInstrumentationConfiguration(request)`

- **OnSuccess**: <code>[DeleteInstrumentationConfigurationResponse](src/models/delete-instrumentation-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.DeleteInstrumentationConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteInstrumentationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteInstrumentationConfigurationResponse, Operations.DeleteInstrumentationConfigurationError&gt;</code>, with `result.value` of type <code>[DeleteInstrumentationConfigurationResponse](src/models/delete-instrumentation-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLink(request?: Operations.DeleteLinkRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a link between a monitoring account sink and a source account. You must run this operation in the source account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteLink();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteLink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteLinkRequest](src/models/delete-link-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteLink(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteLinkError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteLinkError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRetentionPolicy(request: Operations.DeleteRetentionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteRetentionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified retention policy. Log events do not expire if they belong to log groups without a retention policy. If an account-level retention policy applies to this log group, the log group uses the retention period from that policy. For more information about account-level retention policies, see PutAccountPolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteRetentionPolicy({
    xAmzTarget: XAmzTargetDeleteRetentionPolicy.Logs20140328DeleteRetentionPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteRetentionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteRetentionPolicy({ xAmzTarget: XAmzTargetDeleteRetentionPolicy.Logs20140328DeleteRetentionPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRetentionPolicy](src/models/xamz-target-delete-retention-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteRetentionPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteRetentionPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteRetentionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteRetentionPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSink(request?: Operations.DeleteSinkRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteSinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a sink. You must delete all links to a sink before you can delete that sink.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteSink();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteSinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteSink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteSinkRequest](src/models/delete-sink-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteSink(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteSinkError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteSink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteSinkError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCanaries2(request?: Operations.DescribeCanaries2Request, options?: RequestOptions): ApiPromise&lt;DescribeCanariesResponse, Operations.DescribeCanaries2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns a list of the canaries in your account, along with full details about each canary. This operation supports resource-level authorization using an IAM policy and the Names parameter. If you specify the Names parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response. You are required to use the Names parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see Limiting a user to viewing specific canaries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeCanaries2();
  // TODO: Handle 'response' of type DescribeCanariesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeCanaries2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeCanaries2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeCanariesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CanariesRequest](src/models/canaries-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeCanaries2(request)`

- **OnSuccess**: <code>[DescribeCanariesResponse](src/models/describe-canaries-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeCanaries2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeCanaries2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeCanariesResponse, Operations.DescribeCanaries2Error&gt;</code>, with `result.value` of type <code>[DescribeCanariesResponse](src/models/describe-canaries-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCanariesLastRun2(request?: Operations.DescribeCanariesLastRun2Request, options?: RequestOptions): ApiPromise&lt;DescribeCanariesLastRunResponse, Operations.DescribeCanariesLastRun2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to see information from the most recent run of each canary that you have created. This operation supports resource-level authorization using an IAM policy and the Names parameter. If you specify the Names parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response. You are required to use the Names parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see Limiting a user to viewing specific canaries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeCanariesLastRun2();
  // TODO: Handle 'response' of type DescribeCanariesLastRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeCanariesLastRun2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeCanariesLastRun2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeCanariesLastRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CanariesLastRunRequest](src/models/canaries-last-run-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeCanariesLastRun2(request)`

- **OnSuccess**: <code>[DescribeCanariesLastRunResponse](src/models/describe-canaries-last-run-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeCanariesLastRun2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeCanariesLastRun2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeCanariesLastRunResponse, Operations.DescribeCanariesLastRun2Error&gt;</code>, with `result.value` of type <code>[DescribeCanariesLastRunResponse](src/models/describe-canaries-last-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeComponentConfiguration(request: Operations.DescribeComponentConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeComponentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the monitoring configuration of the component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeComponentConfiguration({
    xAmzTarget:
      XAmzTargetDescribeComponentConfiguration.Ec2WindowsBarleyServiceDescribeComponentConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeComponentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeComponentConfiguration({
    xAmzTarget:
      XAmzTargetDescribeComponentConfiguration.Ec2WindowsBarleyServiceDescribeComponentConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeComponentConfiguration](src/models/xamz-target-describe-component-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeComponentConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeComponentConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeComponentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeComponentConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeComponentConfigurationRecommendation(request: Operations.DescribeComponentConfigurationRecommendationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeComponentConfigurationRecommendationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the recommended monitoring configuration of the component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeComponentConfigurationRecommendation({
    xAmzTarget:
      XAmzTargetDescribeComponentConfigurationRecommendation.Ec2WindowsBarleyServiceDescribeComponentConfigurationRecommendation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeComponentConfigurationRecommendationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeComponentConfigurationRecommendation({
    xAmzTarget:
      XAmzTargetDescribeComponentConfigurationRecommendation.Ec2WindowsBarleyServiceDescribeComponentConfigurationRecommendation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeComponentConfigurationRecommendation](src/models/xamz-target-describe-component-configuration-recommendation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeComponentConfigurationRecommendation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeComponentConfigurationRecommendationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeComponentConfigurationRecommendation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeComponentConfigurationRecommendationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConfigurationTemplates(request: Operations.DescribeConfigurationTemplatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeConfigurationTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to return the valid and default values that are used when creating delivery sources, delivery destinations, and deliveries. For more information about deliveries, see CreateDelivery.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeConfigurationTemplates({
    xAmzTarget: XAmzTargetDescribeConfigurationTemplates.Logs20140328DescribeConfigurationTemplates,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeConfigurationTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeConfigurationTemplates({
    xAmzTarget: XAmzTargetDescribeConfigurationTemplates.Logs20140328DescribeConfigurationTemplates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConfigurationTemplates](src/models/xamz-target-describe-configuration-templates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeConfigurationTemplates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeConfigurationTemplatesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeConfigurationTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeConfigurationTemplatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFieldIndexes(request: Operations.DescribeFieldIndexesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeFieldIndexesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of field indexes discovered in log data. By default, the response includes the DEFAULT, CUSTOM, and INACTIVE index categories. To return indexes from other categories, use the indexCategories parameter. For more information about field index policies, see PutIndexPolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeFieldIndexes({
    xAmzTarget: XAmzTargetDescribeFieldIndexes.Logs20140328DescribeFieldIndexes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeFieldIndexesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeFieldIndexes({ xAmzTarget: XAmzTargetDescribeFieldIndexes.Logs20140328DescribeFieldIndexes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFieldIndexes](src/models/xamz-target-describe-field-indexes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeFieldIndexes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeFieldIndexesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeFieldIndexes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeFieldIndexesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeImportTaskBatches(request: Operations.DescribeImportTaskBatchesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeImportTaskBatchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about the individual batches within an import task, including their status and any error messages. For CloudTrail Event Data Store sources, a batch refers to a subset of stored events grouped by their eventTime.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeImportTaskBatches({
    xAmzTarget: XAmzTargetDescribeImportTaskBatches.Logs20140328DescribeImportTaskBatches,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeImportTaskBatchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeImportTaskBatches({
    xAmzTarget: XAmzTargetDescribeImportTaskBatches.Logs20140328DescribeImportTaskBatches,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeImportTaskBatches](src/models/xamz-target-describe-import-task-batches.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeImportTaskBatches(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeImportTaskBatchesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeImportTaskBatches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeImportTaskBatchesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeObservation(request: Operations.DescribeObservationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeObservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes an anomaly or error with the application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeObservation({
    xAmzTarget: XAmzTargetDescribeObservation.Ec2WindowsBarleyServiceDescribeObservation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeObservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeObservation({
    xAmzTarget: XAmzTargetDescribeObservation.Ec2WindowsBarleyServiceDescribeObservation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeObservation](src/models/xamz-target-describe-observation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeObservation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeObservationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeObservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeObservationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProblemObservations(request: Operations.DescribeProblemObservationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeProblemObservationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the anomalies or errors associated with the problem.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeProblemObservations({
    xAmzTarget: XAmzTargetDescribeProblemObservations.Ec2WindowsBarleyServiceDescribeProblemObservations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeProblemObservationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeProblemObservations({
    xAmzTarget: XAmzTargetDescribeProblemObservations.Ec2WindowsBarleyServiceDescribeProblemObservations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeProblemObservations](src/models/xamz-target-describe-problem-observations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeProblemObservations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeProblemObservationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeProblemObservations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeProblemObservationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRuntimeVersions(request?: Operations.DescribeRuntimeVersionsRequest, options?: RequestOptions): ApiPromise&lt;DescribeRuntimeVersionsResponse, Operations.DescribeRuntimeVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of Synthetics canary runtime versions. For more information, see Canary Runtime Versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeRuntimeVersions();
  // TODO: Handle 'response' of type DescribeRuntimeVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeRuntimeVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeRuntimeVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeRuntimeVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RuntimeVersionsRequest](src/models/runtime-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeRuntimeVersions(request)`

- **OnSuccess**: <code>[DescribeRuntimeVersionsResponse](src/models/describe-runtime-versions-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeRuntimeVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeRuntimeVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeRuntimeVersionsResponse, Operations.DescribeRuntimeVersionsError&gt;</code>, with `result.value` of type <code>[DescribeRuntimeVersionsResponse](src/models/describe-runtime-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateKmsKey(request: Operations.DisassociateKmsKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisassociateKmsKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the specified KMS key from the specified log group or from all CloudWatch Logs Insights query results in the account. When you use DisassociateKmsKey, you specify either the logGroupName parameter or the resourceIdentifier parameter. You can't specify both of those parameters in the same operation. Specify the logGroupName parameter to stop using the KMS key to encrypt future log events ingested and stored in the log group. Instead, they will be encrypted with the default CloudWatch Logs method. The log events that were ingested while the key was associated with the log group are still encrypted with that key. Therefore, CloudWatch Logs will need permissions for the key whenever that data is accessed. Specify the resourceIdentifier parameter with the query-result resource to stop using the KMS key to encrypt the results of all future StartQuery operations in the account. They will instead be encrypted with the default CloudWatch Logs method. The results from queries that ran while the key was associated with the account are still encrypted with that key. Therefore, CloudWatch Logs will need permissions for the key whenever that data is accessed. It can take up to 5 mi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disassociateKmsKey({
    xAmzTarget: XAmzTargetDisassociateKmsKey.Logs20140328DisassociateKmsKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateKmsKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateKmsKey({ xAmzTarget: XAmzTargetDisassociateKmsKey.Logs20140328DisassociateKmsKey })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateKmsKey](src/models/xamz-target-disassociate-kms-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateKmsKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisassociateKmsKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateKmsKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisassociateKmsKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateResource(request: Operations.DisassociateResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DisassociateResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a canary from a group. You must run this operation in the Region where the canary exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disassociateResource({ groupIdentifier: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateResource({ groupIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupIdentifier</code> | <code>string</code> | Specifies the group. You can specify the group name, the ARN, or the group ID as the GroupIdentifier. |
| <code>body?</code> | <code>[GroupDisassociateRequest](src/models/group-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DisassociateResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DisassociateResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>filterLogEvents(request: Operations.FilterLogEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.FilterLogEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists log events from the specified log group. You can list all the log events or filter the results using one or more of the following: A filter pattern A time range The log stream name, or a log stream name prefix that matches multiple log streams You must have the logs:FilterLogEvents permission to perform this operation. You can specify the log group to search by using either logGroupIdentifier or logGroupName. You must include one of these two parameters, but you can't include both. FilterLogEvents is a paginated operation. Each page returned can contain up to 1 MB of log events or up to 10,000 log events. A returned page might only be partially full, or even empty. For example, if the result of a query would return 15,000 log events, the first page isn't guaranteed to have 10,000 log events even if they all fit into 1 MB. Partially full or empty pages don't necessarily mean that pagination is finished. If the results include a nextToken, there might be more log events available. You can return these additional log events by providing the nextToken in a subsequent FilterLogEvents operation. If the results don't include a nextToken, then pagination is finished. Specifying the l

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.filterLogEvents({
    xAmzTarget: XAmzTargetAmazonCloudWatchOperationsApi.Logs20140328FilterLogEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.FilterLogEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .filterLogEvents({ xAmzTarget: XAmzTargetAmazonCloudWatchOperationsApi.Logs20140328FilterLogEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchOperationsApi](src/models/xamz-target-amazon-cloud-watch-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.filterLogEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.FilterLogEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.filterLogEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.FilterLogEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAppMonitorData(request: Operations.GetAppMonitorDataRequest, options?: RequestOptions): ApiPromise&lt;GetAppMonitorDataResponse, Operations.GetAppMonitorDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the raw performance events that RUM has collected from your web application, so that you can do your own processing or analysis of this data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getAppMonitorData({ name: "some example string" });
  // TODO: Handle 'response' of type GetAppMonitorDataResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAppMonitorDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getAppMonitorData({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAppMonitorDataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the app monitor that collected the data that you want to retrieve. |
| <code>body?</code> | <code>[AppmonitorDataRequest](src/models/appmonitor-data-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAppMonitorData(request)`

- **OnSuccess**: <code>[GetAppMonitorDataResponse](src/models/get-app-monitor-data-response.ts)</code>
- **OnError**: throws <code>[Operations.GetAppMonitorDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAppMonitorData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAppMonitorDataResponse, Operations.GetAppMonitorDataError&gt;</code>, with `result.value` of type <code>[GetAppMonitorDataResponse](src/models/get-app-monitor-data-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCanaryRuns(request: Operations.GetCanaryRunsRequest, options?: RequestOptions): ApiPromise&lt;GetCanaryRunsResponse, Operations.GetCanaryRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of runs for a specified canary.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getCanaryRuns({ name: "some example string" });
  // TODO: Handle 'response' of type GetCanaryRunsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCanaryRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getCanaryRuns({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCanaryRunsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the canary that you want to see runs for. |
| <code>body?</code> | <code>[CanaryRunsRequest](src/models/canary-runs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCanaryRuns(request)`

- **OnSuccess**: <code>[GetCanaryRunsResponse](src/models/get-canary-runs-response.ts)</code>
- **OnError**: throws <code>[Operations.GetCanaryRunsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCanaryRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCanaryRunsResponse, Operations.GetCanaryRunsError&gt;</code>, with `result.value` of type <code>[GetCanaryRunsResponse](src/models/get-canary-runs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHealthEvent(request: Operations.GetHealthEventRequest, options?: RequestOptions): ApiPromise&lt;GetHealthEventOutput, Operations.GetHealthEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information that Amazon CloudWatch Internet Monitor has created and stored about a health event for a specified monitor. This information includes the impacted locations, and all the information related to the event, by location. The information returned includes the impact on performance, availability, and round-trip time, information about the network providers (ASNs), the event type, and so on. Information rolled up at the global traffic level is also returned, including the impact type and total traffic impact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getHealthEvent({
    monitorName: "some example string",
    eventId: "some example string",
  });
  // TODO: Handle 'response' of type GetHealthEventOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetHealthEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getHealthEvent({ monitorName: "some example string", eventId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetHealthEventOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor. |
| <code>eventId</code> | <code>string</code> | The internally-generated identifier of a health event. Because EventID contains the forward slash (“/”) character, you must URL-encode the EventID field in the request URL. |
| <code>linkedAccountId?</code> | <code>string</code> | The account ID for an account that you've set up cross-account sharing for in Amazon CloudWatch Internet Monitor. You configure cross-account sharing by using Amazon CloudWatch Observability Access Manager. For more information, see Internet Monitor cross-account observability in the Amazon CloudWatch Internet Monitor User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getHealthEvent(request)`

- **OnSuccess**: <code>[GetHealthEventOutput](src/models/get-health-event-output.ts)</code>
- **OnError**: throws <code>[Operations.GetHealthEventError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getHealthEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetHealthEventOutput, Operations.GetHealthEventError&gt;</code>, with `result.value` of type <code>[GetHealthEventOutput](src/models/get-health-event-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstrumentationConfiguration(request?: Operations.GetInstrumentationConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;GetInstrumentationConfigurationResponse, Operations.GetInstrumentationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of a single instrumentation configuration identified by service, environment, signal type, and location. Use this to audit or display configuration details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getInstrumentationConfiguration();
  // TODO: Handle 'response' of type GetInstrumentationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetInstrumentationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getInstrumentationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInstrumentationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetInstrumentationConfigurationRequest](src/models/get-instrumentation-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getInstrumentationConfiguration(request)`

- **OnSuccess**: <code>[GetInstrumentationConfigurationResponse](src/models/get-instrumentation-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetInstrumentationConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getInstrumentationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInstrumentationConfigurationResponse, Operations.GetInstrumentationConfigurationError&gt;</code>, with `result.value` of type <code>[GetInstrumentationConfigurationResponse](src/models/get-instrumentation-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstrumentationConfigurationStatus(request?: Operations.GetInstrumentationConfigurationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;GetInstrumentationConfigurationStatusResponse, Operations.GetInstrumentationConfigurationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status history for a single instrumentation configuration during a specified time range. The response lists when the configuration was ACTIVE, READY, ERROR, or DISABLED. If no status or time window is provided, the operation defaults to ACTIVE events from the last hour.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getInstrumentationConfigurationStatus();
  // TODO: Handle 'response' of type GetInstrumentationConfigurationStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetInstrumentationConfigurationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getInstrumentationConfigurationStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInstrumentationConfigurationStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetInstrumentationConfigurationStatusRequest](src/models/get-instrumentation-configuration-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getInstrumentationConfigurationStatus(request)`

- **OnSuccess**: <code>[GetInstrumentationConfigurationStatusResponse](src/models/get-instrumentation-configuration-status-response.ts)</code>
- **OnError**: throws <code>[Operations.GetInstrumentationConfigurationStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getInstrumentationConfigurationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInstrumentationConfigurationStatusResponse, Operations.GetInstrumentationConfigurationStatusError&gt;</code>, with `result.value` of type <code>[GetInstrumentationConfigurationStatusResponse](src/models/get-instrumentation-configuration-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInternetEvent(request: Operations.GetInternetEventRequest, options?: RequestOptions): ApiPromise&lt;GetInternetEventOutput, Operations.GetInternetEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information that Amazon CloudWatch Internet Monitor has generated about an internet event. Internet Monitor displays information about recent global health events, called internet events, on a global outages map that is available to all Amazon Web Services customers. The information returned here includes the impacted location, when the event started and (if the event is over) ended, the type of event (PERFORMANCE or AVAILABILITY), and the status (ACTIVE or RESOLVED).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getInternetEvent({ eventId: "some example string" });
  // TODO: Handle 'response' of type GetInternetEventOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetInternetEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getInternetEvent({ eventId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInternetEventOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventId</code> | <code>string</code> | The EventId of the internet event to return information for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getInternetEvent(request)`

- **OnSuccess**: <code>[GetInternetEventOutput](src/models/get-internet-event-output.ts)</code>
- **OnError**: throws <code>[Operations.GetInternetEventError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getInternetEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInternetEventOutput, Operations.GetInternetEventError&gt;</code>, with `result.value` of type <code>[GetInternetEventOutput](src/models/get-internet-event-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLink(request?: Operations.GetLinkRequestParams, options?: RequestOptions): ApiPromise&lt;GetLinkOutput, Operations.GetLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns complete information about one link. To use this operation, provide the link ARN. To retrieve a list of link ARNs, use ListLinks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getLink();
  // TODO: Handle 'response' of type GetLinkOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getLink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLinkOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetLinkRequest](src/models/get-link-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLink(request)`

- **OnSuccess**: <code>[GetLinkOutput](src/models/get-link-output.ts)</code>
- **OnError**: throws <code>[Operations.GetLinkError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLinkOutput, Operations.GetLinkError&gt;</code>, with `result.value` of type <code>[GetLinkOutput](src/models/get-link-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogEvents(request: Operations.GetLogEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetLogEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists log events from the specified log stream. You can list all of the log events or filter using a time range. GetLogEvents is a paginated operation. Each page returned can contain up to 1 MB of log events or up to 10,000 log events. A returned page might only be partially full, or even empty. For example, if the result of a query would return 15,000 log events, the first page isn't guaranteed to have 10,000 log events even if they all fit into 1 MB. Partially full or empty pages don't necessarily mean that pagination is finished. As long as the nextBackwardToken or nextForwardToken returned is NOT equal to the nextToken that you passed into the API call, there might be more log events available. The token that you use depends on the direction you want to move in along the log stream. The returned tokens are never null. If you set startFromHead to true and you don’t include endTime in your request, you can end up in a situation where the pagination doesn't terminate. This can happen when the new log events are being added to the target log streams faster than they are being read. This situation is a good use case for the CloudWatch Logs Live Tail feature. If you are using CloudWa

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getLogEvents({ xAmzTarget: XAmzTargetGetLogEvents.Logs20140328GetLogEvents });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLogEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLogEvents({ xAmzTarget: XAmzTargetGetLogEvents.Logs20140328GetLogEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLogEvents](src/models/xamz-target-get-log-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLogEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetLogEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLogEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetLogEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogFields(request: Operations.GetLogFieldsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetLogFieldsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovers available fields for a specific data source and type. The response includes any field modifications introduced through pipelines, such as new fields or changed field types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getLogFields({ xAmzTarget: XAmzTargetGetLogFields.Logs20140328GetLogFields });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLogFieldsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLogFields({ xAmzTarget: XAmzTargetGetLogFields.Logs20140328GetLogFields })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLogFields](src/models/xamz-target-get-log-fields.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLogFields(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetLogFieldsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLogFields(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetLogFieldsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogGroupFields(request: Operations.GetLogGroupFieldsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetLogGroupFieldsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the fields that are included in log events in the specified log group. Includes the percentage of log events that contain each field. The search is limited to a time period that you specify. This operation is used for discovering fields within log group events. For discovering fields across data sources, use the GetLogFields operation. You can specify the log group to search by using either logGroupIdentifier or logGroupName. You must specify one of these parameters, but you can't specify both. In the results, fields that start with @ are fields generated by CloudWatch Logs. For example, @timestamp is the timestamp of each log event. For more information about the fields that are generated by CloudWatch logs, see Supported Logs and Discovered Fields. The response results are sorted by the frequency percentage, starting with the highest percentage. If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see CloudWatch cross-account observability.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getLogGroupFields({
    xAmzTarget: XAmzTargetGetLogGroupFields.Logs20140328GetLogGroupFields,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLogGroupFieldsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLogGroupFields({ xAmzTarget: XAmzTargetGetLogGroupFields.Logs20140328GetLogGroupFields })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLogGroupFields](src/models/xamz-target-get-log-group-fields.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLogGroupFields(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetLogGroupFieldsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLogGroupFields(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetLogGroupFieldsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogObject(request: Operations.GetLogObjectRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetLogObjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a large logging object (LLO) and streams it back. This API is used to fetch the content of large portions of log events that have been ingested through the PutOpenTelemetryLogs API. When log events contain fields that would cause the total event size to exceed 1MB, CloudWatch Logs automatically processes up to 10 fields, starting with the largest fields. Each field is truncated as needed to keep the total event size as close to 1MB as possible. The excess portions are stored as Large Log Objects (LLOs) and these fields are processed separately and LLO reference system fields (in the format @ptr.$[path.to.field]) are added. The path in the reference field reflects the original JSON structure where the large field was located. For example, this could be @ptr.$['input']['message'], @ptr.$['AAA']['BBB']['CCC']['DDD'], @ptr.$['AAA'], or any other path matching your log structure. The GetLogObject API routes requests using SDK host prefix injection. SDK versions released before April 1, 2026 route to streaming-logs.Region.amazonaws.com, which does not support VPC endpoints. SDK versions released on or after April 1, 2026 route to stream-logs.Region.amazonaws.com, which supports

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getLogObject({ xAmzTarget: XAmzTargetGetLogObject.Logs20140328GetLogObject });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLogObjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLogObject({ xAmzTarget: XAmzTargetGetLogObject.Logs20140328GetLogObject })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLogObject](src/models/xamz-target-get-log-object.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLogObject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetLogObjectError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLogObject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetLogObjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogRecord(request: Operations.GetLogRecordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetLogRecordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all of the fields and values of a single log event. All fields are retrieved, even if the original query that produced the logRecordPointer retrieved only a subset of fields. Fields are returned as field name/field value pairs. The full unparsed log event is returned within @message.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getLogRecord({ xAmzTarget: XAmzTargetGetLogRecord.Logs20140328GetLogRecord });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLogRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLogRecord({ xAmzTarget: XAmzTargetGetLogRecord.Logs20140328GetLogRecord })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLogRecord](src/models/xamz-target-get-log-record.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLogRecord(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetLogRecordError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLogRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetLogRecordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryResults(request: Operations.GetQueryResultsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetQueryResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the results from the specified query. Only the fields requested in the query are returned, along with a @ptr field, which is the identifier for the log record. You can use the value of @ptr in a GetLogRecord operation to get the full log record. GetQueryResults does not start running a query. To run a query, use StartQuery. For more information about how long results of previous queries are available, see CloudWatch Logs quotas. If the value of the Status field in the output is Running, this operation returns only partial results. If you see a value of Scheduled or Running for the status, you can retry the operation later to see the final results. This operation is used both for retrieving results from interactive queries and from automated scheduled query executions. Scheduled queries use GetQueryResults internally to retrieve query results for processing and delivery to configured destinations. You can retrieve up to 100,000 log event results from a query, if available, by using pagination. Use the nextToken returned in the response to request additional pages of results, with each page returning up to 10,000 log events. This is only supported for Logs Insights QL and is 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getQueryResults({
    xAmzTarget: XAmzTargetGetQueryResults.Logs20140328GetQueryResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetQueryResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getQueryResults({ xAmzTarget: XAmzTargetGetQueryResults.Logs20140328GetQueryResults })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetQueryResults](src/models/xamz-target-get-query-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getQueryResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetQueryResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getQueryResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetQueryResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryResultsAmazonCloudWatchOperationsApi(request: Operations.GetQueryResultsAmazonCloudWatchOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;GetQueryResultsOutput, Operations.GetQueryResultsAmazonCloudWatchOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return the data for a query with the Amazon CloudWatch Internet Monitor query interface. Specify the query that you want to return results for by providing a QueryId and a monitor name. For more information about using the query interface, including examples, see Using the Amazon CloudWatch Internet Monitor query interface in the Amazon CloudWatch Internet Monitor User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getQueryResultsAmazonCloudWatchOperationsApi({
    monitorName: "some example string",
    queryId: "some example string",
  });
  // TODO: Handle 'response' of type GetQueryResultsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetQueryResultsAmazonCloudWatchOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getQueryResultsAmazonCloudWatchOperationsApi({
    monitorName: "some example string",
    queryId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueryResultsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor to return data for. |
| <code>queryId</code> | <code>string</code> | The ID of the query that you want to return data results for. A QueryId is an internally-generated identifier for a specific query. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. You receive this token from a previous call. |
| <code>maxResults?</code> | <code>number</code> | The number of query results that you want to return with this call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getQueryResultsAmazonCloudWatchOperationsApi(request)`

- **OnSuccess**: <code>[GetQueryResultsOutput](src/models/get-query-results-output.ts)</code>
- **OnError**: throws <code>[Operations.GetQueryResultsAmazonCloudWatchOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getQueryResultsAmazonCloudWatchOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueryResultsOutput, Operations.GetQueryResultsAmazonCloudWatchOperationsApiError&gt;</code>, with `result.value` of type <code>[GetQueryResultsOutput](src/models/get-query-results-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryStatus(request: Operations.GetQueryStatusRequest, options?: RequestOptions): ApiPromise&lt;GetQueryStatusOutput, Operations.GetQueryStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current status of a query for the Amazon CloudWatch Internet Monitor query interface, for a specified query ID and monitor. When you run a query, check the status to make sure that the query has SUCCEEDED before you review the results. QUEUED: The query is scheduled to run. RUNNING: The query is in progress but not complete. SUCCEEDED: The query completed sucessfully. FAILED: The query failed due to an error. CANCELED: The query was canceled.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getQueryStatus({
    monitorName: "some example string",
    queryId: "some example string",
  });
  // TODO: Handle 'response' of type GetQueryStatusOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetQueryStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getQueryStatus({ monitorName: "some example string", queryId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueryStatusOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor. |
| <code>queryId</code> | <code>string</code> | The ID of the query that you want to return the status for. A QueryId is an internally-generated dentifier for a specific query. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getQueryStatus(request)`

- **OnSuccess**: <code>[GetQueryStatusOutput](src/models/get-query-status-output.ts)</code>
- **OnError**: throws <code>[Operations.GetQueryStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getQueryStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueryStatusOutput, Operations.GetQueryStatusError&gt;</code>, with `result.value` of type <code>[GetQueryStatusOutput](src/models/get-query-status-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScheduledQueryHistory(request: Operations.GetScheduledQueryHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetScheduledQueryHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the execution history of a scheduled query within a specified time range, including query results and destination processing status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getScheduledQueryHistory({
    xAmzTarget: XAmzTargetGetScheduledQueryHistory.Logs20140328GetScheduledQueryHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetScheduledQueryHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getScheduledQueryHistory({
    xAmzTarget: XAmzTargetGetScheduledQueryHistory.Logs20140328GetScheduledQueryHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetScheduledQueryHistory](src/models/xamz-target-get-scheduled-query-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getScheduledQueryHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetScheduledQueryHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getScheduledQueryHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetScheduledQueryHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getService(request: Operations.GetServiceRequest, options?: RequestOptions): ApiPromise&lt;GetServiceOutput, Operations.GetServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a service discovered by Application Signals.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getService({
    startTime: "some example string",
    endTime: "some example string",
  });
  // TODO: Handle 'response' of type GetServiceOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getService({ startTime: "some example string", endTime: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetServiceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>string</code> | The start of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start time will be rounded to the nearest hour. |
| <code>endTime</code> | <code>string</code> | The end of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start time will be rounded to the nearest hour. |
| <code>body?</code> | <code>[ServiceRequest](src/models/service-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getService(request)`

- **OnSuccess**: <code>[GetServiceOutput](src/models/get-service-output.ts)</code>
- **OnError**: throws <code>[Operations.GetServiceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetServiceOutput, Operations.GetServiceError&gt;</code>, with `result.value` of type <code>[GetServiceOutput](src/models/get-service-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSink(request?: Operations.GetSinkRequestParams, options?: RequestOptions): ApiPromise&lt;GetSinkOutput, Operations.GetSinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns complete information about one monitoring account sink. To use this operation, provide the sink ARN. To retrieve a list of sink ARNs, use ListSinks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSink();
  // TODO: Handle 'response' of type GetSinkOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getSink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSinkOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetSinkRequest](src/models/get-sink-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSink(request)`

- **OnSuccess**: <code>[GetSinkOutput](src/models/get-sink-output.ts)</code>
- **OnError**: throws <code>[Operations.GetSinkError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSinkOutput, Operations.GetSinkError&gt;</code>, with `result.value` of type <code>[GetSinkOutput](src/models/get-sink-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSinkPolicy(request?: Operations.GetSinkPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;GetSinkPolicyOutput, Operations.GetSinkPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current sink policy attached to this sink. The sink policy specifies what accounts can attach to this sink as source accounts, and what types of data they can share.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSinkPolicy();
  // TODO: Handle 'response' of type GetSinkPolicyOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSinkPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getSinkPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSinkPolicyOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetSinkPolicyRequest](src/models/get-sink-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSinkPolicy(request)`

- **OnSuccess**: <code>[GetSinkPolicyOutput](src/models/get-sink-policy-output.ts)</code>
- **OnError**: throws <code>[Operations.GetSinkPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSinkPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSinkPolicyOutput, Operations.GetSinkPolicyError&gt;</code>, with `result.value` of type <code>[GetSinkPolicyOutput](src/models/get-sink-policy-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStorageTierPolicy(request: Operations.GetStorageTierPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetStorageTierPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the storage tier policy for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getStorageTierPolicy({
    xAmzTarget: XAmzTargetGetStorageTierPolicy.Logs20140328GetStorageTierPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetStorageTierPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getStorageTierPolicy({ xAmzTarget: XAmzTargetGetStorageTierPolicy.Logs20140328GetStorageTierPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetStorageTierPolicy](src/models/xamz-target-get-storage-tier-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getStorageTierPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetStorageTierPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getStorageTierPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetStorageTierPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAggregateLogGroupSummaries(request: Operations.ListAggregateLogGroupSummariesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAggregateLogGroupSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an aggregate summary of all log groups in the Region grouped by specified data source characteristics. Supports optional filtering by log group class, name patterns, and data sources. If you perform this action in a monitoring account, you can also return aggregated summaries of log groups from source accounts that are linked to the monitoring account. For more information about using cross-account observability to set up monitoring accounts and source accounts, see CloudWatch cross-account observability. The operation aggregates log groups by data source name and type and optionally format, providing counts of log groups that share these characteristics. The operation paginates results. By default, it returns up to 50 results and includes a token to retrieve more results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAggregateLogGroupSummaries({
    xAmzTarget: XAmzTargetListAggregateLogGroupSummaries.Logs20140328ListAggregateLogGroupSummaries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAggregateLogGroupSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAggregateLogGroupSummaries({
    xAmzTarget: XAmzTargetListAggregateLogGroupSummaries.Logs20140328ListAggregateLogGroupSummaries,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAggregateLogGroupSummaries](src/models/xamz-target-list-aggregate-log-group-summaries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAggregateLogGroupSummaries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAggregateLogGroupSummariesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAggregateLogGroupSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAggregateLogGroupSummariesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnomalies(request: Operations.ListAnomaliesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAnomaliesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of anomalies that log anomaly detectors have found. For details about the structure format of each anomaly object that is returned, see the example in this section.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAnomalies({ xAmzTarget: XAmzTargetListAnomalies.Logs20140328ListAnomalies });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAnomaliesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAnomalies({ xAmzTarget: XAmzTargetListAnomalies.Logs20140328ListAnomalies })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAnomalies](src/models/xamz-target-list-anomalies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAnomalies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAnomaliesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAnomalies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAnomaliesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAppMonitors2(request?: Operations.ListAppMonitors2Request, options?: RequestOptions): ApiPromise&lt;ListAppMonitorsResponse, Operations.ListAppMonitors2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the Amazon CloudWatch RUM app monitors in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAppMonitors2();
  // TODO: Handle 'response' of type ListAppMonitorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAppMonitors2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAppMonitors2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAppMonitorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. The default is 50. The maximum that you can specify is 100. |
| <code>nextToken?</code> | <code>string</code> | Use the token returned by the previous operation to request the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAppMonitors2(request)`

- **OnSuccess**: <code>[ListAppMonitorsResponse](src/models/list-app-monitors-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAppMonitors2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAppMonitors2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAppMonitorsResponse, Operations.ListAppMonitors2Error&gt;</code>, with `result.value` of type <code>[ListAppMonitorsResponse](src/models/list-app-monitors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssociatedGroups2(request: Operations.ListAssociatedGroups2Request, options?: RequestOptions): ApiPromise&lt;ListAssociatedGroupsResponse, Operations.ListAssociatedGroups2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the groups that the specified canary is associated with. The canary that you specify must be in the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAssociatedGroups2({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListAssociatedGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAssociatedGroups2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAssociatedGroups2({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssociatedGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the canary that you want to view groups for. |
| <code>body?</code> | <code>[ResourceGroupsRequest](src/models/resource-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAssociatedGroups2(request)`

- **OnSuccess**: <code>[ListAssociatedGroupsResponse](src/models/list-associated-groups-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAssociatedGroups2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAssociatedGroups2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssociatedGroupsResponse, Operations.ListAssociatedGroups2Error&gt;</code>, with `result.value` of type <code>[ListAssociatedGroupsResponse](src/models/list-associated-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAttachedLinks(request?: Operations.ListAttachedLinksRequestParams, options?: RequestOptions): ApiPromise&lt;ListAttachedLinksOutput, Operations.ListAttachedLinksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of source account links that are linked to this monitoring account sink. To use this operation, provide the sink ARN. To retrieve a list of sink ARNs, use ListSinks. To find a list of links for one source account, use ListLinks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAttachedLinks();
  // TODO: Handle 'response' of type ListAttachedLinksOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAttachedLinksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAttachedLinks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAttachedLinksOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListAttachedLinksRequest](src/models/list-attached-links-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAttachedLinks(request)`

- **OnSuccess**: <code>[ListAttachedLinksOutput](src/models/list-attached-links-output.ts)</code>
- **OnError**: throws <code>[Operations.ListAttachedLinksError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAttachedLinks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAttachedLinksOutput, Operations.ListAttachedLinksError&gt;</code>, with `result.value` of type <code>[ListAttachedLinksOutput](src/models/list-attached-links-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAuditFindings(request: Operations.ListAuditFindingsRequest, options?: RequestOptions): ApiPromise&lt;ListAuditFindingsOutput, Operations.ListAuditFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of audit findings that provide automated analysis of service behavior and root cause analysis. These findings help identify the most significant observations about your services, including performance issues, anomalies, and potential problems. The findings are generated using heuristic algorithms based on established troubleshooting patterns.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAuditFindings({
    startTime: "some example string",
    endTime: "some example string",
  });
  // TODO: Handle 'response' of type ListAuditFindingsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAuditFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAuditFindings({ startTime: "some example string", endTime: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAuditFindingsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>string</code> | The start of the time period to retrieve audit findings for. When used in a raw HTTP Query API, it is formatted as epoch time in seconds. For example, 1698778057 |
| <code>endTime</code> | <code>string</code> | The end of the time period to retrieve audit findings for. When used in a raw HTTP Query API, it is formatted as epoch time in seconds. For example, 1698778057 |
| <code>body?</code> | <code>[AuditFindingsRequest](src/models/audit-findings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAuditFindings(request)`

- **OnSuccess**: <code>[ListAuditFindingsOutput](src/models/list-audit-findings-output.ts)</code>
- **OnError**: throws <code>[Operations.ListAuditFindingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAuditFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAuditFindingsOutput, Operations.ListAuditFindingsError&gt;</code>, with `result.value` of type <code>[ListAuditFindingsOutput](src/models/list-audit-findings-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConfigurationHistory(request: Operations.ListConfigurationHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListConfigurationHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the INFO, WARN, and ERROR events for periodic configuration updates performed by Application Insights. Examples of events represented are: INFO: creating a new alarm or updating an alarm threshold. WARN: alarm not created due to insufficient data points used to predict thresholds. ERROR: alarm not created due to permission errors or exceeding quotas.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listConfigurationHistory({
    xAmzTarget: XAmzTargetListConfigurationHistory.Ec2WindowsBarleyServiceListConfigurationHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListConfigurationHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listConfigurationHistory({
    xAmzTarget: XAmzTargetListConfigurationHistory.Ec2WindowsBarleyServiceListConfigurationHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListConfigurationHistory](src/models/xamz-target-list-configuration-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listConfigurationHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListConfigurationHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listConfigurationHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListConfigurationHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEntityEvents(request?: Operations.ListEntityEventsRequest, options?: RequestOptions): ApiPromise&lt;ListEntityEventsOutput, Operations.ListEntityEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of change events for a specific entity, such as deployments, configuration changes, or other state-changing activities. This operation helps track the history of changes that may have affected service performance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listEntityEvents();
  // TODO: Handle 'response' of type ListEntityEventsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEntityEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listEntityEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEntityEventsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of change events to return in one operation. If you omit this parameter, the default of 50 is used. |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of change events. |
| <code>body?</code> | <code>[EventsRequest](src/models/events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEntityEvents(request)`

- **OnSuccess**: <code>[ListEntityEventsOutput](src/models/list-entity-events-output.ts)</code>
- **OnError**: throws <code>[Operations.ListEntityEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEntityEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEntityEventsOutput, Operations.ListEntityEventsError&gt;</code>, with `result.value` of type <code>[ListEntityEventsOutput](src/models/list-entity-events-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupResources(request: Operations.ListGroupResourcesRequest, options?: RequestOptions): ApiPromise&lt;ListGroupResourcesResponse, Operations.ListGroupResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns a list of the ARNs of the canaries that are associated with the specified group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listGroupResources({ groupIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListGroupResourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListGroupResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listGroupResources({ groupIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupResourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupIdentifier</code> | <code>string</code> | Specifies the group to return information for. You can specify the group name, the ARN, or the group ID as the GroupIdentifier. |
| <code>body?</code> | <code>[GroupResourcesRequest](src/models/group-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listGroupResources(request)`

- **OnSuccess**: <code>[ListGroupResourcesResponse](src/models/list-group-resources-response.ts)</code>
- **OnError**: throws <code>[Operations.ListGroupResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listGroupResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupResourcesResponse, Operations.ListGroupResourcesError&gt;</code>, with `result.value` of type <code>[ListGroupResourcesResponse](src/models/list-group-resources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupingAttributeDefinitions(request?: Operations.ListGroupingAttributeDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListGroupingAttributeDefinitionsOutput, Operations.ListGroupingAttributeDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current grouping configuration for this account, including all custom grouping attribute definitions that have been configured. These definitions determine how services are logically grouped based on telemetry attributes, Amazon Web Services tags, or predefined mappings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listGroupingAttributeDefinitions();
  // TODO: Handle 'response' of type ListGroupingAttributeDefinitionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListGroupingAttributeDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listGroupingAttributeDefinitions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupingAttributeDefinitionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of grouping attribute definitions. |
| <code>awsAccountId?</code> | <code>string</code> | The Amazon Web Services account ID to retrieve grouping attribute definitions for. Use this when accessing grouping configurations from a different account in cross-account monitoring scenarios. |
| <code>includeLinkedAccounts?</code> | <code>boolean</code> | If you are using this operation in a monitoring account, specify true to include grouping attributes from source accounts in the returned data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listGroupingAttributeDefinitions(request)`

- **OnSuccess**: <code>[ListGroupingAttributeDefinitionsOutput](src/models/list-grouping-attribute-definitions-output.ts)</code>
- **OnError**: throws <code>[Operations.ListGroupingAttributeDefinitionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listGroupingAttributeDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupingAttributeDefinitionsOutput, Operations.ListGroupingAttributeDefinitionsError&gt;</code>, with `result.value` of type <code>[ListGroupingAttributeDefinitionsOutput](src/models/list-grouping-attribute-definitions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroups2(request?: Operations.ListGroups2Request, options?: RequestOptions): ApiPromise&lt;ListGroupsResponse, Operations.ListGroups2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The groups from all Regions are returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listGroups2();
  // TODO: Handle 'response' of type ListGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListGroups2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listGroups2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GroupsRequest](src/models/groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listGroups2(request)`

- **OnSuccess**: <code>[ListGroupsResponse](src/models/list-groups-response.ts)</code>
- **OnError**: throws <code>[Operations.ListGroups2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listGroups2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupsResponse, Operations.ListGroups2Error&gt;</code>, with `result.value` of type <code>[ListGroupsResponse](src/models/list-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHealthEvents(request: Operations.ListHealthEventsRequest, options?: RequestOptions): ApiPromise&lt;ListHealthEventsOutput, Operations.ListHealthEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all health events for a monitor in Amazon CloudWatch Internet Monitor. Returns information for health events including the event start and end times, and the status. Health events that have start times during the time frame that is requested are not included in the list of health events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listHealthEvents({ monitorName: "some example string" });
  // TODO: Handle 'response' of type ListHealthEventsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListHealthEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listHealthEvents({ monitorName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListHealthEventsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor. |
| <code>startTime?</code> | <code>string</code> | The time when a health event started. |
| <code>endTime?</code> | <code>string</code> | The time when a health event ended. If the health event is still ongoing, then the end time is not set. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. You receive this token from a previous call. |
| <code>maxResults?</code> | <code>number</code> | The number of health event objects that you want to return with this call. |
| <code>eventStatus?</code> | <code>string</code> | The status of a health event. |
| <code>linkedAccountId?</code> | <code>string</code> | The account ID for an account that you've set up cross-account sharing for in Amazon CloudWatch Internet Monitor. You configure cross-account sharing by using Amazon CloudWatch Observability Access Manager. For more information, see Internet Monitor cross-account observability in the Amazon CloudWatch Internet Monitor User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listHealthEvents(request)`

- **OnSuccess**: <code>[ListHealthEventsOutput](src/models/list-health-events-output.ts)</code>
- **OnError**: throws <code>[Operations.ListHealthEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listHealthEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListHealthEventsOutput, Operations.ListHealthEventsError&gt;</code>, with `result.value` of type <code>[ListHealthEventsOutput](src/models/list-health-events-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstrumentationConfigurations(request?: Operations.ListInstrumentationConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;InstrumentationConfigurationsPage, Operations.ListInstrumentationConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all active instrumentation configurations for a service and environment. SDKs use this operation to sync configurations and apply client-side filters locally. Include the previous SyncedAt value to perform incremental syncs. When no changes are detected, the response sets Changed to false and omits configuration details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listInstrumentationConfigurations();
  // TODO: Handle 'response' of type InstrumentationConfigurationsPage
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListInstrumentationConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listInstrumentationConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InstrumentationConfigurationsPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListInstrumentationConfigurationsRequest](src/models/list-instrumentation-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listInstrumentationConfigurations(request)`

- **OnSuccess**: <code>[InstrumentationConfigurationsPage](src/models/instrumentation-configurations-page.ts)</code>
- **OnError**: throws <code>[Operations.ListInstrumentationConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listInstrumentationConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InstrumentationConfigurationsPage, Operations.ListInstrumentationConfigurationsError&gt;</code>, with `result.value` of type <code>[InstrumentationConfigurationsPage](src/models/instrumentation-configurations-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInternetEvents(request?: Operations.ListInternetEventsRequest, options?: RequestOptions): ApiPromise&lt;ListInternetEventsOutput, Operations.ListInternetEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists internet events that cause performance or availability issues for client locations. Amazon CloudWatch Internet Monitor displays information about recent global health events, called internet events, on a global outages map that is available to all Amazon Web Services customers. You can constrain the list of internet events returned by providing a start time and end time to define a total time frame for events you want to list. Both start time and end time specify the time when an event started. End time is optional. If you don't include it, the default end time is the current time. You can also limit the events returned to a specific status (ACTIVE or RESOLVED) or type (PERFORMANCE or AVAILABILITY).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listInternetEvents();
  // TODO: Handle 'response' of type ListInternetEventsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListInternetEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listInternetEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInternetEventsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results. You receive this token from a previous call. |
| <code>internetEventMaxResults?</code> | <code>number</code> | The number of query results that you want to return with this call. |
| <code>startTime?</code> | <code>string</code> | The start time of the time window that you want to get a list of internet events for. |
| <code>endTime?</code> | <code>string</code> | The end time of the time window that you want to get a list of internet events for. |
| <code>eventStatus?</code> | <code>string</code> | The status of an internet event. |
| <code>eventType?</code> | <code>string</code> | The type of network impairment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listInternetEvents(request)`

- **OnSuccess**: <code>[ListInternetEventsOutput](src/models/list-internet-events-output.ts)</code>
- **OnError**: throws <code>[Operations.ListInternetEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listInternetEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInternetEventsOutput, Operations.ListInternetEventsError&gt;</code>, with `result.value` of type <code>[ListInternetEventsOutput](src/models/list-internet-events-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLinks(request?: Operations.ListLinksRequestParams, options?: RequestOptions): ApiPromise&lt;ListLinksOutput, Operations.ListLinksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation in a source account to return a list of links to monitoring account sinks that this source account has. To find a list of links for one monitoring account sink, use ListAttachedLinks from within the monitoring account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listLinks();
  // TODO: Handle 'response' of type ListLinksOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLinksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listLinks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLinksOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListLinksRequest](src/models/list-links-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLinks(request)`

- **OnSuccess**: <code>[ListLinksOutput](src/models/list-links-output.ts)</code>
- **OnError**: throws <code>[Operations.ListLinksError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLinks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLinksOutput, Operations.ListLinksError&gt;</code>, with `result.value` of type <code>[ListLinksOutput](src/models/list-links-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLogPatternSets(request: Operations.ListLogPatternSetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListLogPatternSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the log pattern sets in the specific application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listLogPatternSets({
    xAmzTarget: XAmzTargetListLogPatternSets.Ec2WindowsBarleyServiceListLogPatternSets,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLogPatternSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listLogPatternSets({ xAmzTarget: XAmzTargetListLogPatternSets.Ec2WindowsBarleyServiceListLogPatternSets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLogPatternSets](src/models/xamz-target-list-log-pattern-sets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLogPatternSets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListLogPatternSetsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLogPatternSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListLogPatternSetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceDependencies(request: Operations.ListServiceDependenciesRequest, options?: RequestOptions): ApiPromise&lt;ListServiceDependenciesOutput, Operations.ListServiceDependenciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of service dependencies of the service that you specify. A dependency is an infrastructure component that an operation of this service connects with. Dependencies can include Amazon Web Services services, Amazon Web Services resources, and third-party services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listServiceDependencies({
    startTime: "some example string",
    endTime: "some example string",
  });
  // TODO: Handle 'response' of type ListServiceDependenciesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServiceDependenciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listServiceDependencies({ startTime: "some example string", endTime: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListServiceDependenciesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>string</code> | The start of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start time will be rounded to the nearest hour. |
| <code>endTime</code> | <code>string</code> | The end of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested end time will be rounded to the nearest hour. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. If you omit this parameter, the default of 50 is used. |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of service dependencies. |
| <code>body?</code> | <code>[ServiceDependenciesRequest](src/models/service-dependencies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServiceDependencies(request)`

- **OnSuccess**: <code>[ListServiceDependenciesOutput](src/models/list-service-dependencies-output.ts)</code>
- **OnError**: throws <code>[Operations.ListServiceDependenciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServiceDependencies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListServiceDependenciesOutput, Operations.ListServiceDependenciesError&gt;</code>, with `result.value` of type <code>[ListServiceDependenciesOutput](src/models/list-service-dependencies-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceDependents(request: Operations.ListServiceDependentsRequest, options?: RequestOptions): ApiPromise&lt;ListServiceDependentsOutput, Operations.ListServiceDependentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of dependents that invoked the specified service during the provided time range. Dependents include other services, CloudWatch Synthetics canaries, and clients that are instrumented with CloudWatch RUM app monitors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listServiceDependents({
    startTime: "some example string",
    endTime: "some example string",
  });
  // TODO: Handle 'response' of type ListServiceDependentsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServiceDependentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listServiceDependents({ startTime: "some example string", endTime: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListServiceDependentsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>string</code> | The start of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start time will be rounded to the nearest hour. |
| <code>endTime</code> | <code>string</code> | The end of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start time will be rounded to the nearest hour. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. If you omit this parameter, the default of 50 is used. |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of service dependents. |
| <code>body?</code> | <code>[ServiceDependentsRequest](src/models/service-dependents-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServiceDependents(request)`

- **OnSuccess**: <code>[ListServiceDependentsOutput](src/models/list-service-dependents-output.ts)</code>
- **OnError**: throws <code>[Operations.ListServiceDependentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServiceDependents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListServiceDependentsOutput, Operations.ListServiceDependentsError&gt;</code>, with `result.value` of type <code>[ListServiceDependentsOutput](src/models/list-service-dependents-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceLevelObjectiveExclusionWindows(request: Operations.ListServiceLevelObjectiveExclusionWindowsRequest, options?: RequestOptions): ApiPromise&lt;ListServiceLevelObjectiveExclusionWindowsOutput, Operations.ListServiceLevelObjectiveExclusionWindowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all exclusion windows configured for a specific SLO.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listServiceLevelObjectiveExclusionWindows({
    id: "some example string",
  });
  // TODO: Handle 'response' of type ListServiceLevelObjectiveExclusionWindowsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServiceLevelObjectiveExclusionWindowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listServiceLevelObjectiveExclusionWindows({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListServiceLevelObjectiveExclusionWindowsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the SLO to list exclusion windows for. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. If you omit this parameter, the default of 50 is used. |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of service level objectives. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServiceLevelObjectiveExclusionWindows(request)`

- **OnSuccess**: <code>[ListServiceLevelObjectiveExclusionWindowsOutput](src/models/list-service-level-objective-exclusion-windows-output.ts)</code>
- **OnError**: throws <code>[Operations.ListServiceLevelObjectiveExclusionWindowsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServiceLevelObjectiveExclusionWindows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListServiceLevelObjectiveExclusionWindowsOutput, Operations.ListServiceLevelObjectiveExclusionWindowsError&gt;</code>, with `result.value` of type <code>[ListServiceLevelObjectiveExclusionWindowsOutput](src/models/list-service-level-objective-exclusion-windows-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceLevelObjectives(request?: Operations.ListServiceLevelObjectivesRequest, options?: RequestOptions): ApiPromise&lt;ListServiceLevelObjectivesOutput, Operations.ListServiceLevelObjectivesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of SLOs created in this account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listServiceLevelObjectives();
  // TODO: Handle 'response' of type ListServiceLevelObjectivesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServiceLevelObjectivesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listServiceLevelObjectives().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListServiceLevelObjectivesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>operationName?</code> | <code>string</code> | The name of the operation that this SLO is associated with. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. If you omit this parameter, the default of 50 is used. |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of service level objectives. |
| <code>includeLinkedAccounts?</code> | <code>boolean</code> | If you are using this operation in a monitoring account, specify true to include SLO from source accounts in the returned data. When you are monitoring an account, you can use Amazon Web Services account ID in KeyAttribute filter for service source account and SloOwnerawsaccountID for SLO source account with IncludeLinkedAccounts to filter the returned data to only a single source account. |
| <code>sloOwnerAwsAccountId?</code> | <code>string</code> | SLO's Amazon Web Services account ID. |
| <code>body?</code> | <code>[SlosRequest](src/models/slos-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServiceLevelObjectives(request)`

- **OnSuccess**: <code>[ListServiceLevelObjectivesOutput](src/models/list-service-level-objectives-output.ts)</code>
- **OnError**: throws <code>[Operations.ListServiceLevelObjectivesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServiceLevelObjectives(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListServiceLevelObjectivesOutput, Operations.ListServiceLevelObjectivesError&gt;</code>, with `result.value` of type <code>[ListServiceLevelObjectivesOutput](src/models/list-service-level-objectives-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceOperations(request: Operations.ListServiceOperationsRequest, options?: RequestOptions): ApiPromise&lt;ListServiceOperationsOutput, Operations.ListServiceOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the operations of this service that have been discovered by Application Signals. Only the operations that were invoked during the specified time range are returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listServiceOperations({
    startTime: "some example string",
    endTime: "some example string",
  });
  // TODO: Handle 'response' of type ListServiceOperationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServiceOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listServiceOperations({ startTime: "some example string", endTime: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListServiceOperationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>string</code> | The start of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start time will be rounded to the nearest hour. |
| <code>endTime</code> | <code>string</code> | The end of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested end time will be rounded to the nearest hour. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. If you omit this parameter, the default of 50 is used. |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of service operations. |
| <code>body?</code> | <code>[ServiceOperationsRequest](src/models/service-operations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServiceOperations(request)`

- **OnSuccess**: <code>[ListServiceOperationsOutput](src/models/list-service-operations-output.ts)</code>
- **OnError**: throws <code>[Operations.ListServiceOperationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServiceOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListServiceOperationsOutput, Operations.ListServiceOperationsError&gt;</code>, with `result.value` of type <code>[ListServiceOperationsOutput](src/models/list-service-operations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceStates(request?: Operations.ListServiceStatesRequest, options?: RequestOptions): ApiPromise&lt;ListServiceStatesOutput, Operations.ListServiceStatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the last deployment and other change states of services. This API provides visibility into recent changes that may have affected service performance, helping with troubleshooting and change correlation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listServiceStates();
  // TODO: Handle 'response' of type ListServiceStatesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServiceStatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listServiceStates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListServiceStatesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ServiceStatesRequest](src/models/service-states-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServiceStates(request)`

- **OnSuccess**: <code>[ListServiceStatesOutput](src/models/list-service-states-output.ts)</code>
- **OnError**: throws <code>[Operations.ListServiceStatesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServiceStates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListServiceStatesOutput, Operations.ListServiceStatesError&gt;</code>, with `result.value` of type <code>[ListServiceStatesOutput](src/models/list-service-states-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServices(request: Operations.ListServicesRequest, options?: RequestOptions): ApiPromise&lt;ListServicesOutput, Operations.ListServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of services that have been discovered by Application Signals. A service represents a minimum logical and transactional unit that completes a business function. Services are discovered through Application Signals instrumentation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listServices({
    startTime: "some example string",
    endTime: "some example string",
  });
  // TODO: Handle 'response' of type ListServicesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listServices({ startTime: "some example string", endTime: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListServicesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTime</code> | <code>string</code> | The start of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start time will be rounded to the nearest hour. |
| <code>endTime</code> | <code>string</code> | The end of the time period to retrieve information about. When used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example: 1698778057 Your requested start time will be rounded to the nearest hour. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. If you omit this parameter, the default of 50 is used. |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of services. |
| <code>includeLinkedAccounts?</code> | <code>boolean</code> | If you are using this operation in a monitoring account, specify true to include services from source accounts in the returned data. |
| <code>awsAccountId?</code> | <code>string</code> | Amazon Web Services Account ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServices(request)`

- **OnSuccess**: <code>[ListServicesOutput](src/models/list-services-output.ts)</code>
- **OnError**: throws <code>[Operations.ListServicesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListServicesOutput, Operations.ListServicesError&gt;</code>, with `result.value` of type <code>[ListServicesOutput](src/models/list-services-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSinks(request?: Operations.ListSinksRequestParams, options?: RequestOptions): ApiPromise&lt;ListSinksOutput, Operations.ListSinksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation in a monitoring account to return the list of sinks created in that account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listSinks();
  // TODO: Handle 'response' of type ListSinksOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSinksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listSinks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSinksOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListSinksRequest](src/models/list-sinks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSinks(request)`

- **OnSuccess**: <code>[ListSinksOutput](src/models/list-sinks-output.ts)</code>
- **OnError**: throws <code>[Operations.ListSinksError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSinks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSinksOutput, Operations.ListSinksError&gt;</code>, with `result.value` of type <code>[ListSinksOutput](src/models/list-sinks-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsLogGroup(request: Operations.ListTagsLogGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsLogGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The ListTagsLogGroup operation is on the path to deprecation. We recommend that you use ListTagsForResource instead. Lists the tags for the specified log group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsLogGroup({
    xAmzTarget: XAmzTargetListTagsLogGroup.Logs20140328ListTagsLogGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsLogGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsLogGroup({ xAmzTarget: XAmzTargetListTagsLogGroup.Logs20140328ListTagsLogGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsLogGroup](src/models/xamz-target-list-tags-log-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsLogGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsLogGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsLogGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsLogGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putBearerTokenAuthentication(request: Operations.PutBearerTokenAuthenticationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutBearerTokenAuthenticationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables or disables bearer token authentication for the specified log group. When enabled on a log group, bearer token authentication is enabled on operations until it is explicitly disabled. For information about the parameters that are common to all actions, see Common Parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putBearerTokenAuthentication({
    xAmzTarget: XAmzTargetPutBearerTokenAuthentication.Logs20140328PutBearerTokenAuthentication,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutBearerTokenAuthenticationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putBearerTokenAuthentication({
    xAmzTarget: XAmzTargetPutBearerTokenAuthentication.Logs20140328PutBearerTokenAuthentication,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutBearerTokenAuthentication](src/models/xamz-target-put-bearer-token-authentication.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putBearerTokenAuthentication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutBearerTokenAuthenticationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putBearerTokenAuthentication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutBearerTokenAuthenticationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDestinationPolicy(request: Operations.PutDestinationPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutDestinationPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an access policy associated with an existing destination. An access policy is an IAM policy document that is used to authorize claims to register a subscription filter against a given destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putDestinationPolicy({
    xAmzTarget: XAmzTargetPutDestinationPolicy.Logs20140328PutDestinationPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutDestinationPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putDestinationPolicy({ xAmzTarget: XAmzTargetPutDestinationPolicy.Logs20140328PutDestinationPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDestinationPolicy](src/models/xamz-target-put-destination-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putDestinationPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutDestinationPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putDestinationPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutDestinationPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putGroupingConfiguration(request?: Operations.PutGroupingConfigurationRequest, options?: RequestOptions): ApiPromise&lt;PutGroupingConfigurationOutput, Operations.PutGroupingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the grouping configuration for this account. This operation allows you to define custom grouping attributes that determine how services are logically grouped based on telemetry attributes, Amazon Web Services tags, or predefined mappings. These grouping attributes can then be used to organize and filter services in the Application Signals console and APIs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putGroupingConfiguration();
  // TODO: Handle 'response' of type PutGroupingConfigurationOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutGroupingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putGroupingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutGroupingConfigurationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GroupingConfigurationRequest](src/models/grouping-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putGroupingConfiguration(request)`

- **OnSuccess**: <code>[PutGroupingConfigurationOutput](src/models/put-grouping-configuration-output.ts)</code>
- **OnError**: throws <code>[Operations.PutGroupingConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putGroupingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutGroupingConfigurationOutput, Operations.PutGroupingConfigurationError&gt;</code>, with `result.value` of type <code>[PutGroupingConfigurationOutput](src/models/put-grouping-configuration-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLogEvents(request: Operations.PutLogEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutLogEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads a batch of log events to the specified log stream. The sequence token is now ignored in PutLogEvents actions. PutLogEvents actions are always accepted and never return InvalidSequenceTokenException or DataAlreadyAcceptedException even if the sequence token is not valid. You can use parallel PutLogEvents actions on the same log stream. The batch of events must satisfy the following constraints: The maximum batch size is 1,048,576 bytes. This size is calculated as the sum of all event messages in UTF-8, plus 26 bytes for each log event. Events more than 2 hours in the future are rejected while processing remaining valid events. Events older than 14 days or preceding the log group's retention period are rejected while processing remaining valid events. The log events in the batch must be in chronological order by their timestamp. The timestamp is the time that the event occurred, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC. (In Amazon Web Services Tools for PowerShell and the Amazon Web Services SDK for .NET, the timestamp is specified in .NET format: yyyy-mm-ddThh:mm:ss. For example, 2017-09-15T13:45:30.) A batch of log events in a single request mu

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putLogEvents({ xAmzTarget: XAmzTargetPutLogEvents.Logs20140328PutLogEvents });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutLogEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putLogEvents({ xAmzTarget: XAmzTargetPutLogEvents.Logs20140328PutLogEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutLogEvents](src/models/xamz-target-put-log-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putLogEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutLogEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putLogEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutLogEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLogGroupDeletionProtection(request: Operations.PutLogGroupDeletionProtectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutLogGroupDeletionProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables or disables deletion protection for the specified log group. When enabled on a log group, deletion protection blocks all deletion operations until it is explicitly disabled. For information about the parameters that are common to all actions, see Common Parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putLogGroupDeletionProtection({
    xAmzTarget: XAmzTargetPutLogGroupDeletionProtection.Logs20140328PutLogGroupDeletionProtection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutLogGroupDeletionProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putLogGroupDeletionProtection({
    xAmzTarget: XAmzTargetPutLogGroupDeletionProtection.Logs20140328PutLogGroupDeletionProtection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutLogGroupDeletionProtection](src/models/xamz-target-put-log-group-deletion-protection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putLogGroupDeletionProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutLogGroupDeletionProtectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putLogGroupDeletionProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutLogGroupDeletionProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRetentionPolicy(request: Operations.PutRetentionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutRetentionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the retention of the specified log group. With a retention policy, you can configure the number of days for which to retain log events in the specified log group. Account-level retention policies created with PutAccountPolicy override the retention that you set with PutRetentionPolicy. If an account-level retention policy applies to the log group, this operation succeeds and CloudWatch Logs saves the retention period that you specify, but the retention period from the account-level policy continues to determine when log events in the log group expire. DescribeLogGroups returns the retention period from the policy in retentionInDays and the name of the policy in retentionPolicyName. The retention period that you set with this operation takes effect if the account-level policy no longer applies to the log group. CloudWatch Logs doesn't immediately delete log events when they reach their retention setting. It typically takes up to 72 hours after that before log events are deleted, but in rare situations might take longer. To illustrate, imagine that you change a log group to have a longer retention setting when it contains log events that are past the expiration date, but haven't

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putRetentionPolicy({
    xAmzTarget: XAmzTargetPutRetentionPolicy.Logs20140328PutRetentionPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutRetentionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putRetentionPolicy({ xAmzTarget: XAmzTargetPutRetentionPolicy.Logs20140328PutRetentionPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRetentionPolicy](src/models/xamz-target-put-retention-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putRetentionPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutRetentionPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putRetentionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutRetentionPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRumEvents2(request: Operations.PutRumEvents2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.PutRumEvents2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends telemetry events about your application performance and user behavior to CloudWatch RUM. The code snippet that RUM generates for you to add to your application includes PutRumEvents operations to send this data to RUM. Each PutRumEvents operation can send a batch of events from one user session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putRumEvents2({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutRumEvents2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putRumEvents2({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the app monitor that is sending this data. |
| <code>body?</code> | <code>[AppmonitorsRequest](src/models/appmonitors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putRumEvents2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.PutRumEvents2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putRumEvents2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.PutRumEvents2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putSinkPolicy(request?: Operations.PutSinkPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;PutSinkPolicyOutput, Operations.PutSinkPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the resource policy that grants permissions to source accounts to link to the monitoring account sink. When you create a sink policy, you can grant permissions to all accounts in an organization or to individual accounts. You can also use a sink policy to limit the types of data that is shared. The six types of services with their respective resource types that you can allow or deny are: Metrics - Specify with AWS::CloudWatch::Metric Log groups - Specify with AWS::Logs::LogGroup Traces - Specify with AWS::XRay::Trace Application Insights - Applications - Specify with AWS::ApplicationInsights::Application Internet Monitor - Specify with AWS::InternetMonitor::Monitor Application Signals - Specify with AWS::ApplicationSignals::Service and AWS::ApplicationSignals::ServiceLevelObjective See the examples in this section to see how to specify permitted source accounts and data types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putSinkPolicy();
  // TODO: Handle 'response' of type PutSinkPolicyOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutSinkPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putSinkPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutSinkPolicyOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutSinkPolicyRequest](src/models/put-sink-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putSinkPolicy(request)`

- **OnSuccess**: <code>[PutSinkPolicyOutput](src/models/put-sink-policy-output.ts)</code>
- **OnError**: throws <code>[Operations.PutSinkPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putSinkPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutSinkPolicyOutput, Operations.PutSinkPolicyError&gt;</code>, with `result.value` of type <code>[PutSinkPolicyOutput](src/models/put-sink-policy-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putStorageTierPolicy(request: Operations.PutStorageTierPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutStorageTierPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the storage tier policy for the account. When you set the storage tier to INTELLIGENT_TIERING, the service automatically moves log data to the most cost-effective storage tier based on access frequency.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putStorageTierPolicy({
    xAmzTarget: XAmzTargetPutStorageTierPolicy.Logs20140328PutStorageTierPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutStorageTierPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putStorageTierPolicy({ xAmzTarget: XAmzTargetPutStorageTierPolicy.Logs20140328PutStorageTierPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutStorageTierPolicy](src/models/xamz-target-put-storage-tier-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putStorageTierPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutStorageTierPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putStorageTierPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutStorageTierPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reportInstrumentationConfigurationStatus(request?: Operations.ReportInstrumentationConfigurationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;ReportInstrumentationConfigurationStatusResponse, Operations.ReportInstrumentationConfigurationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reports the status of one or more instrumentation configurations from SDK instances. Use this to record when configurations become ready, hit errors, become active, or are disabled by limits. Report READY, ERROR, and DISABLED when the status changes. Report ACTIVE periodically (for example, every minute) while instrumentation is running.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.reportInstrumentationConfigurationStatus();
  // TODO: Handle 'response' of type ReportInstrumentationConfigurationStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ReportInstrumentationConfigurationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.reportInstrumentationConfigurationStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReportInstrumentationConfigurationStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ReportInstrumentationConfigurationStatusRequest](src/models/report-instrumentation-configuration-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.reportInstrumentationConfigurationStatus(request)`

- **OnSuccess**: <code>[ReportInstrumentationConfigurationStatusResponse](src/models/report-instrumentation-configuration-status-response.ts)</code>
- **OnError**: throws <code>[Operations.ReportInstrumentationConfigurationStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.reportInstrumentationConfigurationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReportInstrumentationConfigurationStatusResponse, Operations.ReportInstrumentationConfigurationStatusError&gt;</code>, with `result.value` of type <code>[ReportInstrumentationConfigurationStatusResponse](src/models/report-instrumentation-configuration-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCanary(request: Operations.StartCanaryRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StartCanaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to run a canary that has already been created. The frequency of the canary runs is determined by the value of the canary's Schedule. To see a canary's schedule, use GetCanary.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startCanary({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartCanaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startCanary({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the canary that you want to run. To find canary names, use DescribeCanaries. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startCanary(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StartCanaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startCanary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StartCanaryError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCanaryDryRun(request: Operations.StartCanaryDryRunRequest, options?: RequestOptions): ApiPromise&lt;StartCanaryDryRunResponse, Operations.StartCanaryDryRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to start a dry run for a canary that has already been created

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startCanaryDryRun({ name: "some example string" });
  // TODO: Handle 'response' of type StartCanaryDryRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartCanaryDryRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startCanaryDryRun({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartCanaryDryRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the canary that you want to dry run. To find canary names, use DescribeCanaries. |
| <code>body?</code> | <code>[CanaryDryRunStartRequest](src/models/canary-dry-run-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startCanaryDryRun(request)`

- **OnSuccess**: <code>[StartCanaryDryRunResponse](src/models/start-canary-dry-run-response.ts)</code>
- **OnError**: throws <code>[Operations.StartCanaryDryRunError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startCanaryDryRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartCanaryDryRunResponse, Operations.StartCanaryDryRunError&gt;</code>, with `result.value` of type <code>[StartCanaryDryRunResponse](src/models/start-canary-dry-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDiscovery(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StartDiscoveryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables this Amazon Web Services account to be able to use CloudWatch Application Signals by creating the AWSServiceRoleForCloudWatchApplicationSignals service-linked role. This service- linked role has the following permissions: xray:GetServiceGraph logs:StartQuery logs:GetQueryResults cloudwatch:GetMetricData cloudwatch:ListMetrics tag:GetResources autoscaling:DescribeAutoScalingGroups A service-linked CloudTrail event channel is created to process CloudTrail events and return change event information. This includes last deployment time, userName, eventName, and other event metadata. After completing this step, you still need to instrument your Java and Python applications to send data to Application Signals. For more information, see Enabling Application Signals.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startDiscovery();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartDiscoveryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startDiscovery().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startDiscovery()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StartDiscoveryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startDiscovery().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StartDiscoveryError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startLiveTail(request: Operations.StartLiveTailRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartLiveTailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a Live Tail streaming session for one or more log groups. A Live Tail session returns a stream of log events that have been recently ingested in the log groups. For more information, see Use Live Tail to view logs in near real time. The response to this operation is a response stream, over which the server sends live log events and the client receives them. The following objects are sent over the stream: A single LiveTailSessionStart object is sent at the start of the session. Every second, a LiveTailSessionUpdate object is sent. Each of these objects contains an array of the actual log events. If no new log events were ingested in the past second, the LiveTailSessionUpdate object will contain an empty array. The array of log events contained in a LiveTailSessionUpdate can include as many as 500 log events. If the number of log events matching the request exceeds 500 per second, the log events are sampled down to 500 log events to be included in each LiveTailSessionUpdate object. If your client consumes the log events slower than the server produces them, CloudWatch Logs buffers up to 10 LiveTailSessionUpdate events or 5000 log events, after which it starts dropping the olde

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startLiveTail({ xAmzTarget: XAmzTargetStartLiveTail.Logs20140328StartLiveTail });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartLiveTailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startLiveTail({ xAmzTarget: XAmzTargetStartLiveTail.Logs20140328StartLiveTail })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartLiveTail](src/models/xamz-target-start-live-tail.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startLiveTail(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartLiveTailError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startLiveTail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartLiveTailError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startQuery(request: Operations.StartQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a query of one or more log groups or data sources using CloudWatch Logs Insights. You specify the log groups or data sources and time range to query and the query string to use. You can query up to 10 data sources in a single query. For more information, see CloudWatch Logs Insights Query Syntax. After you run a query using StartQuery, the query results are stored by CloudWatch Logs. You can use GetQueryResults to retrieve the results of a query, using the queryId that StartQuery returns. Interactive queries started with StartQuery share concurrency limits with automated scheduled query executions. Both types of queries count toward the same regional concurrent query quota, so high scheduled query activity may affect the availability of concurrent slots for interactive queries. To specify the log groups to query, a StartQuery operation must include one of the following: Either exactly one of the following parameters: logGroupName, logGroupNames, or logGroupIdentifiers Or the queryString must include a SOURCE command to select log groups for the query. The SOURCE command can select log groups based on log group name prefix, account ID, and log class, or select data sources us

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startQuery({ xAmzTarget: XAmzTargetStartQuery.Logs20140328StartQuery });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startQuery({ xAmzTarget: XAmzTargetStartQuery.Logs20140328StartQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartQuery](src/models/xamz-target-start-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartQueryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startQueryAmazonCloudWatchOperationsApi(request: Operations.StartQueryAmazonCloudWatchOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;StartQueryOutput, Operations.StartQueryAmazonCloudWatchOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start a query to return data for a specific query type for the Amazon CloudWatch Internet Monitor query interface. Specify a time period for the data that you want returned by using StartTime and EndTime. You filter the query results to return by providing parameters that you specify with FilterParameters. For more information about using the query interface, including examples, see Using the Amazon CloudWatch Internet Monitor query interface in the Amazon CloudWatch Internet Monitor User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startQueryAmazonCloudWatchOperationsApi({
    monitorName: "some example string",
  });
  // TODO: Handle 'response' of type StartQueryOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartQueryAmazonCloudWatchOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startQueryAmazonCloudWatchOperationsApi({ monitorName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartQueryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor to query. |
| <code>body?</code> | <code>[V20210603MonitorsQueriesRequest](src/models/v20210603-monitors-queries-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startQueryAmazonCloudWatchOperationsApi(request)`

- **OnSuccess**: <code>[StartQueryOutput](src/models/start-query-output.ts)</code>
- **OnError**: throws <code>[Operations.StartQueryAmazonCloudWatchOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startQueryAmazonCloudWatchOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartQueryOutput, Operations.StartQueryAmazonCloudWatchOperationsApiError&gt;</code>, with `result.value` of type <code>[StartQueryOutput](src/models/start-query-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopCanary(request: Operations.StopCanaryRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StopCanaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the canary to prevent all future runs. If the canary is currently running,the run that is in progress completes on its own, publishes metrics, and uploads artifacts, but it is not recorded in Synthetics as a completed run. You can use StartCanary to start it running again with the canary’s current schedule at any point in the future.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopCanary({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopCanaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.stopCanary({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the canary that you want to stop. To find the names of your canaries, use ListCanaries. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopCanary(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StopCanaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopCanary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StopCanaryError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopQuery(request: Operations.StopQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StopQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a CloudWatch Logs Insights query that is in progress. If the query has already ended, the operation returns an error indicating that the specified query is not running. This operation can be used to cancel both interactive queries and individual scheduled query executions. When used with scheduled queries, StopQuery cancels only the specific execution identified by the query ID, not the scheduled query configuration itself.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.stopQuery({ xAmzTarget: XAmzTargetStopQuery.Logs20140328StopQuery });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopQuery({ xAmzTarget: XAmzTargetStopQuery.Logs20140328StopQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopQuery](src/models/xamz-target-stop-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StopQueryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StopQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopQueryAmazonCloudWatchOperationsApi(request: Operations.StopQueryAmazonCloudWatchOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StopQueryAmazonCloudWatchOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stop a query that is progress for a specific monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopQueryAmazonCloudWatchOperationsApi({
    monitorName: "some example string",
    queryId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopQueryAmazonCloudWatchOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopQueryAmazonCloudWatchOperationsApi({
    monitorName: "some example string",
    queryId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor. |
| <code>queryId</code> | <code>string</code> | The ID of the query that you want to stop. A QueryId is an internally-generated identifier for a specific query. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopQueryAmazonCloudWatchOperationsApi(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StopQueryAmazonCloudWatchOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopQueryAmazonCloudWatchOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StopQueryAmazonCloudWatchOperationsApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnomaly(request: Operations.UpdateAnomalyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateAnomalyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to suppress anomaly detection for a specified anomaly or pattern. If you suppress an anomaly, CloudWatch Logs won't report new occurrences of that anomaly and won't update that anomaly with new data. If you suppress a pattern, CloudWatch Logs won't report any anomalies related to that pattern. You must specify either anomalyId or patternId, but you can't specify both parameters in the same operation. If you have previously used this operation to suppress detection of a pattern or anomaly, you can use it again to cause CloudWatch Logs to end the suppression. To do this, use this operation and specify the anomaly or pattern to stop suppressing, and omit the suppressionType and suppressionPeriod parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateAnomaly({ xAmzTarget: XAmzTargetUpdateAnomaly.Logs20140328UpdateAnomaly });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateAnomalyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateAnomaly({ xAmzTarget: XAmzTargetUpdateAnomaly.Logs20140328UpdateAnomaly })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAnomaly](src/models/xamz-target-update-anomaly.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateAnomaly(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateAnomalyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateAnomaly(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateAnomalyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateComponentConfiguration(request: Operations.UpdateComponentConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateComponentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the monitoring configurations for the component. The configuration input parameter is an escaped JSON of the configuration and should match the schema of what is returned by DescribeComponentConfigurationRecommendation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateComponentConfiguration({
    xAmzTarget: XAmzTargetUpdateComponentConfiguration.Ec2WindowsBarleyServiceUpdateComponentConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateComponentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateComponentConfiguration({
    xAmzTarget: XAmzTargetUpdateComponentConfiguration.Ec2WindowsBarleyServiceUpdateComponentConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateComponentConfiguration](src/models/xamz-target-update-component-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateComponentConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateComponentConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateComponentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateComponentConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDeliveryConfiguration(request: Operations.UpdateDeliveryConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateDeliveryConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to update the configuration of a delivery to change either the S3 path pattern or the format of the delivered logs. You can't use this operation to change the source or destination of the delivery.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateDeliveryConfiguration({
    xAmzTarget: XAmzTargetUpdateDeliveryConfiguration.Logs20140328UpdateDeliveryConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateDeliveryConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateDeliveryConfiguration({
    xAmzTarget: XAmzTargetUpdateDeliveryConfiguration.Logs20140328UpdateDeliveryConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDeliveryConfiguration](src/models/xamz-target-update-delivery-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateDeliveryConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateDeliveryConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateDeliveryConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateDeliveryConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLink(request?: Operations.UpdateLinkRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateLinkOutput, Operations.UpdateLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to change what types of data are shared from a source account to its linked monitoring account sink. You can't change the sink or change the monitoring account with this operation. When you update a link, you can optionally specify filters that specify which metric namespaces and which log groups are shared from the source account to the monitoring account. To update the list of tags associated with the sink, use TagResource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateLink();
  // TODO: Handle 'response' of type UpdateLinkOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateLink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateLinkOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateLinkRequest](src/models/update-link-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateLink(request)`

- **OnSuccess**: <code>[UpdateLinkOutput](src/models/update-link-output.ts)</code>
- **OnError**: throws <code>[Operations.UpdateLinkError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateLinkOutput, Operations.UpdateLinkError&gt;</code>, with `result.value` of type <code>[UpdateLinkOutput](src/models/update-link-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PolicyApi

> Source: [PolicyApi](src/resources/policy-api.ts)

<details>
<summary><code>deleteResourcePolicy(request: PolicyApi.DeleteResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;DeleteResourcePolicyResponse, PolicyApi.DeleteResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association of a resource-based policy from an app monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policyApi.deleteResourcePolicy({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteResourcePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type PolicyApi.DeleteResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyApi.deleteResourcePolicy({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteResourcePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The app monitor that you want to remove the resource policy from. |
| <code>policyRevisionId?</code> | <code>string</code> | Specifies a specific policy revision to delete. Provide a PolicyRevisionId to ensure an atomic delete operation. If the revision ID that you provide doesn't match the latest policy revision ID, the request will be rejected with an InvalidPolicyRevisionIdException error. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyApi.deleteResourcePolicy(request)`

- **OnSuccess**: <code>[DeleteResourcePolicyResponse](src/models/delete-resource-policy-response.ts)</code>
- **OnError**: throws <code>[PolicyApi.DeleteResourcePolicyError](src/resources/policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyApi.deleteResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteResourcePolicyResponse, PolicyApi.DeleteResourcePolicyError&gt;</code>, with `result.value` of type <code>[DeleteResourcePolicyResponse](src/models/delete-resource-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourcePolicy(request: PolicyApi.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;GetResourcePolicyResponse, PolicyApi.GetResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to retrieve information about a resource-based policy that is attached to an app monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policyApi.getResourcePolicy({ name: "some example string" });
  // TODO: Handle 'response' of type GetResourcePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type PolicyApi.GetResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyApi.getResourcePolicy({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResourcePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the app monitor that is associated with the resource-based policy that you want to view. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyApi.getResourcePolicy(request)`

- **OnSuccess**: <code>[GetResourcePolicyResponse](src/models/get-resource-policy-response.ts)</code>
- **OnError**: throws <code>[PolicyApi.GetResourcePolicyError](src/resources/policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyApi.getResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResourcePolicyResponse, PolicyApi.GetResourcePolicyError&gt;</code>, with `result.value` of type <code>[GetResourcePolicyResponse](src/models/get-resource-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourcePolicy(request: PolicyApi.PutResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;RumPutResourcePolicyResponse, PolicyApi.PutResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to assign a resource-based policy to a CloudWatch RUM app monitor to control access to it. Each app monitor can have one resource-based policy. The maximum size of the policy is 4 KB. To learn more about using resource policies with RUM, see Using resource-based policies with CloudWatch RUM.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policyApi.putResourcePolicy({ name: "some example string" });
  // TODO: Handle 'response' of type RumPutResourcePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type PolicyApi.PutResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyApi.putResourcePolicy({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RumPutResourcePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the app monitor that you want to apply this resource-based policy to. To find the names of your app monitors, you can use the ListAppMonitors operation. |
| <code>body?</code> | <code>[AppmonitorPolicyRequest](src/models/appmonitor-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyApi.putResourcePolicy(request)`

- **OnSuccess**: <code>[RumPutResourcePolicyResponse](src/models/rum-put-resource-policy-response.ts)</code>
- **OnError**: throws <code>[PolicyApi.PutResourcePolicyError](src/resources/policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyApi.putResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RumPutResourcePolicyResponse, PolicyApi.PutResourcePolicyError&gt;</code>, with `result.value` of type <code>[RumPutResourcePolicyResponse](src/models/rum-put-resource-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProblemApi

> Source: [ProblemApi](src/resources/problem-api.ts)

<details>
<summary><code>describeProblem(request: ProblemApi.DescribeProblemRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProblemApi.DescribeProblemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes an application problem.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.problemApi.describeProblem({
    xAmzTarget: XAmzTargetAmazonCloudWatchProblemApi.Ec2WindowsBarleyServiceDescribeProblem,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProblemApi.DescribeProblemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.problemApi
  .describeProblem({
    xAmzTarget: XAmzTargetAmazonCloudWatchProblemApi.Ec2WindowsBarleyServiceDescribeProblem,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchProblemApi](src/models/xamz-target-amazon-cloud-watch-problem-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.problemApi.describeProblem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProblemApi.DescribeProblemError](src/resources/problem-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.problemApi.describeProblem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProblemApi.DescribeProblemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProblems(request: ProblemApi.ListProblemsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProblemApi.ListProblemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the problems with your application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.problemApi.listProblems({
    xAmzTarget: XAmzTargetListProblems.Ec2WindowsBarleyServiceListProblems,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProblemApi.ListProblemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.problemApi
  .listProblems({ xAmzTarget: XAmzTargetListProblems.Ec2WindowsBarleyServiceListProblems })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProblems](src/models/xamz-target-list-problems.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.problemApi.listProblems(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProblemApi.ListProblemsError](src/resources/problem-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.problemApi.listProblems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProblemApi.ListProblemsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProblem(request: ProblemApi.UpdateProblemRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProblemApi.UpdateProblemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the visibility of the problem or specifies the problem as RESOLVED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.problemApi.updateProblem({
    xAmzTarget: XAmzTargetUpdateProblem.Ec2WindowsBarleyServiceUpdateProblem,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProblemApi.UpdateProblemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.problemApi
  .updateProblem({ xAmzTarget: XAmzTargetUpdateProblem.Ec2WindowsBarleyServiceUpdateProblem })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProblem](src/models/xamz-target-update-problem.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.problemApi.updateProblem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProblemApi.UpdateProblemError](src/resources/problem-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.problemApi.updateProblem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProblemApi.UpdateProblemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Query

> Source: [Query](src/resources/query.ts)

<details>
<summary><code>describeQueries(request: Query.DescribeQueriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Query.DescribeQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of CloudWatch Logs Insights queries that are scheduled, running, or have been run recently in this account. You can request all queries or limit it to queries of a specific log group or queries with a certain status. This operation includes both interactive queries started directly by users and automated queries executed by scheduled query configurations. Scheduled query executions appear in the results alongside manually initiated queries, providing visibility into all query activity in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.query.describeQueries({
    xAmzTarget: XAmzTargetAmazonCloudWatchQueryApi.Logs20140328DescribeQueries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Query.DescribeQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.query
  .describeQueries({ xAmzTarget: XAmzTargetAmazonCloudWatchQueryApi.Logs20140328DescribeQueries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchQueryApi](src/models/xamz-target-amazon-cloud-watch-query-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.query.describeQueries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Query.DescribeQueriesError](src/resources/query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.query.describeQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Query.DescribeQueriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startQuery2(request: Query.StartQuery2Request, options?: RequestOptions): ApiPromise&lt;undefined, Query.StartQuery2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a query of one or more log groups or data sources using CloudWatch Logs Insights. You specify the log groups or data sources and time range to query and the query string to use. You can query up to 10 data sources in a single query. For more information, see CloudWatch Logs Insights Query Syntax. After you run a query using StartQuery, the query results are stored by CloudWatch Logs. You can use GetQueryResults to retrieve the results of a query, using the queryId that StartQuery returns. Interactive queries started with StartQuery share concurrency limits with automated scheduled query executions. Both types of queries count toward the same regional concurrent query quota, so high scheduled query activity may affect the availability of concurrent slots for interactive queries. To specify the log groups to query, a StartQuery operation must include one of the following: Either exactly one of the following parameters: logGroupName, logGroupNames, or logGroupIdentifiers Or the queryString must include a SOURCE command to select log groups for the query. The SOURCE command can select log groups based on log group name prefix, account ID, and log class, or select data sources us

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.query.startQuery2({ xAmzTarget: XAmzTargetStartQuery.Logs20140328StartQuery });
} catch (err) {
  // TODO: Handle 'err' of type Query.StartQuery2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.query
  .startQuery2({ xAmzTarget: XAmzTargetStartQuery.Logs20140328StartQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartQuery](src/models/xamz-target-start-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.query.startQuery2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Query.StartQuery2Error](src/resources/query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.query.startQuery2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Query.StartQuery2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startQueryAmazonCloudWatchQueryApi(request: Query.StartQueryAmazonCloudWatchQueryApiRequest, options?: RequestOptions): ApiPromise&lt;StartQueryOutput, Query.StartQueryAmazonCloudWatchQueryApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start a query to return data for a specific query type for the Amazon CloudWatch Internet Monitor query interface. Specify a time period for the data that you want returned by using StartTime and EndTime. You filter the query results to return by providing parameters that you specify with FilterParameters. For more information about using the query interface, including examples, see Using the Amazon CloudWatch Internet Monitor query interface in the Amazon CloudWatch Internet Monitor User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.query.startQueryAmazonCloudWatchQueryApi({
    monitorName: "some example string",
  });
  // TODO: Handle 'response' of type StartQueryOutput
} catch (err) {
  // TODO: Handle 'err' of type Query.StartQueryAmazonCloudWatchQueryApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.query
  .startQueryAmazonCloudWatchQueryApi({ monitorName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartQueryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor to query. |
| <code>body?</code> | <code>[V20210603MonitorsQueriesRequest](src/models/v20210603-monitors-queries-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.query.startQueryAmazonCloudWatchQueryApi(request)`

- **OnSuccess**: <code>[StartQueryOutput](src/models/start-query-output.ts)</code>
- **OnError**: throws <code>[Query.StartQueryAmazonCloudWatchQueryApiError](src/resources/query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.query.startQueryAmazonCloudWatchQueryApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartQueryOutput, Query.StartQueryAmazonCloudWatchQueryApiError&gt;</code>, with `result.value` of type <code>[StartQueryOutput](src/models/start-query-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopQuery2(request: Query.StopQuery2Request, options?: RequestOptions): ApiPromise&lt;undefined, Query.StopQuery2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a CloudWatch Logs Insights query that is in progress. If the query has already ended, the operation returns an error indicating that the specified query is not running. This operation can be used to cancel both interactive queries and individual scheduled query executions. When used with scheduled queries, StopQuery cancels only the specific execution identified by the query ID, not the scheduled query configuration itself.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.query.stopQuery2({ xAmzTarget: XAmzTargetStopQuery.Logs20140328StopQuery });
} catch (err) {
  // TODO: Handle 'err' of type Query.StopQuery2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.query
  .stopQuery2({ xAmzTarget: XAmzTargetStopQuery.Logs20140328StopQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopQuery](src/models/xamz-target-stop-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.query.stopQuery2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Query.StopQuery2Error](src/resources/query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.query.stopQuery2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Query.StopQuery2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopQueryAmazonCloudWatchQueryApi(request: Query.StopQueryAmazonCloudWatchQueryApiRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Query.StopQueryAmazonCloudWatchQueryApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stop a query that is progress for a specific monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.query.stopQueryAmazonCloudWatchQueryApi({
    monitorName: "some example string",
    queryId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Query.StopQueryAmazonCloudWatchQueryApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.query
  .stopQueryAmazonCloudWatchQueryApi({ monitorName: "some example string", queryId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorName</code> | <code>string</code> | The name of the monitor. |
| <code>queryId</code> | <code>string</code> | The ID of the query that you want to stop. A QueryId is an internally-generated identifier for a specific query. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.query.stopQueryAmazonCloudWatchQueryApi(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Query.StopQueryAmazonCloudWatchQueryApiError](src/resources/query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.query.stopQueryAmazonCloudWatchQueryApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Query.StopQueryAmazonCloudWatchQueryApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## QueryDefinitionApi

> Source: [QueryDefinitionApi](src/resources/query-definition-api.ts)

<details>
<summary><code>deleteQueryDefinition(request: QueryDefinitionApi.DeleteQueryDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QueryDefinitionApi.DeleteQueryDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a saved CloudWatch Logs Insights query definition. A query definition contains details about a saved CloudWatch Logs Insights query. Each DeleteQueryDefinition operation can delete one query definition. You must have the logs:DeleteQueryDefinition permission to be able to perform this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryDefinitionApi.deleteQueryDefinition({
    xAmzTarget: XAmzTargetAmazonCloudWatchQueryDefinitionApi.Logs20140328DeleteQueryDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryDefinitionApi.DeleteQueryDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryDefinitionApi
  .deleteQueryDefinition({
    xAmzTarget: XAmzTargetAmazonCloudWatchQueryDefinitionApi.Logs20140328DeleteQueryDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchQueryDefinitionApi](src/models/xamz-target-amazon-cloud-watch-query-definition-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryDefinitionApi.deleteQueryDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryDefinitionApi.DeleteQueryDefinitionError](src/resources/query-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryDefinitionApi.deleteQueryDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryDefinitionApi.DeleteQueryDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeQueryDefinitions(request: QueryDefinitionApi.DescribeQueryDefinitionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QueryDefinitionApi.DescribeQueryDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation returns a paginated list of your saved CloudWatch Logs Insights query definitions. You can retrieve query definitions from the current account or from a source account that is linked to the current account. You can use the queryDefinitionNamePrefix parameter to limit the results to only the query definitions that have names that start with a certain string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryDefinitionApi.describeQueryDefinitions({
    xAmzTarget: XAmzTargetDescribeQueryDefinitions.Logs20140328DescribeQueryDefinitions,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryDefinitionApi.DescribeQueryDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryDefinitionApi
  .describeQueryDefinitions({
    xAmzTarget: XAmzTargetDescribeQueryDefinitions.Logs20140328DescribeQueryDefinitions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeQueryDefinitions](src/models/xamz-target-describe-query-definitions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryDefinitionApi.describeQueryDefinitions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryDefinitionApi.DescribeQueryDefinitionsError](src/resources/query-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryDefinitionApi.describeQueryDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryDefinitionApi.DescribeQueryDefinitionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putQueryDefinition(request: QueryDefinitionApi.PutQueryDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QueryDefinitionApi.PutQueryDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a query definition for CloudWatch Logs Insights. For more information, see Analyzing Log Data with CloudWatch Logs Insights. To update a query definition, specify its queryDefinitionId in your request. The values of name, queryString, and logGroupNames are changed to the values that you specify in your update operation. No current values are retained from the current query definition. For example, imagine updating a current query definition that includes log groups. If you don't specify the logGroupNames parameter in your update operation, the query definition changes to contain no log groups. You must have the logs:PutQueryDefinition permission to be able to perform this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryDefinitionApi.putQueryDefinition({
    xAmzTarget: XAmzTargetPutQueryDefinition.Logs20140328PutQueryDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryDefinitionApi.PutQueryDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryDefinitionApi
  .putQueryDefinition({ xAmzTarget: XAmzTargetPutQueryDefinition.Logs20140328PutQueryDefinition })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutQueryDefinition](src/models/xamz-target-put-query-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryDefinitionApi.putQueryDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryDefinitionApi.PutQueryDefinitionError](src/resources/query-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryDefinitionApi.putQueryDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryDefinitionApi.PutQueryDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourceMetricsConfigurationApi

> Source: [ResourceMetricsConfigurationApi](src/resources/resource-metrics-configuration-api.ts)

<details>
<summary><code>createResourceMetricsConfiguration(request: ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a resource metrics configuration for an Amazon Web Services resource. After you create a configuration, Amazon CloudWatch collects detailed metrics for that resource. Each Amazon Web Services resource can have only one resource metrics configuration. If a configuration already exists for the specified resource ARN, this operation returns a ConflictException. To modify an existing configuration, use UpdateResourceMetricsConfiguration. If the Amazon Web Services resource that you specify in ResourceArn does not exist, this operation returns a ResourceNotFoundException. Verify that the resource ARN is correct and that the resource exists before you retry the request. To create a resource metrics configuration, you must have the cloudwatch:CreateResourceMetricsConfiguration permission. For information about scoping this permission to specific resources, see Condition keys for resource metrics configuration access in the Amazon CloudWatch User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourceMetricsConfigurationApi.createResourceMetricsConfiguration({
    xAmzTarget:
      XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi.GraniteServiceVersion20100801CreateResourceMetricsConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceMetricsConfigurationApi
  .createResourceMetricsConfiguration({
    xAmzTarget:
      XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi.GraniteServiceVersion20100801CreateResourceMetricsConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchResourceMetricsConfigurationApi](src/models/xamz-target-amazon-cloud-watch-resource-metrics-configuration-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceMetricsConfigurationApi.createResourceMetricsConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError](src/resources/resource-metrics-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceMetricsConfigurationApi.createResourceMetricsConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourceMetricsConfigurationApi.CreateResourceMetricsConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteResourceMetricsConfiguration(request: ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the resource metrics configuration for an Amazon Web Services resource. After you delete the configuration, Amazon CloudWatch stops collecting detailed metrics for the resource. Metric data that Amazon CloudWatch already collected for the resource is not deleted. This operation returns a ResourceNotFoundException if no resource metrics configuration exists for the specified resource ARN. Verify that the resource ARN is correct. To delete a resource metrics configuration, you must have the cloudwatch:DeleteResourceMetricsConfiguration permission. For information about scoping this permission to specific resources, see Condition keys for resource metrics configuration access in the Amazon CloudWatch User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourceMetricsConfigurationApi.deleteResourceMetricsConfiguration({
    xAmzTarget:
      XAmzTargetDeleteResourceMetricsConfiguration.GraniteServiceVersion20100801DeleteResourceMetricsConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceMetricsConfigurationApi
  .deleteResourceMetricsConfiguration({
    xAmzTarget:
      XAmzTargetDeleteResourceMetricsConfiguration.GraniteServiceVersion20100801DeleteResourceMetricsConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteResourceMetricsConfiguration](src/models/xamz-target-delete-resource-metrics-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceMetricsConfigurationApi.deleteResourceMetricsConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError](src/resources/resource-metrics-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceMetricsConfigurationApi.deleteResourceMetricsConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourceMetricsConfigurationApi.DeleteResourceMetricsConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceMetricsConfiguration(request: ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the current resource metrics configuration for an Amazon Web Services resource. The response includes the resource ARN, any metric selections, and the times at which the configuration was created and last updated. This operation returns a ResourceNotFoundException if no resource metrics configuration exists for the specified resource ARN. To create a configuration, use CreateResourceMetricsConfiguration. To retrieve a resource metrics configuration, you must have the cloudwatch:GetResourceMetricsConfiguration permission. For information about scoping this permission to specific resources, see Condition keys for resource metrics configuration access in the Amazon CloudWatch User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourceMetricsConfigurationApi.getResourceMetricsConfiguration({
    xAmzTarget:
      XAmzTargetGetResourceMetricsConfiguration.GraniteServiceVersion20100801GetResourceMetricsConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceMetricsConfigurationApi
  .getResourceMetricsConfiguration({
    xAmzTarget:
      XAmzTargetGetResourceMetricsConfiguration.GraniteServiceVersion20100801GetResourceMetricsConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourceMetricsConfiguration](src/models/xamz-target-get-resource-metrics-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceMetricsConfigurationApi.getResourceMetricsConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError](src/resources/resource-metrics-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceMetricsConfigurationApi.getResourceMetricsConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourceMetricsConfigurationApi.GetResourceMetricsConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateResourceMetricsConfiguration(request: ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the resource metrics configuration for an Amazon Web Services resource. The MetricSelections value that you provide replaces any existing metric selections for the resource; it is not merged with them. If you omit MetricSelections, Amazon CloudWatch removes any existing metric selection filter and collects all available detailed metrics for the resource. This operation returns a ResourceNotFoundException if no resource metrics configuration exists for the specified resource ARN. To create a configuration, use CreateResourceMetricsConfiguration. To update a resource metrics configuration, you must have the cloudwatch:UpdateResourceMetricsConfiguration permission. For information about scoping this permission to specific resources, see Condition keys for resource metrics configuration access in the Amazon CloudWatch User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourceMetricsConfigurationApi.updateResourceMetricsConfiguration({
    xAmzTarget:
      XAmzTargetUpdateResourceMetricsConfiguration.GraniteServiceVersion20100801UpdateResourceMetricsConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceMetricsConfigurationApi
  .updateResourceMetricsConfiguration({
    xAmzTarget:
      XAmzTargetUpdateResourceMetricsConfiguration.GraniteServiceVersion20100801UpdateResourceMetricsConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateResourceMetricsConfiguration](src/models/xamz-target-update-resource-metrics-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceMetricsConfigurationApi.updateResourceMetricsConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError](src/resources/resource-metrics-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceMetricsConfigurationApi.updateResourceMetricsConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourceMetricsConfigurationApi.UpdateResourceMetricsConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourcePolicyApi

> Source: [ResourcePolicyApi](src/resources/resource-policy-api.ts)

<details>
<summary><code>deleteResourcePolicy2(request: ResourcePolicyApi.DeleteResourcePolicy2Request, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicyApi.DeleteResourcePolicy2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a resource policy from this account. This revokes the access of the identities in that policy to put log events to this account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicyApi.deleteResourcePolicy2({
    xAmzTarget: XAmzTargetAmazonCloudWatchResourcePolicyApi.Logs20140328DeleteResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicyApi.DeleteResourcePolicy2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicyApi
  .deleteResourcePolicy2({
    xAmzTarget: XAmzTargetAmazonCloudWatchResourcePolicyApi.Logs20140328DeleteResourcePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchResourcePolicyApi](src/models/xamz-target-amazon-cloud-watch-resource-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicyApi.deleteResourcePolicy2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicyApi.DeleteResourcePolicy2Error](src/resources/resource-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicyApi.deleteResourcePolicy2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicyApi.DeleteResourcePolicy2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeResourcePolicies(request: ResourcePolicyApi.DescribeResourcePoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicyApi.DescribeResourcePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the resource policies in this account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicyApi.describeResourcePolicies({
    xAmzTarget: XAmzTargetDescribeResourcePolicies.Logs20140328DescribeResourcePolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicyApi.DescribeResourcePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicyApi
  .describeResourcePolicies({
    xAmzTarget: XAmzTargetDescribeResourcePolicies.Logs20140328DescribeResourcePolicies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeResourcePolicies](src/models/xamz-target-describe-resource-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicyApi.describeResourcePolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicyApi.DescribeResourcePoliciesError](src/resources/resource-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicyApi.describeResourcePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicyApi.DescribeResourcePoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourcePolicy2(request: ResourcePolicyApi.PutResourcePolicy2Request, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicyApi.PutResourcePolicy2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a resource policy allowing other Amazon Web Services services to put log events to this account, such as Amazon Route 53. This API has the following restrictions: Supported actions - Policy only supports logs:PutLogEvents and logs:CreateLogStream actions Supported principals - Policy only applies when operations are invoked by Amazon Web Services service principals (not IAM users, roles, or cross-account principals) Policy limits - An account can have a maximum of 10 policies without resourceARN and one per LogGroup resourceARN Resource policies with actions invoked by non-Amazon Web Services service principals (such as IAM users, roles, or other Amazon Web Services accounts) will not be enforced. For access control involving these principals, use the IAM policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicyApi.putResourcePolicy2({
    xAmzTarget: XAmzTargetPutResourcePolicy.Logs20140328PutResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicyApi.PutResourcePolicy2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicyApi
  .putResourcePolicy2({ xAmzTarget: XAmzTargetPutResourcePolicy.Logs20140328PutResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutResourcePolicy](src/models/xamz-target-put-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicyApi.putResourcePolicy2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicyApi.PutResourcePolicy2Error](src/resources/resource-policy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicyApi.putResourcePolicy2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicyApi.PutResourcePolicy2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ScheduledQuery

> Source: [ScheduledQuery](src/resources/scheduled-query.ts)

<details>
<summary><code>createScheduledQuery(request: ScheduledQuery.CreateScheduledQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledQuery.CreateScheduledQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a scheduled query that runs CloudWatch Logs Insights queries at regular intervals. Scheduled queries enable proactive monitoring by automatically executing queries to detect patterns and anomalies in your log data. Query results can be delivered to Amazon S3 for analysis or further processing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledQuery.createScheduledQuery({
    xAmzTarget: XAmzTargetAmazonCloudWatchScheduledQueryApi.Logs20140328CreateScheduledQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledQuery.CreateScheduledQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledQuery
  .createScheduledQuery({
    xAmzTarget: XAmzTargetAmazonCloudWatchScheduledQueryApi.Logs20140328CreateScheduledQuery,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchScheduledQueryApi](src/models/xamz-target-amazon-cloud-watch-scheduled-query-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledQuery.createScheduledQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledQuery.CreateScheduledQueryError](src/resources/scheduled-query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledQuery.createScheduledQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledQuery.CreateScheduledQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScheduledQuery(request: ScheduledQuery.DeleteScheduledQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledQuery.DeleteScheduledQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a scheduled query and stops all future executions. This operation also removes any configured actions and associated resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledQuery.deleteScheduledQuery({
    xAmzTarget: XAmzTargetDeleteScheduledQuery.Logs20140328DeleteScheduledQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledQuery.DeleteScheduledQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledQuery
  .deleteScheduledQuery({ xAmzTarget: XAmzTargetDeleteScheduledQuery.Logs20140328DeleteScheduledQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteScheduledQuery](src/models/xamz-target-delete-scheduled-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledQuery.deleteScheduledQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledQuery.DeleteScheduledQueryError](src/resources/scheduled-query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledQuery.deleteScheduledQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledQuery.DeleteScheduledQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScheduledQuery(request: ScheduledQuery.GetScheduledQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledQuery.GetScheduledQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a specific scheduled query, including its configuration, execution status, and metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledQuery.getScheduledQuery({
    xAmzTarget: XAmzTargetGetScheduledQuery.Logs20140328GetScheduledQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledQuery.GetScheduledQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledQuery
  .getScheduledQuery({ xAmzTarget: XAmzTargetGetScheduledQuery.Logs20140328GetScheduledQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetScheduledQuery](src/models/xamz-target-get-scheduled-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledQuery.getScheduledQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledQuery.GetScheduledQueryError](src/resources/scheduled-query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledQuery.getScheduledQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledQuery.GetScheduledQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listScheduledQueries(request: ScheduledQuery.ListScheduledQueriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledQuery.ListScheduledQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all scheduled queries in your account and region. You can filter results by state to show only enabled or disabled queries.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledQuery.listScheduledQueries({
    xAmzTarget: XAmzTargetListScheduledQueries.Logs20140328ListScheduledQueries,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledQuery.ListScheduledQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledQuery
  .listScheduledQueries({ xAmzTarget: XAmzTargetListScheduledQueries.Logs20140328ListScheduledQueries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListScheduledQueries](src/models/xamz-target-list-scheduled-queries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledQuery.listScheduledQueries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledQuery.ListScheduledQueriesError](src/resources/scheduled-query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledQuery.listScheduledQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledQuery.ListScheduledQueriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateScheduledQuery(request: ScheduledQuery.UpdateScheduledQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledQuery.UpdateScheduledQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing scheduled query with new configuration. This operation uses PUT semantics, allowing modification of query parameters, schedule, and destinations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledQuery.updateScheduledQuery({
    xAmzTarget: XAmzTargetUpdateScheduledQuery.Logs20140328UpdateScheduledQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledQuery.UpdateScheduledQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledQuery
  .updateScheduledQuery({ xAmzTarget: XAmzTargetUpdateScheduledQuery.Logs20140328UpdateScheduledQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateScheduledQuery](src/models/xamz-target-update-scheduled-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledQuery.updateScheduledQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledQuery.UpdateScheduledQueryError](src/resources/scheduled-query.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledQuery.updateScheduledQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledQuery.UpdateScheduledQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Slo

> Source: [Slo](src/resources/slo.ts)

<details>
<summary><code>createServiceLevelObjective(request?: Slo.CreateServiceLevelObjectiveRequest, options?: RequestOptions): ApiPromise&lt;CreateServiceLevelObjectiveOutput, Slo.CreateServiceLevelObjectiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a service level objective (SLO), which can help you ensure that your critical business operations are meeting customer expectations. Use SLOs to set and track specific target levels for the reliability and availability of your applications and services. SLOs use service level indicators (SLIs) to calculate whether the application is performing at the level that you want. Create an SLO to set a target for a service or operation’s availability or latency. CloudWatch measures this target frequently you can find whether it has been breached. The target performance quality that is defined for an SLO is the attainment goal. You can set SLO targets for your applications that are discovered by Application Signals, using critical metrics such as latency and availability. You can also set SLOs against any CloudWatch metric or math expression that produces a time series. You can't create an SLO for a service operation that was discovered by Application Signals until after that operation has reported standard metrics to Application Signals. When you create an SLO, you specify whether it is a period-based SLO or a request-based SLO. Each type of SLO has a different way of evaluating you

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.slo.createServiceLevelObjective();
  // TODO: Handle 'response' of type CreateServiceLevelObjectiveOutput
} catch (err) {
  // TODO: Handle 'err' of type Slo.CreateServiceLevelObjectiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.slo.createServiceLevelObjective().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateServiceLevelObjectiveOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SloRequest](src/models/slo-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.slo.createServiceLevelObjective(request)`

- **OnSuccess**: <code>[CreateServiceLevelObjectiveOutput](src/models/create-service-level-objective-output.ts)</code>
- **OnError**: throws <code>[Slo.CreateServiceLevelObjectiveError](src/resources/slo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.slo.createServiceLevelObjective(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateServiceLevelObjectiveOutput, Slo.CreateServiceLevelObjectiveError&gt;</code>, with `result.value` of type <code>[CreateServiceLevelObjectiveOutput](src/models/create-service-level-objective-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteServiceLevelObjective(request: Slo.DeleteServiceLevelObjectiveRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Slo.DeleteServiceLevelObjectiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified service level objective.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.slo.deleteServiceLevelObjective({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Slo.DeleteServiceLevelObjectiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.slo.deleteServiceLevelObjective({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ARN or name of the service level objective to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.slo.deleteServiceLevelObjective(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Slo.DeleteServiceLevelObjectiveError](src/resources/slo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.slo.deleteServiceLevelObjective(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Slo.DeleteServiceLevelObjectiveError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceLevelObjective(request: Slo.GetServiceLevelObjectiveRequest, options?: RequestOptions): ApiPromise&lt;GetServiceLevelObjectiveOutput, Slo.GetServiceLevelObjectiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one SLO created in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.slo.getServiceLevelObjective({ id: "some example string" });
  // TODO: Handle 'response' of type GetServiceLevelObjectiveOutput
} catch (err) {
  // TODO: Handle 'err' of type Slo.GetServiceLevelObjectiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.slo.getServiceLevelObjective({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetServiceLevelObjectiveOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ARN or name of the SLO that you want to retrieve information about. You can find the ARNs of SLOs by using the ListServiceLevelObjectives operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.slo.getServiceLevelObjective(request)`

- **OnSuccess**: <code>[GetServiceLevelObjectiveOutput](src/models/get-service-level-objective-output.ts)</code>
- **OnError**: throws <code>[Slo.GetServiceLevelObjectiveError](src/resources/slo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.slo.getServiceLevelObjective(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetServiceLevelObjectiveOutput, Slo.GetServiceLevelObjectiveError&gt;</code>, with `result.value` of type <code>[GetServiceLevelObjectiveOutput](src/models/get-service-level-objective-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceLevelObjectives2(request?: Slo.ListServiceLevelObjectives2Request, options?: RequestOptions): ApiPromise&lt;ListServiceLevelObjectivesOutput, Slo.ListServiceLevelObjectives2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of SLOs created in this account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.slo.listServiceLevelObjectives2();
  // TODO: Handle 'response' of type ListServiceLevelObjectivesOutput
} catch (err) {
  // TODO: Handle 'err' of type Slo.ListServiceLevelObjectives2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.slo.listServiceLevelObjectives2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListServiceLevelObjectivesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>operationName?</code> | <code>string</code> | The name of the operation that this SLO is associated with. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in one operation. If you omit this parameter, the default of 50 is used. |
| <code>nextToken?</code> | <code>string</code> | Include this value, if it was returned by the previous operation, to get the next set of service level objectives. |
| <code>includeLinkedAccounts?</code> | <code>boolean</code> | If you are using this operation in a monitoring account, specify true to include SLO from source accounts in the returned data. When you are monitoring an account, you can use Amazon Web Services account ID in KeyAttribute filter for service source account and SloOwnerawsaccountID for SLO source account with IncludeLinkedAccounts to filter the returned data to only a single source account. |
| <code>sloOwnerAwsAccountId?</code> | <code>string</code> | SLO's Amazon Web Services account ID. |
| <code>body?</code> | <code>[SlosRequest](src/models/slos-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.slo.listServiceLevelObjectives2(request)`

- **OnSuccess**: <code>[ListServiceLevelObjectivesOutput](src/models/list-service-level-objectives-output.ts)</code>
- **OnError**: throws <code>[Slo.ListServiceLevelObjectives2Error](src/resources/slo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.slo.listServiceLevelObjectives2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListServiceLevelObjectivesOutput, Slo.ListServiceLevelObjectives2Error&gt;</code>, with `result.value` of type <code>[ListServiceLevelObjectivesOutput](src/models/list-service-level-objectives-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateServiceLevelObjective(request: Slo.UpdateServiceLevelObjectiveRequest, options?: RequestOptions): ApiPromise&lt;UpdateServiceLevelObjectiveOutput, Slo.UpdateServiceLevelObjectiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing service level objective (SLO). If you omit parameters, the previous values of those parameters are retained. You cannot change from a period-based SLO to a request-based SLO, or change from a request-based SLO to a period-based SLO.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.slo.updateServiceLevelObjective({ id: "some example string" });
  // TODO: Handle 'response' of type UpdateServiceLevelObjectiveOutput
} catch (err) {
  // TODO: Handle 'err' of type Slo.UpdateServiceLevelObjectiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.slo.updateServiceLevelObjective({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateServiceLevelObjectiveOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The Amazon Resource Name (ARN) or name of the service level objective that you want to update. |
| <code>body?</code> | <code>[SloRequestUpdateServiceLevelObjective](src/models/slo-request-update-service-level-objective.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.slo.updateServiceLevelObjective(request)`

- **OnSuccess**: <code>[UpdateServiceLevelObjectiveOutput](src/models/update-service-level-objective-output.ts)</code>
- **OnError**: throws <code>[Slo.UpdateServiceLevelObjectiveError](src/resources/slo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.slo.updateServiceLevelObjective(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateServiceLevelObjectiveOutput, Slo.UpdateServiceLevelObjectiveError&gt;</code>, with `result.value` of type <code>[UpdateServiceLevelObjectiveOutput](src/models/update-service-level-objective-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SourceApi

> Source: [SourceApi](src/resources/source-api.ts)

<details>
<summary><code>associateSourceToS3TableIntegration(request: SourceApi.AssociateSourceToS3TableIntegrationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SourceApi.AssociateSourceToS3TableIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a data source with an S3 Table Integration for query access in the 'logs' namespace. This enables querying log data using analytics engines that support Iceberg such as Amazon Athena, Amazon Redshift, and Apache Spark.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sourceApi.associateSourceToS3TableIntegration({
    xAmzTarget: XAmzTargetAmazonCloudWatchSourceApi.Logs20140328AssociateSourceToS3TableIntegration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SourceApi.AssociateSourceToS3TableIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceApi
  .associateSourceToS3TableIntegration({
    xAmzTarget: XAmzTargetAmazonCloudWatchSourceApi.Logs20140328AssociateSourceToS3TableIntegration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchSourceApi](src/models/xamz-target-amazon-cloud-watch-source-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceApi.associateSourceToS3TableIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SourceApi.AssociateSourceToS3TableIntegrationError](src/resources/source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceApi.associateSourceToS3TableIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SourceApi.AssociateSourceToS3TableIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateSourceFromS3TableIntegration(request: SourceApi.DisassociateSourceFromS3TableIntegrationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SourceApi.DisassociateSourceFromS3TableIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a data source from an S3 Table Integration, removing query access and deleting all associated data from the integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sourceApi.disassociateSourceFromS3TableIntegration({
    xAmzTarget:
      XAmzTargetDisassociateSourceFromS3TableIntegration.Logs20140328DisassociateSourceFromS3TableIntegration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SourceApi.DisassociateSourceFromS3TableIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceApi
  .disassociateSourceFromS3TableIntegration({
    xAmzTarget:
      XAmzTargetDisassociateSourceFromS3TableIntegration.Logs20140328DisassociateSourceFromS3TableIntegration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateSourceFromS3TableIntegration](src/models/xamz-target-disassociate-source-from-s3-table-integration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceApi.disassociateSourceFromS3TableIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SourceApi.DisassociateSourceFromS3TableIntegrationError](src/resources/source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceApi.disassociateSourceFromS3TableIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SourceApi.DisassociateSourceFromS3TableIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSourcesForS3TableIntegration(request: SourceApi.ListSourcesForS3TableIntegrationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SourceApi.ListSourcesForS3TableIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of data source associations for a specified S3 Table Integration, showing which data sources are currently associated for query access.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sourceApi.listSourcesForS3TableIntegration({
    xAmzTarget: XAmzTargetListSourcesForS3TableIntegration.Logs20140328ListSourcesForS3TableIntegration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SourceApi.ListSourcesForS3TableIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceApi
  .listSourcesForS3TableIntegration({
    xAmzTarget: XAmzTargetListSourcesForS3TableIntegration.Logs20140328ListSourcesForS3TableIntegration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSourcesForS3TableIntegration](src/models/xamz-target-list-sources-for-s3-table-integration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceApi.listSourcesForS3TableIntegration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SourceApi.ListSourcesForS3TableIntegrationError](src/resources/source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceApi.listSourcesForS3TableIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SourceApi.ListSourcesForS3TableIntegrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SubscriptionFilterApi

> Source: [SubscriptionFilterApi](src/resources/subscription-filter-api.ts)

<details>
<summary><code>deleteSubscriptionFilter(request: SubscriptionFilterApi.DeleteSubscriptionFilterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubscriptionFilterApi.DeleteSubscriptionFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified subscription filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriptionFilterApi.deleteSubscriptionFilter({
    xAmzTarget: XAmzTargetAmazonCloudWatchSubscriptionFilterApi.Logs20140328DeleteSubscriptionFilter,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionFilterApi.DeleteSubscriptionFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionFilterApi
  .deleteSubscriptionFilter({
    xAmzTarget: XAmzTargetAmazonCloudWatchSubscriptionFilterApi.Logs20140328DeleteSubscriptionFilter,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchSubscriptionFilterApi](src/models/xamz-target-amazon-cloud-watch-subscription-filter-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionFilterApi.deleteSubscriptionFilter(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriptionFilterApi.DeleteSubscriptionFilterError](src/resources/subscription-filter-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionFilterApi.deleteSubscriptionFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriptionFilterApi.DeleteSubscriptionFilterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSubscriptionFilters(request: SubscriptionFilterApi.DescribeSubscriptionFiltersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubscriptionFilterApi.DescribeSubscriptionFiltersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the subscription filters for the specified log group. You can list all the subscription filters or filter the results by prefix. The results are ASCII-sorted by filter name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriptionFilterApi.describeSubscriptionFilters({
    xAmzTarget: XAmzTargetDescribeSubscriptionFilters.Logs20140328DescribeSubscriptionFilters,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionFilterApi.DescribeSubscriptionFiltersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionFilterApi
  .describeSubscriptionFilters({
    xAmzTarget: XAmzTargetDescribeSubscriptionFilters.Logs20140328DescribeSubscriptionFilters,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeSubscriptionFilters](src/models/xamz-target-describe-subscription-filters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionFilterApi.describeSubscriptionFilters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriptionFilterApi.DescribeSubscriptionFiltersError](src/resources/subscription-filter-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionFilterApi.describeSubscriptionFilters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriptionFilterApi.DescribeSubscriptionFiltersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putSubscriptionFilter(request: SubscriptionFilterApi.PutSubscriptionFilterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubscriptionFilterApi.PutSubscriptionFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a subscription filter and associates it with the specified log group. With subscription filters, you can subscribe to a real-time stream of log events ingested through PutLogEvents and have them delivered to a specific destination. When log events are sent to the receiving service, they are Base64 encoded and compressed with the GZIP format. The following destinations are supported for subscription filters: An Amazon Kinesis data stream belonging to the same account as the subscription filter, for same-account delivery. A logical destination created with PutDestination that belongs to a different account, for cross-account delivery. We currently support Kinesis Data Streams and Firehose as logical destinations. An Amazon Kinesis Data Firehose delivery stream that belongs to the same account as the subscription filter, for same-account delivery. An Lambda function that belongs to the same account as the subscription filter, for same-account delivery. Each log group can have up to two subscription filters associated with it. If you are updating an existing filter, you must specify the correct name in filterName. Using regular expressions in filter patterns is suppo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriptionFilterApi.putSubscriptionFilter({
    xAmzTarget: XAmzTargetPutSubscriptionFilter.Logs20140328PutSubscriptionFilter,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionFilterApi.PutSubscriptionFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionFilterApi
  .putSubscriptionFilter({ xAmzTarget: XAmzTargetPutSubscriptionFilter.Logs20140328PutSubscriptionFilter })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutSubscriptionFilter](src/models/xamz-target-put-subscription-filter.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionFilterApi.putSubscriptionFilter(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriptionFilterApi.PutSubscriptionFilterError](src/resources/subscription-filter-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionFilterApi.putSubscriptionFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriptionFilterApi.PutSubscriptionFilterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SyslogConfigurationApi

> Source: [SyslogConfigurationApi](src/resources/syslog-configuration-api.ts)

<details>
<summary><code>deleteSyslogConfiguration(request: SyslogConfigurationApi.DeleteSyslogConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SyslogConfigurationApi.DeleteSyslogConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a syslog configuration for a log group. After deletion, syslog data is no longer ingested through the specified VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.syslogConfigurationApi.deleteSyslogConfiguration({
    xAmzTarget: XAmzTargetAmazonCloudWatchSyslogConfigurationApi.Logs20140328DeleteSyslogConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SyslogConfigurationApi.DeleteSyslogConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.syslogConfigurationApi
  .deleteSyslogConfiguration({
    xAmzTarget: XAmzTargetAmazonCloudWatchSyslogConfigurationApi.Logs20140328DeleteSyslogConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchSyslogConfigurationApi](src/models/xamz-target-amazon-cloud-watch-syslog-configuration-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.syslogConfigurationApi.deleteSyslogConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SyslogConfigurationApi.DeleteSyslogConfigurationError](src/resources/syslog-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.syslogConfigurationApi.deleteSyslogConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SyslogConfigurationApi.DeleteSyslogConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSyslogConfigurations(request: SyslogConfigurationApi.ListSyslogConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SyslogConfigurationApi.ListSyslogConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of syslog configurations. You can optionally filter the results by log group or VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.syslogConfigurationApi.listSyslogConfigurations({
    xAmzTarget: XAmzTargetListSyslogConfigurations.Logs20140328ListSyslogConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type SyslogConfigurationApi.ListSyslogConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.syslogConfigurationApi
  .listSyslogConfigurations({
    xAmzTarget: XAmzTargetListSyslogConfigurations.Logs20140328ListSyslogConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSyslogConfigurations](src/models/xamz-target-list-syslog-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.syslogConfigurationApi.listSyslogConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SyslogConfigurationApi.ListSyslogConfigurationsError](src/resources/syslog-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.syslogConfigurationApi.listSyslogConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SyslogConfigurationApi.ListSyslogConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putSyslogConfiguration(request: SyslogConfigurationApi.PutSyslogConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SyslogConfigurationApi.PutSyslogConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a syslog configuration for a log group. This enables ingestion of syslog data through the specified VPC endpoint into the log group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.syslogConfigurationApi.putSyslogConfiguration({
    xAmzTarget: XAmzTargetPutSyslogConfiguration.Logs20140328PutSyslogConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SyslogConfigurationApi.PutSyslogConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.syslogConfigurationApi
  .putSyslogConfiguration({ xAmzTarget: XAmzTargetPutSyslogConfiguration.Logs20140328PutSyslogConfiguration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutSyslogConfiguration](src/models/xamz-target-put-syslog-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.syslogConfigurationApi.putSyslogConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SyslogConfigurationApi.PutSyslogConfigurationError](src/resources/syslog-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.syslogConfigurationApi.putSyslogConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SyslogConfigurationApi.PutSyslogConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Transformer

> Source: [Transformer](src/resources/transformer.ts)

<details>
<summary><code>deleteTransformer(request: Transformer.DeleteTransformerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformer.DeleteTransformerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the log transformer for the specified log group. As soon as you do this, the transformation of incoming log events according to that transformer stops. If this account has an account-level transformer that applies to this log group, the log group begins using that account-level transformer when this log-group level transformer is deleted. After you delete a transformer, be sure to edit any metric filters or subscription filters that relied on the transformed versions of the log events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformer.deleteTransformer({
    xAmzTarget: XAmzTargetAmazonCloudWatchTransformerApi.Logs20140328DeleteTransformer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformer.DeleteTransformerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformer
  .deleteTransformer({ xAmzTarget: XAmzTargetAmazonCloudWatchTransformerApi.Logs20140328DeleteTransformer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchTransformerApi](src/models/xamz-target-amazon-cloud-watch-transformer-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformer.deleteTransformer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformer.DeleteTransformerError](src/resources/transformer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformer.deleteTransformer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformer.DeleteTransformerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTransformer(request: Transformer.GetTransformerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformer.GetTransformerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the information about the log transformer associated with this log group. This operation returns data only for transformers created at the log group level. To get information for an account-level transformer, use DescribeAccountPolicies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformer.getTransformer({
    xAmzTarget: XAmzTargetGetTransformer.Logs20140328GetTransformer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformer.GetTransformerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformer
  .getTransformer({ xAmzTarget: XAmzTargetGetTransformer.Logs20140328GetTransformer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTransformer](src/models/xamz-target-get-transformer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformer.getTransformer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformer.GetTransformerError](src/resources/transformer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformer.getTransformer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformer.GetTransformerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putTransformer(request: Transformer.PutTransformerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformer.PutTransformerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a log transformer for a single log group. You use log transformers to transform log events into a different format, making them easier for you to process and analyze. You can also transform logs from different sources into standardized formats that contains relevant, source-specific information. After you have created a transformer, CloudWatch Logs performs the transformations at the time of log ingestion. You can then refer to the transformed versions of the logs during operations such as querying with CloudWatch Logs Insights or creating metric filters or subscription filers. You can also use a transformer to copy metadata from metadata keys into the log events themselves. This metadata can include log group name, log stream name, account ID and Region. A transformer for a log group is a series of processors, where each processor applies one type of transformation to the log events ingested into this log group. The processors work one after another, in the order that you list them, like a pipeline. For more information about the available processors to use in a transformer, see Processors that you can use. Having log events in standardized format enables visibi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformer.putTransformer({
    xAmzTarget: XAmzTargetPutTransformer.Logs20140328PutTransformer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformer.PutTransformerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformer
  .putTransformer({ xAmzTarget: XAmzTargetPutTransformer.Logs20140328PutTransformer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutTransformer](src/models/xamz-target-put-transformer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformer.putTransformer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformer.PutTransformerError](src/resources/transformer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformer.putTransformer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformer.PutTransformerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testTransformer(request: Transformer.TestTransformerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Transformer.TestTransformerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to test a log transformer. You enter the transformer configuration and a set of log events to test with. The operation responds with an array that includes the original log events and the transformed versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transformer.testTransformer({
    xAmzTarget: XAmzTargetTestTransformer.Logs20140328TestTransformer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transformer.TestTransformerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transformer
  .testTransformer({ xAmzTarget: XAmzTargetTestTransformer.Logs20140328TestTransformer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestTransformer](src/models/xamz-target-test-transformer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transformer.testTransformer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transformer.TestTransformerError](src/resources/transformer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transformer.testTransformer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transformer.TestTransformerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WorkloadApi

> Source: [WorkloadApi](src/resources/workload-api.ts)

<details>
<summary><code>addWorkload(request: WorkloadApi.AddWorkloadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadApi.AddWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a workload to a component. Each component can have at most five workloads.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadApi.addWorkload({
    xAmzTarget: XAmzTargetAmazonCloudWatchWorkloadApi.Ec2WindowsBarleyServiceAddWorkload,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadApi.AddWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadApi
  .addWorkload({ xAmzTarget: XAmzTargetAmazonCloudWatchWorkloadApi.Ec2WindowsBarleyServiceAddWorkload })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonCloudWatchWorkloadApi](src/models/xamz-target-amazon-cloud-watch-workload-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadApi.addWorkload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadApi.AddWorkloadError](src/resources/workload-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadApi.addWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadApi.AddWorkloadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeWorkload(request: WorkloadApi.DescribeWorkloadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadApi.DescribeWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a workload and its configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadApi.describeWorkload({
    xAmzTarget: XAmzTargetDescribeWorkload.Ec2WindowsBarleyServiceDescribeWorkload,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadApi.DescribeWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadApi
  .describeWorkload({ xAmzTarget: XAmzTargetDescribeWorkload.Ec2WindowsBarleyServiceDescribeWorkload })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeWorkload](src/models/xamz-target-describe-workload.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadApi.describeWorkload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadApi.DescribeWorkloadError](src/resources/workload-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadApi.describeWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadApi.DescribeWorkloadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkloads(request: WorkloadApi.ListWorkloadsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadApi.ListWorkloadsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the workloads that are configured on a given component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadApi.listWorkloads({
    xAmzTarget: XAmzTargetListWorkloads.Ec2WindowsBarleyServiceListWorkloads,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadApi.ListWorkloadsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadApi
  .listWorkloads({ xAmzTarget: XAmzTargetListWorkloads.Ec2WindowsBarleyServiceListWorkloads })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListWorkloads](src/models/xamz-target-list-workloads.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadApi.listWorkloads(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadApi.ListWorkloadsError](src/resources/workload-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadApi.listWorkloads(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadApi.ListWorkloadsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeWorkload(request: WorkloadApi.RemoveWorkloadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadApi.RemoveWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove workload from a component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadApi.removeWorkload({
    xAmzTarget: XAmzTargetRemoveWorkload.Ec2WindowsBarleyServiceRemoveWorkload,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadApi.RemoveWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadApi
  .removeWorkload({ xAmzTarget: XAmzTargetRemoveWorkload.Ec2WindowsBarleyServiceRemoveWorkload })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveWorkload](src/models/xamz-target-remove-workload.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadApi.removeWorkload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadApi.RemoveWorkloadError](src/resources/workload-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadApi.removeWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadApi.RemoveWorkloadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkload(request: WorkloadApi.UpdateWorkloadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadApi.UpdateWorkloadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a workload to a component. Each component can have at most five workloads.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadApi.updateWorkload({
    xAmzTarget: XAmzTargetUpdateWorkload.Ec2WindowsBarleyServiceUpdateWorkload,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadApi.UpdateWorkloadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadApi
  .updateWorkload({ xAmzTarget: XAmzTargetUpdateWorkload.Ec2WindowsBarleyServiceUpdateWorkload })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateWorkload](src/models/xamz-target-update-workload.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadApi.updateWorkload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadApi.UpdateWorkloadError](src/resources/workload-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadApi.updateWorkload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadApi.UpdateWorkloadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudwatchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

