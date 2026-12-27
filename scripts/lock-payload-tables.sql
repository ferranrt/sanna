-- Payload connects as postgres and bypasses RLS.
-- These tables live in public, so they must stay closed to the Data API.

do $$
declare
  t text;
begin
  foreach t in array array[
    '_posts_v',
    'categories',
    'media',
    'payload_kv',
    'payload_locked_documents',
    'payload_locked_documents_rels',
    'payload_migrations',
    'payload_preferences',
    'payload_preferences_rels',
    'posts',
    'users',
    'users_sessions'
  ]
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on table public.%I from anon, authenticated', t);
  end loop;
end $$;
