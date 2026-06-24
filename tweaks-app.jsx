/* React Tweaks panel for the portfolio — applies via CSS vars + globals the
   vanilla portfolio.js already reads. Panel shows only when Tweaks mode is on. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#5b78ff",
  "spiral": 100,
  "magnetic": true,
  "frost": 24,
  "intro": true
}/*EDITMODE-END*/;

// Each accent maps to a full set of palette vars so gradients/glows stay cohesive.
const SH_THEMES = {
  '#5b78ff': { grad: 'linear-gradient(120deg,#4f6bff 0%,#27c7e6 100%)', c300: '#8aa6ff', c400: '#5b78ff', glow: 'rgba(79,107,255,.40)', ring: 'rgba(91,120,255,.45)', accent: '#3344cf' },
  '#8b6df0': { grad: 'linear-gradient(120deg,#7a5ae0 0%,#b06ae6 100%)', c300: '#b9a6ff', c400: '#8b6df0', glow: 'rgba(122,90,224,.40)', ring: 'rgba(139,109,240,.45)', accent: '#5b3fc0' },
  '#21b07a': { grad: 'linear-gradient(120deg,#1f8a5b 0%,#34d399 100%)', c300: '#7ee0bb', c400: '#21b07a', glow: 'rgba(31,138,91,.38)', ring: 'rgba(33,176,122,.45)', accent: '#1f7a52' },
  '#ff8a5b': { grad: 'linear-gradient(120deg,#ff7a4f 0%,#ffb648 100%)', c300: '#ffc28a', c400: '#ff8a5b', glow: 'rgba(255,122,79,.40)', ring: 'rgba(255,138,91,.45)', accent: '#d2622f' },
};

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement.style;
    const th = SH_THEMES[t.accent] || SH_THEMES['#5b78ff'];
    r.setProperty('--grad-sunset', th.grad);
    r.setProperty('--sunset-300', th.c300);
    r.setProperty('--sunset-400', th.c400);
    r.setProperty('--glow-sunset', '0 8px 28px ' + th.glow);
    r.setProperty('--focus-ring', th.ring);
    r.setProperty('--text-accent', th.accent);
  }, [t.accent]);

  React.useEffect(() => { window.__spiralMul = t.spiral / 100; }, [t.spiral]);
  React.useEffect(() => { window.__magnetic = t.magnetic; }, [t.magnetic]);
  React.useEffect(() => {
    document.documentElement.style.setProperty('--glass-blur', 'blur(' + t.frost + 'px) saturate(135%)');
  }, [t.frost]);
  React.useEffect(() => { localStorage.setItem('sh_intro', t.intro ? 'on' : 'off'); }, [t.intro]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Accent" />
      <TweakColor label="Theme" value={t.accent}
        options={Object.keys(SH_THEMES)}
        onChange={(v) => setTweak('accent', v)} />

      <TweakSection label="Motion" />
      <TweakSlider label="Spiral intensity" value={t.spiral} min={0} max={160} step={10} unit="%"
        onChange={(v) => setTweak('spiral', v)} />
      <TweakToggle label="Magnetic buttons" value={t.magnetic}
        onChange={(v) => setTweak('magnetic', v)} />
      <TweakToggle label="Cinematic intro" value={t.intro}
        onChange={(v) => setTweak('intro', v)} />
      <TweakButton label="Replay intro ↻"
        onClick={() => { localStorage.setItem('sh_intro', 'on'); location.reload(); }} />

      <TweakSection label="Surface" />
      <TweakSlider label="Glass frost" value={t.frost} min={6} max={44} step={2} unit="px"
        onChange={(v) => setTweak('frost', v)} />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<TweaksApp />);
