(function () {
  'use strict';

  /* ── Topic definitions ───────────────────────────── */
  var TOPICS = [
    { id: 'nodejs',         label: 'Node.js',          icon: '⬡', file: 'questions/nodejs.json'         },
    { id: 'typescript',     label: 'TypeScript',        icon: '⟦⟧', file: 'questions/typescript.json'    },
    { id: 'nestjs',         label: 'NestJS',            icon: '⬡⬡', file: 'questions/nestjs.json'         },
    { id: 'react',          label: 'React',             icon: '⚛',  file: 'questions/react.json'          },
    { id: 'postgresql',     label: 'PostgreSQL',        icon: '🐘', file: 'questions/postgres.json'       },
    { id: 'designPatterns', label: 'Design Patterns',  icon: '◈', file: 'questions/designPatterns.json'  },
    { id: 'algorithms',     label: 'Algorithms & DS',  icon: '⟨⟩', file: 'questions/algorithms.json'      },
    { id: 'principles',     label: 'Code Principles',  icon: '◎',  file: 'questions/principles.json'      },
    { id: 'infra',          label: 'Infrastructure',   icon: '⬢',  file: 'questions/infra.json'           },
    { id: 'awsServerless',  label: 'AWS Serverless',   icon: '⚡',  file: 'questions/awsServerless.json'   },
    { id: 'llm',            label: 'LLM & AI',          icon: '🤖',  file: 'questions/llm.json'             },
    { id: 'eventMessaging', label: 'Event Messaging',   icon: '⇄',  file: 'questions/eventMessaging.json'  },
    { id: 'redis',          label: 'Redis',             icon: '◉',  file: 'questions/redis.json'           }
  ];

  var grouped = {};   // { topicId: [ category, … ] }

  /* ── Read state — persisted in localStorage ──────── */
  var LS_KEY = 'interviewKit_read';

  function getReadState() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function setRead(id, value) {
    var state = getReadState();
    if (value) { state[id] = true; }
    else        { delete state[id]; }
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); }
    catch (e) {}
  }

  function isRead(id) {
    return !!getReadState()[id];
  }

  /* ── Bootstrap — load all topic files in parallel ── */
  Promise.all(
    TOPICS.map(function (t) {
      return fetch('./' + t.file)
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status + ' loading ' + t.file);
          return r.json();
        })
        .then(function (cats) {
          grouped[t.id] = cats;
        });
    })
  )
  .then(function () {
    buildSidebar();
    setupSidebarToggle();
    setupMobileMenu();
    handleRoute();
    window.addEventListener('hashchange', handleRoute);
  })
  .catch(function (err) {
    document.getElementById('loading').classList.add('hidden');
    var el = document.getElementById('error-msg');
    el.style.display = 'block';
    el.innerHTML =
      '<strong>Could not load question files</strong><br><br>' +
      err.message + '<br><br>' +
      'Make sure you are running a local HTTP server, e.g.:<br>' +
      '<code>npx serve .</code> &nbsp;or&nbsp; <code>python3 -m http.server 8080</code>';
  });

  /* ── Build sidebar nav ───────────────────────────── */
  function buildSidebar() {
    var nav  = document.getElementById('nav-topics');
    var allQ = 0;
    var allC = 0;
    nav.innerHTML = '';

    TOPICS.forEach(function (t) {
      var cats  = grouped[t.id] || [];
      var total = cats.reduce(function (s, c) { return s + c.items.length; }, 0);
      allQ += total;
      allC += cats.length;

      var a = document.createElement('a');
      a.href          = '#' + t.id;
      a.className     = 'nav-item';
      a.dataset.topic = t.id;
      a.innerHTML =
        '<span class="nav-icon">'  + t.icon  + '</span>' +
        '<span class="nav-label">' + t.label + '</span>' +
        '<span class="nav-count">' + total   + '</span>';
      nav.appendChild(a);
    });

    document.getElementById('totalQ').textContent  = allQ;
    document.getElementById('catCount').textContent = allC;
  }

  /* ── Sidebar collapse toggle ─────────────────────── */
  function setupSidebarToggle() {
    document.getElementById('sidebar-toggle').addEventListener('click', function () {
      document.body.classList.toggle('sidebar-collapsed');
    });
  }

  /* ── Mobile menu ─────────────────────────────────── */
  function setupMobileMenu() {
    document.getElementById('mobile-menu-btn').addEventListener('click', function () {
      document.body.classList.toggle('mobile-sidebar-open');
    });
    document.getElementById('sidebar-overlay').addEventListener('click', function () {
      document.body.classList.remove('mobile-sidebar-open');
    });
    document.getElementById('nav-topics').addEventListener('click', function () {
      document.body.classList.remove('mobile-sidebar-open');
    });
  }

  /* ── Routing ─────────────────────────────────────── */
  function handleRoute() {
    var hash    = location.hash.replace('#', '');
    var topicId = TOPICS.find(function (t) { return t.id === hash; })
                    ? hash
                    : TOPICS[0].id;
    if (!location.hash || location.hash === '#') {
      history.replaceState(null, '', '#' + topicId);
    }
    renderTopic(topicId);
    updateSidebarActive(topicId);
  }

  function updateSidebarActive(topicId) {
    document.querySelectorAll('.nav-item').forEach(function (a) {
      a.classList.toggle('active', a.dataset.topic === topicId);
    });
  }

  /* ── Render a topic page ─────────────────────────── */
  function renderTopic(topicId) {
    var topic = TOPICS.find(function (t) { return t.id === topicId; });
    var cats  = grouped[topicId] || [];
    var qCount = cats.reduce(function (s, c) { return s + c.items.length; }, 0);

    document.getElementById('topic-title').textContent    = topic ? topic.label : topicId;
    document.getElementById('topic-subtitle').textContent =
      '// Senior Developer \u00b7 ' + cats.length + ' sections \u00b7 ' + qCount + ' questions';

    document.getElementById('loading').classList.add('hidden');
    document.getElementById('error-msg').style.display = 'none';

    var root = document.getElementById('root');
    root.innerHTML = '';
    document.getElementById('openQ').textContent = '0';

    cats.forEach(function (cat) {
      root.appendChild(buildCategory(cat));
    });

    document.getElementById('search').value = '';
    setupSearch();
    setupControls();
    updateProgress();
    updateReadCount();
    window.scrollTo({ top: 0 });
  }

  /* ── Strip leading "N. " from category name ─────── */
  function stripNum(str) {
    return str.replace(/^\d+\.\s*/, '');
  }

  /* ── Build category DOM ──────────────────────────── */
  function buildCategory(cat) {
    var div = document.createElement('div');
    div.className = 'category';

    var title = document.createElement('div');
    title.className   = 'cat-title';
    title.textContent = stripNum(cat.cat);
    div.appendChild(title);

    cat.items.forEach(function (item, idx) {
      div.appendChild(buildQA(item, idx + 1));
    });

    return div;
  }

  /* ── Build a single Q&A accordion item ──────────── */
  function buildQA(item, num) {
    var el = document.createElement('div');
    el.className = 'qa-item';
    if (item.id && isRead(item.id)) {
      el.classList.add('read');
    }

    var numStr = num < 10 ? '0' + num : '' + num;

    el.innerHTML =
      '<div class="qa-q">' +
        '<span class="q-num">'  + numStr             + '</span>' +
        '<span class="q-text">' + escapeHtml(item.q) + '</span>' +
        (item.id
          ? '<button class="read-btn" title="Mark as read" data-id="' + item.id + '">' +
              '<span class="read-icon">&#10003;</span>' +
            '</button>'
          : '') +
        '<span class="chevron">&#9660;</span>' +
      '</div>' +
      '<div class="qa-ans">' +
        '<div class="qa-ans-inner">' + item.a + '</div>' +
      '</div>';

    /* Wrap <pre> blocks in <code class="language-*"> for Prism */
    el.querySelectorAll('.qa-ans-inner pre').forEach(function (pre) {
      if (pre.querySelector('code')) return; // already wrapped
      var lang = detectLanguage(pre.textContent || '');
      var code = document.createElement('code');
      code.className = 'language-' + lang;
      code.textContent = pre.textContent;
      pre.innerHTML  = '';
      pre.className  = 'language-' + lang;
      pre.appendChild(code);
    });

    /* Accordion toggle — highlight lazily on first open */
    el.querySelector('.qa-q').addEventListener('click', function () {
      el.classList.toggle('open');
      if (el.classList.contains('open') && !el.dataset.hl && window.Prism) {
        Prism.highlightAllUnder(el);
        el.dataset.hl = '1';
      }
      updateOpenCount();
      updateProgress();
    });

    /* Read toggle — stops propagation so accordion doesn't fire */
    if (item.id) {
      el.querySelector('.read-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        var nowRead = !el.classList.contains('read');
        el.classList.toggle('read', nowRead);
        setRead(item.id, nowRead);
        updateReadCount();
        updateProgress();
      });
    }

    return el;
  }

  /* ── Syntax highlight language detection ─────────── */
  function detectLanguage(code) {
    var t = code.trim();
    // YAML — check early, distinct markers
    if (/^(apiVersion:|kind:\s+\w|services:\s*$|  image:\s+\w)/m.test(t)) return 'yaml';
    // SQL — must come before Docker/Bash: SQL's FROM keyword at line-start falsely triggers Docker's FROM pattern
    if (/^\s*(SELECT\b|INSERT\s+INTO\b|UPDATE\s+\w|DELETE\s+FROM\b|CREATE\s+(TABLE|INDEX|UNIQUE|SEQUENCE|FUNCTION|TRIGGER|VIEW|OR\s+REPLACE)\b|ALTER\s+(TABLE|SEQUENCE|INDEX)\b|DROP\s+(TABLE|INDEX|SEQUENCE)\b|WITH\s+\w+\s+AS\s*\(|EXPLAIN(\s+ANALYZE)?\b|GRANT\b|REVOKE\b|BEGIN\b|COMMIT\b|ROLLBACK\b|TRUNCATE\b|VACUUM\b)/im.test(t)) return 'sql';
    // Dockerfile
    if (/^(FROM\s+\w|RUN\s|CMD\s[\["']|WORKDIR\s|COPY\s[\w.]+\s|ENV\s+[A-Z_]|EXPOSE\s+\d|ENTRYPOINT\s)/m.test(t)) return 'docker';
    // Bash — CLI tool invocations
    if (/^(#!\/bin\/(ba)?sh|npm\s|npx\s|node\s+\w|git\s+(clone|push|pull|add|commit|log)|docker\s+(run|build|push|compose)|kubectl\s|helm\s|terraform\s|aws\s)/m.test(t)) return 'bash';
    // JSON
    if (/^\s*[\[{]/.test(t) && /"[^"]+"\s*:/.test(t) && !/\b(const|let|var|function|class|import|export|interface)\b/.test(t)) return 'json';
    // TypeScript — type annotations, decorators, generics
    if (/(\binterface\s+\w+\s*[\{<]|\btype\s+\w+\s*=|:\s*(string|number|boolean|void|any|unknown|never)\b|\bimplements\s+\w|@(Injectable|Controller|Module|Component|Pipe|Guard|Get|Post|Put|Delete|Patch)\b|\bas\s+const\b|\bsatisfies\s)/.test(t)) return 'typescript';
    return 'javascript';
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ── Search ──────────────────────────────────────── */
  function setupSearch() {
    var input = document.getElementById('search');
    var fresh = input.cloneNode(true);
    input.parentNode.replaceChild(fresh, input);
    fresh.addEventListener('input', function () {
      filterItems(fresh.value.trim().toLowerCase());
    });
  }

  function filterItems(query) {
    var anyVisible = false;

    document.querySelectorAll('.category').forEach(function (cat) {
      var catVis = false;
      cat.querySelectorAll('.qa-item').forEach(function (item) {
        var show = !query || item.textContent.toLowerCase().includes(query);
        item.classList.toggle('hidden', !show);
        if (show) catVis = true;
      });
      cat.classList.toggle('hidden', !catVis);
      if (catVis) anyVisible = true;
    });

    var noRes = document.getElementById('no-results');
    if (!anyVisible && query) {
      if (!noRes) {
        noRes = document.createElement('div');
        noRes.id        = 'no-results';
        noRes.className = 'no-results';
        noRes.textContent = 'No questions match "' + query + '"';
        document.getElementById('root').appendChild(noRes);
      }
    } else if (noRes) {
      noRes.remove();
    }
  }

  /* ── Expand / Collapse all ───────────────────────── */
  function setupControls() {
    var btnExp = document.getElementById('btn-expand');
    var btnCol = document.getElementById('btn-collapse');

    var freshExp = btnExp.cloneNode(true);
    var freshCol = btnCol.cloneNode(true);
    btnExp.parentNode.replaceChild(freshExp, btnExp);
    btnCol.parentNode.replaceChild(freshCol, btnCol);

    freshExp.addEventListener('click', function () {
      document.querySelectorAll('.qa-item:not(.hidden)').forEach(function (el) { el.classList.add('open'); });
      updateOpenCount();
      updateProgress();
    });

    freshCol.addEventListener('click', function () {
      document.querySelectorAll('.qa-item').forEach(function (el) { el.classList.remove('open'); });
      updateOpenCount();
      updateProgress();
    });
  }

  /* ── Stats & progress bar ────────────────────────── */
  function updateOpenCount() {
    document.getElementById('openQ').textContent = document.querySelectorAll('.qa-item.open').length;
  }

  function updateReadCount() {
    var el = document.getElementById('readQ');
    if (el) {
      el.textContent = document.querySelectorAll('.qa-item.read').length;
    }
  }

  function updateProgress() {
    var all  = document.querySelectorAll('.qa-item').length;
    var read = document.querySelectorAll('.qa-item.read').length;
    document.getElementById('prog').style.width = (all ? Math.round((read / all) * 100) : 0) + '%';
  }

}());
