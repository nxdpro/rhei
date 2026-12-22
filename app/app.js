/* Rhei playground. The text is the only thing that is kept: every button
   changes the text, and the picture follows it. */
'use strict';
{
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const HOME = 'https://nxdpro.github.io/rhei/';
  const text = $('text'), stage = $('stage'), track = $('track'), view = $('view');
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const store = { // private windows may refuse this
    get(key) { try { return localStorage.getItem('rhei:' + key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem('rhei:' + key, value); } catch { /* then nothing is kept */ } },
  };

  /* ---------- two languages ---------- */

  let greek = (store.get('lang') || navigator.language || 'en').startsWith('el');
  const T = (en, el) => greek ? el : en;
  const before = new Map(); // what each part of the page said in English

  function speak() {
    root.lang = greek ? 'el' : 'en';
    document.querySelectorAll('[data-el]').forEach(e => {
      if (!before.has(e)) before.set(e, e.innerHTML);
      e.innerHTML = greek ? e.dataset.el : before.get(e);
    });
    for (const name of ['aria-label', 'title']) document.querySelectorAll(`[data-el-${name}]`).forEach(e => {
      if (!e.hasAttribute('data-en-' + name)) e.setAttribute('data-en-' + name, e.getAttribute(name));
      e.setAttribute(name, e.getAttribute(`data-${greek ? 'el' : 'en'}-${name}`));
    });
    $('lang').hidden = false;
    $('lang').textContent = greek ? 'English' : 'Ελληνικά';
    $('lang').lang = greek ? 'en' : 'el';
    $('examples').innerHTML = `<option value="" selected disabled hidden>${T('Examples', 'Παραδείγματα')}</option>` + EXAMPLES[root.lang].map(([name], i) => `<option value="${i}">${esc(name)}</option>`).join('');
    fillGrid();
    label();
  }

  const EXAMPLES = {
    en: [
      ['Checkout', '# Checkout\n\nCustomer -> Shop: taps “Buy”\nShop -> API: POST /orders\nAPI -> Postgres: save the order\nAPI -> Stripe: charge the card\nStripe --> API: paid\nAPI -> Queue: order.paid\nQueue -> Email, Warehouse'],
      ['Chatbot with your documents', '# How a chatbot answers from your documents\n@theme olive\n\nYou -> App: “What is our refund policy?”\nApp -> Embeddings: turn it into numbers\nEmbeddings -> Vector DB: find similar pages\nVector DB --> App: 3 best pages\nApp -> LLM: question + pages\nLLM --> App: answer\nApp --> You: “30 days, no questions asked”'],
      ['Opening a website', '# What happens when you open a website\n\nBrowser -> DNS: where is example.com?\nDNS --> Browser: here is its address\nBrowser -> CDN: GET /\nCDN -> Server: not in cache yet\nServer -> Database: load the page\nDatabase --> Server\nServer --> CDN: HTML\nCDN --> Browser: HTML, now cached'],
      ['Commit to production', '# From commit to production\n@theme obsidian\n\nDeveloper -> GitHub: git push\nGitHub -> Tests, Lint, Build\nTests, Lint, Build -> Approval?\nApproval? -> Staging -> Production'],
      ['Services, all flowing', '@theme aegean\n@play flow\n\nUser -> Gateway\nGateway -> Auth, Catalog, Orders\nAuth -> Redis\nCatalog -> Search, Postgres\nOrders -> Postgres, Kafka\nKafka -> Billing, Shipping, Analytics\nBilling -> Stripe\nAnalytics -> Snowflake'],
      ['One flat white', '# One flat white, please\n@theme attic\n\nGuest -> Barista: “Flat white?”\nBarista -> Espresso machine: 18 g, 25 seconds\nBarista -> Milk: steam to 60°\nEspresso machine, Milk -> Cup\nCup -> Guest: hot, not burnt'],
    ],
    el: [
      ['Παραγγελία πελάτη', '# Παραγγελία πελάτη\n\nΠελάτης -> Κατάστημα: παραγγελία\nΚατάστημα -> Αποθήκη: υπάρχει απόθεμα;\nΑποθήκη --> Κατάστημα: ναι\nΚατάστημα -> Τράπεζα: χρέωση κάρτας\nΤράπεζα --> Κατάστημα: εγκρίθηκε\nΚατάστημα -> Κούριερ -> Πελάτης: παράδοση'],
      ['Chatbot με τα έγγραφά σου', '# Πώς απαντάει ένα chatbot από τα έγγραφά σου\n@theme olive\n\nΕσύ -> Εφαρμογή: «Σε πόσες μέρες αλλάζω κάτι;»\nΕφαρμογή -> Ευρετήριο: ψάξε παρόμοιες σελίδες\nΕυρετήριο --> Εφαρμογή: οι 3 καλύτερες\nΕφαρμογή -> LLM: ερώτηση + σελίδες\nLLM --> Εφαρμογή: απάντηση\nΕφαρμογή --> Εσύ: «Σε 14 μέρες»'],
      ['Πώς ανοίγει μια σελίδα', '# Τι γίνεται όταν ανοίγεις μια σελίδα\n\nBrowser -> DNS: πού είναι το example.com;\nDNS --> Browser: αυτή είναι η διεύθυνση\nBrowser -> Server: δώσε μου τη σελίδα\nServer -> Βάση δεδομένων: κείμενα και εικόνες\nΒάση δεδομένων --> Server\nServer --> Browser: έτοιμη σελίδα'],
      ['Από το commit στην παραγωγή', '# Από το commit στην παραγωγή\n@theme obsidian\n\nDeveloper -> GitHub: git push\nGitHub -> Tests, Lint, Build\nTests, Lint, Build -> Έγκριση;\nΈγκριση; -> Staging -> Production'],
      ['Υπηρεσίες, όλα ρέουν', '@theme aegean\n@play flow\n\nΧρήστης -> Gateway\nGateway -> Σύνδεση, Κατάλογος, Παραγγελίες\nΣύνδεση -> Redis\nΚατάλογος -> Αναζήτηση, Postgres\nΠαραγγελίες -> Postgres, Kafka\nKafka -> Τιμολόγια, Αποστολές, Στατιστικά'],
      ['Ένας φρέντο', '# Ένας φρέντο εσπρέσο, παρακαλώ\n@theme attic\n\n[user] Πελάτης -> Barista: «Μέτριο, παρακαλώ»\nBarista -> Μηχανή εσπρέσο: διπλός, 25 δευτερόλεπτα\nBarista -> [box] Πάγος: γεμάτο ποτήρι\nΜηχανή εσπρέσο, Πάγος -> [coffee] Ποτήρι\nΠοτήρι -> Πελάτης: παγωμένος'],
    ],
  };

  const SMALL = {
    en: [
      ['Customer -> Shop', 'An arrow. The words choose the icons.'],
      ['Shop -> Bank: charge the card', 'What moves goes after a colon.'],
      ['Shop -> Bank: charge\nBank --> Shop: approved', 'Two dashes for what comes back.'],
      ['Shop -> Email, Warehouse', 'With commas, all leave together.'],
      ['Order -> Packing -> Truck', 'Go on along the same line.'],
      ['Phone <-> Server: live chat', 'An arrow both ways.'],
      ['[rocket] Launch: every Friday\nTeam -> Launch', 'An icon in brackets, a note after the name.'],
      ['# Night shift\n@theme attic\nSensor -> “Alarm, loud”', 'A title, a look, and quotes around a name with a comma.'],
    ],
    el: [
      ['Πελάτης -> Κατάστημα', 'Ένα βέλος. Τα εικονίδια βγαίνουν από τις λέξεις.'],
      ['Κατάστημα -> Τράπεζα: χρέωση', 'Μετά την άνω και κάτω τελεία, αυτό που κινείται.'],
      ['Κατάστημα -> Τράπεζα: χρέωση\nΤράπεζα --> Κατάστημα: ναι', 'Δύο παύλες για ό,τι γυρίζει πίσω.'],
      ['Κατάστημα -> Email, Αποθήκη', 'Με κόμμα φεύγουν όλα μαζί.'],
      ['Παραγγελία -> Πακέτο -> Κούριερ', 'Συνεχίζεις στην ίδια γραμμή.'],
      ['Κινητό <-> Server: ζωντανό chat', 'Βέλος και προς τις δύο μεριές.'],
      ['[rocket] Έναρξη: κάθε Παρασκευή\nΟμάδα -> Έναρξη', 'Εικονίδιο σε αγκύλες, σημείωση μετά το όνομα.'],
      ['# Νυχτερινή βάρδια\n@theme attic\nΑισθητήρας -> «Σειρήνα, δυνατά»', 'Τίτλος, εμφάνιση, και εισαγωγικά σε όνομα με κόμμα.'],
    ],
  };

  /* ---------- colours: the page wears the look of the picture ---------- */

  const PANELS = { // the typing side: ground, text, quiet text, accent, the lit line
    cyclades: ['#1f4fd8', '#ffffff', '#d6e1ff', '#ffc8e1', '#193fad'],
    aegean: ['#2450d0', '#ffffff', '#d6e1ff', '#ffc8e1', '#1d40a6'],
    attic: ['#170b06', '#ffe3c2', '#dda888', '#ff9a66', '#372922'],
    olive: ['#4d5b23', '#ffffff', '#dfe6bd', '#ffc08f', '#3e491c'],
    marble: ['#111111', '#ffffff', '#c6c6c6', '#ffffff', '#323232'],
    obsidian: ['#1c242e', '#f0f3f7', '#b4becb', '#ffffff', '#3a414a'],
  };
  const LOOKS = {
    auto: ['Cyclades by day, Aegean by night', 'Κυκλάδες τη μέρα, Αιγαίο τη νύχτα'], cyclades: ['Cyclades', 'Κυκλάδες'], aegean: ['Aegean', 'Αιγαίο'],
    attic: ['Attic', 'Αττικό'], olive: ['Olive', 'Ελιά'], marble: ['Marble', 'Μάρμαρο'], obsidian: ['Obsidian', 'Οψιδιανός'],
  };
  const darkness = matchMedia('(prefers-color-scheme: dark)');
  const night = () => root.dataset.theme ? root.dataset.theme === 'dark' : darkness.matches;
  const lookOf = theme => theme && theme !== 'auto' ? theme : night() ? 'aegean' : 'cyclades';

  function dress(look) {
    const p = Rhei.palette(look), [panel, ink, soft, accent, lit] = PANELS[look];
    const all = { bg: p.bg, ink: p.ink, text: p.text, line: p.line, edge: p.edge, drop: p.drop, on: p.on, mark: look === 'attic' ? p.ink : p.drop, panel, 'panel-ink': ink, 'panel-soft': soft, accent, lit };
    for (const name in all) root.style.setProperty('--' + name, all[name]);
    root.style.colorScheme = /aegean|obsidian/.test(look) ? 'dark' : 'light';
  }

  const face = look => { const p = Rhei.palette(look); return `<rect width="32" height="32" fill="${p.bg}"/><rect x="4" y="11" width="9" height="10" rx="2.500" fill="${p.work[0]}"/><rect x="19" y="11" width="9" height="10" rx="2.500" fill="${p.store[0]}"/><circle cx="16" cy="16" r="2.800" fill="${p.drop}"/>`; };
  function showLooks(theme) {
    if (!$('looks').children.length) {
      $('looks').innerHTML = Rhei.settings.theme.map(name => `<button type="button" data-look="${name}"><svg viewBox="0 0 32 32">${name === 'auto'
        ? `<defs><clipPath id="half"><path d="M32 0V32H0Z"/></clipPath></defs>${face('cyclades')}<g clip-path="url(#half)">${face('aegean')}</g>` : face(name)}</svg></button>`).join('');
      $('looks').addEventListener('click', e => {
        const button = e.target.closest('button');
        if (button) put(Rhei.set(text.value, 'theme', button.dataset.look));
      });
    }
    for (const b of $('looks').children) {
      b.title = LOOKS[b.dataset.look][greek ? 1 : 0];
      b.setAttribute('aria-label', b.title);
      b.setAttribute('aria-pressed', b.dataset.look === theme);
    }
  }

  /* ---------- the text, with its arrows drawn ---------- */

  const HEAD = { right: '<svg x="100%" y="50%" overflow="visible"><path d="M-5.500-4.500 0 0l-5.500 4.500"/></svg>', left: '<svg y="50%" overflow="visible"><path d="M5.500-4.500 0 0l5.500 4.500"/></svg>' };
  const drawArrow = a => `<svg class="shaft"><path/><line x1="1" y1="50%" x2="100%" y2="50%"${a.dashed ? ' stroke-dasharray="2.500 5"' : ''}/>${a.back ? '' : HEAD.right}${a.back || a.both ? HEAD.left : ''}</svg>`;

  function paint(source, about = () => ({})) {
    return source.split('\n').map((line, i) => {
      const { number, bad } = about(i + 1);
      let html = '', at = 0;
      for (const [from, to, kind, arrow] of Rhei.marks(line)) {
        const word = line.slice(from, to), typed = arrow && /[-=—–]/.test(word);
        html += esc(line.slice(at, from)) + `<span class="${kind}${arrow && !typed ? ' sign' : ''}">${esc(word)}${typed ? drawArrow(arrow) : ''}</span>`;
        at = to;
      }
      return `<span class="row${bad ? ' bad' : ''}">${number ? `<i>${number}</i>` : ''}${html + esc(line.slice(at))}</span>`;
    }).join('');
  }

  /* ---------- the picture ---------- */

  const now = { out: null, svg: null, at: 0, step: -2, playing: !calm.matches, until: null, held: 0, touched: 0, cost: 0, look: '', rows: [], bars: [] };
  let redraw = 0, soon = 0;

  // typing: the picture waits at the step being written, then moves on
  function changed(typing) {
    if (typing && now.cost > 40) redraw = redraw || setTimeout(draw, now.cost * 1.5, true); else draw(typing);
    clearTimeout(soon);
    soon = setTimeout(settle, 300);
  }

  const caretLine = () => text.value.slice(0, text.selectionStart).split('\n').length;

  function draw(typing) {
    clearTimeout(redraw);
    redraw = 0;
    const began = performance.now(), source = text.value, model = Rhei.parse(source);
    const theme = model.settings.theme || 'auto', look = lookOf(theme);
    const out = Rhei.render(model, { theme: look, hooks: true, id: 'picture' });
    now.out = out;
    if (look !== now.look) { now.look = look; dress(look); setTimeout(drawSmall); }
    showLooks(theme);

    stage.innerHTML = model.nodes.length ? out.svg : `<div class="empty"><p>${T('Your picture appears here. Type a line like', 'Εδώ εμφανίζεται η εικόνα σου. Γράψε μια γραμμή όπως')} <b>${T('Customer -> Shop', 'Πελάτης -> Κατάστημα')}</b></p></div>`;
    now.svg = model.nodes.length ? stage.firstElementChild : null;
    fit();

    const steps = out.steps, first = {}, last = {};
    steps.forEach((s, i) => { first[s.line] = first[s.line] || i + 1; last[s.line] = i + 1; });
    now.wrong = out.issues;
    now.about = line => ({ number: !first[line] ? '' : first[line] === last[line] ? first[line] : `${first[line]}–${last[line]}` });
    if (track.children.length !== steps.length) track.innerHTML = '<i></i>'.repeat(steps.length);
    now.bars = [...track.children];
    steps.forEach((s, i) => now.bars[i].style.setProperty('--w', ((s.end - s.start) * 10).toFixed(1)));
    track.style.setProperty('--gap', steps.length > 24 ? '1px' : '4px');
    track.setAttribute('aria-valuemax', steps.length);
    track.style.visibility = steps.length ? '' : 'hidden';
    $('play').hidden = !out.duration;
    $('present').hidden = !now.svg;
    shade(typing);

    now.step = -2;
    if (now.svg && out.duration) {
      const line = typing ? caretLine() : 0, writing = steps.filter(s => s.line === line).pop();
      seek(writing ? writing.start + 0.27 : now.at % out.duration);
      clearTimeout(now.held);
      if (typing) {
        now.svg.pauseAnimations();
        now.held = setTimeout(() => { if (writing && now.playing) seek(writing.start); run(now.playing); }, 650);
      } else run(now.playing);
    } else show(0);
    now.cost = performance.now() - began;
  }

  // Colours the text. A line that is still being written is not called wrong yet.
  function shade(typing) {
    const busy = typing && document.activeElement === text ? caretLine() : 0;
    const wrong = now.wrong.filter(w => w.line !== busy);
    $('shade').innerHTML = paint(text.value, line => ({ ...now.about(line), bad: wrong.some(w => w.line === line) }));
    now.rows = [...$('shade').children];
    const list = wrong.slice(0, 3).map(w => `<button type="button" data-line="${w.line}">${T('Line', 'Γραμμή')} ${w.line}: ${esc(greek ? inGreek(w.message) : w.message)}</button>`).join('');
    if (list !== now.list) $('issues').innerHTML = now.list = list; // a button must not be replaced while it is being pressed
    if (typing) requestAnimationFrame(keepLine); // after the browser has scrolled to the caret in its own way
  }

  const inGreek = message => [
    [/^There is no icon called (.*)$/, 'δεν υπάρχει εικονίδιο $1'], [/^An arrow is written ->$/, 'το βέλος γράφεται ->'],
    [/^The arrow needs a name on its right$/, 'λείπει ένα όνομα δεξιά από το βέλος'], [/^The arrow needs a name on its left$/, 'λείπει ένα όνομα αριστερά από το βέλος'],
    [/^The arrow needs a name on both sides$/, 'λείπουν τα ονόματα γύρω από το βέλος'], [/^Unknown setting (.*)\. Try (.*)$/, 'άγνωστη ρύθμιση $1. Υπάρχουν: $2'],
    [/^(@\w+) can be (.*)$/, 'το $1 δέχεται: $2'], [/^Only the first (\d+) boxes and (\d+) arrows are drawn$/, 'ζωγραφίζονται μόνο τα πρώτα $1 κουτιά και $2 βέλη'],
  ].reduce((s, [from, to]) => s.replace(from, to), message);

  // While typing on a phone the picture, the quick keys and some lines of text share what the keyboard leaves,
  // and the line being written stays in sight.
  const glass = window.visualViewport || { get height() { return innerHeight; }, offsetTop: 0, addEventListener() { /* never changes */ } };
  function makeRoom() {
    const writing = document.activeElement === text && innerWidth < 900 && matchMedia('(pointer: coarse)').matches;
    root.classList.toggle('writing', writing);
    if (writing) root.style.setProperty('--view', clamp(glass.height - $('chips').offsetHeight - 110, 100, 212) + 'px'); else root.style.removeProperty('--view');
    keepLine();
  }
  function keepLine() {
    const row = now.rows[caretLine() - 1];
    if (!row || innerWidth >= 900 || document.activeElement !== text) return;
    const r = row.getBoundingClientRect();
    const top = Math.max(view.getBoundingClientRect().bottom, $('chips').getBoundingClientRect().bottom) + 4, bottom = glass.offsetTop + glass.height - 8;
    const by = r.bottom > bottom ? r.bottom - bottom : r.top < top ? r.top - top : 0;
    if (by) scrollBy({ top: by, behavior: 'instant' });
  }

  // Things that can wait until the typing stops.
  async function settle() {
    if (now.edited) store.set('text', text.value);
    if (document.activeElement === text && now.wrong.length) { clearTimeout(now.nag); now.nag = setTimeout(shade, 1200, false); }
    showChips();
    showKnobs();
    now.link = HOME + '#' + await pack(text.value);
    $('readme-code').textContent = markdown();
  }

  // As large as fits, but never too small to read: then the stage scrolls.
  function fit() {
    if (!now.svg) return;
    const { width, height } = now.out, style = getComputedStyle(stage), shown = root.classList.contains('present'), least = innerWidth >= 600 ? 0.62 : shown ? 1 : 0.8;
    const W = stage.clientWidth - parseFloat(style.paddingLeft) * 2 - 1, H = stage.clientHeight - parseFloat(style.paddingTop) * 2 - 1;
    const whole = Math.min(W / width, H / height), most = shown ? 2.6 : 1.4;
    const scale = whole >= least ? Math.min(whole, most) : Math.min(1, Math.max(least, W / width));
    now.scale = scale;
    now.svg.style.width = width * scale + 'px';
    now.svg.style.height = height * scale + 'px';
  }

  /* ---------- time ---------- */

  function run(on) {
    now.playing = on;
    root.classList.toggle('paused', !on);
    label();
    if (now.svg) now.svg[on ? 'unpauseAnimations' : 'pauseAnimations']();
  }
  function label() {
    $('play').setAttribute('aria-label', now.playing ? T('Pause', 'Παύση') : T('Play', 'Αναπαραγωγή'));
  }
  // Standing still, a step looks best once its words are lit and the ones before have faded.
  const poseOf = s => s.start + (now.playing ? 0 : 0.27);
  function seek(t) {
    now.until = null;
    if (!now.svg) return;
    now.svg.setCurrentTime(t);
    show(t);
  }

  function tick() {
    requestAnimationFrame(tick);
    if (!now.svg || !now.out.duration) return;
    let t = now.svg.getCurrentTime();
    if (now.until !== null && t >= now.until) { t = now.until; now.until = null; now.svg.setCurrentTime(t); run(false); }
    if (t !== now.last) show(now.last = t);
  }

  function show(t) {
    const { steps, duration, model } = now.out, at = duration ? t % duration : 0;
    now.at = at;
    let step = -1;
    steps.forEach((s, i) => {
      if (at >= s.start - 0.01) step = i;
      const p = clamp((at - s.start) / (s.end - s.start), 0, 1).toFixed(3), bar = now.bars[i];
      if (bar.p !== p) bar.style.setProperty('--p', bar.p = p);
    });
    if (step === now.step) return;
    now.step = step;
    const line = step >= 0 ? steps[step].line : 0;
    now.rows.forEach((row, i) => row.classList.toggle('now', i + 1 === line));
    const words = step >= 0 ? sentence(model, step) : '';
    $('caption').innerHTML = words ? `<b>${step + 1}</b>${esc(words)}` : root.classList.contains('present') && steps.length ? T('Press the right arrow, or tap the picture', 'Πάτησε το δεξί βέλος ή την εικόνα') : '';
    track.setAttribute('aria-valuenow', step + 1);
    track.setAttribute('aria-valuetext', words ? `${step + 1} / ${steps.length}: ${words}` : '0');
    if (step >= 0) follow(model, step);
  }

  function sentence(model, step) {
    const edges = model.steps[step].edges.map(id => model.edges[id]);
    const names = side => [...new Set(edges.map(e => model.nodes[e[side]].name || model.nodes[e[side]].emoji))].join(', ');
    return `${names('from')} ${edges[0].both ? '↔' : '→'} ${names('to')}${edges[0].label ? ': ' + edges[0].label : ''}`;
  }

  // When the picture is larger than the stage, the stage goes where the drop goes.
  function follow(model, step) {
    if (stage.scrollWidth <= stage.clientWidth + 1 && stage.scrollHeight <= stage.clientHeight + 1) return;
    if (performance.now() - now.touched < 2500) return;
    const spots = model.steps[step].edges.flatMap(id => [model.edges[id].from, model.edges[id].to]).map(id => now.out.plan.nodes[id]);
    const middle = axis => (Math.min(...spots.map(s => s[axis])) + Math.max(...spots.map(s => s[axis]))) / 2 * now.scale;
    const a = now.svg.getBoundingClientRect(), b = stage.getBoundingClientRect();
    stage.scrollTo({ left: a.left - b.left + stage.scrollLeft + middle('x') - stage.clientWidth / 2, top: a.top - b.top + stage.scrollTop + middle('y') - stage.clientHeight / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  for (const kind of ['wheel', 'pointerdown']) stage.addEventListener(kind, () => { now.touched = performance.now(); }, { passive: true });

  // One step at a time, for showing it to others. A step rests just before the next begins.
  const restOf = i => { const { steps, duration } = now.out; return i === steps.length - 1 ? Math.min(steps[i].end + 0.7, duration - 0.6) : steps[i].end - 0.03; };
  function stepOn() {
    const { steps } = now.out;
    if (!steps.length) return;
    const next = steps.findIndex(s => now.at < s.start - 0.005);
    if (next < 0) { seek(now.until === null ? 0 : now.until); run(false); return; } // finish the last one, then start over
    seek(steps[next].start);
    run(true);
    now.until = restOf(next);
  }
  function stepBack() {
    const { steps } = now.out;
    const done = steps.filter(s => now.at > s.start + 0.005).length;
    seek(done > 1 ? restOf(done - 2) : 0);
    run(false);
  }

  $('play').addEventListener('click', () => {
    clearTimeout(now.held);
    root.classList.add('moving'); // pressing play is a clear wish, even with reduced motion
    now.until = null;
    run(!now.playing);
  });
  $('on').addEventListener('click', stepOn);
  $('back').addEventListener('click', stepBack);

  let drag = null;
  function seekAt(x, exact) {
    const { steps } = now.out, i = Math.max(0, now.bars.findIndex(b => x < b.getBoundingClientRect().right + 2) + (x >= now.bars.at(-1).getBoundingClientRect().right ? steps.length : 0));
    const bar = now.bars[i].getBoundingClientRect(), s = steps[i];
    seek(exact ? s.start + clamp((x - bar.left) / bar.width, 0, 1) * (s.end - s.start) : poseOf(s));
  }
  track.addEventListener('pointerdown', e => {
    if (!now.out.steps.length) return;
    clearTimeout(now.held);
    track.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, moved: false };
    now.svg.pauseAnimations();
    seekAt(e.clientX);
  });
  track.addEventListener('pointermove', e => {
    if (!drag) return;
    drag.moved = drag.moved || Math.abs(e.clientX - drag.x) > 4;
    if (drag.moved) seekAt(e.clientX, true);
  });
  for (const kind of ['pointerup', 'pointercancel']) track.addEventListener(kind, () => { if (drag) { drag = null; run(now.playing); } });
  track.addEventListener('keydown', e => {
    const { steps } = now.out, by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -1e9, End: 1e9 }[e.key];
    if (!by || root.classList.contains('present')) return;
    e.preventDefault();
    seek(poseOf(steps[clamp(now.step + by, 0, steps.length - 1)]));
  });

  /* ---------- on the whole screen ---------- */

  function present(on) {
    if (on === root.classList.contains('present')) return;
    root.classList.toggle('present', on);
    document.querySelectorAll('.intro, .write, .bar, .pair, footer, .skip').forEach(e => { e.inert = on; });
    $('present').setAttribute('aria-label', on ? T('Close', 'Κλείσιμο') : T('Present on the whole screen', 'Παρουσίαση σε όλη την οθόνη'));
    closePanels();
    if (on) {
      now.before = now.playing;
      if (view.requestFullscreen) view.requestFullscreen().catch(() => { /* then it fills the window */ });
      if (now.out.steps.length) { run(false); now.step = -2; seek(0); }
      $(now.out.steps.length ? 'on' : 'present').focus({ preventScroll: true });
    } else {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => { /* already closed */ });
      now.until = null;
      now.step = -2;
      run(now.before);
      show(now.at);
      $('present').focus({ preventScroll: true });
    }
    fit();
  }
  $('present').addEventListener('click', () => present(!root.classList.contains('present')));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) present(false); });

  addEventListener('keydown', e => {
    if (root.classList.contains('present')) {
      const act = { ArrowRight: stepOn, ArrowDown: stepOn, PageDown: stepOn, ArrowLeft: stepBack, ArrowUp: stepBack, PageUp: stepBack, Home: () => { seek(0); run(false); }, Escape: () => present(false) }[e.key];
      if (act) { e.preventDefault(); act(); }
      else if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); stepOn(); }
      return;
    }
    if (e.key === 'Escape' && closePanels()) e.preventDefault();
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 's') { e.preventDefault(); act('svg'); }
  });

  /* ---------- changing the text, with a memory ---------- */

  const past = [], ahead = [];
  let stamp = 0, was = null;
  const snap = () => ({ value: text.value, a: text.selectionStart, b: text.selectionEnd });

  function remember(old, whole) {
    const t = Date.now();
    if (whole || t - stamp > 900 || !past.length) past.push(old);
    if (past.length > 200) past.shift();
    ahead.length = 0;
    stamp = whole ? 0 : t;
    edited();
  }
  function edited() {
    now.edited = true;
    $('undo').disabled = !past.length;
    $('redo').disabled = !ahead.length;
    if (location.hash.includes('=')) try { history.replaceState(null, '', location.pathname + location.search); } catch { /* a page opened from disk */ }
  }
  function restore(s) {
    text.value = s.value;
    if (document.activeElement === text) text.setSelectionRange(s.a, s.b);
    changed(false);
  }
  function travel(from, to) {
    if (!from.length) return;
    to.push(snap());
    stamp = 0;
    restore(from.pop());
    edited();
  }
  // Every button that changes the text comes through here.
  function put(value, start) {
    if (value === text.value) return;
    const old = snap();
    if (start) now.at = 0;
    restore({ value, a: Math.min(old.a, value.length), b: Math.min(old.b, value.length) });
    remember(old, true);
  }
  // Types something at the caret.
  function insert(words) {
    const old = snap(), left = old.value[old.a - 1], right = old.value[old.b];
    if (!left || /\s/.test(left)) words = words.trimStart();
    if (right === ' ') words = words.trimEnd();
    text.focus();
    text.setRangeText(words, old.a, old.b, 'end');
    remember(old, true);
    changed(true);
  }

  text.addEventListener('beforeinput', e => {
    if (e.inputType === 'historyUndo') { e.preventDefault(); travel(past, ahead); }
    else if (e.inputType === 'historyRedo') { e.preventDefault(); travel(ahead, past); }
    else was = snap();
  });
  text.addEventListener('input', e => {
    remember(was || { value: '', a: 0, b: 0 }, e.inputType === 'insertLineBreak' || e.inputType === 'insertFromPaste');
    changed(true);
  });
  text.addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const key = e.key.toLowerCase();
    if (key === 'z') { e.preventDefault(); e.shiftKey ? travel(ahead, past) : travel(past, ahead); }
    if (key === 'y' && !e.shiftKey) { e.preventDefault(); travel(ahead, past); }
  });
  text.addEventListener('blur', () => { if (now.wrong.length) shade(false); });
  text.addEventListener('focus', () => { makeRoom(); setTimeout(makeRoom, 350); }); // the keyboard needs a moment to open
  text.addEventListener('blur', () => setTimeout(makeRoom, 250)); // what was pressed must not move away under the finger
  glass.addEventListener('resize', makeRoom);
  $('undo').addEventListener('click', () => travel(past, ahead));
  $('redo').addEventListener('click', () => travel(ahead, past));

  $('issues').addEventListener('click', e => {
    const button = e.target.closest('[data-line]');
    if (!button) return;
    const end = text.value.split('\n').slice(0, +button.dataset.line).join('\n').length;
    text.focus();
    text.setSelectionRange(end, end);
  });

  /* ---------- typing arrows on a phone ---------- */

  function showChips() {
    if (!matchMedia('(pointer: coarse)').matches) return;
    const names = now.out.model.nodes.map(n => n.name).filter(Boolean).slice(-14).reverse();
    const signs = [[' -> ', drawArrow({}), T('Arrow', 'Βέλος')], [' --> ', drawArrow({ dashed: true }), T('Dashed arrow', 'Διακεκομμένο βέλος')], [': ', ':', T('Words on the arrow', 'Λόγια στο βέλος')], [', ', ',', T('And', 'Και')], ['\n', '↵', T('New line', 'Νέα γραμμή')]];
    $('chips').innerHTML = signs.map(([s, face, name]) => `<button type="button" data-put="${esc(s)}" aria-label="${name}">${face.startsWith('<') ? `<span class="arrow">${face}</span>` : face}</button>`).join('') +
      names.map(n => `<button type="button" data-put="${esc(Rhei.quote(n))}">${esc(n.length > 22 ? n.slice(0, 21) + '…' : n)}</button>`).join('');
  }
  $('chips').addEventListener('mousedown', e => e.preventDefault()); // the keyboard stays open
  $('chips').addEventListener('click', e => {
    const chip = e.target.closest('[data-put]');
    if (!chip) return;
    if (chip.dataset.put !== '\n') { insert(chip.dataset.put); return; }
    const old = snap();
    text.focus();
    text.setRangeText('\n', old.a, old.b, 'end');
    remember(old, true);
    changed(true);
  });

  /* ---------- opening things ---------- */

  // Text, Mermaid, a README with a diagram in it, or a picture made here.
  function take(content, name = '') {
    let told = '';
    if (/<svg[\s>]/i.test(content.slice(0, 4000))) {
      const source = Rhei.sourceOf(content);
      if (source === null) { say(T('This picture was not made with Rhei, so there is no text in it.', 'Αυτή η εικόνα δεν φτιάχτηκε με το Rhei, οπότε δεν έχει κείμενο μέσα.')); return; }
      content = source;
      told = T('Here is the text of the picture.', 'Αυτό είναι το κείμενο της εικόνας.');
    } else if (/\.(md|markdown)$/i.test(name)) {
      const block = content.match(/^[ \t]*(```|~~~)[ \t]*(?:mermaid|rhei)\b[^\n]*\n([^]*?)\n[ \t]*\1/m);
      if (!block) { say(T('No mermaid or rhei block in this file.', 'Δεν υπάρχει mermaid ή rhei μέσα σε αυτό το αρχείο.')); return; }
      content = block[2];
    }
    if (Rhei.isMermaid(content)) { content = Rhei.fromMermaid(content); told = T('Mermaid turned into arrows.', 'Το Mermaid έγινε βέλη.'); }
    put(content.replace(/\r\n?/g, '\n').replace(/^\s*```[^\n]*\n([^]*?)\n```\s*$/, '$1').trim(), true);
    say(told || T('Opened.', 'Άνοιξε.'), T('Undo', 'Αναίρεση'), () => travel(past, ahead));
  }
  async function takeFile(file) {
    if (file.size > 3e6) { say(T('This file is too large.', 'Το αρχείο είναι πολύ μεγάλο.')); return; }
    take(await file.text(), file.name);
  }

  $('open').addEventListener('click', () => $('file').click());
  $('file').addEventListener('change', () => { if ($('file').files[0]) takeFile($('file').files[0]); $('file').value = ''; });
  $('examples').addEventListener('change', () => {
    const [name, source] = EXAMPLES[root.lang][+$('examples').value];
    $('examples').selectedIndex = 0;
    openExample(source, name);
  });
  function openExample(source, name) {
    const mine = now.edited && text.value.trim();
    put(source, true);
    if (mine) say(name, T('Bring mine back', 'Φέρε πίσω το δικό μου'), () => travel(past, ahead));
  }

  text.addEventListener('paste', e => {
    const file = e.clipboardData.files[0], pasted = e.clipboardData.getData('text/plain');
    if (!pasted && file && /svg|text/.test(file.type)) { e.preventDefault(); takeFile(file); return; }
    if (Rhei.isMermaid(pasted) || pasted.includes('class="rhei-source"')) { e.preventDefault(); take(pasted); return; }
    const fenced = pasted.match(/^\s*```[^\n]*\n([^]*?)\n```\s*$/); // an answer copied from a chat
    if (fenced) { e.preventDefault(); insert(fenced[1].replace(/\r\n?/g, '\n')); }
  });
  const hasFile = e => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  addEventListener('dragover', e => { if (hasFile(e)) { e.preventDefault(); $('landing').hidden = false; } });
  addEventListener('dragleave', e => { if (!e.relatedTarget) $('landing').hidden = true; });
  addEventListener('drop', e => { if (!hasFile(e)) return; e.preventDefault(); $('landing').hidden = true; if (e.dataTransfer.files[0]) takeFile(e.dataTransfer.files[0]); });

  /* ---------- links that carry the text ---------- */

  const toCode = bytes => { let s = ''; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const fromCode = code => Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  async function squeeze(bytes, stream) {
    const out = [], reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
    for (let size = 0; ;) {
      const { done, value } = await reader.read();
      if (done) break;
      if ((size += value.length) > 4e5) { reader.cancel().catch(() => { /* enough */ }); throw new Error('too long'); }
      out.push(value);
    }
    return new Uint8Array(await new Blob(out).arrayBuffer());
  }
  async function pack(source) {
    const bytes = new TextEncoder().encode(source);
    try { return 'z=' + toCode(await squeeze(bytes, new CompressionStream('deflate-raw'))); } catch { return 't=' + toCode(bytes); }
  }
  async function unpack(hash) {
    const [, way, code] = hash.match(/^#([zt])=([\w-]+)$/) || [];
    if (!way) return null;
    try { const bytes = fromCode(code); return new TextDecoder().decode(way === 'z' ? await squeeze(bytes, new DecompressionStream('deflate-raw')) : bytes); } catch { return null; }
  }

  /* ---------- saving ---------- */

  const title = () => now.out.model.title;
  const fileName = kind => (title().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[a-z0-9]+/g) || ['diagram']).join('-').slice(0, 50).replace(/-$/, '') + '.' + kind;
  const markdown = () => `[![${(title() || T('Diagram', 'Διάγραμμα')).replace(/[[\]\\]/g, '')}](${fileName('svg')})](${now.link})`;
  const svgFile = () => new Blob([Rhei.render(text.value).svg], { type: 'image/svg+xml' });

  function download(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  async function copy(words) {
    try { await navigator.clipboard.writeText(words); return true; } catch { /* not allowed here: the old way */ }
    const area = document.createElement('textarea'), focus = document.activeElement;
    area.value = words;
    area.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(area);
    area.select();
    let done = false;
    try { done = document.execCommand('copy'); } catch { /* then it is not copied */ }
    area.remove();
    if (focus) focus.focus({ preventScroll: true });
    return done;
  }

  const canvas = document.createElement('canvas'), pen = canvas.getContext('2d', { willReadFrequently: true });
  async function rasterize(options, scale) {
    const out = Rhei.render(text.value, { theme: now.look, source: false, ...options, scale });
    const url = URL.createObjectURL(new Blob([out.svg], { type: 'image/svg+xml' })), image = new Image();
    try {
      await new Promise((ok, no) => { image.onload = ok; image.onerror = () => no(new Error('The browser could not draw the picture')); image.src = url; });
      canvas.width = Math.round(out.width * scale);
      canvas.height = Math.round(out.height * scale);
      pen.drawImage(image, 0, 0, canvas.width, canvas.height);
    } finally { URL.revokeObjectURL(url); }
  }
  // A still shows the whole picture, or the moment where it was paused.
  async function png() {
    const { width, height, duration } = now.out, paused = duration && !now.playing && now.at > 0;
    await rasterize(paused ? { at: now.at } : { play: 'off' }, clamp(2400 / Math.max(width, height), 1, 3));
    return new Promise((ok, no) => canvas.toBlob(blob => blob ? ok(blob) : no(new Error('The picture is too large')), 'image/png'));
  }
  async function gif(progress, stopped) {
    const { width, height, duration } = Rhei.render(text.value, { theme: now.look }), scale = Math.max(1, Math.min(2, 1200 / width, Math.sqrt(1.5e6 / width / height)));
    const count = Math.max(2, Math.round(duration * 20)), frame = async i => {
      await rasterize({ at: i * duration / count, square: true }, scale);
      return pen.getImageData(0, 0, canvas.width, canvas.height).data;
    };
    const samples = [];
    for (const part of [0.02, 0.35, 0.7, 0.92]) samples.push(await frame(Math.floor(count * part)));
    const file = new GifWriter(Math.round(width * scale), Math.round(height * scale), samples);
    for (let i = 0; i < count; i++) {
      if (stopped()) return null;
      const start = Math.round(i * duration / count * 100), end = Math.round((i + 1) * duration / count * 100);
      file.add(await frame(i), end - start);
      progress((i + 1) / count);
    }
    return new Blob([file.finish()], { type: 'image/gif' });
  }

  async function act(what) {
    if (!now.svg) { closePanels(); say(T('There is nothing to save yet.', 'Δεν υπάρχει κάτι για αποθήκευση ακόμα.')); return; }
    try {
      if (what === 'readme') {
        const link = HOME + '#' + await pack(text.value);
        now.link = link;
        const copied = await copy(markdown());
        download(svgFile(), fileName('svg'));
        say(copied ? T(`${fileName('svg')} is saved and the line is copied. Paste it in your README.`, `Το ${fileName('svg')} αποθηκεύτηκε και η γραμμή αντιγράφηκε. Κάνε επικόλληση στο README.`)
          : T(`${fileName('svg')} is saved. Copy the line from “Put it in your README” below.`, `Το ${fileName('svg')} αποθηκεύτηκε. Αντίγραψε τη γραμμή πιο κάτω, στο «Βάλ’ το στο README σου».`));
      }
      if (what === 'svg') { download(svgFile(), fileName('svg')); say(T(`${fileName('svg')} is saved.`, `Το ${fileName('svg')} αποθηκεύτηκε.`)); }
      if (what === 'png') { download(await png(), fileName('png')); say(T(`${fileName('png')} is saved.`, `Το ${fileName('png')} αποθηκεύτηκε.`)); }
      if (what === 'link') {
        if (now.link.length > 8000) { say(T('The text is too long for a link. Save the SVG: it carries the text.', 'Το κείμενο είναι μεγάλο για σύνδεσμο. Αποθήκευσε το SVG, έχει μέσα το κείμενο.')); return; }
        say(await copy(now.link) ? T('Link copied. The text is inside the link itself.', 'Ο σύνδεσμος αντιγράφηκε. Το κείμενο είναι μέσα στον ίδιο τον σύνδεσμο.') : T('This browser does not allow copying here.', 'Ο browser δεν επιτρέπει αντιγραφή εδώ.'));
      }
      if (what === 'picture') {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': png() })]);
        say(T('Picture copied. Paste it anywhere.', 'Η εικόνα αντιγράφηκε. Κάνε επικόλληση όπου θέλεις.'));
      }
      if (what === 'gif') { await makeGif(); return; }
      closePanels();
    } catch (error) {
      console.error(error);
      closePanels();
      say(what === 'picture' ? T('This browser does not allow copying pictures. Save the PNG instead.', 'Ο browser δεν επιτρέπει αντιγραφή εικόνας. Αποθήκευσε το PNG.') : T('That did not work. Try the SVG.', 'Δεν πέτυχε. Δοκίμασε το SVG.'));
    }
  }

  async function makeGif() {
    if (!now.out.duration) { closePanels(); say(T('Nothing moves in this picture. Choose a motion first, or save the PNG.', 'Δεν κινείται κάτι σε αυτή την εικόνα. Διάλεξε κίνηση ή αποθήκευσε το PNG.')); return; }
    const panel = $('save-panel'), name = fileName('gif');
    let stop = false;
    panel.innerHTML = `<div class="busy"><b>${T('Making the GIF', 'Φτιάχνω το GIF')}</b><progress max="1" value="0" aria-label="${T('Progress', 'Πρόοδος')}"></progress><button type="button" class="quiet">${T('Cancel', 'Ακύρωση')}</button></div>`;
    panel.querySelector('button').addEventListener('click', () => { stop = true; });
    now.making = true;
    try {
      const file = await gif(p => { const bar = panel.querySelector('progress'); if (bar) bar.value = p; }, () => stop);
      if (file) { download(file, name); say(T(`${name} is saved, ${megabytes(file.size)}.`, `Το ${name} αποθηκεύτηκε, ${megabytes(file.size)}.`)); }
    } finally { now.making = false; closePanels(); fillSave(); }
  }
  const megabytes = n => n < 1e5 ? Math.round(n / 1000) + ' KB' : (n / 1e6).toFixed(1).replace('.', T('.', ',')) + ' MB';

  /* ---------- panels ---------- */

  const PANELS_OF = { motion: 'motion-panel', save: 'save-panel' };
  function closePanels() {
    let any = false;
    for (const id in PANELS_OF) {
      if ($(PANELS_OF[id]).hidden || (id === 'save' && now.making)) continue;
      any = true;
      if ($(PANELS_OF[id]).contains(document.activeElement)) $(id).focus();
      $(PANELS_OF[id]).hidden = true;
      $(id).setAttribute('aria-expanded', 'false');
    }
    if (!$('box').hidden) { $('box').hidden = true; any = true; }
    return any;
  }
  for (const id in PANELS_OF) $(id).addEventListener('click', () => {
    const panel = $(PANELS_OF[id]), open = panel.hidden;
    closePanels();
    if (!open || now.making) return;
    id === 'save' ? fillSave() : showKnobs(true);
    panel.hidden = false;
    $(id).setAttribute('aria-expanded', 'true');
  });
  addEventListener('pointerdown', e => { if (!e.target.closest('.holder, .panel, [data-box]')) closePanels(); });

  function fillSave() {
    $('save-panel').innerHTML = [
      ['readme', T('For my README', 'Για το README μου'), T('Saves the SVG and copies the line to paste', 'Αποθηκεύει το SVG και αντιγράφει τη γραμμή')],
      ['svg', 'SVG', T('Moves, stays sharp, a few KB. For docs and websites', 'Κινείται, μένει καθαρό, λίγα KB. Για έγγραφα και σελίδες')],
      ['gif', 'GIF', T('Moves everywhere. For slides, chats and posts', 'Κινείται παντού. Για παρουσιάσεις, chat και posts')],
      ['png', 'PNG', T('Stands still. Pause first to keep one moment', 'Ακίνητο. Κάνε πρώτα παύση για να κρατήσεις μια στιγμή')],
      [],
      ['picture', T('Copy picture', 'Αντιγραφή εικόνας'), ''],
      ['link', T('Copy link', 'Αντιγραφή συνδέσμου'), T('Opens this diagram here, ready to edit', 'Ανοίγει αυτό το διάγραμμα εδώ, έτοιμο για αλλαγές')],
    ].map(([what, name, about]) => what ? `<button type="button" class="do" data-act="${what}">${name}${about ? `<small>${about}</small>` : ''}</button>` : '<hr>').join('');
  }
  $('save-panel').addEventListener('click', e => { const button = e.target.closest('[data-act]'); if (button) act(button.dataset.act); });

  function showKnobs(always) {
    if (!always && $('motion-panel').hidden) return;
    const focus = $('motion-panel').contains(document.activeElement) && document.activeElement.id;
    const settings = now.out.settings, given = now.out.model.settings, right = T('To the right', 'Προς τα δεξιά'), down = T('Down', 'Προς τα κάτω');
    $('motion-panel').innerHTML = [
      ['play', T('Motion', 'Κίνηση'), [['story', T('In steps', 'Σε βήματα')], ['flow', T('All flows', 'Όλα ρέουν')], ['off', T('None', 'Καμία')]]],
      ['speed', T('Speed', 'Ταχύτητα'), [['slow', T('Slow', 'Αργά')], ['normal', T('Normal', 'Κανονικά')], ['fast', T('Fast', 'Γρήγορα')]]],
      ['direction', T('Direction', 'Κατεύθυνση'), [['auto', T('Auto', 'Αυτόματα')], ['right', '→', right], ['down', '↓', down]]],
      ['numbers', T('Numbers on the arrows', 'Αριθμοί στα βέλη'), [['auto', T('Auto', 'Αυτόματα')], ['on', T('On', 'Ναι')], ['off', T('Off', 'Όχι')]]],
      ['icons', T('Icons', 'Εικονίδια'), [['on', T('On', 'Ναι')], ['off', T('Off', 'Όχι')]]],
    ].map(([key, name, values]) => `<fieldset><legend>${name}</legend><div class="seg">${values.map(([value, face, spoken]) =>
      `<button type="button" id="set-${key}-${value}" data-key="${key}" data-value="${value}" aria-pressed="${(given[key] || settings[key]) === value}"${spoken ? ` aria-label="${spoken}"` : ''}>${face}</button>`).join('')}</div></fieldset>`).join('') +
      `<p class="note">${T('Each choice is a line with @ in your text.', 'Κάθε επιλογή είναι μια γραμμή με @ στο κείμενό σου.')}</p>`;
    if (focus) $(focus).focus();
  }
  $('motion-panel').addEventListener('click', e => {
    const button = e.target.closest('[data-key]');
    if (!button) return;
    put(Rhei.set(text.value, button.dataset.key, button.dataset.value));
    showKnobs(true);
  });

  /* ---------- pressing a box ---------- */

  stage.addEventListener('click', e => {
    if (root.classList.contains('present')) { stepOn(); return; }
    const box = e.target.closest('[data-box]');
    if (box) openBox(+box.dataset.box, box.getBoundingClientRect());
  });

  function openBox(id, spot) {
    closePanels();
    const node = now.out.model.nodes[id], panel = $('box'), all = view.getBoundingClientRect();
    panel.innerHTML = `<label>${T('Name', 'Όνομα')}<input id="box-name" type="text" maxlength="120" autocomplete="off" value="${esc(node.name || node.emoji)}"></label>
      <input id="box-find" type="search" autocomplete="off" aria-label="${T('Find an icon', 'Βρες εικονίδιο')}" placeholder="${T('Find an icon: bank, email, robot', 'Βρες εικονίδιο: τράπεζα, email, robot')}">
      <div class="icons" id="box-icons" role="group" aria-label="${T('Icons', 'Εικονίδια')}"></div>
      <div class="pair-of"><button type="button" data-icon="">${T('No icon', 'Χωρίς εικονίδιο')}</button><button type="button" id="box-auto">${T('Automatic', 'Αυτόματα')}</button></div>`;
    panel.hidden = false;
    const icons = () => {
      const wanted = $('box-find').value.trim().toLowerCase(), guess = wanted && Rhei.guessIcon(wanted), node = now.out.model.nodes[id];
      const list = Rhei.icons.filter(i => !wanted || i === guess || i.includes(wanted)).sort((a, b) => (b === guess) - (a === guess));
      $('box-icons').innerHTML = list.map(i => `<button type="button" data-icon="${i}" title="${i}" aria-label="${i}" aria-pressed="${!node.emoji && node.icon === i}"><svg viewBox="0 0 24 24"><path d="${Rhei.iconPath(i)}"/></svg></button>`).join('') || `<p>${T('None with this name', 'Κανένα με αυτό το όνομα')}</p>`;
    };
    icons();
    $('box-find').addEventListener('input', icons);
    $('box-name').addEventListener('change', () => {
      const count = now.out.model.nodes.length;
      put(Rhei.edit(text.value, id, { name: $('box-name').value }));
      if (now.out.model.nodes.length !== count) closePanels(); // it became one with another box
    });
    $('box-name').addEventListener('keydown', e => { if (e.key === 'Enter') { $('box-name').blur(); closePanels(); } });
    panel.onclick = e => {
      const button = e.target.closest('[data-icon], #box-auto');
      if (!button) return;
      put(Rhei.edit(text.value, id, { icon: button.id ? null : button.dataset.icon }));
      if (now.out.model.nodes[id]) icons(); else closePanels();
    };
    if (innerWidth >= 900) {
      const below = spot.bottom - all.top + 10, above = spot.top - all.top - panel.offsetHeight - 10;
      panel.style.left = clamp(spot.left + spot.width / 2 - all.left - panel.offsetWidth / 2, 10, all.width - panel.offsetWidth - 10) + 'px';
      panel.style.top = (below + panel.offsetHeight < all.height - 10 ? below : Math.max(10, above)) + 'px';
    } else panel.style.left = panel.style.top = '';
    if (matchMedia('(hover: hover)').matches) $('box-name').select();
  }

  /* ---------- small pictures further down ---------- */

  const seen = new IntersectionObserver(all => all.forEach(({ target, isIntersecting }) => { if (target.firstElementChild) target.firstElementChild[isIntersecting ? 'unpauseAnimations' : 'pauseAnimations'](); }), { rootMargin: '100px' });

  function fillGrid() {
    $('examples-grid').innerHTML = SMALL[root.lang].map(([source, about], i) => `<button type="button" class="eg" data-small="${i}" aria-label="${T('Open the example', 'Άνοιξε το παράδειγμα')}: ${esc(source)}"><span class="code" data-paint>${esc(source)}</span><span class="mini" data-flow="${esc(source)}"></span><span>${about}</span></button>`).join('');
    if (now.look) drawSmall();
  }
  $('examples-grid').addEventListener('click', e => {
    const button = e.target.closest('[data-small]');
    if (!button) return;
    const [source, about] = SMALL[root.lang][+button.dataset.small];
    openExample(source, about);
    $('tool').scrollIntoView();
  });

  function drawSmall() {
    seen.disconnect();
    document.querySelectorAll('[data-paint]').forEach(e => { e.source = e.source || e.textContent; e.innerHTML = paint(e.source); });
    document.querySelectorAll('.mini').forEach((mini, i) => {
      const source = greek && mini.dataset.flowEl || mini.dataset.flow, own = Rhei.parse(source).settings.theme;
      const options = { theme: own || now.look, id: 'small-' + i, numbers: 'off' }, room = mini.clientWidth || 600;
      let out = Rhei.render(source, options);
      if (out.width > room * 1.15) out = Rhei.render(source, { ...options, direction: 'down' });
      mini.innerHTML = out.svg;
      if (mini.parentNode.matches('.show')) mini.firstChild.style.width = Math.min(room, out.width * 1.25) + 'px';
      seen.observe(mini);
    });
  }

  document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', async () => {
    const source = $(button.dataset.copy), done = await copy(source.source || source.textContent);
    if (done) say(T('Copied.', 'Αντιγράφηκε.'));
    else { getSelection().selectAllChildren(source); say(T('Selected. Copy it with your keyboard.', 'Επιλέχθηκε. Αντίγραψέ το από το πληκτρολόγιο.')); }
  }));

  /* ---------- a word at the bottom ---------- */

  let quiet = 0;
  function say(message, action, then) {
    const toast = $('toast');
    clearTimeout(quiet);
    toast.innerHTML = `<span>${esc(message)}</span>${action ? `<button type="button">${esc(action)}</button>` : ''}`;
    toast.hidden = false;
    if (action) toast.querySelector('button').addEventListener('click', () => { toast.hidden = true; then(); });
    quiet = setTimeout(() => { toast.hidden = true; }, action ? 9000 : 5000);
  }

  /* ---------- start ---------- */

  $('lang').addEventListener('click', () => {
    const untouched = EXAMPLES[root.lang].findIndex(([, source]) => source === text.value);
    greek = !greek;
    store.set('lang', greek ? 'el' : 'en');
    speak();
    if (untouched >= 0) { now.at = 0; restore({ value: EXAMPLES[root.lang][untouched][1], a: 0, b: 0 }); } else changed(false);
  });

  const again = () => { if (now.out) changed(false); };
  darkness.addEventListener('change', again);
  new MutationObserver(again).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  let wide = innerWidth;
  new ResizeObserver(() => { fit(); if (Math.abs(innerWidth - wide) > 40) { wide = innerWidth; drawSmall(); } }).observe(stage);

  async function openLink(first) {
    const sent = await unpack(location.hash);
    if (sent === null) return false;
    const mine = first ? store.get('text') : now.edited && text.value;
    text.value = sent;
    now.at = 0;
    past.length = ahead.length = 0;
    now.edited = false;
    changed(false);
    if (mine && mine.trim() && mine !== sent) say(T('This diagram came with the link. Yours is kept.', 'Αυτό το διάγραμμα ήρθε με τον σύνδεσμο. Το δικό σου έχει κρατηθεί.'), T('Open mine', 'Άνοιξε το δικό μου'), () => put(mine, true));
    return true;
  }
  addEventListener('hashchange', () => openLink(false));

  async function start() {
    if (calm.matches) { const logo = $('logo'); logo.setCurrentTime(9); }
    speak();
    fillSave();
    root.classList.toggle('paused', !now.playing);
    if (!await openLink(true)) {
      const kept = store.get('text');
      text.value = kept && kept.trim() ? kept : EXAMPLES[root.lang][0][1];
      now.edited = Boolean(kept);
      changed(false);
    }
    requestAnimationFrame(tick);
  }
  document.querySelector('.logo').addEventListener('pointerenter', () => { if (!calm.matches) $('logo').setCurrentTime(0); });
  start();
}
