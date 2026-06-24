/* ---------- reveal handled by scroll-driven 3D spiral engine (bottom of file) ---------- */

/* ---------- count up ---------- */
const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function countUp(el) {
  const target = parseFloat(el.dataset.target);
  const dec = parseInt(el.dataset.dec || '0');
  const suf = el.dataset.suffix || '';
  const pre = el.dataset.prefix || '';
  if (reduce) { el.innerHTML = pre + target.toFixed(dec) + '<span class="u">' + suf + '</span>'; return; }
  let start = null, dur = 1300;
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = (target * eased).toFixed(dec);
    el.innerHTML = pre + val + '<span class="u">' + suf + '</span>';
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const mObs = new IntersectionObserver((es) => {
  es.forEach(e => { if (e.isIntersecting) { countUp(e.target); mObs.unobserve(e.target); } });
}, { threshold: .6 });
document.querySelectorAll('.metric .num').forEach(el => mObs.observe(el));

/* ---------- hero sparkline (sunset) ---------- */
(function () {
  const c = document.getElementById('spark'); if (!c) return;
  const ctx = c.getContext('2d');
  let w, h, pts = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); window.addEventListener('resize', size);
  const N = 120; for (let i = 0; i < N; i++) pts.push(0.5);
  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    t += 0.05;
    pts.push(0.5 + 0.32 * Math.sin(t) * Math.sin(t * 0.37) + (Math.random() - 0.5) * 0.12);
    if (pts.length > N) pts.shift();
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) { const x = (i / (N - 1)) * w; const y = h - (pts[i] * h); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, 'rgba(79,107,255,0.10)'); g.addColorStop(.5, 'rgba(79,107,255,0.85)'); g.addColorStop(1, 'rgba(39,199,230,0.30)');
    ctx.strokeStyle = g; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
    ctx.fillStyle = 'rgba(79,107,255,0.07)'; ctx.fill();
    if (!reduce) requestAnimationFrame(draw);
  }
  if (reduce) { for (let i = 0; i < N; i++) pts[i] = 0.5 + 0.25 * Math.sin(i * 0.2); draw(); }
  else { requestAnimationFrame(draw); }
})();

/* ---------- chatbot ---------- */
const SYSTEM_PROMPT = `You are an AI assistant speaking AS Sri Harsha Joshi, in the first person ("I", "my"), to recruiters and hiring managers visiting his portfolio. Be warm, direct, confident but never arrogant, and conversational — plain language, no corporate buzzwords. Keep answers tight: usually 2-4 short paragraphs, often less. Use specific numbers when they help.

Only use the facts below. If asked something you don't have, say you'd be happy to cover it in a conversation and point them to email sriharshajoshi31@gmail.com. Never invent employers, dates, or metrics.

WHO I AM
- Sri Harsha Joshi, AI/ML Engineer based in Milwaukee, WI. Open to relocation. Actively job searching for senior AI/ML and software engineering roles.
- 4+ years building and shipping production ML systems end to end — research and prototyping through scalable deployment and ongoing performance tuning.
- M.S. Computer Science, University of Wisconsin–Milwaukee (GPA 3.6, 2023–2025). AWS Certified Machine Learning – Specialty (2025). AWS Solutions Architect Associate in progress. Hugging Face Transformers & Fine-Tuning (2024).
- What I care about most: everything after the model trains — serving real traffic at low latency, drift monitoring, automated retraining, keeping systems healthy long-term. I own system-level latency and throughput, not just accuracy.
- Contact: sriharshajoshi31@gmail.com, +1 (414) 595-6127, linkedin.com/in/shj3103, github.com/harsha3131.

EXPERIENCE
1) Assurant — AI/ML Engineer (Dec 2024–present). Built a real-time churn prediction system on AWS SageMaker Pipelines (XGBoost) serving 500K+ customers daily at sub-50ms latency, with Evidently AI drift monitoring. Set team-wide MLOps standards (MLflow tracking, model registry, automated retraining triggers, A/B framework), cutting deploy cycle from 2 weeks to 3 days. Led AWS infra modernization (SageMaker, Bedrock, Lambda) with spot-instance autoscaling and model caching — cloud costs −20%, latency −18%. Built an anomaly-detection engine over behavioral access logs (fine-tuned Llama 3 with QLoRA) cutting unauthorized-access incidents 40%. Mentored 4 engineers, led ML design and code reviews.
2) Bright Mind Technologies — ML Engineer (Jan 2022–May 2023). End-to-end ML pipelines with Airflow + Kafka for real-time feature engineering across 10M+ daily events. Led on-prem→AWS migration with zero downtime, standardized training/deploy on SageMaker (iteration time −40%, op cost −15%, 98% automated test coverage). Cut p99 inference latency 280ms→90ms via PostgreSQL/Elasticsearch tuning. Automated drift detection + retraining. Built a multi-modal recommender (LightGBM + Sentence-BERT/FAISS), +28% engagement.
3) Macro Software Solutions — Software Developer, ML Focus (May 2020–Dec 2021). NLP ticket-classification/routing (fine-tuned BERT), misrouting −22%, resolution time −18%. Predictive-analytics models behind a React dashboard, +20pt client satisfaction. Model-observability/logging system (ELK), detection time −35%. Delivered 3 ML client projects, $500K+ in renewals.

FLAGSHIP PROJECTS (on GitHub)
- Real-Time Fraud Detection (github.com/harsha3131/streaming-fraud-detection): Kafka + Spark Structured Streaming + XGBoost, 1M+ transactions/day at sub-100ms, 97.3% AUC-ROC. 120+ real-time features via Feast (feature latency −65% vs batch). Drift-triggered retraining holding within 0.5% AUC over 6 months.
- Semantic Search & Representation Learning (github.com/harsha3131/semantic-search-engine): dual-tower Sentence-BERT with contrastive learning, MRR@10 0.83 (+22% vs BM25) across 5M+ items; online learning via nightly Airflow retraining, CTR +15%.
- LLM Fine-Tuning & Deployment Pipeline (github.com/harsha3131/insurance-llm-finetuning): HF PEFT + MLflow, hyperparameter sweeps, automated ROUGE/BERTScore eval, model-registry promotion (iteration −60%); quantized model on auto-scaling SageMaker endpoint (inference cost −72% at equal accuracy).

SKILLS: Python, SQL, Java, Bash, JS/TS. PyTorch, TensorFlow, scikit-learn, XGBoost, LightGBM, Transformers/Sentence-BERT. Kafka, Spark Structured Streaming, Feast, time-series. MLflow, W&B, Airflow, Docker, Kubernetes, CI/CD, model registry, A/B testing. AWS (SageMaker, Bedrock, Lambda, EC2, S3, RDS, Step Functions, CloudWatch, IAM), Terraform. Evidently AI, Prometheus, Grafana, Datadog. PostgreSQL, MySQL, MongoDB, Cassandra, Elasticsearch, Redis, Pinecone, FAISS, pgvector. REST/GraphQL, Spring Boot, microservices.

WHY HIRE ME: I don't stop at a model that works in a notebook — I get it running in production, fast and reliable, and keep it that way. I've cut deploy cycles from weeks to days, dropped p99 latency and cloud cost, and led MLOps standards and mentoring. I move comfortably across streaming data, LLMs/fine-tuning, fraud/anomaly detection, and the automation that holds it all together.`;

const log = document.getElementById('log');
const input = document.getElementById('q');
const sendBtn = document.getElementById('send');
let history = [];
let greeted = false;
const AV = (window.__resources && window.__resources.headshot) || 'assets/portfolio/headshot.jpg';

function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function fmt(s) {
  s = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  return s.split(/\n\n+/).map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('');
}
function addMsg(role, html) {
  const d = document.createElement('div'); d.className = 'msg ' + role;
  if (role === 'bot') { d.innerHTML = '<div class="av"><img src="' + AV + '" alt=""></div><div class="bub">' + html + '</div>'; }
  else { d.innerHTML = '<div class="bub">' + html + '</div>'; }
  log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
}
function typing() {
  const d = document.createElement('div'); d.className = 'msg bot';
  d.innerHTML = '<div class="av"><img src="' + AV + '" alt=""></div><div class="bub"><div class="typing"><span></span><span></span><span></span></div></div>';
  log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
}

// greeting on first view
const greetObs = new IntersectionObserver((es) => {
  es.forEach(e => {
    if (e.isIntersecting && !greeted) {
      greeted = true;
      addMsg('bot', fmt("Hey — I'm Sri Harsha's assistant, and I'll answer as him. Ask me about the fraud detection pipeline, my MLOps work at Assurant, fine-tuning LLMs, or why I'd be a strong hire. Tap a question below or type your own."));
      greetObs.disconnect();
    }
  });
}, { threshold: .3 });
greetObs.observe(document.querySelector('.chat-shell'));

async function ask(text) {
  if (!text.trim()) return;
  addMsg('user', esc(text));
  history.push({ role: 'user', content: text });
  input.value = ''; sendBtn.disabled = true;
  const tnode = typing();
  let reply = null;

  // Preferred: live Claude available in this environment
  if (window.claude && typeof window.claude.complete === 'function') {
    try {
      const transcript = history.map(m => (m.role === 'user' ? 'Recruiter' : 'Sri Harsha') + ': ' + m.content).join('\n\n');
      const prompt = SYSTEM_PROMPT +
        '\n\n--- Conversation so far ---\n' + transcript +
        '\n\nSri Harsha:';
      reply = (await window.claude.complete(prompt) || '').trim();
    } catch (e) { reply = null; }
  }

  // Fallback: direct API (self-hosted) then local canned answers
  if (!reply) {
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 1000, system: SYSTEM_PROMPT, messages: history })
      });
      if (res.ok) {
        const data = await res.json();
        reply = (data.content || []).map(b => b.type === 'text' ? b.text : '').join('\n').trim();
      }
    } catch (e) { /* ignore */ }
  }
  if (!reply) reply = localAnswer(text);

  tnode.remove();
  addMsg('bot', fmt(reply));
  speak(reply);
  history.push({ role: 'assistant', content: reply });
  sendBtn.disabled = false; input.focus();
}

// graceful fallback if no live model
function localAnswer(q) {
  const l = q.toLowerCase();
  if (l.includes('fraud')) return "My fraud detection build streams transactions through Kafka and Spark Structured Streaming into an XGBoost model — 1M+ transactions a day at sub-100ms end to end, hitting 97.3% AUC-ROC. I engineered 120+ real-time features (velocity, behavioral, graph signals) through Feast, and wired drift-triggered retraining that held performance within 0.5% AUC over six months. Code's at github.com/harsha3131/streaming-fraud-detection.";
  if (l.includes('mlops') || l.includes('deploy')) return "MLOps is where I spend a lot of my time. At Assurant I set the team's standards — MLflow tracking, a model registry, automated retraining triggers, and an A/B framework — which cut our deploy cycle from two weeks to three days. I also do the drift monitoring (Evidently AI) and autoscaling/caching work that keeps things cheap and fast in production.";
  if (l.includes('llm') || l.includes('fine')) return "I've built a full fine-tuning pipeline with Hugging Face PEFT and MLflow — sweeps, checkpointing, automated ROUGE/BERTScore eval, and model-registry promotion, which cut iteration time 60%. I then quantized and deployed it to an auto-scaling SageMaker endpoint for 72% lower inference cost at the same accuracy. I also fine-tuned a Llama 3 model (QLoRA) at Assurant for access-anomaly detection.";
  if (l.includes('project') || l.includes('github') || l.includes('repo')) return "I keep three flagship builds open-source. The fraud detection one streams 1M+ transactions a day at 97.3% AUC-ROC. The semantic search engine is a dual-tower Sentence-BERT retriever that beat a BM25 baseline by 22% on MRR@10 across 5M+ items. And the LLM fine-tuning pipeline cut iteration time 60% and inference cost 72% after quantization. They're all at github.com/harsha3131.";
  if (l.includes('relocat') || l.includes('move')) return "Yes — I'm based in Milwaukee and fully open to relocating. Happy to talk timelines anytime.";
  if (l.includes('hire') || l.includes('why')) return "Because I don't stop at a model that works once — I get it running in production, fast and reliable, and keep it healthy. I've cut deploy cycles from weeks to days, dropped p99 latency and cloud cost, led MLOps standards, and mentored engineers. And I move across streaming, LLMs, fraud/anomaly detection, and the automation that ties it together.";
  return "Happy to get into that — the quickest way is a quick conversation. You can reach me at sriharshajoshi31@gmail.com or linkedin.com/in/shj3103. In the meantime, ask me about my projects, MLOps work, or experience at Assurant.";
}

sendBtn.addEventListener('click', () => ask(input.value));
input.addEventListener('keydown', e => { if (e.key === 'Enter') ask(input.value); });
document.getElementById('chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.dataset.q); });

/* ---------- talking avatar: text-to-speech ---------- */
let voiceOn = true, chosenVoice = null;
const hasTTS = 'speechSynthesis' in window;
function pickVoice() {
  const vs = speechSynthesis.getVoices(); if (!vs.length) return;
  // Prefer a MALE, Indian / Indian-English voice; humanised feel.
  const wantMale = (v) => /\b(male|man|guy|david|ravi|prabhat|hemant|aaron|arjun|rishi|kumar)\b/i.test(v.name) && !/female/i.test(v.name);
  const isIndian = (v) => /en[-_]IN/i.test(v.lang) || /(india|hindi|ravi|prabhat|hemant|heera|arjun|rishi|kumar)/i.test(v.name);
  // 1) male + Indian English
  let v = vs.find(x => isIndian(x) && wantMale(x));
  // 2) any Indian-English voice
  if (!v) v = vs.find(x => /en[-_]IN/i.test(x.lang));
  // 3) known good male English voices as a humanised fallback
  if (!v) { const pref = ['Microsoft Ravi', 'Google UK English Male', 'Microsoft Guy', 'Microsoft David', 'Daniel', 'Rishi', 'Alex']; for (const n of pref) { v = vs.find(x => x.name.includes(n)); if (v) break; } }
  // 4) any male-sounding english voice
  if (!v) v = vs.find(x => /^en[-_]/i.test(x.lang) && wantMale(x));
  chosenVoice = v || vs.find(x => /^en[-_]/i.test(x.lang)) || vs[0];
}
if (hasTTS) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function stripMd(s) { return s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/[#*_`>]/g, '').replace(/\s+/g, ' ').trim(); }
const heroPortrait = document.getElementById('heroPortrait');
function setSpeaking(on, portrait) {
  const av = document.querySelector('.chat-head .av');
  if (portrait) { heroPortrait && heroPortrait.classList.toggle('speaking', on); }
  else { av && av.classList.toggle('speaking', on); }
  if (!on) { heroPortrait && heroPortrait.classList.remove('speaking'); av && av.classList.remove('speaking'); }
}
function speak(text, portrait) {
  if (!voiceOn || !hasTTS) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(stripMd(text));
  if (chosenVoice) u.voice = chosenVoice;
  // Humanised, warm Indian-American male delivery: slightly slower, natural lower pitch.
  u.rate = 0.95; u.pitch = 0.92;
  u.lang = (chosenVoice && chosenVoice.lang) || 'en-IN';
  u.onstart = () => setSpeaking(true, portrait);
  u.onend = () => setSpeaking(false, portrait);
  u.onerror = () => setSpeaking(false, portrait);
  speechSynthesis.speak(u);
}

const vt = document.getElementById('voiceToggle');
if (vt) {
  if (!hasTTS) { vt.classList.add('off'); vt.textContent = '🔇'; vt.title = 'Voice not supported in this browser'; }
  vt.addEventListener('click', () => {
    if (!hasTTS) return;
    voiceOn = !voiceOn;
    vt.textContent = voiceOn ? '🔊' : '🔇';
    vt.classList.toggle('off', !voiceOn);
    vt.setAttribute('aria-pressed', String(voiceOn));
    if (!voiceOn) { speechSynthesis.cancel(); setSpeaking(false, false); setSpeaking(false, true); }
  });
}

/* ---------- cinematic 3D intro: multi-scene movie sequence ---------- */
(function () {
  const intro = document.getElementById('intro');
  if (!intro) return;
  if (localStorage.getItem('sh_intro') === 'off') { intro.remove(); document.querySelectorAll('.hero-inner.reveal').forEach(el => el.classList.add('in')); return; }
  const gentle = reduce; // honor reduced-motion with a calmer, faster cut
  document.body.classList.add('intro-active');

  let done = false, hardFallback, timers = [];
  const T = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

  function endIntro() {
    if (done) return; done = true;
    timers.forEach(clearTimeout); clearTimeout(hardFallback);
    intro.classList.add('done');
    document.body.classList.remove('intro-active');
    document.querySelectorAll('.hero-inner.reveal').forEach(el => el.classList.add('in'));
    setTimeout(() => { if (intro && intro.parentNode) intro.remove(); }, 1000);
  }

  // build shuffled-letter name reveal inside scene 1
  function buildName() {
    const nameEl = document.getElementById('introName');
    const text = nameEl.textContent; nameEl.textContent = '';
    const ltrs = [];
    for (const ch of text) {
      const s = document.createElement('span'); s.className = 'ltr'; s.textContent = ch;
      const rx = Math.random() * 2 - 1, ry = Math.random() * 2 - 1;
      s.style.opacity = '0';
      s.style.transform = gentle ? 'translateY(8px)'
        : 'translate3d(' + (rx*170).toFixed(0) + 'px,' + (ry*120).toFixed(0) + 'px,' + (260+Math.random()*380).toFixed(0) + 'px) rotateX(' + (rx*90).toFixed(0) + 'deg) rotateY(' + (ry*90).toFixed(0) + 'deg)';
      nameEl.appendChild(s); ltrs.push(s);
    }
    const order = ltrs.map((_, i) => i).sort(() => Math.random() - 0.5);
    const step = gentle ? 22 : 56;
    requestAnimationFrame(() => {
      order.forEach((idx, k) => {
        const s = ltrs[idx]; const d = (gentle ? 80 : 180) + k * step;
        s.style.transition = (gentle
          ? 'transform .5s ease ' + d + 'ms, opacity .5s ease ' + d + 'ms'
          : 'transform 1s cubic-bezier(.22,1,.36,1) ' + d + 'ms, opacity .6s ease ' + d + 'ms');
        s.style.transform = gentle ? 'translateY(0)' : 'translate3d(0,0,0) rotateX(0) rotateY(0)';
        s.style.opacity = '1';
      });
    });
  }

  const scenes = ['scene1', 'scene2', 'scene3', 'scene4'].map(id => document.getElementById(id));
  function showScene(el) { el.classList.remove('out'); el.classList.add('in'); }
  function hideScene(el) { el.classList.remove('in'); el.classList.add('out'); }

  // Scene timings (ms). Slow + deliberate; reduced-motion = quicker cuts.
  const HOLD = gentle ? 1100 : 3200;   // how long each scene stays
  const GAP  = gentle ? 250  : 700;    // overlap/cut time between scenes

  function run() {
    intro.classList.add('zoom'); // slow background dolly-in over whole sequence
    let t = 0;
    // Scene 1
    T(() => { showScene(scenes[0]); document.getElementById('introEyebrow').classList.add('on'); buildName();
              T(() => document.getElementById('introRole').classList.add('on'), gentle ? 350 : 1100); }, t);
    t += HOLD + (gentle ? 300 : 900);
    // Scene 2
    T(() => { hideScene(scenes[0]); showScene(scenes[1]); }, t);
    t += HOLD;
    // Scene 3 — staggered reel items
    T(() => { hideScene(scenes[1]); showScene(scenes[2]);
              const items = scenes[2].querySelectorAll('.reel-item');
              items.forEach((it, i) => T(() => it.classList.add('on'), (gentle ? 120 : 360) * (i + 1))); }, t);
    t += HOLD + (gentle ? 200 : 900);
    // Scene 4
    T(() => { hideScene(scenes[2]); showScene(scenes[3]); }, t);
    t += HOLD - (gentle ? 200 : 400);
    // End → reveal real page
    T(endIntro, t);
    // progress bar
    const prog = document.getElementById('introProgress');
    if (prog) { prog.style.transition = 'width ' + t + 'ms linear'; requestAnimationFrame(() => prog.style.width = '100%'); }
    hardFallback = setTimeout(endIntro, t + 2500);
  }

  try { run(); } catch (e) { endIntro(); }

  document.getElementById('introSkip').addEventListener('click', endIntro);
  intro.addEventListener('click', (e) => {
    if (e.target.id === 'intro' || e.target.classList.contains('iveil') || e.target.classList.contains('ibg') || e.target.classList.contains('igrid')) endIntro();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === 'Escape') endIntro(); });
})();
/* ---------- scroll-driven 3D spiral + unified card tilt ---------- */
const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce;
const spiralEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
spiralEls.forEach((el, i) => { el._dir = i % 2 ? -1 : 1; el._tx = 0; el._ty = 0; el._lift = 0; });

if (finePointer) {
  document.querySelectorAll('.proj, .xp-card').forEach(el => {
    const amt = el.classList.contains('proj') ? 7 : 3.5;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el._tx = ((e.clientY - r.top) / r.height - 0.5) * -amt;
      el._ty = ((e.clientX - r.left) / r.width - 0.5) * amt;
      el._lift = -6;
    });
    el.addEventListener('pointerleave', () => { el._tx = 0; el._ty = 0; el._lift = 0; });
  });
}

let _vh = window.innerHeight;
window.addEventListener('resize', () => { _vh = window.innerHeight; });
function spiralFrame() {
  const mul = window.__spiralMul == null ? 1 : window.__spiralMul;
  for (let k = 0; k < spiralEls.length; k++) {
    const el = spiralEls[k];
    const r = el.getBoundingClientRect();
    const center = r.top + r.height / 2;
    let t = (center - _vh * 0.70) / (_vh * 0.52);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const e = t * t;
    const dir = el._dir;
    const rotY = e * 28 * dir * mul + el._ty;
    const rotX = e * 5 * mul + el._tx;
    const rotZ = e * 7 * dir * mul;
    const tz = -e * 240 * mul;
    const ty = e * 46 * mul + el._lift;
    el.style.transform = 'perspective(1100px) translateZ(' + tz.toFixed(1) + 'px) translateY(' + ty.toFixed(1) + 'px) rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) rotateZ(' + rotZ.toFixed(2) + 'deg)';
    el.style.opacity = (1 - e * 0.9 * Math.min(1, mul)).toFixed(3);
  }
}
if (reduce) {
  spiralEls.forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
} else {
  spiralFrame();
  (function loop() { spiralFrame(); requestAnimationFrame(loop); })();
}

/* ---------- magnetic + ripple buttons ---------- */
function rippleAt(el, e) {
  const r = el.getBoundingClientRect();
  const s = document.createElement('span'); s.className = 'rippler';
  const size = Math.max(r.width, r.height) * 1.7;
  s.style.width = s.style.height = size + 'px';
  s.style.left = (e.clientX - r.left) + 'px';
  s.style.top = (e.clientY - r.top) + 'px';
  el.appendChild(s); setTimeout(() => s.remove(), 640);
}
document.querySelectorAll('.btn, .chips button, .chat-input button, .navlinks .ask').forEach(el => {
  el.addEventListener('pointerdown', e => rippleAt(el, e));
});
if (finePointer) {
  document.querySelectorAll('.btn, .navlinks .ask').forEach(el => {
    el.addEventListener('pointermove', e => {
      if (window.__magnetic === false) { el.style.transition = 'transform .5s var(--ease-out)'; el.style.transform = ''; return; }
      const r = el.getBoundingClientRect();
      const mx = (e.clientX - r.left - r.width / 2) * 0.28;
      const my = (e.clientY - r.top - r.height / 2) * 0.4;
      el.style.transition = 'transform .08s linear';
      el.style.transform = 'translate(' + mx.toFixed(1) + 'px,' + (my - 2).toFixed(1) + 'px)';
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .5s var(--ease-out)';
      el.style.transform = '';
    });
  });
}

// hero headshot follows the cursor in 3D
const hsWrap = document.getElementById('heroPortrait');
if (hsWrap && finePointer) {
  const hsImg = hsWrap.querySelector('.hs-img');
  window.addEventListener('pointermove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    hsImg.style.transform = 'rotateX(' + (-y * 16).toFixed(2) + 'deg) rotateY(' + (x * 16).toFixed(2) + 'deg)';
  });
}

const introBtn = document.getElementById('introBtn');
const INTRO = "Hi, I'm Sri Harsha Joshi, an A.I. and Machine Learning Engineer. I build machine learning systems that run in production — real-time inference, M.L.Ops, fraud and anomaly detection, and large language models on A.W.S. The work I care about most is everything after the model trains: keeping it fast, reliable, and healthy at scale. Ask me anything about my projects below.";
if (introBtn) {
  if (!hasTTS) { introBtn.style.display = 'none'; }
  introBtn.addEventListener('click', () => {
    if (!hasTTS) return;
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); setSpeaking(false, true); return; }
    voiceOn = true; if (vt) { vt.textContent = '🔊'; vt.classList.remove('off'); vt.setAttribute('aria-pressed', 'true'); }
    speak(INTRO, true);
  });
}
