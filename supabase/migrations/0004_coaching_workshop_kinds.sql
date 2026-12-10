-- Add the two application forms from the programme pages to leads.kind:
-- Business Coaching applications and Founder's Evening (workshop) seat requests.
alter table public.leads
  drop constraint if exists leads_kind_check;

alter table public.leads
  add constraint leads_kind_check
  check (kind in ('advisory', 'consultation', 'mentorship', 'speaking', 'contact', 'coaching', 'workshop'));
