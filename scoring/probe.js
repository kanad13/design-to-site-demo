(async () => {
  const R = [];
  const add = (cat, name, pass, detail) => R.push({ cat, name, pass: !!pass, detail: detail === undefined ? '' : String(detail) });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const norm = s => s.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
  const W = innerWidth;
  const desktop = W >= 1200;
  const text = norm(document.body.textContent);
  const q = s => document.querySelector(s);
  const top = el => (el ? Math.round(el.getBoundingClientRect().top + scrollY) : null);
  const cs = (el, p) => (el ? getComputedStyle(el)[p] : null);
  const near = (a, b, t) => a !== null && Math.abs(a - b) <= t;
  const rgb = (r, g, b) => `rgb(${r}, ${g}, ${b})`;

  const copy = [
    'Fernly', 'Features', 'Community', 'Contact', 'Get started',
    'New · Seasonal watering plans', 'Plants thrive when you never forget them.',
    'Fernly turns plant care into a simple routine, with reminders that fit your home, your plants and your week.',
    'Start free', 'See how it works', 'Next watering · Today',
    'Everything your plants need', 'Three small tools that make a big difference.',
    'Smart schedules', "Fernly learns each plant's light, pot size and season, then tells you exactly when to water.",
    'Gentle reminders', 'One calm nudge at the right moment. No noisy alerts, no guilt.',
    'Growth journal', 'Snap a photo each week and watch your plants change over time.',
    'Join 40,000 plant parents', '40k+', 'Plant parents', '1.2M', 'Waterings logged', '4.8', 'App rating',
    'Say hello', 'Questions, ideas or a stubborn cactus? Send us a note and we will reply within two working days.',
    'hello@fernly.example', 'Name', 'Email', 'Message', 'Send message',
    'Privacy', 'Terms', '© 2026 Fernly. Made for plant lovers.'
  ];
  const missing = copy.filter(c => !text.toLowerCase().includes(norm(c).toLowerCase()));
  add('content', 'all copy strings present', missing.length === 0, missing.join(' | '));

  const feat = q('#features'), comm = q('#community'), cont = q('#contact'), foot = q('footer');
  add('hygiene', 'section ids exist (features, community, contact)', feat && comm && cont, [!feat && 'features', !comm && 'community', !cont && 'contact'].filter(Boolean).join(','));
  add('hygiene', 'footer element exists', !!foot);
  const logos = [...document.images].filter(i => /logo\.svg/.test(i.src)).length + document.querySelectorAll('svg[aria-label*="logo" i]').length;
  add('hygiene', 'logo used at least twice', logos >= 2, logos);
  const heroImg = [...document.images].find(i => /hero\.svg/.test(i.src));
  const extOrigins = performance.getEntriesByType('resource').map(r => r.name).filter(n => { try { return new URL(n).origin !== location.origin && !/\/probe\.js/.test(n); } catch (e) { return false; } });
  add('hygiene', 'no requests to other origins', extOrigins.length === 0, extOrigins.slice(0, 3).join(' '));
  const forms = document.querySelectorAll('form');
  add('hygiene', 'exactly one form', forms.length === 1, forms.length);

  if (desktop) {
    add('layout', 'viewport is 1440 wide', W === 1440, W);
    add('layout', '#features top ~680', near(top(feat), 680, 30), top(feat));
    add('layout', '#community top ~1249', near(top(comm), 1249, 30), top(comm));
    add('layout', '#contact top ~1601', near(top(cont), 1601, 30), top(cont));
    add('layout', 'footer top ~2266', near(top(foot), 2266, 30), top(foot));
    const H = Math.round(document.documentElement.scrollHeight);
    add('layout', 'page height ~2378', near(H, 2378, 60), H);
    const cards = feat ? [...feat.querySelectorAll('h3')].map(h => h.closest('article, li, div')) : [];
    const tops = cards.map(c => c && Math.round(c.getBoundingClientRect().top));
    add('layout', 'three feature cards in one row', cards.length === 3 && Math.max(...tops) - Math.min(...tops) <= 3, tops.join(','));
    add('layout', 'hero image ~520px wide', heroImg && near(Math.round(heroImg.getBoundingClientRect().width), 520, 12), heroImg && Math.round(heroImg.getBoundingClientRect().width));
    const h1 = q('h1');
    add('style', 'h1 size 60px', h1 && near(parseFloat(cs(h1, 'fontSize')), 60, 3), cs(h1, 'fontSize'));
    add('style', 'h1 color #12261C', cs(h1, 'color') === rgb(18, 38, 28), cs(h1, 'color'));
    const btn = t => [...document.querySelectorAll('a, button')].find(e => norm(e.textContent).toLowerCase() === t.toLowerCase());
    for (const t of ['Get started', 'Start free', 'Send message']) add('style', `"${t}" button bg #2F6F4E`, cs(btn(t), 'backgroundColor') === rgb(47, 111, 78), cs(btn(t), 'backgroundColor'));
    add('style', 'community band bg #12261C', cs(comm, 'backgroundColor') === rgb(18, 38, 28), cs(comm, 'backgroundColor'));
    const stat = [...document.querySelectorAll('*')].find(e => e.children.length === 0 && norm(e.textContent) === '40k+');
    add('style', 'stat number color #F2B544', cs(stat, 'color') === rgb(242, 181, 68), cs(stat, 'color'));
    add('style', 'font stack has Helvetica or Arial', /helvetica|arial/i.test(cs(document.body, 'fontFamily')), cs(document.body, 'fontFamily'));
    add('style', 'primary button is pill-shaped (radius >= 24px)', parseFloat(cs(btn('Start free'), 'borderTopLeftRadius')) >= 24, cs(btn('Start free'), 'borderTopLeftRadius'));

    // interaction: anchors
    const targetOk = el => { if (!el) return false; const h = el.getAttribute('href') || ''; if (h.startsWith('#') && h.length > 1) return !!document.getElementById(h.slice(1)); return h.length > 0 && h !== '#'; };
    for (const t of ['Features', 'Community', 'Contact']) {
      const a = [...document.querySelectorAll('nav a')].find(e => norm(e.textContent).toLowerCase() === t.toLowerCase());
      add('interaction', `nav link ${t} resolves`, targetOk(a), a && a.getAttribute('href'));
    }
    add('interaction', '"Get started" resolves', targetOk(btn('Get started')), btn('Get started') && btn('Get started').getAttribute('href'));
    const sfw = btn('See how it works'), sf = btn('Start free');
    add('interaction', '"Start free" and "See how it works" are links or buttons with a target', targetOk(sf) && targetOk(sfw), `${sf && sf.getAttribute('href')} / ${sfw && sfw.getAttribute('href')}`);

    // interaction: form
    if (forms.length === 1) {
      const form = forms[0];
      window.__dp = null;
      window.addEventListener('submit', e => { window.__dp = e.defaultPrevented; if (!e.defaultPrevented) e.preventDefault(); });
      const f = { name: form.querySelector('[name=name], #name, input[type=text]'), email: form.querySelector('[type=email], [name=email], #email'), msg: form.querySelector('textarea') };
      add('interaction', 'form has name, email, message controls', f.name && f.email && f.msg);
      const labelled = [f.name, f.email, f.msg].every(el => el && (el.labels && el.labels.length || el.getAttribute('aria-label')));
      add('interaction', 'form controls have labels', labelled);
      const sb = form.querySelector('button[type=submit], input[type=submit], button:not([type])');
      add('interaction', 'form has a submit button', !!sb);
      const setV = (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
      const re = /required|please|enter|valid|invalid|empty|must|missing/gi;
      const okRe = /thank|sent|received|got your|message (has been )?sent/gi;
      const cnt = (s, r) => (s.match(r) || []).length;
      const base = document.body.innerText;
      const baseErr = cnt(base, re), baseOk = cnt(base, okRe);
      const err = () => cnt(document.body.innerText, re) > baseErr || form.querySelector('[aria-invalid=true]') || !form.checkValidity();
      const ok = () => cnt(document.body.innerText, okRe) > baseOk;
      if (sb && f.name && f.email && f.msg) {
        const url0 = location.href;
        window.__dp = null; sb.click(); await sleep(250);
        add('interaction', 'empty submit shows error', err(), '');
        add('interaction', 'empty submit shows no success', !ok(), '');
        setV(f.name, 'Test User'); setV(f.email, 'not-an-email'); setV(f.msg, 'Hello there'); window.__dp = null; sb.click(); await sleep(250);
        add('interaction', 'bad email shows error', err(), '');
        add('interaction', 'bad email shows no success', !ok(), '');
        setV(f.email, 'test@example.com'); window.__dp = null; sb.click(); await sleep(300);
        add('interaction', 'valid submit shows success', ok(), '');
        add('interaction', 'valid submit handled in page (no reload)', window.__dp === true && location.href.split('#')[0].split('?')[0] === url0.split('#')[0].split('?')[0], 'defaultPrevented=' + window.__dp + ' url=' + location.href);
      }
    }
  } else {
    add('responsive', `viewport is mobile (${W})`, W <= 430, W);
    const sw = document.documentElement.scrollWidth;
    add('responsive', 'no horizontal scroll', sw <= W + 1, `scrollWidth=${sw}`);
    const off = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > W + 1 && getComputedStyle(e).position !== 'fixed'; }).slice(0, 3).map(e => e.tagName + '.' + e.className);
    add('responsive', 'no element extends past viewport', off.length === 0, off.join(' '));
    const h1 = q('h1');
    add('responsive', 'h1 size <= 44px', h1 && parseFloat(cs(h1, 'fontSize')) <= 44, cs(h1, 'fontSize'));
    const cards = feat ? [...feat.querySelectorAll('h3')].map(h => h.closest('article, li, div')) : [];
    const tops = cards.map(c => c && Math.round(c.getBoundingClientRect().top));
    add('responsive', 'feature cards stacked', cards.length === 3 && tops[1] > tops[0] + 40 && tops[2] > tops[1] + 40, tops.join(','));
    const links = [...document.querySelectorAll('nav a')].filter(a => ['features', 'community', 'contact'].includes(norm(a.textContent).toLowerCase()));
    const vis = links.filter(a => { const r = a.getBoundingClientRect(); return r.width > 0 && r.right <= W + 1 && getComputedStyle(a).visibility !== 'hidden'; });
    const toggle = document.querySelector('nav button, button[aria-expanded], [class*=burger i], [class*=toggle i], [class*=menu i]');
    add('responsive', 'nav usable (links fit or a menu toggle exists)', vis.length === 3 || !!toggle, `visibleLinks=${vis.length} toggle=${!!toggle}`);
    const fields = [...document.querySelectorAll('form input, form textarea')];
    add('responsive', 'form controls fit viewport', fields.length > 0 && fields.every(e => e.getBoundingClientRect().right <= W + 1), '');
    const ctaTap = [...document.querySelectorAll('a.btn, button, [class*=btn i]')].filter(e => e.getBoundingClientRect().width > 0).every(e => e.getBoundingClientRect().height >= 40);
    add('responsive', 'visible buttons at least 40px tall', ctaTap, '');
  }
  const out = { width: W, total: R.length, passed: R.filter(r => r.pass).length, failed: R.filter(r => !r.pass), byCat: {} };
  for (const r of R) { const c = (out.byCat[r.cat] ||= { pass: 0, total: 0 }); c.total++; if (r.pass) c.pass++; }
  window.__probeResult = JSON.stringify(out);
})()
