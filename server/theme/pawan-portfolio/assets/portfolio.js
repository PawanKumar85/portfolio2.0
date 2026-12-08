class Component extends DCLogic {
  constructor(props) {
    super(props);
    this._up = 0;
    this._tick = 0;
    this._utc = '--:--:--';
    this.state = { hero: -1, proj: 0, flowing: true, lab: 2, trace: -1, tech: 'FAISS', menu: false, cmd: '', lines: null };
  }

  D() {
    if (this._d) return this._d;
    var A = '#F2B544';
    this._d = {
      nav: [
        { num: '01', label: 'SYSTEMS', href: '#systems' },
        { num: '02', label: 'PROJECTS', href: '#projects' },
        { num: '03', label: 'ARCHITECTURE', href: '#lab' },
        { num: '04', label: 'SKILLS', href: '#skills' },
        { num: '05', label: 'EXPERIENCE', href: '#experience' },
        { num: '06', label: 'RESEARCH', href: '#research' },
        { num: '07', label: 'ABOUT', href: '#about' },
        { num: '08', label: 'CONTACT', href: '#contact' }
      ],
      work: [
        {
          id: 'PRJ-01', kind: 'PLATFORM', status: 'LIVE', title: 'Tarangix / OTTLive', featured: true, url: 'https://tarangix.com', urlLabel: 'TARANGIX.COM',
          desc: 'Self-hosted live streaming platform: a WordPress marketing site, a React customer dashboard and a Node.js / Express / MongoDB API.',
          points: ['Free-trial signup with separate email and phone OTP verification on rate-limited endpoints', 'Real-time Socket.IO server with JWT-gated rooms for live log monitoring', 'Full backup import from ZIP or JSON archives', 'Performance and SEO: WebP assets, caching, sitemaps, redirects'],
          stack: ['Node.js', 'Express', 'MongoDB', 'React', 'WordPress', 'Socket.IO', 'nginx']
        },
        {
          id: 'PRJ-02', kind: 'DASHBOARD', status: 'BUILT', title: 'TV Network Analytics Dashboard',
          desc: 'Multi-channel TV network analytics with trend forecasting.',
          points: ['Per-channel visualisations with Chart.js', 'Linear regression forecasting'],
          stack: ['JavaScript', 'Chart.js']
        },
        {
          id: 'PRJ-03', kind: 'DEVELOPER TOOL', status: 'BUILT', title: 'Frontend Engineering MCP Server',
          desc: 'An MCP server that gives AI assistants frontend engineering knowledge.',
          points: ['TypeScript, stdio transport', 'Serves skill documents: responsive design, architecture, libraries, performance, SEO'],
          stack: ['TypeScript', 'MCP']
        },
        {
          id: 'PRJ-04', kind: 'AI / RETRIEVAL', status: 'IN PROGRESS', title: 'Timestamped Video Search with RAG',
          desc: 'Search inside videos by meaning and land on the moment it was said. Architecture: SYS.004.',
          points: ['Whisper transcription with timestamps', 'Embeddings and vector search over transcript chunks'],
          stack: ['Python', 'Whisper', 'Embeddings', 'Vector search']
        },
        {
          id: 'PRJ-05', kind: 'CLIENT WORK', status: 'ONGOING', title: 'Client Websites',
          desc: 'WordPress sites for outside clients, including technical SEO.',
          points: ['WordPress builds and customisation', 'Technical SEO'],
          stack: ['WordPress', 'SEO']
        }
      ],
      skills: [
        { k: 'Backend Engineering', items: ['REST APIs and service design', 'Authentication, OTP verification, rate limiting', 'Real-time systems with Socket.IO'], ev: ['PRJ-01'] },
        { k: 'Frontend Engineering', items: ['React component architecture', 'Responsive, performance-minded UI', 'Data visualisation'], ev: ['PRJ-01', 'PRJ-02', 'PRJ-03'] },
        { k: 'AI / LLM Systems', items: ['Retrieval-augmented generation', 'Model routing and evaluation', 'Embeddings and semantic search'], ev: ['SYS.003', 'SYS.004', 'SYS.005', 'PRJ-04'] },
        { k: 'Streaming Systems', items: ['HLS delivery and stream health', 'SCTE-104 / SCTE-35 ad signalling', 'Encoder and pipeline diagnostics'], ev: ['SYS.001', 'SYS.002'] },
        { k: 'Infrastructure & DevOps', items: ['nginx and Linux servers', 'Docker and Kubernetes', 'TLS, caching, deployment'], ev: ['PRJ-01'] },
        { k: 'Observability', items: ['Health beyond uptime', 'Failure correlation across layers', 'Live log monitoring'], ev: ['SYS.001', 'PRJ-01'] },
        { k: 'Data', items: ['MongoDB document modelling', 'Graph databases (Neo4j)', 'Vector indexes and caching'], ev: ['PRJ-01', 'SYS.005'] },
        { k: 'Web Platform & SEO', items: ['WordPress customisation', 'Technical SEO and sitemaps', 'Page speed optimisation'], ev: ['PRJ-01', 'PRJ-05'] }
      ],
      experience: [
        {
          id: 'EXP-01', role: 'Lead Developer', org: 'TARANGIX / OTTLIVE', dates: '[START DATE] — PRESENT',
          desc: 'Primary developer of a self-hosted, WordPress-based live streaming platform, across backend, frontend, WordPress and infrastructure.',
          points: ['Node.js / Express / MongoDB services and APIs', 'React customer dashboard and landing experience', 'Email and phone OTP verification for free-trial registration', 'Socket.IO real-time server for live log monitoring', 'nginx on Ubuntu; site performance and SEO'],
          stack: ['Node.js', 'Express', 'MongoDB', 'React', 'WordPress', 'nginx', 'Ubuntu']
        },
        {
          id: 'EXP-02', role: 'Full-Stack Developer', org: 'INDEPENDENT CLIENT PROJECTS', dates: '[START DATE] — [END DATE]',
          desc: 'Web projects for outside clients, alongside the Tarangix / OTTLive work.',
          points: ['WordPress builds and technical SEO'],
          stack: ['WordPress', 'SEO']
        }
      ],
      education: [
        { id: 'EDU-01', kind: 'DEGREE', fields: [['DEGREE', '[ DEGREE / PROGRAMME ]'], ['INSTITUTION', '[ INSTITUTION ]'], ['YEARS', '[ START ] — [ END ]'], ['FOCUS', '[ MAJOR / COURSEWORK ]']] },
        { id: 'EDU-02', kind: 'CERTIFICATIONS', fields: [['NAME', '[ CERTIFICATION / COURSE ]'], ['ISSUER', '[ ISSUER ]'], ['YEAR', '[ YEAR ]']] }
      ],
      status: [
        { k: 'AI ENGINE', id: 'AI-00' },
        { k: 'STREAM ENGINE', id: 'STREAM-01' },
        { k: 'OBSERVABILITY', id: 'OBS-01' },
        { k: 'VECTOR SEARCH', id: 'VECTOR-02' },
        { k: 'LLM ROUTER', id: 'LLM-ROUTER' }
      ],
      core: { k: 'ENGINE', id: 'ARCH-CORE', role: 'Coordinates models, retrieval, media pipelines and telemetry as one system.', tech: 'Select a node to inspect its layer.' },
      hero: [
        { k: 'LLM', id: 'LLM-01', x: 50, y: 12, role: 'Generation and reasoning layer.', tech: 'Qwen, SmolLM, Transformers' },
        { k: 'RAG', id: 'RAG-01', x: 76.87, y: 23.13, role: 'Grounds answers in retrieved context.', tech: 'Chunking, embeddings, retrieval' },
        { k: 'VOICE', id: 'VOICE-01', x: 88, y: 50, role: 'Speech in, speech-aware pipelines out.', tech: 'Whisper, VAD' },
        { k: 'STREAM', id: 'STREAM-01', x: 76.87, y: 76.87, role: 'Live media delivery and ad signalling.', tech: 'HLS, SCTE-104 / SCTE-35, FFmpeg' },
        { k: 'OBSERVABILITY', id: 'OBS-01', x: 50, y: 88, role: 'Explains failures across layers.', tech: 'Health probes, freshness, correlation' },
        { k: 'VECTOR DB', id: 'VECTOR-02', x: 23.13, y: 76.87, role: 'Semantic similarity retrieval.', tech: 'FAISS, ChromaDB' },
        { k: 'GRAPH DB', id: 'GRAPH-03', x: 12, y: 50, role: 'Relationships and multi-hop context.', tech: 'Neo4j' },
        { k: 'KUBERNETES', id: 'K8S-01', x: 23.13, y: 23.13, role: 'Runs and scales the workloads.', tech: 'Docker, Kubernetes, nginx, Linux' }
      ],
      principles: [
        { id: 'P.01 / OBS-01', note: 'Uptime checks the process. Health checks the output.', text: 'Availability is not the same as health.' },
        { id: 'P.02 / STREAM-ENGINE', note: 'A stale playlist still returns 200.', text: 'HTTP 200 does not mean a stream is healthy.' },
        { id: 'P.03 / QOE', note: 'Measure what people feel, not only what servers report.', text: 'Latency is a signal. User experience is the metric.' },
        { id: 'P.04 / LLM-ROUTER', note: 'Route, measure, adjust. Repeat.', text: 'Models should be routed, evaluated, and continuously improved.' },
        { id: 'P.05 / OBS-02', note: 'Correlation over alert volume.', text: 'Observability should explain failures, not merely report them.' }
      ],
      projects: [
        {
          id: 'SYS.001', code: 'STREAM-ENGINE', title: 'Stream Monitoring Platform', domain: 'STREAMING / OBSERVABILITY',
          desc: 'Real-time monitoring and diagnosis of HLS streaming pipelines.',
          rows: [['INGEST'], ['ENCODER'], ['TRANSCODER'], ['ORIGIN'], ['HLS'], ['PLAYER']],
          thesis: [{ t: 'Server UP ', c: '#E7EAEE' }, { t: '≠', c: A }, { t: ' Stream Healthy', c: '#E7EAEE' }],
          thesisNote: 'An origin can answer every request while the media sequence has stopped advancing. Health is measured at every layer and correlated to find which one failed first.',
          sideTitle: 'MONITORING DIMENSIONS',
          side: [
            { k: 'NETWORK', v: 'Reachability, DNS, TCP and TLS' },
            { k: 'HTTP', v: 'Status codes, response time, error rates' },
            { k: 'PLAYLIST', v: 'Media sequence advancing, target duration' },
            { k: 'SEGMENT AGE', v: 'Time since the newest segment was published' },
            { k: 'FRESHNESS', v: 'Live edge compared with wall clock' },
            { k: 'ENCODER HEALTH', v: 'Input signal and output cadence' },
            { k: 'FAILURE CORRELATION', v: 'Which layer failed first, and what followed' }
          ]
        },
        {
          id: 'SYS.002', code: 'SCTE-104/35', title: 'SCTE Marker Engine', domain: 'BROADCAST / AD SIGNALLING',
          desc: 'Ad-marker detection, validation, lifecycle, timing, and SCTE-104 to SCTE-35 transformation.',
          rows: [['SDI / VANC'], ['SCTE-104 DETECTOR'], ['PARSER'], ['VALIDATOR'], ['STATE MACHINE'], ['TIMING'], ['SCTE-35 MAPPER'], ['ENCODER']],
          thesis: [{ t: 'SCTE-104 in. ', c: '#E7EAEE' }, { t: 'SCTE-35 out.', c: 'var(--acc)' }],
          thesisNote: 'Every splice event is detected, validated, tracked through its lifecycle and timed before it reaches the encoder.',
          sideTitle: 'RESPONSIBILITIES',
          side: [
            { k: 'DETECTION', v: 'SCTE-104 messages carried in VANC' },
            { k: 'VALIDATION', v: 'Message structure and field ranges' },
            { k: 'LIFECYCLE', v: 'A state machine per splice event' },
            { k: 'TIMING', v: 'Pre-roll and splice time alignment' },
            { k: 'TRANSFORMATION', v: 'SCTE-104 operations mapped to SCTE-35 cues' }
          ]
        },
        {
          id: 'SYS.003', code: 'LLM-ROUTER', title: 'LLM Router', domain: 'AI SYSTEMS / INFERENCE',
          desc: 'Routes each request to the model that fits it, then scores the outcome and feeds that back into routing.',
          rows: [['USER REQUEST'], ['INTENT'], ['COMPLEXITY'], ['CONTEXT'], ['MODEL ROUTER'], ['SMALL MODEL', 'FAST MODEL', 'LARGE MODEL'], ['RESPONSE'], ['QoE / EVALUATION'], ['FEEDBACK']],
          thesis: [{ t: 'Not every request needs ', c: '#E7EAEE' }, { t: 'the largest model.', c: 'var(--acc)' }],
          thesisNote: 'Route by intent and complexity; let measured quality decide whether the route was right.',
          sideTitle: 'ROUTING SIGNALS',
          side: [
            { k: 'INTENT', v: 'What the request is for' },
            { k: 'COMPLEXITY', v: 'How much reasoning it needs' },
            { k: 'CONTEXT', v: 'Length and retrieval requirements' },
            { k: 'ROUTE', v: 'Smallest model expected to meet quality' },
            { k: 'EVALUATE', v: 'QoE score per response' },
            { k: 'FEEDBACK', v: 'Scores adjust future routing' }
          ]
        },
        {
          id: 'SYS.004', code: 'VIDEO-INTEL', title: 'Video Intelligence / Semantic Search', domain: 'MULTIMODAL / RETRIEVAL',
          desc: 'Turns video into searchable, timestamp-aware knowledge.',
          rows: [['VIDEO'], ['AUDIO EXTRACTION'], ['WHISPER'], ['VAD'], ['TRANSCRIPT'], ['CHUNKING'], ['EMBEDDINGS'], ['VECTOR SEARCH'], ['SEMANTIC ANSWERS']],
          thesis: [{ t: 'Search what was said. ', c: '#E7EAEE' }, { t: 'Land on when it was said.', c: 'var(--acc)' }],
          thesisNote: 'Chunks keep their source timestamps, so every answer links back to a moment in the video.',
          sideTitle: 'PIPELINE NOTES',
          side: [
            { k: 'WHISPER', v: 'Speech to text with timestamps' },
            { k: 'VAD', v: 'Separates speech from silence' },
            { k: 'CHUNKING', v: 'Time-aligned transcript windows' },
            { k: 'EMBEDDINGS', v: 'Sentence-level vectors' },
            { k: 'VECTOR SEARCH', v: 'Nearest chunks resolved to timestamps' }
          ],
          results: [
            { ts: '[00:14:32]', text: 'segment age is the first signal to check when a stream looks up but plays stale' },
            { ts: '[00:21:05]', text: 'comparing the live edge against wall clock time' },
            { ts: '[00:37:48]', text: 'why a 200 response on the playlist is not enough' }
          ]
        },
        {
          id: 'SYS.005', code: 'GRAPH-VECTOR', title: 'Graph + Vector Intelligence', domain: 'GRAPHRAG / RETRIEVAL',
          desc: 'A GraphRAG-style architecture that combines relationship traversal with semantic similarity before generation.',
          rows: [['GRAPH INDEX', 'VECTOR INDEX'], ['RELATIONSHIPS', 'SIMILARITY'], ['CONTEXT ENGINE'], ['LLM']],
          thesis: [{ t: 'Similarity finds what is near. ', c: '#E7EAEE' }, { t: 'Graphs explain how it connects.', c: 'var(--acc)' }],
          thesisNote: 'Vector search retrieves relevant passages; the graph adds the entities and relationships between them.',
          sideTitle: 'COMPONENTS',
          side: [
            { k: 'GRAPH INDEX', v: 'Entities and relationships' },
            { k: 'VECTOR INDEX', v: 'Embedded passages' },
            { k: 'CONTEXT ENGINE', v: 'Merges traversal and similarity results' },
            { k: 'LLM', v: 'Answers grounded in both' },
            { k: 'PATTERN', v: 'GraphRAG-style retrieval' }
          ]
        }
      ],
      lab: [
        { key: 'user', k: 'USER', full: 'USER', id: 'EDGE-00', step: 0, role: 'Request origin', tech: 'Web and voice clients', used: 'Questions, voice input, playback sessions' },
        { key: 'api', k: 'API', full: 'API GATEWAY', id: 'API-01', step: 1, role: 'Contract and admission', tech: 'Service layer behind nginx', used: 'Authentication, validation, rate limiting' },
        { key: 'router', k: 'ROUTER', full: 'LLM ROUTER', id: 'LLM-ROUTER', step: 2, role: 'Model and retrieval routing', tech: 'Python, intent and complexity classifiers', used: 'Choosing the cheapest path that meets quality' },
        { key: 'llm', k: 'LLM', full: 'LANGUAGE MODEL', id: 'LLM-01', step: 3, role: 'Generation', tech: 'Qwen / SmolLM, Transformers', used: 'Answer synthesis' },
        { key: 'vec', k: 'VECTOR DB', full: 'VECTOR DATABASE', id: 'VECTOR-02', step: 3, role: 'Semantic retrieval', tech: 'FAISS / ChromaDB', used: 'Embedding similarity search' },
        { key: 'graph', k: 'GRAPH DB', full: 'GRAPH DATABASE', id: 'GRAPH-03', step: 3, role: 'Relational retrieval', tech: 'Neo4j', used: 'Entity relationships and multi-hop context' },
        { key: 'cache', k: 'CACHE', full: 'CACHE', id: 'CACHE-04', step: 3, role: 'Response and embedding cache', tech: 'Redis', used: 'Skipping repeated work on hot queries' },
        { key: 'obs', k: 'OBSERVABILITY', full: 'OBSERVABILITY', id: 'OBS-01', step: 4, role: 'Telemetry and correlation', tech: 'Logs, metrics, traces', used: 'Explaining failures, not just flagging them' },
        { key: 'qoe', k: 'QoE ENGINE', full: 'QoE ENGINE', id: 'QOE-05', step: 5, role: 'Experience scoring', tech: 'Evaluation pipelines', used: 'Feeding satisfaction signals back to the router' }
      ],
      labRows: [[0], [1], [2], [3, 4, 5, 6], [7], [8]],
      labProto: ['HTTPS', 'route()', 'fan-out', 'spans', 'scores'],
      trace: [
        'USER     POST /query  "why did channel 4 drop?"',
        'API      auth ok · schema ok · rate-limit ok',
        'ROUTER   intent=diagnostic complexity=medium → fan-out',
        'CACHE miss · VECTOR top-k · GRAPH 2-hop · LLM model=fast',
        'OBS      span tree closed · child spans attached',
        'QoE      score recorded → feedback to router'
      ],
      stack: [
        { name: 'LANGUAGES', id: 'STK-01', items: [['Python'], ['JavaScript'], ['C++'], ['SQL']] },
        { name: 'AI / ML', id: 'STK-02', items: [['PyTorch', 3, 4], ['Transformers', 3, 5], ['Hugging Face', 3], ['Sentence Transformers', 4, 5], ['LoRA / PEFT'], ['Whisper', 4]] },
        { name: 'LLM', id: 'STK-03', items: [['Qwen', 3], ['SmolLM', 3], ['LLM Routing', 3], ['RAG', 4, 5], ['Agents']] },
        { name: 'DATA', id: 'STK-04', items: [['MongoDB'], ['Neo4j', 5], ['FAISS', 4, 5], ['ChromaDB', 4, 5], ['Redis']] },
        { name: 'INFRASTRUCTURE', id: 'STK-05', items: [['Docker'], ['Kubernetes'], ['nginx'], ['Linux']] },
        { name: 'STREAMING', id: 'STK-06', items: [['HLS', 1], ['SCTE-104', 2], ['SCTE-35', 2], ['VANC', 2], ['FFmpeg', 1, 4]] }
      ],
      timeline: [
        ['SOFTWARE ENGINEERING', 'Foundations: code, data structures, tooling'],
        ['BACKEND SYSTEMS', 'APIs, services, data models'],
        ['INFRASTRUCTURE', 'Containers, orchestration, Linux, nginx'],
        ['STREAMING', 'HLS delivery, encoders, broadcast signalling'],
        ['OBSERVABILITY', 'Health beyond uptime; failure correlation'],
        ['DEEP LEARNING', 'PyTorch, Transformers, fine-tuning'],
        ['LLMs', 'Local and hosted language models'],
        ['RAG', 'Retrieval, embeddings, vector and graph indexes'],
        ['AI ROUTING', 'Routing requests across models by need'],
        ['VOICE AI', 'Speech pipelines and voice assistants']
      ],
      research: [
        ['LLM Routing', 'When is a small model enough?'],
        ['Model Evaluation', 'Measuring quality beyond benchmarks.'],
        ['AI QoE / User Satisfaction', 'Can satisfaction become a routing signal?'],
        ['Voice Assistants', 'Latency budgets for spoken interaction.'],
        ['Local LLMs', 'What runs well on commodity hardware.'],
        ['GraphRAG', 'Multi-hop context from relationships.'],
        ['Vector Search', 'Recall versus latency trade-offs.'],
        ['Multimodal Retrieval', 'Searching across audio, video and text.'],
        ['AI Agents', 'Reliable tool use and recovery from failure.'],
        ['Intelligent Observability', 'From alerts to explanations.']
      ],
      activity: ['REPOSITORIES', 'LANGUAGES', 'RECENT PROJECTS', 'ARCHITECTURE EXPERIMENTS', 'OPEN SOURCE CONTRIBUTIONS']
    };
    return this._d;
  }

  pad(n) { return (n < 10 ? '0' : '') + n; }

  _fmtUptime(up) {
    return this.pad(Math.floor(up / 3600)) + ':' + this.pad(Math.floor(up / 60) % 60) + ':' + this.pad(up % 60);
  }

  _syncClock() {
    var i, els;
    els = document.querySelectorAll('[data-pp="utc"]');
    for (i = 0; i < els.length; i++) els[i].textContent = this._utc;
    var upStr = this._fmtUptime(this._up);
    els = document.querySelectorAll('[data-pp="uptime"]');
    for (i = 0; i < els.length; i++) els[i].textContent = upStr;
    var flowing = this.state.flowing && this.props.motion !== false;
    if (this.state.hero === -1) {
      var lines = document.querySelectorAll('[data-pp="hero-svg"] line.ln');
      var activeLine = flowing ? (this._tick % 8) : -1;
      for (i = 0; i < lines.length; i++) lines[i].setAttribute('class', i === activeLine ? 'ln on' : 'ln');
    }
    var rows = document.querySelectorAll('[data-pp="pipe"] .pipe-row');
    var activeRow = flowing && rows.length ? (this._tick % rows.length) : -1;
    for (i = 0; i < rows.length; i++) {
      rows[i].className = 'pipe-row' + (i === activeRow ? ' hot' : (activeRow >= 0 && i < activeRow ? ' past' : ''));
    }
  }

  componentDidMount() {
    var self = this;
    var reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (reduced || this.props.motion === false) this.setState({ flowing: false });
    this._t = setInterval(function () {
      var d = new Date();
      self._utc = self.pad(d.getUTCHours()) + ':' + self.pad(d.getUTCMinutes()) + ':' + self.pad(d.getUTCSeconds());
      self._up += 1;
      if (self.state.flowing && self.props.motion !== false) self._tick += 1;
      self._syncClock();
    }, 1000);
  }

  componentWillUnmount() { clearInterval(this._t); clearInterval(this._tr); }

  initLines() {
    return [
      { t: 'p', text: '$ whoami' },
      { t: 'o', text: 'pawan' },
      { t: 'p', text: 'pawan@futuretech:~$ ./profile' },
      { t: 'o', text: 'ROLE:\n  Software Engineer\n\nFOCUS:\n  AI\n  Streaming\n  Infrastructure\n  Observability\n\nSTATUS:\n  BUILDING' },
      { t: 'm', text: "type 'help' to list commands" }
    ];
  }

  exec(raw) {
    var d = this.D();
    var c = (raw || '').trim();
    var lines = (this.state.lines || this.initLines()).slice();
    if (!c) return;
    var cmd = c.toLowerCase();
    if (cmd === 'clear') { this.setState({ lines: [], cmd: '', mood: 'sleep', say: 'screen wiped. zzz…' }); return; }
    lines.push({ t: 'p', text: 'pawan@futuretech:~$ ' + c });
    var out = null, t = 'o';
    if (cmd === 'help') out = 'help       list commands\nwhoami     who is this\nprofile    role, focus, status\nprojects   systems I build\nskills     capabilities\nexperience roles\neducation  records\nstack     technology matrix\nresearch   currently exploring\ncontact    get in touch\nclear      clear the screen';
    else if (cmd === 'whoami') out = 'pawan';
    else if (cmd === 'profile' || cmd === './profile') out = 'ROLE:\n  Software Engineer\n\nFOCUS:\n  AI\n  Streaming\n  Infrastructure\n  Observability\n\nSTATUS:\n  BUILDING';
    else if (cmd === 'projects' || cmd === 'ls') out = d.projects.map(function (p) { return p.id + '  ' + p.title; }).join('\n');
    else if (cmd === 'stack') out = d.stack.map(function (s) { return (s.name + '            ').slice(0, 16) + s.items.map(function (i) { return i[0]; }).join(', '); }).join('\n');
    else if (cmd === 'research') out = d.research.map(function (r, i) { return 'EXP-' + (i < 9 ? '0' : '') + (i + 1) + '  ' + r[0]; }).join('\n');
    else if (cmd === 'skills') out = d.skills.map(function (k) { return '· ' + k.k; }).join('\n');
    else if (cmd === 'experience') out = d.experience.map(function (x) { return x.id + '  ' + x.role + ' / ' + x.org + '\n       ' + x.dates; }).join('\n');
    else if (cmd === 'education') out = 'no records yet. add degree, institution and years.';
    else if (cmd === 'contact') {
      var p = this.props;
      out = 'email     ' + (p.email || 'pawankr.workplace@gmail.com') + '\nlinkedin  ' + (p.linkedinUrl || 'https://www.linkedin.com/in/pawankr85') + '\nphone     ' + (p.phone || '+91 83033 85440') + '\ngithub    ' + (p.githubUrl || 'https://github.com/PawanKumar85');
    }
    else { out = 'command not found: ' + c + "  (try 'help')"; t = 'e'; }
    lines.push({ t: t, text: out });
    var ok = t !== 'e';
    this.setState({ lines: lines.slice(-80), cmd: '', mood: ok ? 'happy' : 'err', say: ok ? 'ran: ' + cmd + '. nice!' : "hmm, I don't know that one. try 'help'" });
  }

  runTrace() {
    var self = this;
    clearInterval(this._tr);
    this.setState({ trace: 0 });
    if (this._reducedTrace()) { this.setState({ trace: 5 }); return; }
    this._tr = setInterval(function () {
      var n = self.state.trace + 1;
      if (n > 5) { clearInterval(self._tr); return; }
      self.setState({ trace: n });
    }, 650);
  }

  _reducedTrace() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  renderVals() {
    var self = this;
    var d = this.D();
    var s = this.state;
    var acc = this.props.accent ?? '#5CCFE6';
    var flowing = s.flowing && this.props.motion !== false;

    // hero
    var heroNodes = d.hero.map(function (n, i) {
      var on = s.hero === i;
      return {
        k: n.k, x: n.x, y: n.y,
        pressed: on ? 'true' : 'false',
        style: on ? 'border: 1px solid rgba(92,207,230,0.75); background: rgba(92,207,230,0.18); color: #F1F5F9; box-shadow: inset 0 1px 0 rgba(255,255,255,0.3), 0 0 18px rgba(92,207,230,0.18)' : 'border: 1px solid rgba(255,255,255,0.14); background: rgba(16,22,32,0.58); color: #A9B4C2; box-shadow: inset 0 1px 0 rgba(255,255,255,0.14)',
        pick: function () { if (self.state.hero !== i) self.setState({ hero: i }); }
      };
    });
    var lc = {};
    for (var i = 0; i < 8; i++) lc['lc' + i] = (s.hero === i || (s.hero === -1 && flowing && (this._tick % 8) === i)) ? 'ln on' : 'ln';
    var insp = s.hero >= 0 ? d.hero[s.hero] : d.core;

    var uptime = this._fmtUptime(this._up);

    var techCount = 0;
    d.stack.forEach(function (c) { techCount += c.items.length; });

    // projects
    var projects = d.projects.map(function (p, i) {
      var on = s.proj === i;
      return {
        id: p.id, code: p.code, title: p.title.toUpperCase(),
        pressed: on ? 'true' : 'false',
        tabStyle: on ? 'border: 1px solid rgba(92,207,230,0.7); background: linear-gradient(155deg, rgba(92,207,230,0.18), rgba(14,26,38,0.68)); color: #F1F5F9; backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), 0 12px 30px rgba(0,0,0,0.35)' : 'border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.035); color: #A9B4C2; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: inset 0 1px 0 rgba(255,255,255,0.12)',
        pick: function () { self.setState({ proj: i }); }
      };
    });
    var P = d.projects[s.proj];
    var total = 0;
    P.rows.forEach(function (r) { total += r.length; });
    var activeRow = flowing ? (this._tick % P.rows.length) : -1;
    var rows = P.rows.map(function (r, ri) {
      var hot = ri === activeRow;
      var past = activeRow >= 0 && ri < activeRow;
      return {
        wire: ri < P.rows.length - 1,
        cls: 'pipe-row' + (hot ? ' hot' : (past ? ' past' : '')),
        nodes: r.map(function (k) { return { k: k }; })
      };
    });
    var cur = {
      id: P.id, code: P.code, title: P.title, domain: P.domain, desc: P.desc,
      thesis: P.thesis.map(function (t) { return { t: t.t, style: 'color: ' + t.c }; }),
      thesisNote: P.thesisNote, sideTitle: P.sideTitle, side: P.side,
      rows: rows, stageCount: (total < 10 ? '0' : '') + total,
      hasResults: !!P.results, results: P.results || []
    };

    // lab
    var tr = s.trace;
    var labRows = d.labRows.map(function (r, ri) {
      return {
        wire: ri < d.labRows.length - 1,
        proto: d.labProto[ri] || '',
        width: r.length > 1 ? 'max-width: 640px' : 'max-width: 220px',
        nodes: r.map(function (idx) {
          var n = d.lab[idx];
          var sel = s.lab === idx;
          var hot = tr >= 0 && n.step === tr;
          var done = tr >= 0 && n.step < tr;
          var st = 'border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.035); color: #A9B4C2; border-radius: 14px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); box-shadow: inset 0 1px 0 rgba(255,255,255,0.12)';
          if (done) st = 'border: 1px solid rgba(56,211,159,0.35); background: rgba(56,211,159,0.08); color: #D5DCE6; border-radius: 14px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.16)';
          if (hot) st = 'border: 1px solid rgba(56,211,159,0.75); background: rgba(56,211,159,0.18); color: #F1F5F9; border-radius: 14px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), 0 0 0 3px rgba(56,211,159,0.14)';
          if (sel) st = 'border: 1px solid rgba(92,207,230,0.75); background: rgba(92,207,230,0.18); color: #F1F5F9; border-radius: 14px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.28)';
          return { k: n.k, id: n.id, pressed: sel ? 'true' : 'false', style: st, pick: function () { self.setState({ lab: idx }); } };
        })
      };
    });
    var traceLog = [];
    for (var j = 0; j <= tr && j < d.trace.length; j++) traceLog.push({ t: 'T+' + j, text: d.trace[j] });
    var traceRunning = tr >= 0 && tr < 5;

    // stack
    var sys = {};
    d.projects.forEach(function (p, i) { sys[i + 1] = p.id + ' ' + p.title; });
    var sel = { name: '—', cat: '—', rel: '—' };
    var stack = d.stack.map(function (c) {
      return {
        name: c.name, id: c.id, count: (c.items.length < 10 ? '0' : '') + c.items.length,
        items: c.items.map(function (it) {
          var on = s.tech === it[0];
          var rel = it.slice(1).map(function (x) { return sys[x]; });
          if (on) sel = { name: it[0], cat: c.name, rel: rel.length ? rel.join('  ·  ') : 'Used across systems; not tied to one on this page' };
          return {
            name: it[0], pressed: on ? 'true' : 'false',
            style: on ? 'background: var(--acc); color: #041016; border: 1px solid var(--acc); box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), 0 4px 14px rgba(92,207,230,0.28)' : 'background: rgba(255,255,255,0.04); color: #D5DCE6; border: 1px solid rgba(255,255,255,0.14); box-shadow: inset 0 1px 0 rgba(255,255,255,0.1)',
            pick: function () { self.setState({ tech: it[0] }); }
          };
        })
      };
    });

    var timeline = d.timeline.map(function (t, i) {
      var last = i === d.timeline.length - 1;
      return {
        id: 'T.' + (i < 9 ? '0' : '') + (i + 1), k: t[0], v: t[1], now: last,
        dot: last ? 'background: #9D8CFF; box-shadow: 0 0 0 4px rgba(157,140,255,0.18)' : 'background: #07080A; border: 1px solid #3A414C',
        color: last ? 'color: #E7EAEE' : 'color: #C9CED5'
      };
    });
    var research = d.research.map(function (r, i) { return { id: 'EXP-' + (i < 9 ? '0' : '') + (i + 1), k: r[0], q: r[1] }; });

    var lines = (s.lines || this.initLines()).map(function (l) {
      var c = l.t === 'p' ? 'color: var(--acc)' : (l.t === 'e' ? 'color: #EF5A5A' : (l.t === 'm' ? 'color: #5A626D' : 'color: #C9CED5'));
      return { text: l.text, style: c + (l.t === 'p' ? '; margin-top: 8px' : '') };
    });
    var quick = ['help', 'projects', 'skills', 'experience', 'stack', 'research', 'contact'].map(function (k) {
      return { k: k, run: function () { self.exec(k); } };
    });

    var gh = this.props.githubUrl || 'https://github.com/PawanKumar85', li = this.props.linkedinUrl || 'https://www.linkedin.com/in/pawankr85', em = this.props.email || 'pawankr.workplace@gmail.com', ph = this.props.phone || '+91 83033 85440';
    var contacts = [
      { k: 'EMAIL', v: em, href: 'mailto:' + em },
      { k: 'LINKEDIN', v: li.replace(/^https?:\/\/(www\.)?/, ''), href: li },
      { k: 'PHONE', v: ph, href: 'tel:' + ph.replace(/[^+\d]/g, '') },
      { k: 'GITHUB', v: gh ? gh.replace(/^https?:\/\//, '') : '[ add GitHub URL ]', href: gh || '#contact' }
    ].map(function (c, i) {
      return {
        k: c.k, v: c.v, href: c.href,
        cls: i === 0 ? 'btnp' : 'btns',
        style: i === 0 ? 'background: var(--acc); color: #041016; border-radius: 18px' : 'border: 1px solid rgba(255,255,255,0.14); color: #D5DCE6; border-radius: 18px'
      };
    });

    var toT = function (a) { return a.map(function (t) { return { t: t }; }); };
    var statusMap = {
      'LIVE': ['border: 1px solid rgba(56,211,159,0.45); background: rgba(56,211,159,0.1); color: #38D39F; border-radius: 999px', 'background: #38D39F'],
      'BUILT': ['border: 1px solid rgba(92,207,230,0.45); background: rgba(92,207,230,0.1); color: #5CCFE6; border-radius: 999px', 'background: #5CCFE6'],
      'IN PROGRESS': ['border: 1px solid rgba(157,140,255,0.45); background: rgba(157,140,255,0.12); color: #B4A7FF; border-radius: 999px', 'background: #9D8CFF'],
      'ONGOING': ['border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.06); color: #D5DCE6; border-radius: 999px', 'background: #A9B4C2']
    };
    var work = d.work.map(function (w) {
      var sm = statusMap[w.status];
      return {
        id: w.id, kind: w.kind, status: w.status, title: w.title, desc: w.desc,
        statusStyle: sm[0], dot: sm[1],
        span: w.featured ? 'grid-column: 1 / -1' : '',
        points: toT(w.points), stack: toT(w.stack),
        hasUrl: !!w.url, url: w.url || '#projects', urlLabel: w.urlLabel || ''
      };
    });
    var skills = d.skills.map(function (k, i) {
      return {
        id: 'SKL-0' + (i + 1), k: k.k, items: toT(k.items),
        ev: k.ev.map(function (e) {
          if (e.indexOf('SYS.') === 0) {
            var pi = parseInt(e.slice(4), 10) - 1;
            return { k: e, href: '#systems', pick: function () { self.setState({ proj: pi }); } };
          }
          return { k: e, href: '#projects', pick: function () {} };
        })
      };
    });
    var experience = d.experience.map(function (x) {
      return { id: x.id, role: x.role, org: x.org, dates: x.dates, desc: x.desc, points: toT(x.points), stack: toT(x.stack) };
    });
    var education = d.education.map(function (e) {
      return { id: e.id, kind: e.kind, fields: e.fields.map(function (f) { return { k: f[0], v: f[1] }; }) };
    });

    var grid = [];
    for (var g = 0; g < 26 * 7; g++) grid.push({ g: g });

    var out = {
      accent: acc,
      nav: d.nav,
      menuOpen: s.menu, menuExpanded: s.menu ? 'true' : 'false', menuLabel: s.menu ? 'CLOSE' : 'MENU',
      toggleMenu: function () { self.setState({ menu: !self.state.menu }); },
      closeMenu: function () { self.setState({ menu: false }); },
      utc: this._utc, uptime: uptime,
      status: d.status,
      heroNodes: heroNodes, insp: insp,
      resetHero: function () { self.setState({ hero: -1 }); },
      counters: [
        { v: '0' + d.projects.length, k: 'SYSTEMS' },
        { v: String(techCount), k: 'TECHNOLOGIES' },
        { v: '0' + d.stack.length, k: 'STACK LAYERS' },
        { v: String(d.research.length), k: 'OPEN EXPERIMENTS' }
      ],
      ghHref: gh || '#activity',
      principles: d.principles,
      projects: projects, cur: cur,
      wireCls: flowing ? 'wire on' : 'wire',
      flowPressed: flowing ? 'true' : 'false',
      flowLabel: flowing ? 'DATA FLOW: LIVE  /  PAUSE' : 'DATA FLOW: PAUSED  /  RESUME',
      flowDot: flowing ? 'background: #38D39F' : 'background: #F2B544',
      toggleFlow: function () { self.setState({ flowing: !self.state.flowing }); },
      labRows: labRows,
      labNode: d.lab[s.lab],
      runTrace: function () { self.runTrace(); },
      traceBtn: traceRunning ? '[ TRACING… ]' : (tr >= 5 ? '[ RUN AGAIN ]' : '[ RUN TRACE ]'),
      traceState: tr < 0 ? 'IDLE' : (traceRunning ? 'TRACE ' + (tr + 1) + ' / 6' : 'TRACE COMPLETE'),
      traceIdle: tr < 0, traceLog: traceLog,
      techCount: String(techCount), techSel: sel, stack: stack,
      timeline: timeline, research: research,
      activity: d.activity.map(function (k) { return { k: k }; }),
      grid: grid,
      lines: lines, cmd: s.cmd, quick: quick,
      onCmd: function (e) { self.setState({ cmd: e.target.value }); },
      onKey: function (e) { if (e.key === 'Enter') { e.preventDefault(); self.exec(self.state.cmd); } },
      clearTerm: function () { self.setState({ lines: [], mood: 'sleep', say: 'screen wiped. zzz…' }); },
      termEye: 'bot-eye' + (s.mood === 'happy' ? ' happy' : (s.mood === 'err' ? ' err' : (s.mood === 'sleep' ? ' sleep' : ''))),
      botSay: s.say || "TTY-BOT here. type 'help'!",
      contacts: contacts,
      work: work, skills: skills, experience: experience, education: education
    };

    // hire me
    var NEEDS = ['AI / LLM system', 'RAG or semantic search', 'Streaming pipeline', 'Stream monitoring', 'Backend / APIs', 'Full-stack web app', 'Infrastructure / DevOps'];
    var ENGS = ['Full-time', 'Contract', 'Freelance'];
    var picked = s.needs || {};
    var chosen = NEEDS.filter(function (k) { return picked[k]; });
    var eng = s.eng || '';
    var avail = this.props.available !== false;
    out.needs = NEEDS.map(function (k) {
      var on = !!picked[k];
      return {
        k: k, mark: on ? '■' : '□', pressed: on ? 'true' : 'false',
        style: on ? 'background: rgba(92,207,230,0.16); color: #F1F5F9; border: 1px solid rgba(92,207,230,0.7); box-shadow: inset 0 1px 0 rgba(255,255,255,0.25)' : 'background: rgba(255,255,255,0.04); color: #A9B4C2; border: 1px solid rgba(255,255,255,0.14)',
        pick: function () { var n = Object.assign({}, self.state.needs || {}); n[k] = !n[k]; self.setState({ needs: n }); }
      };
    });
    out.engs = ENGS.map(function (k) {
      var on = eng === k;
      return {
        k: k.toUpperCase(), pressed: on ? 'true' : 'false',
        style: on ? 'background: var(--acc); color: #041016; border: 1px solid var(--acc)' : 'background: transparent; color: #C9CED5; border: 1px solid #262B33',
        pick: function () { self.setState({ eng: self.state.eng === k ? '' : k }); }
      };
    });
    var subject = 'Hiring enquiry' + (eng ? ' — ' + eng : '') + (chosen.length ? ': ' + chosen.join(', ') : '');
    var body = 'Hi Pawan,\n\nI would like to talk about ' + (chosen.length ? chosen.join(', ') : '[what you need]') + '.\nEngagement: ' + (eng || '[full-time / contract / freelance]') + '\n\nAbout the project:\n[a few lines]\n\nTimeline:\n[dates]\n\nThanks,\n[your name]';
    out.briefPreview = 'TO       ' + em + '\nSUBJECT  ' + subject + '\n\n' + body;
    out.briefHref = 'mailto:' + em + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    out.emailAddr = em;
    out.liHref = li;
    out.hasResume = !!this.props.resumeUrl;
    out.resumeHref = this.props.resumeUrl || '#hire';
    var ready = chosen.length > 0 && eng;
    out.hireEye = 'bot-eye' + (ready ? ' happy' : '');
    out.hireSay = ready ? 'HIRE-BOT · brief ready. hit send!' : (chosen.length ? 'HIRE-BOT · ' + chosen.length + ' picked. now choose engagement' : 'HIRE-BOT · pick what you need');
    out.availLabel = avail ? 'OPEN TO OPPORTUNITIES' : 'NOT ACTIVELY LOOKING';
    out.availStyle = avail ? 'border: 1px solid rgba(56,211,159,0.45); background: rgba(56,211,159,0.1); color: #38D39F; border-radius: 999px' : 'border: 1px solid rgba(242,181,68,0.45); background: rgba(242,181,68,0.1); color: #F2B544; border-radius: 999px';
    out.availDot = avail ? 'background: #38D39F; box-shadow: 0 0 0 3px rgba(56,211,159,0.15)' : 'background: #F2B544';
    out.bring = [
      { id: 'B.01', k: 'Architecture first', v: 'Data paths, failure modes and trade-offs worked out before the code.' },
      { id: 'B.02', k: 'End-to-end ownership', v: 'Backend, frontend, WordPress and servers, as on the Tarangix / OTTLive platform.' },
      { id: 'B.03', k: 'Production instincts', v: 'Health measured beyond uptime; failures correlated, not just alerted on.' },
      { id: 'B.04', k: 'Measured AI', v: 'Models routed by need and evaluated on outcomes, not picked by size.' }
    ];
    out.roles = ['AI Systems Engineer', 'Backend / Platform Engineer', 'Streaming Infrastructure Engineer', 'Full-Stack Engineer (React + Node.js)', 'LLM / RAG Engineer'].map(function (t) { return { t: t }; });
    for (var key in lc) out[key] = lc[key];
    return out;
  }
}

mountDC({ template: 'dc-tpl', mount: 'app', Component: Component, props: {"accent": "#5CCFE6", "motion": true, "githubUrl": "https://github.com/PawanKumar85", "linkedinUrl": "https://www.linkedin.com/in/pawankr85", "email": "pawankr.workplace@gmail.com", "phone": "+91 83033 85440", "resumeUrl": "", "available": true} });
