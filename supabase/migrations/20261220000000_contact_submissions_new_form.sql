-- Contact form redesign (expand step only; safe to run before the new site deploys).
-- The new form asks for one name, "email or phone", the need and order volume instead of
-- first/last name, email and interests. Old columns stay and become optional so existing rows
-- and any old client keep working. A later contract migration can drop them.

alter table contact_submissions add column if not exists full_name text;
alter table contact_submissions add column if not exists contact   text;
alter table contact_submissions add column if not exists need      text;
alter table contact_submissions add column if not exists volume    text;
alter table contact_submissions add column if not exists source    text;

alter table contact_submissions alter column first_name drop not null;
alter table contact_submissions alter column last_name  drop not null;
alter table contact_submissions alter column company    drop not null;
alter table contact_submissions alter column email      drop not null;
alter table contact_submissions alter column message    drop not null;

-- Every row must still say who to reply to, whichever form wrote it.
alter table contact_submissions drop constraint if exists contact_submissions_reply_to;
alter table contact_submissions add constraint contact_submissions_reply_to
  check (coalesce(contact, email) is not null) not valid;

create index if not exists contact_submissions_created_at_idx on contact_submissions (created_at desc);
