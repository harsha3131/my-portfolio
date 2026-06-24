/* Engagement: visitor sign-in, AI chat, résumé, contact + interview scheduler.
   window globals. */

/* ---------- helpers ---------- */
function download(name, text, mime) {
  const b = new Blob([text], { type: mime || 'text/plain' });
  const u = URL.createObjectURL(b);
  const a = document.createElement('a'); a.href = u; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1500);
}
function icsStamp(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
function makeICS({ start, mins, summary, desc, organizer, attendee }) {
  const end = new Date(start.getTime() + mins * 60000);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SHJ Portfolio//EN', 'CALSCALE:GREGORIAN',
    'METHOD:REQUEST', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@shj-portfolio',
    'DTSTAMP:' + icsStamp(new Date()), 'DTSTART:' + icsStamp(start), 'DTEND:' + icsStamp(end),
    'SUMMARY:' + summary, 'DESCRIPTION:' + desc.replace(/\n/g, '\\n'),
    'ORGANIZER;CN=' + organizer + ':mailto:' + organizer,
    'ATTENDEE;CN=' + attendee + ';RSVP=TRUE:mailto:' + attendee,
    'STATUS:CONFIRMED', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
function loadVisitor() { try { return JSON.parse(localStorage.getItem('sh_visitor') || 'null'); } catch (e) { return null; } }

/* ---------- visitor sign-in ("who opened it") ---------- */
function VisitorGate({ onSet }) {
  const S = window.SH;
  const [open, setOpen] = React.useState(false);
  const [f, setF] = React.useState({ name: '', email: '', company: '' });
  React.useEffect(() => {
    if (loadVisitor()) return;
    if (sessionStorage.getItem('sh_gate_seen')) return;
    const t = setTimeout(() => setOpen(true), 1400); return () => clearTimeout(t);
  }, []);
  function close() { sessionStorage.setItem('sh_gate_seen', '1'); setOpen(false); }
  function submit(e) {
    e.preventDefault();
    if (!f.name.trim()) return;
    const v = { ...f, at: new Date().toISOString() };
    localStorage.setItem('sh_visitor', JSON.stringify(v));
    if (S.formEndpoint) {
      fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'Portfolio visitor: ' + f.name, type: 'visit', ...v }) }).catch(() => {});
    }
    onSet(v); close();
  }
  if (!open) return null;
  return (
    <div className="modal-scrim" onClick={close}>
      <div className="modal glass" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={close} aria-label="Close">✕</button>
        <span className="eyebrow">Welcome in</span>
        <h3 className="modal-h">Mind introducing yourself?</h3>
        <p className="modal-p">So I know who stopped by — and so I can tailor a follow-up if you reach out. Totally optional.</p>
        <form onSubmit={submit} className="vform">
          <input autoFocus placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <input placeholder="Work email (optional)" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <input placeholder="Company (optional)" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} />
          <div className="vform-row">
            <button type="button" className="btn ghost" onClick={close}>Just browsing</button>
            <Magnetic className="btn primary" type="submit" data-cursor>Say hi →</Magnetic>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---------- AI chat ---------- */
function Chat() {
  const S = window.SH;
  const [msgs, setMsgs] = React.useState([{ role: 'bot', text: "Hey — I'm Sri Harsha's assistant, and I answer as him. Ask about the fraud pipeline, MLOps at Assurant, fine-tuning LLMs, or why I'd be a strong hire." }]);
  const [q, setQ] = React.useState(''); const [busy, setBusy] = React.useState(false);
  const logRef = React.useRef(null);
  const histRef = React.useRef([]);
  React.useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [msgs, busy]);
  const chips = [['Fraud deep-dive', 'Walk me through your fraud detection system.'],
    ['MLOps', "What's your experience with MLOps?"],
    ['LLMs & fine-tuning', 'Tell me about your work with LLMs and fine-tuning.'],
    ['Why hire you?', 'Why should we hire you?']];

  function local(text) {
    const l = text.toLowerCase();
    if (l.includes('fraud')) return "My fraud build streams transactions through Kafka and Spark into XGBoost — 1M+ a day at sub-100ms, 97.3% AUC-ROC. 120+ real-time Feast features, with drift-triggered retraining holding within 0.5% AUC over six months. Code: github.com/harsha3131/streaming-fraud-detection.";
    if (l.includes('mlops') || l.includes('deploy')) return "At Assurant I set the team's MLOps standards — MLflow tracking, a model registry, automated retraining triggers, an A/B framework — cutting deploy from two weeks to three days, plus the drift monitoring and autoscaling that keeps it cheap and fast.";
    if (l.includes('llm') || l.includes('fine')) return "I built a full fine-tuning pipeline with HF PEFT + MLflow — sweeps, checkpointing, automated ROUGE/BERTScore eval, registry promotion (iteration −60%) — then quantized and deployed to an auto-scaling SageMaker endpoint for 72% lower cost at equal accuracy.";
    if (l.includes('hire') || l.includes('why')) return "Because I don't stop at a model that works once — I get it into production, fast and reliable, and keep it healthy. Deploy cycles weeks→days, lower p99 latency and cloud cost, MLOps standards, mentoring. I move across streaming, LLMs, fraud/anomaly detection, and the automation that ties it together.";
    return "Happy to get into that — fastest is a quick conversation. Reach me at sriharshajoshi31@gmail.com, or schedule a call right on this page.";
  }
  async function ask(text) {
    text = (text || '').trim(); if (!text || busy) return;
    setMsgs((m) => [...m, { role: 'user', text }]); setQ(''); setBusy(true);
    histRef.current.push({ role: 'user', content: text });
    let reply = null;
    if (window.claude && typeof window.claude.complete === 'function') {
      try {
        const transcript = histRef.current.map(m => (m.role === 'user' ? 'Recruiter' : 'Sri Harsha') + ': ' + m.content).join('\n\n');
        reply = (await window.claude.complete(S.chatPrompt + '\n\n--- Conversation ---\n' + transcript + '\n\nSri Harsha:') || '').trim();
      } catch (e) { reply = null; }
    }
    if (!reply) reply = local(text);
    histRef.current.push({ role: 'assistant', content: reply });
    setMsgs((m) => [...m, { role: 'bot', text: reply }]); setBusy(false);
  }
  return (
    <section className="sec" id="chat">
      <div className="wrap">
        <SecHead eyebrow="Ask the System" title="Ask me anything — answered in my voice."
          sub="This assistant knows my full background. Tap a question or type your own." />
        <Reveal className="chat-shell glass" delay={80}>
          <div className="chat-head">
            <div className="av"><img src={S.identity.headshot} alt="" /></div>
            <div className="meta"><div className="n">Sri Harsha — AI assistant</div>
              <div className="s"><span className="led" />ONLINE</div></div>
          </div>
          <div className="chat-log" ref={logRef}>
            {msgs.map((m, i) => (
              <div className={'msg ' + m.role} key={i}>
                {m.role === 'bot' && <div className="av"><img src={S.identity.headshot} alt="" /></div>}
                <div className="bub">{m.text}</div>
              </div>
            ))}
            {busy && <div className="msg bot"><div className="av"><img src={S.identity.headshot} alt="" /></div>
              <div className="bub"><div className="typing"><span /><span /><span /></div></div></div>}
          </div>
          <div className="chips">{chips.map(([l, qq], i) => <button key={i} onClick={() => ask(qq)} data-cursor>{l}</button>)}</div>
          <div className="chat-input">
            <input value={q} placeholder="Ask about my experience…" onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && ask(q)} />
            <Magnetic className="send" onClick={() => ask(q)} disabled={busy} data-cursor>Send</Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- résumé ---------- */
function ResumeSec() {
  const S = window.SH;
  const highlights = [
    ['4+ yrs', 'Production ML, end to end'],
    ['97.3%', 'Peak fraud model AUC-ROC'],
    ['2 wks → 3 days', 'Deploy cycle, MLOps standards'],
    ['−72%', 'LLM inference cost, same accuracy'],
  ];
  return (
    <section className="sec" id="resume">
      <div className="wrap">
        <SecHead eyebrow="Résumé" title="The one-page version." />
        <Reveal className="resume-card glass" delay={80}>
          <div className="resume-grid">
            {highlights.map((h, i) => (
              <div className="rh" key={i}><div className="rh-n">{h[0]}</div><div className="rh-l">{h[1]}</div></div>
            ))}
          </div>
          <div className="resume-cta">
            <Magnetic as="a" className="btn primary" href="Resume.html" target="_blank" rel="noopener" data-cursor>Open résumé ↗</Magnetic>
            <Magnetic as="a" className="btn" href="Resume.html#print" target="_blank" rel="noopener" data-cursor>Download PDF ⤓</Magnetic>
            <span className="resume-note">M.S. Computer Science · UW-Milwaukee &nbsp;·&nbsp; AWS ML – Specialty certified</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- contact + interview scheduler ---------- */
function Scheduler({ visitor }) {
  const S = window.SH;
  const todayPlus = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const [f, setF] = React.useState({
    name: visitor?.name || '', email: visitor?.email || '', company: visitor?.company || '',
    role: '', date: todayPlus(2), time: '10:00', message: '',
  });
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => { if (visitor) setF((s) => ({ ...s, name: s.name || visitor.name, email: s.email || visitor.email || '', company: s.company || visitor.company || '' })); }, [visitor]);
  const slots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

  function submit(e) {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim()) return;
    const start = new Date(f.date + 'T' + f.time + ':00');
    const summary = 'Interview — ' + S.identity.name + ' × ' + (f.company || f.name);
    const desc = `Interview request from ${f.name}${f.company ? ' (' + f.company + ')' : ''}.\nRole: ${f.role || '—'}\nFrom: ${f.email}\n\n${f.message || ''}\n\nWith: ${S.identity.name} · ${S.identity.email}`;
    const ics = makeICS({ start, mins: 30, summary, desc, organizer: S.identity.email, attendee: f.email });
    download('interview-' + S.identity.name.replace(/\s+/g, '-').toLowerCase() + '.ics', ics, 'text/calendar');

    if (S.formEndpoint) {
      fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'Interview request: ' + f.name, type: 'interview', ...f, when: start.toString() }) }).catch(() => {});
    }
    const body = encodeURIComponent(`Hi Sri Harsha,\n\n${f.name}${f.company ? ' from ' + f.company : ''} would like to schedule an interview.\n\nRole: ${f.role || '—'}\nProposed: ${start.toLocaleString()}\nReply to: ${f.email}\n\n${f.message || ''}`);
    const subject = encodeURIComponent('Interview request from ' + f.name);
    window.location.href = `mailto:${S.identity.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="sec" id="schedule">
      <div className="wrap">
        <SecHead eyebrow="Let's talk" title="Schedule an interview." 
          sub="Pick a slot and send the request — you'll get a calendar invite, and it lands straight in my inbox with your details." />
        <div className="contact-grid">
          <Reveal className="sched glass" delay={60}>
            {sent ? (
              <div className="sched-done">
                <div className="sd-mark">✓</div>
                <h3>Request sent{f.name ? ', ' + f.name.split(' ')[0] : ''}.</h3>
                <p>Your calendar invite downloaded and an email opened to me at <strong>{S.identity.email}</strong>. I'll confirm within a day.</p>
                <button className="btn ghost" onClick={() => setSent(false)}>Schedule another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="sform">
                <div className="srow">
                  <label>Name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Jane Recruiter" /></label>
                  <label>Email<input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="jane@company.com" /></label>
                </div>
                <div className="srow">
                  <label>Company<input value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} placeholder="Acme AI" /></label>
                  <label>Role<input value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })} placeholder="Senior ML Engineer" /></label>
                </div>
                <div className="srow">
                  <label>Date<input type="date" value={f.date} min={todayPlus(0)} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
                  <label>Time
                    <select value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })}>
                      {slots.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </label>
                </div>
                <label>Message<textarea rows="3" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="A line about the role or team…" /></label>
                <Magnetic className="btn primary wide" type="submit" data-cursor>Send request + add to calendar →</Magnetic>
              </form>
            )}
          </Reveal>

          <Reveal className="contact-side" delay={140}>
            <h2 className="contact-h">Let's build something that <span className="glow">stays up.</span></h2>
            <div className="links">
              <a className="lk" href={'mailto:' + S.identity.email} data-cursor><span className="t">Email</span><span className="v">{S.identity.email}</span></a>
              <a className="lk" href={'tel:' + S.identity.phone.replace(/[^+\d]/g, '')} data-cursor><span className="t">Phone</span><span className="v">{S.identity.phone}</span></a>
              <a className="lk" href={S.identity.linkedin} target="_blank" rel="noopener" data-cursor><span className="t">LinkedIn</span><span className="v">{S.identity.linkedinLabel}</span></a>
              <a className="lk" href={S.identity.github} target="_blank" rel="noopener" data-cursor><span className="t">GitHub</span><span className="v">{S.identity.githubLabel}</span></a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const S = window.SH;
  return <footer><div className="wrap"><div className="f">{S.identity.name.toUpperCase()} · {S.identity.role.toUpperCase()} · {S.identity.location.toUpperCase()} · OPEN TO RELOCATION · © 2026</div></div></footer>;
}

Object.assign(window, { VisitorGate, Chat, ResumeSec, Scheduler, Footer, makeICS, download, loadVisitor });
