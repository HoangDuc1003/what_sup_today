-- Read-only. Expect two rows with RLS, own-row policies and no broad writes.
select c.relname as table_name,
       c.relrowsecurity as rls_enabled,
       p.policyname, p.roles, p.qual as read_condition, p.with_check as write_condition,
       has_schema_privilege('authenticated','public','usage') as schema_usage,
       has_any_column_privilege('anon', c.oid, 'select,insert,update')
         or has_table_privilege('anon', c.oid, 'delete,truncate') as anon_access,
       has_table_privilege('authenticated', c.oid, 'select') as can_read,
       has_table_privilege('authenticated', c.oid, 'insert') as can_insert,
       has_table_privilege('authenticated', c.oid, 'delete,truncate') as can_delete_or_truncate,
       array(select a.attname from pg_attribute a
             where a.attrelid=c.oid and a.attnum>0 and not a.attisdropped
               and has_column_privilege('authenticated',c.oid,a.attname,'update')
             order by a.attnum) as editable_columns
from pg_class c
join pg_namespace n on n.oid=c.relnamespace
left join pg_policies p on p.schemaname=n.nspname and p.tablename=c.relname
where n.nspname='public' and c.relname in ('payai_progress','payai_maps')
order by c.relname;
