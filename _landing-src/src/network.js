const stagingOrigin = 'https://kjkhvhwykbeblyomiuxj.supabase.co'
const totals = ['member_count', 'xp_total', 'settled_deal_count', 'opportunity_count']
const isCount = (value) => Number.isSafeInteger(value) && value >= 0

export async function loadNetwork(signal) {
  // These public values come from the same staging configuration as the application form.
  if (typeof SUPABASE_URL === 'undefined' || SUPABASE_URL !== stagingOrigin ||
      typeof SUPABASE_ANON_KEY !== 'string' || !SUPABASE_ANON_KEY) {
    throw new Error('Staging metrics are unavailable')
  }
  const response = await fetch(stagingOrigin + '/rest/v1/rpc/pif_landing_metrics', {
    headers: { apikey: SUPABASE_ANON_KEY }, credentials: 'omit', redirect: 'error', cache: 'no-store', signal,
  })
  if (!response.ok) throw new Error('Staging metrics are unavailable')
  const data = await response.json()
  if (!data || !totals.every((key) => isCount(data[key])) || !Array.isArray(data.cities)) {
    throw new Error('Incomplete staging metrics')
  }
  const places = data.cities.map(({ city, count, lat, lon }) => {
    if (typeof city !== 'string' || !isCount(count) || count < 1 ||
        !Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lon) || Math.abs(lon) > 180) {
      throw new Error('Invalid city totals')
    }
    return { city, c: count, lat, lon }
  })
  const countries = new Set(places.map(({ city }) => city.split(', ')[1] || city)).size
  return {
    members: data.member_count,
    deals: data.settled_deal_count,
    xp: data.xp_total,
    opps: data.opportunity_count,
    places,
    countries,
  }
}

export const fmtPlus = (n) => (n === null || n === undefined ? '—' : `${n >= 1000 ? Math.floor(n / 1000) + 'k' : n}+`)

// Live country count, matching the globe (unique countries from mapped member cities).
// No number unless the live read succeeded and at least one country is on the map.
export function acrossCountries(live) {
  const n = live?.status === 'ready' ? live.data?.countries : null
  if (n == null || n < 1) return 'Connect with members across a growing global network.'
  return `Connect with members across ${n} ${n === 1 ? 'country' : 'countries'}.`
}

export function globeLede(base, live) {
  const n = live?.status === 'ready' ? live.data?.countries : null
  if (n == null || n < 1) return base
  return `Connected across time zones. Members across ${n} ${n === 1 ? 'country' : 'countries'}. The numbers and the map below are read live from the Pass It Forward platform.`
}
