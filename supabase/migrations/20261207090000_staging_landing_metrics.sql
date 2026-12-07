-- Public staging landing page. Uses the existing signed-out visibility of each source.
begin;

create function public.pif_landing_metrics()
returns jsonb
language sql stable security invoker
set search_path = ''
as $function$
  with mapped_cities(city, lat, lon) as (
    values
      ('London, UK',51.5,-0.1), ('Manchester, UK',53.5,-2.2), ('Glasgow, UK',55.8,-4.3),
      ('Birmingham, UK',52.5,-1.9), ('Lisbon, PT',38.7,-9.1), ('Paris, FR',48.9,2.3),
      ('Berlin, DE',52.5,13.4), ('Amsterdam, NL',52.4,4.9), ('Madrid, ES',40.4,-3.7),
      ('Dubai, AE',25.2,55.3), ('New York, US',40.7,-74.0), ('Los Angeles, US',34.0,-118.2),
      ('Miami, US',25.8,-80.2), ('Toronto, CA',43.7,-79.4), ('Mexico City, MX',19.4,-99.1),
      ('Sao Paulo, BR',-23.5,-46.6), ('Lagos, NG',6.5,3.4), ('Cape Town, ZA',-33.9,18.4),
      ('Nairobi, KE',-1.3,36.8), ('Delhi, IN',28.6,77.2), ('Mumbai, IN',19.1,72.9),
      ('Singapore',1.3,103.8), ('Tokyo, JP',35.7,139.7), ('Sydney, AU',-33.9,151.2)
  ), profile_totals as (
    select lower(trim(p.city)) as city_key, count(*) as members, sum(p.xp) as xp
    from public.profiles p
    group by lower(trim(p.city))
  ), city_counts as (
    select m.city, m.lat, m.lon, p.members as count
    from mapped_cities m join profile_totals p on p.city_key = lower(m.city)
  )
  select jsonb_build_object(
    'member_count', coalesce((select sum(members) from profile_totals),0),
    'xp_total', coalesce((select sum(xp) from profile_totals),0),
    'settled_deal_count', (public.platform_deal_stats()->>'settled_count')::bigint,
    'opportunity_count', (select count(*) from public.opportunities),
    'cities', coalesce((select jsonb_agg(to_jsonb(c) order by c.count desc, c.city) from city_counts c),'[]'::jsonb)
  );
$function$;

revoke all on function public.pif_landing_metrics() from public, authenticated;
grant execute on function public.pif_landing_metrics() to anon;
notify pgrst, 'reload schema';
commit;
