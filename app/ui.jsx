/* Shared UI: custom cursor, magnetic wrapper, reveal hook, count-up,
   nav, hero. Exposed on window. JSX. */

/* ---- custom cursor (dot + lerping ring, grows over interactive els) ---- */
function Cursor() {
  React.useEffect(() => {
    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches === false) return;
    const dot = document.createElement('div'); dot.className = 'cur-dot';
    const ring = document.createElement('div'); ring.className = 'cur-ring';
    document.body.appendChild(dot); document.body.appendChild(ring);
    const m = { x: innerWidth / 2, y: innerHeight / 2 };
    const r = { x: m.x, y: m.y }; let hover = false, down = false, raf;
    function move(e) {
      m.x = e.clientX; m.y = e.clientY;
      dot.style.transform = `translate(${m.x}px,${m.y}px)`;
      const t = e.target.closest('a,button,[data-cursor],input,textarea,select,.tilt');
      hover = !!t;
    }
    function loop() {
      r.x += (m.x - r.x) * 0.18; r.y += (m.y - r.y) * 0.18;
      const s = (hover ? 2.1 : 1) * (down ? 0.7 : 1);
      ring.style.transform = `translate(${r.x}px,${r.y}px) translate(-50%,-50%) scale(${s})`;
      ring.style.opacity = hover ? '1' : '0.6';
      raf = requestAnimationFrame(loop);
    }
    const dn = () => { down = true; }, up = () => { down = false; };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', dn);
    window.addEventListener('pointerup', up);
    loop();
    return () => { cancelAnimationFrame(raf); dot.remove(); ring.remove();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', dn);
      window.removeEventListener('pointerup', up); };
  }, []);
  return null;
}

/* ---- magnetic + ripple button ---- */
function Magnetic({ as = 'button', className = '', strength = 0.3, children, ...rest }) {
  const ref = React.useRef(null);
  const fine = typeof window !== 'undefined' && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  function onMove(e) {
    if (!fine) return; const el = ref.current; const b = el.getBoundingClientRect();
    el.style.transition = 'transform .08s linear';
    el.style.transform = `translate(${((e.clientX - b.left - b.width / 2) * strength).toFixed(1)}px,${((e.clientY - b.top - b.height / 2) * strength - 1).toFixed(1)}px)`;
  }
  function onLeave() { const el = ref.current; el.style.transition = 'transform .5s var(--ease-out)'; el.style.transform = ''; }
  function onDown(e) {
    const el = ref.current, b = el.getBoundingClientRect();
    const s = document.createElement('span'); s.className = 'rip';
    const size = Math.max(b.width, b.height) * 1.8;
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - b.left}px;top:${e.clientY - b.top}px`;
    el.appendChild(s); setTimeout(() => s.remove(), 640);
    rest.onPointerDown && rest.onPointerDown(e);
  }
  const Tag = as;
  return React.createElement(Tag, { ...rest, ref, className: 'mag ' + className, onPointerMove: onMove, onPointerLeave: onLeave, onPointerDown: onDown }, children);
}

/* ---- reveal-on-scroll hook (smooth one-shot, with optional 3D) ---- */
function useReveal() {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) { setShown(true); return; }
    const io = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.isIntersecting) { setShown(true); io.unobserve(e.target); } });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, delay = 0, className = '', tag = 'div', flavor = 'up' }) {
  const [ref, shown] = useReveal();
  const Tag = tag;
  return React.createElement(Tag, {
    ref, className: `rv rv-${flavor} ${shown ? 'in' : ''} ${className}`,
    style: { transitionDelay: (shown ? delay : 0) + 'ms' },
  }, children);
}

/* ---- count-up number ---- */
function Count({ target, dec = 0, prefix = '', suffix = '' }) {
  const [ref, shown] = useReveal();
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    if (!shown) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) { setV(target); return; }
    let s = null, raf; const dur = 1400;
    const step = (ts) => { if (!s) s = ts; const p = Math.min((ts - s) / dur, 1);
      setV(target * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [shown, target]);
  return React.createElement('span', { ref }, prefix, v.toFixed(dec), React.createElement('span', { className: 'u' }, suffix));
}

/* ---- 3D tilt card (cursor-reactive, lerped) ---- */
function useTilt(max = 8, lift = -6) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const st = { tx: 0, ty: 0, cx: 0, cy: 0, l: 0, cl: 0 }; let raf, active = false;
    function move(e) { const b = el.getBoundingClientRect();
      st.tx = ((e.clientY - b.top) / b.height - 0.5) * -max;
      st.ty = ((e.clientX - b.left) / b.width - 0.5) * max; st.l = lift; }
    function enter() { active = true; loop(); }
    function leave() { st.tx = 0; st.ty = 0; st.l = 0; }
    function loop() {
      st.cx += (st.tx - st.cx) * 0.12; st.cy += (st.ty - st.cy) * 0.12; st.cl += (st.l - st.cl) * 0.12;
      el.style.transform = `perspective(900px) rotateX(${st.cx.toFixed(2)}deg) rotateY(${st.cy.toFixed(2)}deg) translateY(${st.cl.toFixed(1)}px)`;
      if (active || Math.abs(st.cx) > 0.01 || Math.abs(st.cl) > 0.05) raf = requestAnimationFrame(loop);
      else active = false;
    }
    el.addEventListener('pointerenter', enter); el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointerenter', enter); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);
  return ref;
}

/* ---- nav ---- */
function Nav({ visitor, onOpen }) {
  const S = window.SH;
  const [solid, setSolid] = React.useState(false);
  React.useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    window.addEventListener('scroll', f, { passive: true }); f();
    return () => window.removeEventListener('scroll', f);
  }, []);
  const links = [['About', 'about'], ['Work', 'experience'], ['Projects', 'projects'], ['Résumé', 'resume']];
  return (
    <div className="navwrap">
      <header className={'bar ' + (solid ? 'solid' : '')}>
        <a className="brand" href="#top" data-cursor>
          <span className="dot" /> {S.identity.name}<span className="sub">// AI·ML</span>
        </a>
        <nav className="navlinks">
          {links.map(([t, id]) => <a key={id} href={'#' + id}>{t}</a>)}
          {visitor && <span className="whoami" title="You're signed in">Hi, {visitor.name.split(' ')[0]} 👋</span>}
          <Magnetic as="a" href="#schedule" className="ask" data-cursor>Schedule a call →</Magnetic>
        </nav>
      </header>
    </div>
  );
}

/* ---- hero ---- */
function Hero() {
  const S = window.SH;
  const headRef = useTilt(10, 0);
  const words = S.identity.tagline.split(' ');
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-main">
          <Reveal tag="span" className="eyebrow" flavor="fade">{S.identity.role} · {S.identity.location}</Reveal>
          <h1 className="hero-h1">
            {words.map((w, i) => (
              <span className="word" key={i} style={{ transitionDelay: 120 + i * 70 + 'ms' }}>
                <span className={'wi ' + (i >= 4 ? 'glow' : '')}>{w}&nbsp;</span>
              </span>
            ))}
          </h1>
          <Reveal tag="p" className="lede" delay={120}>{S.identity.lede}</Reveal>
          <Reveal className="status-row" delay={200}>
            <span className="status"><span className="led" />OPEN TO WORK · RELOCATION READY</span>
          </Reveal>
          <Reveal className="cta-row" delay={280}>
            <Magnetic as="a" href="#schedule" className="btn primary" data-cursor>Schedule an interview →</Magnetic>
            <Magnetic as="a" href="#resume" className="btn" data-cursor>View résumé</Magnetic>
            <Magnetic as="a" href="#chat" className="btn ghost" data-cursor>Ask my AI ↗</Magnetic>
          </Reveal>
        </div>
        <Reveal className="hero-portrait" delay={160} flavor="scale">
          <div className="pf" ref={headRef}>
            <img src={S.identity.headshot} alt={S.identity.name} />
            <span className="pf-ring" />
          </div>
        </Reveal>
      </div>

      <div className="wrap">
        <Reveal className="telemetry" delay={120}>
          <div className="tele-head"><span>LIVE · CAREER TELEMETRY</span><span className="stream">STREAMING</span></div>
          <div className="metrics">
            {S.metrics.map((m, i) => (
              <div className="metric" key={i}>
                <div className="num"><Count {...m} /></div>
                <div className="lbl">{m.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <a className="scrollcue" href="#about" aria-label="Scroll"><span /></a>
    </section>
  );
}

Object.assign(window, { Cursor, Magnetic, useReveal, Reveal, Count, useTilt, Nav, Hero });
