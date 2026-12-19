// Gameplay rules from the supplied catch file. The view draws the clothes and lanes.
const CatchGame = (() => {
  const rounds = 5;
  const fallTimes = [820, 760, 700, 640, 580];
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

  function shuffledLanes() {
    const lanes = Array.from({ length: rounds }, (_, index) => index);
    for (let index = lanes.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [lanes[index], lanes[other]] = [lanes[other], lanes[index]];
    }
    return lanes;
  }

  function gradeFor(reaction, fallMs) {
    if (reaction === null) return miss;
    const fallen = Math.min(reaction / fallMs, 1) ** 2;
    const past = Math.max(0, (fallen - headroom) / (1 - headroom));
    return grades.find(({ zone }) => past <= zone) ?? grades.at(-1);
  }

  function create(view, reducedMotion) {
    const order = shuffledLanes();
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
      live = { index, startedAt: performance.now(), fallMs: fallTimes[records.length] };
      view.drop(index);
      if (reducedMotion) timer = setTimeout(() => resolve(null), live.fallMs);
      else frame = requestAnimationFrame(tick);
    }

    function tick(now) {
      if (!live) return;
      const progress = Math.max(0, (now - live.startedAt) / live.fallMs);
      view.move(live.index, Math.min(progress, 1) ** 2);
      if (progress >= 1) resolve(null);
      else frame = requestAnimationFrame(tick);
    }

    function press(index) {
      if (!running || index < 0 || index >= rounds) return;
      const now = performance.now();
      if (now < stunnedUntil) return;
      if (live && live.index === index) {
        const reaction = now - live.startedAt;
        resolve(reaction < live.fallMs ? reaction : null);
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
      const { index, fallMs } = live;
      live = null;
      const { id: grade, points } = gradeFor(reaction, fallMs);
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
