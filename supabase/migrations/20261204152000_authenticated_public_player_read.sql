-- Keep public player discovery consistent for anonymous and signed-in visitors.
-- Player profiles are intentionally public; authentication must not reduce read access.

drop policy if exists "Authenticated can read public player profiles" on public.players;

create policy "Authenticated can read public player profiles"
on public.players
for select
to authenticated
using (true);
