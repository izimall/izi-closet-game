// Gameplay rules from the supplied catch file. The view draws the clothes and lanes.
const CatchGame = (() => {
  const rounds = 5;
  const fallRange = [1450, 2300];
  const fastSpeedMultiplier = 2.5;
  const maxFrameStepMs = 50;
  const delayRange = [500, 1800];
  const wrongTapMs = 600;
  const headroom = .15;
  const grades = [
    { id: 'lightning', zone: .2, points: 100 },
    { id: 'fast', zone: .45, points: 70 },
    { id: 'good', zone: .7, points: 40 },
    { id: 'close', zone: 1, points: 10 },
  ];
  const miss = { id: 'miss', points: 0 };

  function shuffle(items) {
    for (let index = items.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [items[index], items[other]] = [items[other], items[index]];
    }
    return items;
  }

  function gradeFor(fallen) {
    const past = Math.max(0, (fallen - headroom) / (1 - headroom));
    return grades.find(({ zone }) => past <= zone) ?? grades.at(-1);
  }

  function create(view, reducedMotion) {
    const order = shuffle(Array.from({ length: rounds }, (_, index) => index));
    const speeds = shuffle(Array.from({ length: rounds }, (_, index) =>
      index < Math.floor(rounds / 2) ? fastSpeedMultiplier : 1));
    const records = [];
    let live = null;
    let running = false;
    let stunnedUntil = 0;
    let combo = 0;
    let score = 0;
    let timer;
    let frame;

    function countdown(count) {
      view.countdown(count);
      timer = setTimeout(() => {
        if (count > 0) {
          countdown(count - 1);
        } else {
          running = true;
          queueDrop();
        }
      }, count > 0 ? 650 : 500);
    }

    function queueDrop() {
      if (records.length === rounds) {
        running = false;
        view.gameOver();
        timer = setTimeout(() => view.result(score, records), 1000);
        return;
      }
      view.ready(records.length + 1);
      const [min, max] = delayRange;
      timer = setTimeout(drop, min + Math.random() * (max - min));
    }

    function drop() {
      const index = order[records.length];
      const [min, max] = fallRange;
      const fallMs = (min + Math.random() * (max - min)) / speeds[records.length];
      live = { index, fallMs, lastFrameAt: performance.now(), elapsed: 0, position: 0 };
      view.drop(index);
      frame = requestAnimationFrame(tick);
    }

    function tick(now) {
      if (!live) return;
      // A stalled or backgrounded tab must not skip the visible descent.
      const frameStep = Math.max(0, Math.min(now - live.lastFrameAt, maxFrameStepMs));
      live.lastFrameAt = now;
      live.elapsed = Math.min(live.elapsed + frameStep, live.fallMs);
      const progress = live.elapsed / live.fallMs;
      live.position = reducedMotion ? progress : progress * (.65 + .35 * progress);
      view.move(live.index, live.position);
      if (progress >= 1) resolve(null);
      else frame = requestAnimationFrame(tick);
    }

    function press(index) {
      if (!running || index < 0 || index >= rounds) return;
      const now = performance.now();
      if (now < stunnedUntil) return;
      if (live && live.index === index) {
        resolve(live.elapsed);
        return;
      }
      stunnedUntil = now + wrongTapMs;
      combo = 0;
      view.wrongTap(index, wrongTapMs);
    }

    function resolve(reaction) {
      if (!live) return;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      const { index, position } = live;
      live = null;
      const { id: grade, points } = reaction === null ? miss : gradeFor(position);
      const record = { index, grade, points, ms: reaction === null ? null : Math.round(reaction) };
      records.push(record);
      score += points;
      combo = reaction === null ? 0 : combo + 1;
      view.resolved(record, records, score, combo);
      queueDrop();
    }

    return {
      start: () => countdown(3),
      press,
      stop() {
        running = false;
        live = null;
        clearTimeout(timer);
        cancelAnimationFrame(frame);
      },
    };
  }

  return { create, grades, headroom, rounds };
})();
