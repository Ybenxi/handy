// Handy 官网脚本：中英文、深浅色、截图切换、更新日志、版本信息
(() => {
  const root = document.documentElement;
  const media = matchMedia('(prefers-color-scheme: dark)');
  const EN = window.HANDY_EN || {};

  // ---------- 语言：默认跟随浏览器，手动选过就记在 localStorage ----------
  const savedLang = localStorage.getItem('handy-lang');
  let lang = savedLang === 'zh' || savedLang === 'en' ? savedLang
           : ((navigator.languages || [navigator.language]).some(l => /^zh/i.test(l)) ? 'zh' : 'en');
  const t = (zh, en) => lang === 'en' ? en : zh;
  const IS_CHANGELOG = root.dataset.page === 'changelog';

  // 页面里的中文文案（HTML 原文）先记下来；英文从 i18n.js 按键取
  const SEL = 'h1,h2,h3,h4,p,li,summary,a,button,.perm-name,.perm-who,.perm-why,.stats > div > span';
  const cjk = /[一-鿿]/;
  const cand = [...document.querySelectorAll(SEL)].filter(e => !e.closest('#log,#tourSeg,#tourCap,[data-noi18n],.brand') && cjk.test(e.innerHTML));
  const candSet = new Set(cand);
  const texts = cand.filter(e => { for (let p = e.parentElement; p; p = p.parentElement) if (candSet.has(p)) return false; return true; })
    .map(el => ({ el, zh: el.innerHTML, key: el.textContent.replace(/[\s0-9.]/g, '') }));
  const missing = texts.filter(x => !(x.key in EN)).map(x => x.key);
  if (missing.length) console.warn('[i18n] 缺英文：', missing);

  const META = {
    zh: { title: '随手 — 一个菜单栏图标，装下十六个顺手的小工具',
          desc: '随手（Handy）是一款原生 macOS 菜单栏工具集：截图、启动台、看图、防窥、Markdown、右键菜单、菜单栏折叠、翻译、窗口切换、打字音效、清理、清洁模式……除了可选的联网翻译，功能都在本机运行。' },
    en: { title: 'Handy — Sixteen handy tools in one menu bar icon',
          desc: 'Handy is a native macOS menu bar toolkit: screenshots, Launchpad, image viewer, privacy shield, Markdown, Finder right-click menu, menu bar folding, translation, window switcher, typing sounds, cleanup and clean mode. Everything runs on your Mac except optional online translation.' },
  };

  function applyLang() {
    root.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title = IS_CHANGELOG ? t('更新日志 — 随手', 'Changelog — Handy') : META[lang].title;
    document.querySelector('meta[name="description"]').content = META[lang].desc;
    texts.forEach(x => { x.el.innerHTML = lang === 'en' && x.key in EN ? EN[x.key] : x.zh; });
    document.querySelectorAll('[data-brand]').forEach(e => { e.textContent = t('随手', 'Handy'); });
    const lb = document.getElementById('langBtn');
    lb.textContent = lang === 'en' ? '中文' : 'EN';
    lb.title = lb.ariaLabel = lang === 'en' ? '切换到中文' : 'Switch to English';
    const tb = document.getElementById('themeBtn');
    tb.title = tb.ariaLabel = t('切换深浅色', 'Toggle appearance');
    const hi = document.querySelector('.hero-icon');
    if (hi) hi.alt = t('随手图标', 'Handy icon');
    buildTour();
    fillMeta();
    loadChangelog();
  }
  document.getElementById('langBtn').addEventListener('click', () => {
    lang = lang === 'en' ? 'zh' : 'en';
    localStorage.setItem('handy-lang', lang);
    applyLang();
  });

  // ---------- 深浅色：auto → light → dark 循环 ----------
  const order = ['auto', 'light', 'dark'];
  const saved = localStorage.getItem('handy-theme');
  if (order.includes(saved)) root.dataset.theme = saved;
  const isDark = () => root.dataset.theme === 'dark' || (root.dataset.theme === 'auto' && media.matches);
  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = order[(order.indexOf(root.dataset.theme) + 1) % order.length];
    root.dataset.theme = next;
    localStorage.setItem('handy-theme', next);
    applyShots();
  });
  media.addEventListener('change', applyShots);

  // 截图跟着深浅色换：assets/shots/<名字>-light.png / -dark.png（中英文共用）
  function shotURL(name) { return `assets/shots/${name}-${isDark() ? 'dark' : 'light'}.png`; }
  function applyShots() {
    document.querySelectorAll('img.themed').forEach(img => {
      const url = shotURL(img.dataset.shot);
      if (!img.src.endsWith(url)) img.src = url;
    });
  }
  applyShots();

  // ---------- 界面导览 ----------
  const pages = [
    ['general',    '通用', 'General', '开机自启动、各项权限的授权状态，还有“功能管理”：决定哪些功能出现在设置和菜单里。', 'Launch at login, the status of every permission, and Features — choose which tools show up in Settings and in the menu.'],
    ['resources',  '资源占用', 'Resources', '随手自己的内存、CPU、唤醒次数和耗电等级，以及每个功能常驻时的开销。', 'Handy’s own memory, CPU, wakeups and energy impact, plus what each tool costs while on.'],
    ['capture',    '截图', 'Screenshot', '快捷键、截图后的动作、标注工具和钉图，都能按习惯调整。', 'Hotkeys, after‑capture actions, annotation tools and pins, all adjustable to your habits.'],
    ['viewer',     '看图', 'Viewer', '设为图片默认打开方式，滚轮翻页或缩放，同一个文件夹只开一个窗口。', 'Make it your default image app, flip or zoom with the wheel, one window per folder.'],
    ['notch',      '刘海美化', 'Notch', '给当前壁纸加上纯黑菜单栏，随时还原原来的壁纸。', 'Adds a pure black menu bar to your wallpaper, restorable at any time.'],
    ['veil2',      '防窥护盾', 'Privacy Shield', '调节模糊程度、遮罩透明度，还能先预览遮挡效果。', 'Tune the blur strength and overlay opacity, and preview the effect first.'],
    ['markdown',   'Markdown', 'Markdown', '设成 .md 的默认打开方式，选择阅读或编辑布局、字号和自动保存。', 'Set it as the default for .md, choose read or edit layout, font size and autosave.'],
    ['rightclick', '右键菜单', 'Right‑Click', '访达右键里每一项都能单独开关，还可以加自己的模板和常用目录。', 'Toggle every Finder menu item, and add your own templates and favorite folders.'],
    ['menubar',    '菜单栏折叠', 'Menu Bar', '拖动图标，在“显示”和“折叠”两栏之间调整。', 'Drag icons between the “Shown” and “Folded” rows.'],
    ['switcher',   '窗口切换', 'Switcher', '打开前先看示意图；⌘Tab 按窗口切换，缩略图只在按下时截取。', 'See an illustration before turning it on; ⌘Tab switches by window, with thumbnails captured only while it’s open.'],
    ['mouse',      '鼠标', 'Mouse', '平滑滚动、单独翻转方向，步长和速度按手感调。', 'Smooth scrolling, independent direction, step and speed tuned to taste.'],
    ['keyboard',   '键盘', 'Keyboard', '十套机械键盘音色按需下载、试听，力度感应和音量都能调，还能设置哪些应用不出声。', 'Ten mechanical keyboard sound sets to download and preview, adjustable force sensing and volume, and apps where it stays silent.'],
    ['adkiller',   '广告消灭器', 'Ad Skipper', '每个 App 一套跳过规则，智能模式会识别屏幕上的文字，下方是运行日志。', 'Skip rules per app; smart mode reads on‑screen text, with a live log below.'],
    ['cleaner',    '清理', 'Cleaner', '垃圾清理和彻底卸载，删除的文件都先进废纸篓。', 'Junk cleanup and full uninstall; everything goes to the Trash first.'],
    ['cleanmode',  '清洁模式', 'Clean Mode', '一键进入，可以设置自动退出时间，退出方法就写在页面里。', 'Enter with one click, set the auto‑exit time; how to exit is right on the page.'],
    ['about',      '关于', 'About', '版本信息、全部功能一览、检查更新和匿名统计开关，还能直接联系我们。', 'Version info, an overview of every tool, updates and the anonymous‑stats switch, plus a way to reach us.'],
  ];
  const seg = document.getElementById('tourSeg');
  const tourImg = document.getElementById('tourImg');
  const tourCap = document.getElementById('tourCap');
  let tourIdx = 2;
  function buildTour() {
    if (!seg) return;
    seg.innerHTML = '';
    pages.forEach((p, idx) => {
      const b = document.createElement('button');
      b.type = 'button'; b.role = 'tab'; b.textContent = t(p[1], p[2]);
      b.setAttribute('aria-selected', idx === tourIdx ? 'true' : 'false');
      b.addEventListener('click', () => select(idx));
      seg.appendChild(b);
    });
    tourCap.textContent = t(pages[tourIdx][3], pages[tourIdx][4]);
    tourImg.alt = t('随手设置窗口：', 'Handy settings: ') + t(pages[tourIdx][1], pages[tourIdx][2]);
  }
  function select(idx) {
    tourIdx = idx;
    const p = pages[idx];
    [...seg.children].forEach((b, i) => b.setAttribute('aria-selected', i === idx ? 'true' : 'false'));
    seg.children[idx].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    tourImg.classList.add('fading');
    setTimeout(() => {
      tourImg.dataset.shot = p[0];
      tourImg.alt = t('随手设置窗口：', 'Handy settings: ') + t(p[1], p[2]);
      tourImg.onload = () => tourImg.classList.remove('fading');
      tourImg.src = shotURL(p[0]);
      tourCap.textContent = t(p[3], p[4]);
    }, 160);
  }
  if (seg) window.addEventListener('load', () => setTimeout(() => pages.forEach(([n]) => { new Image().src = shotURL(n); }), 800));

  // ---------- 版本、大小、校验值（切换语言后要重新填） ----------
  const info = { ver: null, size: null, sha: null };
  const fmtSize = b => (b / 1048576).toFixed(1);
  function fillMeta() {
    if (info.ver) {
      const zip = `Handy-${info.ver}.dmg`;
      document.querySelectorAll('[data-version]').forEach(e => e.textContent = 'V' + info.ver);
      document.querySelectorAll('[data-zipname]').forEach(e => e.textContent = zip);
      // 主按钮走腾讯云 COS（site-config.js 的 cn），备用按钮走 GitHub Releases（repo）；都没配置就是本地预览，用 downloads/
      const { repo, cn } = window.HANDY_CONFIG || {};
      const gh = repo && `https://github.com/${repo}/releases/download/v${info.ver}/${zip}`;
      const cos = cn && `${cn.replace(/\/$/, '')}/downloads/${zip}`;
      const dl = document.getElementById('dlBtn'), alt = document.getElementById('dlAltBtn');
      if (dl) dl.href = cos || gh || `downloads/${zip}`;
      if (alt) alt.href = gh || `downloads/${zip}`;
    }
    if (info.size) {
      document.querySelectorAll('[data-size]').forEach(e => e.textContent = fmtSize(info.size) + ' MB');
      document.querySelectorAll('[data-size-short]').forEach(e => e.textContent = fmtSize(info.size));
    }
    const sha = document.getElementById('sha');
    if (info.sha && sha) sha.textContent = info.sha;
  }
  const get = u => fetch(u).then(r => r.ok ? r.text() : null).catch(() => null);
  Promise.all([get('VERSION'), get('downloads/size')]).then(async ([ver, size]) => {
    info.ver = ver && ver.trim() || null;
    info.size = size && +size > 0 ? +size : null;
    if (info.ver) info.sha = ((await get(`downloads/Handy-${info.ver}.dmg.sha256`)) || '').trim() || null;
    fillMeta();
  });

  // ---------- 更新日志：只取随手自己的版本（“---” 之前），按 “## Vx.y.z (日期)” 拆开 ----------
  // 主页只放最新一版和“查看全部”链接；changelog.html 放全部版本，每版带锚点 #v1-10-0
  const logCache = {};
  let logToken = 0;
  function loadChangelog() {
    if (!document.getElementById('log')) return;
    const my = ++logToken;
    const file = lang === 'en' ? 'CHANGELOG.en.md' : 'CHANGELOG.md';
    (logCache[file] ? Promise.resolve(logCache[file]) : fetch(file).then(r => { if (!r.ok) throw 0; return r.text(); }))
      .then(md => { logCache[file] = md; if (my === logToken) renderLog(md); })
      .catch(() => { if (my === logToken) document.getElementById('log').innerHTML =
        `<p class="muted">${t('更新日志需要通过本地服务器打开页面才能载入。', 'The changelog loads when the page is served over HTTP.')}</p>`; });
  }
  const anchor = v => 'v' + v.replace(/\./g, '-');
  let scrolledToHash = false;
  function renderLog(md) {
    const log = document.getElementById('log');
    const all = md.split(/\n---\n/)[0].split(/^## /m).slice(1).map(part => {
      const nl = part.indexOf('\n');
      const head = part.slice(0, nl).trim();
      const m = head.match(/^V?([\d.]+)\s*(?:[(（]([^)）]+)[)）])?/);
      return { ver: m ? m[1] : head, date: m && m[2], body: part.slice(nl + 1).replace(/<!--[\s\S]*?-->/g, '').trim() };   // <!-- summary --> 只给 App 更新弹窗用
    });
    if (IS_CHANGELOG) { renderFull(all); return; }
    const list = all.slice(0, 1);
    log.innerHTML = '';
    list.forEach((r, i) => {
      const el = document.createElement('article');
      el.className = 'release';
      if (IS_CHANGELOG) el.id = anchor(r.ver);
      const href = (IS_CHANGELOG ? '' : 'changelog.html') + '#' + anchor(r.ver);
      el.innerHTML = `
        <div class="rel-meta">
          <div class="rel-ver"><a href="${href}">V${r.ver}</a></div>
          ${r.date ? `<div class="rel-date">${r.date}</div>` : ''}
          ${i === 0 ? `<span class="rel-tag">${t('最新', 'Latest')}</span>` : ''}
        </div>
        <div class="rel-body">${window.marked ? marked.parse(r.body) : `<pre>${r.body}</pre>`}</div>`;
      log.appendChild(el);
    });
    const idx = document.getElementById('clIndex');
    if (idx) idx.innerHTML = all.map(r => `<a href="#${anchor(r.ver)}">V${r.ver}</a>`).join('');
    // 带锚点打开子页面时，内容渲染好后再定位
    if (IS_CHANGELOG && location.hash && !scrolledToHash) {
      scrolledToHash = true;
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  // ---------- 更新日志子页：概览、搜索、左侧时间轴、每版一张卡片 ----------
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = s => s.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  function summaryOf(body) {
    const lead = body.split('\n')[0];
    const first = !/^[-*\d]/.test(lead) ? lead : (body.match(/^- (.+)$/m) || [, body])[1];
    const bold = first.match(/^\*\*(.+?)\*\*/);
    let s = plain(bold ? bold[1] : first.split(/[：:。.]/)[0]);
    return s.length > 60 ? s.slice(0, 58) + '…' : s;
  }
  function tagsOf(r, i, n) {
    const tags = [];
    if (i === 0) tags.push(['latest', t('最新', 'Latest')]);
    if (i === n - 1 && i > 0) tags.push(['fix', t('首个版本', 'First release')]);
    if (/\.0$/.test(r.ver) && /新模块|重做|New module|Redesign/i.test(r.body)) tags.push(['major', t('重要更新', 'Major')]);
    else if (/修复|fix/i.test(r.body) && !/\.0$/.test(r.ver)) tags.push(['fix', t('修复', 'Fixes')]);
    return tags;
  }
  let railScroll = () => {};
  addEventListener('scroll', () => requestAnimationFrame(() => railScroll()), { passive: true });
  function renderFull(all) {
    const log = document.getElementById('log'), rail = document.getElementById('clIndex');
    const dates = all.map(r => r.date).filter(Boolean).sort();
    document.getElementById('clOverview').innerHTML = [
      [t('首个版本', 'First release'), dates[0] || '—'],
      [t('最近更新', 'Last update'), dates[dates.length - 1] || '—'],
      [t('版本数量', 'Releases'), all.length],
    ].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
    const input = document.getElementById('clSearch');
    input.placeholder = t('搜索版本、功能或日期', 'Search versions, features or dates');
    log.innerHTML = all.map((r, i) => {
      const html = window.marked ? marked.parse(r.body).replace(/^<ul>/, '<ol class="rel-list">').replace(/<\/ul>\s*$/, '</ol>') : `<pre>${esc(r.body)}</pre>`;
      return `<article class="rel-card" id="${anchor(r.ver)}" data-search="${esc((r.ver + ' ' + (r.date || '') + ' ' + plain(r.body)).toLowerCase())}">
        <div class="rel-top"><time>${r.date || ''}</time>${tagsOf(r, i, all.length).map(([c, l]) => `<span class="rel-chip ${c}">${l}</span>`).join('')}</div>
        <h2 class="rel-big"><a href="#${anchor(r.ver)}">V${r.ver}</a></h2>
        <p class="rel-sum">${esc(summaryOf(r.body))}</p>
        <div class="rel-body">${html}</div>
      </article>`;
    }).join('') + `<p class="muted cl-empty" hidden>${t('没有找到匹配的版本。', 'No matching releases.')}</p>`;
    rail.innerHTML = `<div class="rail-line"></div>` + all.map(r =>
      `<a href="#${anchor(r.ver)}" data-ver="${anchor(r.ver)}"><i></i><b>V${r.ver}</b><span>${r.date || ''}</span></a>`).join('');
    const filter = () => {
      const q = input.value.trim().toLowerCase();
      let n = 0;
      log.querySelectorAll('.rel-card').forEach(c => {
        const hit = !q || q.split(/\s+/).every(w => c.dataset.search.includes(w.replace(/^v/, '')) || c.dataset.search.includes(w));
        c.hidden = !hit; n += hit;
        rail.querySelector(`[data-ver="${c.id}"]`).hidden = !hit;
      });
      log.querySelector('.cl-empty').hidden = n > 0;
    };
    input.oninput = () => { filter(); railScroll(); };
    filter();
    // 滚动时高亮时间轴里当前所在的版本
    const setActive = id => rail.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.dataset.ver === id));
    railScroll = () => {
      // 当前版本：最后一张顶部已经滚过视口上方 140px 的卡片
      let cur = null;
      for (const c of log.querySelectorAll('.rel-card:not([hidden])')) { if (c.getBoundingClientRect().top <= 140 || !cur) cur = c; else break; }
      if (cur) setActive(cur.id);
    };
    railScroll();
    if (location.hash && !scrolledToHash) {
      scrolledToHash = true;
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) { target.scrollIntoView(); setActive(target.id); }
    }
  }

  // ---------- 访问统计（Cloudflare Web Analytics，不用 Cookie）与下载计数：site-config.js 里配了才启用 ----------
  const CFG = window.HANDY_CONFIG || {};
  // 打开一次 https://suishou.icu/?nostats 后，这个浏览器不再计入访问和下载统计（开发者自己用）；?stats 恢复
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const qs = new URLSearchParams(location.search);
  if (qs.has('nostats')) store('handy-nostats', '1');
  if (qs.has('stats')) store('handy-nostats', null);
  const noStats = store('handy-nostats') === '1';
  if (CFG.cfToken && !noStats) {
    const sc = document.createElement('script');
    sc.defer = true;
    sc.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    sc.dataset.cfBeacon = JSON.stringify({ token: CFG.cfToken });
    document.head.appendChild(sc);
  }
  // 下载点击去重：同一个浏览器一天只记一次（不管点了几次、点的是哪个下载按钮）
  const countDownload = name => {
    if (!CFG.stats || noStats) return;
    const today = new Date().toISOString().slice(0, 10);
    if (store('handy-dl-day') === today) return;
    store('handy-dl-day', today);
    try { navigator.sendBeacon(CFG.stats.replace(/\/$/, '') + '/e?n=' + name); } catch (e) {}
  };
  const dl = document.getElementById('dlBtn');
  if (dl) dl.addEventListener('click', () => countDownload(lang === 'en' ? 'download_en' : 'download_cn'));
  // 统计口径不变：download_cn = 国内线路（现在是主按钮），download = GitHub（现在是备用按钮），download_en = 英文页主按钮
  const dlAlt = document.getElementById('dlAltBtn');
  if (dlAlt) dlAlt.addEventListener('click', () => countDownload('download'));

  // ---------- 微信群二维码：点击放大 ----------
  const qrBtn = document.getElementById('qrBtn'), qrZoom = document.getElementById('qrZoom');
  if (qrBtn && qrZoom) {
    const close = () => { qrZoom.hidden = true; };
    qrBtn.addEventListener('click', () => { qrZoom.hidden = false; });
    qrZoom.addEventListener('click', close);
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  // ---------- 首页带锚点打开（App 里“联系我们”跳 #wechat）----------
  // 更新日志、截图是后加载的，会把位置往下推：内容加载完之前持续对齐，用户一滚动就停；#wechat 顺便放大二维码
  if (!IS_CHANGELOG && location.hash) {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = document.getElementById(id);
    if (target) {
      let stop = false;
      const align = () => { if (!stop) target.scrollIntoView({ block: id === 'wechat' ? 'center' : 'start', behavior: 'instant' }); };
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => addEventListener(ev, () => { stop = true; }, { once: true, passive: true }));
      requestAnimationFrame(align);
      addEventListener('load', align);
      document.querySelectorAll('img').forEach(img => { if (!img.complete) img.addEventListener('load', align, { once: true }); });
      if (window.ResizeObserver) {
        const ro = new ResizeObserver(align);
        ro.observe(document.body);
        setTimeout(() => ro.disconnect(), 4000);
      }
      if (id === 'wechat' && qrZoom) setTimeout(() => { if (!stop) qrZoom.hidden = false; }, 700);
    }
  }

  applyLang();

  // ---------- 导航阴影、渐显 ----------
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
