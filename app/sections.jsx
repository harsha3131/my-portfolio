/* Content sections: About, Experience, Projects, Skills. window globals. */

function mdBold(s) {
  const parts = s.split(/\*\*(.+?)\*\*/g);
  return parts.map((p, i) => i % 2 ? React.createElement('strong', { key: i }, p) : p);
}

function SecHead({ eyebrow, title, sub }) {
  return (
    <div className="sec-head">
      <Reveal tag="span" className="eyebrow" flavor="fade">{eyebrow}</Reveal>
      <Reveal tag="h2" delay={60}>{title}</Reveal>
      {sub && <Reveal tag="p" delay={120}>{sub}</Reveal>}
    </div>
  );
}

function About() {
  const S = window.SH;
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SecHead eyebrow="Profile" title="The work I actually care about happens after the model trains." />
        <Reveal className="prose glass" delay={80}>
          {S.about.map((p, i) => <p key={i}>{mdBold(p)}</p>)}
        </Reveal>
      </div>
    </section>
  );
}

function XPCard({ x, i }) {
  const ref = useTilt(3.2, -3);
  return (
    <Reveal className="xp-card glass tilt" delay={i * 90}>
      <div ref={ref} className="tilt-inner">
        <div className="xp-top">
          <div className="xp-role">{x.role} · <span>{x.company}</span></div>
          <div className="xp-date">{x.date}</div>
        </div>
        <p className="xp-lead">{x.lead}</p>
        <div className="xp-res">{x.chips.map((c, k) => <span className="chip" key={k}>{mdBold(c)}</span>)}</div>
      </div>
    </Reveal>
  );
}

function Experience() {
  const S = window.SH;
  return (
    <section className="sec" id="experience">
      <div className="wrap">
        <SecHead eyebrow="Deployed Systems" title="Where I've shipped."
          sub="Three roles, one throughline: take it from research to something running in production with real numbers attached." />
        <div className="xp">{S.experience.map((x, i) => <XPCard key={i} x={x} i={i} />)}</div>
      </div>
    </section>
  );
}

function ProjCard({ p, i }) {
  const ref = useTilt(7, -6);
  return (
    <Reveal className="proj glass tilt" delay={i * 90} flavor="up">
      <a ref={ref} className="tilt-inner proj-a" href={p.href} target="_blank" rel="noopener" data-cursor>
        <div className="idx">{p.idx}</div>
        <h3>{p.title}</h3>
        <div className="big">{p.big}</div>
        <div className="biglbl">{p.biglbl}</div>
        <p>{p.body}</p>
        <div className="stack">{p.stack.map((s, k) => <span key={k}>{s}</span>)}</div>
        <span className="link">View repo
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H8M17 7v9" /></svg>
        </span>
      </a>
    </Reveal>
  );
}

function Projects() {
  const S = window.SH;
  return (
    <section className="sec" id="projects">
      <div className="wrap">
        <SecHead eyebrow="Projects" title="Open-source, end-to-end."
          sub="Each one is a full pipeline, not a snippet — with the real metrics that came out of it." />
        <div className="proj-grid">{S.projects.map((p, i) => <ProjCard key={i} p={p} i={i} />)}</div>
        <Reveal className="cta-row center" delay={120}>
          <Magnetic as="a" className="btn" href={S.identity.github} target="_blank" rel="noopener" data-cursor>
            More on GitHub — {S.identity.githubLabel} →
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  const S = window.SH;
  return (
    <section className="sec" id="stack">
      <div className="wrap">
        <SecHead eyebrow="Instrument Stack" title="What I build with." />
        <div className="skill-grid">
          {S.skills.map((c, i) => (
            <Reveal className="skill-cat glass" key={i} delay={(i % 3) * 80}>
              <h4>{c.h}</h4>
              <div className="tags">{c.tags.map((t, k) => <span key={k}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { mdBold, SecHead, About, Experience, Projects, Skills });
