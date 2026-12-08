# Production Migration & Verification Runbook

Status: prepared for review; **not executed against Production**

This runbook covers the representation-request security changes and the authenticated public-player read fix in PR #7. It is intentionally a controlled checklist, not an instruction to apply migrations automatically.

## Safety rules

- Do not merge PR #7, promote a Preview deployment, or run a live migration without explicit owner approval.
- Before any production DDL, take/confirm a recoverable Supabase backup or restore point and record the current migration ledger.
- Run the prechecks below using a read-only SQL session.
- Stop if the migration ledger differs from the expected state. Do not resolve migration drift by deleting rows from `supabase_migrations.schema_migrations`.
- Apply one reviewed migration at a time, then run its verification before proceeding.
- Keep the previous production deployment available for application rollback. Database rollback is a separate operation and must not be assumed to happen automatically.

## Findings from the 2026-12-08 read-only Production inspection

Project: `ypdamswhioaoqbersxjk`

- Production migration history contains `20261122041150 / representation_request_resubmission`.
- The branch migration was renamed to `20261122041150_representation_request_resubmission.sql` to match that recorded version. The old `20261122032449` filename was removed.
- A read-only comparison of the live `private.resubmit_representation_request_impl` and `public.resubmit_representation_request` definitions confirms they match the SQL in the renamed migration, including the validation, ownership check, row lock, and `needs_evidence` gate. This supports the conclusion that the recorded Production migration corresponds to the branch implementation; retain the preflight comparison as a release check.
- The separate `20261122050000_representation_review_audit_rls.sql` migration is not present in the Production migration ledger and remains a pending approved change.
- Production's `public.review_representation_request(uuid,text,text,text,uuid,text)` is `SECURITY INVOKER`, checks WFM-admin membership inside its body, and is currently executable by both `anon` and `authenticated`.
- Production's `representation_reviews` table has RLS enabled. The inspected policies include authenticated SELECT for the claimant and WFM admins, but no INSERT policy. The branch's audit migration adds the admin-only, consistency-checked INSERT policy and revokes anonymous execute on the review RPC.
- Production's `players` table has RLS enabled, with an anonymous public SELECT policy and an authenticated SELECT policy restricted to WFM admins. The PR's authenticated-public-player migration adds the missing authenticated public SELECT policy. This is why signed-in non-admin users currently have a different player-directory read experience from anonymous visitors.
- Table-level grants are broad for the exposed tables; RLS is the row-level boundary. Do not weaken or bypass RLS to work around the player-read issue.

These observations are a point-in-time snapshot. Re-run the prechecks immediately before any approved change.

## Preflight: record migration history

Run read-only:

```sql
select version, name
from supabase_migrations.schema_migrations
order by version;
```

Compare the result with the migration files on the exact PR head. Production's `20261122041150` record now matches the repository filename `20261122041150_representation_request_resubmission.sql`. The live function definitions were inspected and match that migration. Confirm this again immediately before release. Do not make a duplicate migration entry manually.

## Preflight: inspect relevant policy and function state

```sql
select schemaname, tablename, policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('players', 'representation_requests', 'representation_reviews')
order by tablename, policyname;

select
  has_function_privilege(
    'anon',
    'public.review_representation_request(uuid,text,text,text,uuid,text)',
    'EXECUTE'
  ) as anon_can_execute_review_rpc,
  has_function_privilege(
    'authenticated',
    'public.review_representation_request(uuid,text,text,text,uuid,text)',
    'EXECUTE'
  ) as authenticated_can_execute_review_rpc;

select
  c.relname as table_name,
  c.relrowsecurity as rls_enabled,
  c.relforcerowsecurity as force_rls
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relname in ('players', 'representation_requests', 'representation_reviews')
order by c.relname;
```

Also inspect the current function body and signature before changing its ACL:

```sql
select pg_get_functiondef(
  'public.review_representation_request(uuid,text,text,text,uuid,text)'::regprocedure
);
```

## Approved rollout order

Only after migration-history reconciliation and explicit approval:

1. Confirm a recoverable backup/restore point and save the preflight outputs.
2. Apply the representation review audit/RPC-grant migration from the approved commit. It should revoke PUBLIC/anon execute on the review RPC, retain authenticated execute, and add the admin-only consistency-checked audit INSERT policy.
3. Verify the RPC ACL and audit policy before moving on.
4. Apply the authenticated public-player read migration. It adds a SELECT policy for `authenticated` using `true`, matching the existing intentionally public player-directory access. It does not grant write access.
5. Verify both anonymous and authenticated non-admin roles can read public players, while player writes remain subject to the existing admin-only policies.
6. Run the application smoke tests below and inspect Supabase logs for authorization errors.

Do not apply the resubmission migration again until the migration-history discrepancy has been resolved and the live function implementation has been compared with the branch file.

## Post-change verification SQL

### Review RPC execute privileges

Expected: anon = false; authenticated = true.

```sql
select
  has_function_privilege(
    'anon',
    'public.review_representation_request(uuid,text,text,text,uuid,text)',
    'EXECUTE'
  ) as anon_can_execute,
  has_function_privilege(
    'authenticated',
    'public.review_representation_request(uuid,text,text,text,uuid,text)',
    'EXECUTE'
  ) as authenticated_can_execute;
```

### Required representation-review audit policy

```sql
select policyname, roles, cmd, with_check
from pg_policies
where schemaname = 'public'
  and tablename = 'representation_reviews'
  and cmd = 'INSERT';
```

Expected: the WFM-admin-only consistency policy exists for authenticated users. Confirm no anonymous INSERT policy exists.

### Public player visibility

Run with role simulation in a controlled SQL session, using a known non-admin test user UUID for the JWT claim:

```sql
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '<non-admin-test-user-uuid>', true);
select count(*) from public.players;
rollback;

begin;
set local role anon;
select count(*) from public.players;
rollback;
```

Expected: both roles can read the same public player population. Do not use a real user's UUID in shared logs or documentation.

### Write boundaries

Verify the existing policies remain in place:
- authenticated player UPDATE remains WFM-admin-only;
- representation-request UPDATE remains WFM-admin-only;
- review audit INSERT remains WFM-admin-only and validates reviewer, claimant, request state, and action/status consistency.

Use test accounts to confirm a non-admin cannot review a representation request or insert an audit row.

## Application smoke tests

- Anonymous visitor: player directory loads.
- Signed-in non-admin: same public player directory loads.
- Signed-in non-admin: cannot edit player records, review representation requests, or write review audit records.
- Claimant: can view their own representation request and resubmit only a request returned for additional evidence.
- WFM admin: can view the queue, approve/reject/return a request, and the corresponding audit record is created.
- Anonymous visitor: cannot execute the review RPC after the ACL migration.
- Desktop and mobile: repeat the public directory and representation workflow checks.

## Rollback considerations

- The player-read policy can be removed with a targeted `DROP POLICY` if the product owner decides signed-in users should no longer have public directory access. That would intentionally restore the current inconsistent experience; do not do so as a routine rollback.
- If the audit INSERT policy causes an unexpected failure, stop the review workflow and inspect the failing policy/function path. Do not replace it with an unrestricted INSERT policy.
- If the review RPC ACL change causes an authenticated admin workflow failure, verify the exact function signature and authenticated grant before changing anything.
- Restore database state only through an approved, verified recovery procedure. Do not assume reverting the application deployment reverses database changes.

## Current status

No Production database changes, PR merge, or Production deployment were performed while preparing this runbook. Full interactive browser QA remains outstanding; HTTP/SSR route checks alone do not satisfy that gate.
