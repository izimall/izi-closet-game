const origins = new Set(['https://izi-closet-game.vercel.app', 'https://izimall.github.io']);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const isId = (value) => typeof value === 'string' && uuid.test(value);
const outfits = new Set(['dress', 'knit', 'jeans']);

function parseEvent(data) {
  if (!data || !isId(data.id) || !isId(data.visitorId)) return null;
  const { event, id, visitorId, visitId, roundId, outfit, score, fromShare, productId } = data;
  const base = { event, id, visitorId };
  const label = (value) => typeof value === 'string' && /^[a-z0-9][a-z0-9_-]{0,49}$/i.test(value) ? value : '';
  if (event === 'visit' && (fromShare === null || isId(fromShare))) {
    return { ...base, fromShare, channel: label(data.channel), campaign: label(data.campaign) };
  }
  if (event === 'round' && isId(visitId) && outfits.has(outfit) && Number.isInteger(score) &&
      score >= 0 && score <= 500) return { ...base, visitId, outfit, score };
  if ((event === 'store_click' || event === 'share') && isId(roundId)) return { ...base, roundId };
  if ((event === 'game_start' || event === 'style_select') && isId(visitId) && outfits.has(outfit)) {
    return { ...base, visitId, outfit };
  }
  if (event === 'map_click' && isId(visitId)) return { ...base, visitId };
  if (event === 'product_detail_click' && isId(visitId) && typeof productId === 'string' &&
      /^IZI-W0[1-8]$/.test(productId) && (roundId === undefined || isId(roundId))) {
    return { ...base, visitId, roundId, productId };
  }
  return null;
}

export function createAnalyticsHandler(save) {
  return async function analytics(request) {
    const origin = request.headers.get('origin');
    if (!origins.has(origin)) return new Response(null, { status: 403 });
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    };
    const reply = (status) => new Response(null, { status, headers });
    if (request.method === 'OPTIONS') return reply(204);
    if (request.method !== 'POST') return reply(405);

    let record;
    try {
      const body = await request.text();
      if (body.length > 1024) return reply(413);
      record = parseEvent(JSON.parse(body));
    } catch {
      return reply(400);
    }
    if (!record) return reply(400);

    try {
      return reply(await save(record) ? 204 : 409);
    } catch {
      console.error('Failed to save a game analytics event to Google Sheets.');
      return reply(503);
    }
  };
}

export default { fetch: createAnalyticsHandler(async (record) => {
  const url = process.env.ANALYTICS_SHEET_WEBHOOK_URL;
  const secret = process.env.ANALYTICS_SHEET_SECRET;
  if (!secret || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url ?? '')) {
    throw new Error('Google Sheets webhook is not configured');
  }
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, record }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error('Sheet request failed');
  const result = await response.json();
  if (result.ok) return true;
  if (result.code === 'unlinked') return false;
  throw new Error('Sheet rejected the event');
}) };
