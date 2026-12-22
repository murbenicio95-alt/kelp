-- Onboarding survey answers, one row per user.
-- Option values must match src/lib/survey.ts.

create table public.survey_answers (
  user_id uuid primary key default auth.uid()
    references auth.users (id) on delete cascade,
  birth_date date not null,
  -- Set by the trigger below. Whatever a client sends is overwritten.
  is_under_18 boolean not null,
  training_place text check (training_place in ('home', 'gym', 'both')),
  height_cm numeric(4, 1) check (height_cm between 90 and 250),
  weight_kg numeric(4, 1) check (weight_kg between 25 and 350),
  activity_level text check (activity_level in ('low', 'medium', 'high')),
  goals text[] check (goals <@ array[
    'build_muscle', 'lose_fat', 'grooming', 'skin',
    'confidence', 'meet_people', 'calm_sleep', 'style'
  ]),
  practice_topics text[] check (practice_topics <@ array[
    'new_people', 'friends', 'public_speaking', 'interviews'
  ]),
  sleep_hours numeric(3, 1) check (sleep_hours between 1 and 24),
  eating_style text check (eating_style in (
    'none', 'vegetarian', 'vegan', 'halal', 'kosher'
  )),
  allergies text check (char_length(allergies) <= 300),
  workout_minutes smallint check (workout_minutes in (20, 30, 45, 60)),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create function public.prepare_survey_answers()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.birth_date > current_date - interval '13 years' then
    raise exception 'Kelp is for ages 13 and up'
      using errcode = 'check_violation';
  end if;

  -- Recomputed on every save, so it can be out of date after an 18th birthday
  -- until the next save. It errs on the protective side.
  new.is_under_18 := new.birth_date > current_date - interval '18 years';

  -- Teens get no body-weight targets, so never keep these two for them.
  if new.is_under_18 then
    new.weight_kg := null;
    new.goals := array_remove(new.goals, 'lose_fat');
  end if;

  new.updated_at := now();
  return new;
end;
$$;

create trigger prepare_survey_answers
  before insert or update on public.survey_answers
  for each row execute function public.prepare_survey_answers();

alter table public.survey_answers enable row level security;

revoke all on public.survey_answers from anon, authenticated;
grant select, insert, update on public.survey_answers to authenticated;

create policy "Users read their own survey answers"
  on public.survey_answers for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users add their own survey answers"
  on public.survey_answers for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users change their own survey answers"
  on public.survey_answers for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
