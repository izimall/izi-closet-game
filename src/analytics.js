const gameAnalytics = (() => {
  const site = 'https://izi-closet-game.vercel.app';
  const enabledSite = location.origin === site ||
    (location.origin === 'https://izimall.github.io' && location.pathname.startsWith('/izi-closet-game/'));
  const storageKey = 'izi-game-analytics-v1';
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const params = new URL(location.href).searchParams;
  const token = params.get('ref');
  const channel = params.get('utm_source') || params.get('source') || '';
  const campaign = params.get('utm_campaign') || params.get('campaign') || '';
  const label = (value) => /^[a-z0-9][a-z0-9_-]{0,49}$/i.test(value) ? value : '';
  let visitorId;
  let visit;
  let rounds = new Map();

  function enable() {
    if (!enabledSite || visit) return false;
    try {
      const saved = localStorage.getItem(storageKey);
      visitorId = uuid.test(saved ?? '') ? saved : crypto.randomUUID();
      localStorage.setItem(storageKey, visitorId);
    } catch {
      return false;
    }
    visit = {
      event: 'visit', id: crypto.randomUUID(), fromShare: uuid.test(token ?? '') ? token : null,
      channel: label(channel), campaign: label(campaign),
    };
    quietly(() => send(visit));
    return true;
  }

  function disable() {
    visit = undefined;
    visitorId = undefined;
    rounds.clear();
    try { localStorage.removeItem(storageKey); } catch { /* Storage can be blocked. */ }
  }

  function allowed() {
    try { return enabledSite && uuid.test(localStorage.getItem(storageKey) ?? ''); }
    catch { return false; }
  }

  function send(record) {
    if (record.sent) return record.sent;
    const body = JSON.stringify({ ...record, visitorId });
    record.sent = fetch(site + '/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).then((response) => {
      if (!response.ok) throw new Error('Statistics unavailable');
    }).catch((error) => {
      delete record.sent;
      throw error;
    });
    return record.sent;
  }

  function quietly(action) {
    action().catch(() => {}); // Statistics failures must not interrupt the game.
  }

  async function ensureRound(round) {
    const currentVisit = visit;
    await send(currentVisit);
    if (visit !== currentVisit) throw new Error('Statistics disabled');
    await send(round);
    if (visit !== currentVisit) throw new Error('Statistics disabled');
  }

  function track(event, fields, roundId) {
    if (!visit) return;
    const record = { event, id: crypto.randomUUID(), visitId: visit.id, ...fields };
    const currentVisit = visit;
    const round = rounds.get(roundId);
    quietly(async () => {
      if (round) await ensureRound(round);
      else await send(currentVisit);
      if (visit === currentVisit) await send(round ? { ...record, roundId } : record);
    });
  }

  return {
    enable, disable, allowed, available: enabledSite,
    select(outfit) { track('style_select', { outfit }); },
    start(outfit) { track('game_start', { outfit }); },
    product(productId, roundId) { track('product_detail_click', { productId }, roundId); },
    complete(outfit, score) {
      if (!visit) return;
      const round = { event: 'round', id: crypto.randomUUID(), visitId: visit.id, outfit, score };
      rounds.set(round.id, round);
      quietly(() => ensureRound(round));
      return round.id;
    },
    click(roundId) {
      const round = rounds.get(roundId);
      if (!round) track('map_click', {});
      else track('store_click', {}, roundId);
    },
    share(roundId) {
      const round = rounds.get(roundId);
      if (!visit || !round) return;
      round.shareId ??= crypto.randomUUID();
      quietly(async () => {
        await ensureRound(round);
        await send({ event: 'share', id: round.shareId, roundId });
      });
      return site + '/?ref=' + round.shareId;
    },
  };
})();
