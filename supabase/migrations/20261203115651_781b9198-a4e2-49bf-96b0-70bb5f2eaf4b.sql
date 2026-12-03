CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role); $$;

CREATE OR REPLACE FUNCTION public.get_course_leaderboard_rounds(_course_id integer)
 RETURNS TABLE(id integer, date timestamptz, gross_score integer, net_score integer, to_par_gross integer, to_par_net integer, stableford_gross integer, stableford_net integer, user_id uuid, tee_name text, holes_played integer, handicap_at_posting numeric, hole_scores jsonb)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT r.id, r.date, r.gross_score, r.net_score, r.to_par_gross, r.to_par_net, r.stableford_gross, r.stableford_net, r.user_id, r.tee_name, r.holes_played, r.handicap_at_posting, r.hole_scores
  FROM public.rounds r
  WHERE r.course_id = _course_id AND auth.uid() IS NOT NULL;
$$;
REVOKE EXECUTE ON FUNCTION public.get_course_leaderboard_rounds(integer) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_course_leaderboard_rounds(integer) TO authenticated, service_role;

DROP POLICY IF EXISTS "Users can view round scores for leaderboards" ON public.rounds;

DROP POLICY IF EXISTS "Authenticated users can insert courses" ON public.courses;
CREATE POLICY "Authenticated users can add shared or own courses" ON public.courses
  FOR INSERT TO authenticated WITH CHECK (user_id IS NULL OR user_id = auth.uid());