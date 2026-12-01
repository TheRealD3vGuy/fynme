CREATE OR REPLACE FUNCTION public.guest_rsvp(session_hash text, payload jsonb DEFAULT NULL) RETURNS SETOF public.event_rsvps LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
#variable_conflict use_column
DECLARE ev uuid; sh text := guest_rsvp.session_hash;
BEGIN
 SELECT e.id INTO ev FROM public.private_events e JOIN public.event_guest_sessions s ON s.event_id=e.id WHERE s.token_hash=sh AND s.access_version=e.access_version AND e.is_published AND NOT e.is_locked AND e.ends_at>now() FOR UPDATE OF e;
 IF ev IS NULL THEN RAISE EXCEPTION 'Invitation no longer active' USING ERRCODE='42501'; END IF;
 IF payload IS NOT NULL THEN
 INSERT INTO public.event_rsvps(event_id,session_hash,guest_name,response,party_size,dietary_requirements,notes,consent)
 VALUES(ev,sh,trim(payload->>'guest_name'),payload->>'response',(payload->>'party_size')::integer,coalesce(payload->>'dietary_requirements',''),coalesce(payload->>'notes',''),(payload->>'consent')::boolean)
 ON CONFLICT(event_id,session_hash) DO UPDATE SET guest_name=EXCLUDED.guest_name,response=EXCLUDED.response,party_size=EXCLUDED.party_size,dietary_requirements=EXCLUDED.dietary_requirements,notes=EXCLUDED.notes,consent=EXCLUDED.consent,updated_at=now();
 END IF;
 RETURN QUERY SELECT r.* FROM public.event_rsvps r WHERE r.event_id=ev AND r.session_hash=sh;
END $$;
REVOKE ALL ON FUNCTION public.guest_rsvp(text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.guest_rsvp(text,jsonb) TO service_role;