 const DATA = {
    tosh:   { label: 'Tosh',   icon: '🪨', beats: 'qaychi' },
    qaychi: { label: 'Qaychi', icon: '✂️', beats: 'qogoz'  },
    qogoz:  { label: "Qog'oz", icon: '📄', beats: 'tosh'   },
  };

  const HINTS = {
    tosh:   "Tosh qaychini sindiradi",
    qaychi: "Qaychi qog'ozni kesadi",
    qogoz:  "Qog'oz toshni o'raydi",
  };

  let score = { w: 0, d: 0, l: 0 };
  let busy  = false;

  function result(p, b) {
    if (p === b) return 'draw';
    return DATA[p].beats === b ? 'win' : 'lose';
  }

  function randBot() {
    const k = Object.keys(DATA);
    return k[Math.floor(Math.random() * k.length)];
  }

  function reflow(el) { void el.offsetWidth; }

  function anim(el, cls) {
    el.classList.remove('do-pop','do-shake','do-spin');
    reflow(el);
    el.classList.add(cls);
    el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
  }

  function play(choice) {
    if (busy) return;
    busy = true;

    document.querySelectorAll('.btn').forEach(b => { b.disabled = true; b.classList.remove('active'); });
    document.getElementById('btn-' + choice).classList.add('active');

    const result_el = document.getElementById('result');
    result_el.className = 'result';

    const pC = document.getElementById('pCircle');
    const bC = document.getElementById('bCircle');

    pC.className = 'circle blue';
    document.getElementById('pIcon').textContent = DATA[choice].icon;
    document.getElementById('pName').textContent = DATA[choice].label;
    anim(pC, 'do-pop');

    bC.className = 'circle';
    const bIcon = document.getElementById('bIcon');
    bIcon.textContent = '🤖';
    anim(bIcon, 'do-spin');
    document.getElementById('bName').textContent = '...';

    setTimeout(() => {
      bIcon.classList.remove('do-spin');
      const bot = randBot();
      bC.className = 'circle pink';
      bIcon.textContent = DATA[bot].icon;
      document.getElementById('bName').textContent = DATA[bot].label;
      anim(bC, 'do-pop');

      const res = result(choice, bot);
      if      (res === 'win')  score.w++;
      else if (res === 'lose') score.l++;
      else                     score.d++;

      updateScore();

      const txt  = res === 'win' ? '🎉 Siz yutdingiz!' : res === 'lose' ? '😔 Bot yutdi!' : '🤝 Tenglik!';
      const hint = res !== 'draw' ? HINTS[res === 'win' ? choice : bot] : '';

      setTimeout(() => {
        result_el.className = 'result show ' + res;
        document.getElementById('rMain').textContent = txt;
        document.getElementById('rHint').textContent = hint;
        document.querySelectorAll('.btn').forEach(b => b.disabled = false);
        busy = false;
      }, 150);

    }, 860);
  }

  function updateScore() {
    document.getElementById('sW').textContent = score.w;
    document.getElementById('sD').textContent = score.d;
    document.getElementById('sL').textContent = score.l;
    const total = score.w + score.d + score.l;
    if (total > 0) {
      document.getElementById('rateCard').style.display = 'block';
      document.getElementById('sR').textContent = Math.round(score.w / total * 100) + '%';
      document.getElementById('resetBtn').classList.add('show');
    }
  }

  function resetAll() {
    score = { w: 0, d: 0, l: 0 };
    document.getElementById('sW').textContent = 0;
    document.getElementById('sD').textContent = 0;
    document.getElementById('sL').textContent = 0;
    document.getElementById('rateCard').style.display = 'none';
    document.getElementById('resetBtn').classList.remove('show');
    document.getElementById('result').className = 'result';
    document.getElementById('pCircle').className = 'circle';
    document.getElementById('bCircle').className = 'circle';
    document.getElementById('pIcon').textContent = '❓';
    document.getElementById('bIcon').textContent = '❓';
    document.getElementById('pName').textContent = '';
    document.getElementById('bName').textContent = '';
    document.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
  }