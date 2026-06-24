/* @ds-bundle: {"format":3,"namespace":"SriHarshaPortfolioDesignSystem_65ee94","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"GlassCard","sourcePath":"components/core/GlassCard.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"GlassNav","sourcePath":"components/navigation/GlassNav.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"77d6cbbff2ec","components/core/Badge.jsx":"2b37b80394a0","components/core/Button.jsx":"41055f1c457a","components/core/GlassCard.jsx":"de698cfb1146","components/core/IconButton.jsx":"ed9500a642cc","components/core/Tag.jsx":"04ec28aa6aa7","components/forms/Input.jsx":"360e70301c66","components/navigation/GlassNav.jsx":"817c2df1f83f","portfolio.js":"8ca8f8589db7","tweaks-app.jsx":"a994163e599e","tweaks-panel.jsx":"6591467622ed","ui_kits/published-portfolio/App.jsx":"4d42dffec616","ui_kits/published-portfolio/Contact.jsx":"d17509a6c63a","ui_kits/published-portfolio/Hero.jsx":"621539a75ad8","ui_kits/published-portfolio/PhotoBg.jsx":"982827207798","ui_kits/published-portfolio/ProjectDetail.jsx":"e4d8ce4f193a","ui_kits/published-portfolio/Work.jsx":"0cd1cf8cb47b","ui_kits/published-portfolio/data.jsx":"44b268b88feb"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SriHarshaPortfolioDesignSystem_65ee94 = window.SriHarshaPortfolioDesignSystem_65ee94 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — round profile image with optional ring & status.
 */
function Avatar({
  src = null,
  name = '',
  size = 48,
  ring = false,
  status = null,
  style = {},
  ...rest
}) {
  const initials = name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
  const statusColors = {
    online: 'var(--success-500)',
    away: 'var(--warning-500)',
    busy: 'var(--danger-500)'
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      position: 'relative',
      display: 'inline-flex',
      width: size,
      height: size,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: src ? 'transparent' : 'var(--grad-sunset)',
      color: '#fff',
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: size * 0.38,
      border: ring ? '2.5px solid #fff' : 'none',
      boxShadow: ring ? 'var(--shadow-sm)' : 'none'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials), status && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: size * 0.28,
      height: size * 0.28,
      borderRadius: '50%',
      background: statusColors[status] || 'var(--neutral-400)',
      border: '2px solid #fff'
    }
  }));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small status/count pill.
 */
function Badge({
  tone = 'accent',
  size = 'md',
  dot = false,
  children,
  style = {},
  ...rest
}) {
  const tones = {
    accent: {
      bg: 'var(--sunset-50)',
      fg: 'var(--sunset-700)'
    },
    neutral: {
      bg: 'var(--neutral-100)',
      fg: 'var(--neutral-700)'
    },
    success: {
      bg: 'var(--success-50)',
      fg: 'var(--success-500)'
    },
    warning: {
      bg: 'var(--warning-50)',
      fg: 'var(--warning-500)'
    },
    danger: {
      bg: 'var(--danger-50)',
      fg: 'var(--danger-500)'
    },
    solid: {
      bg: 'var(--grad-sunset)',
      fg: '#fff'
    }
  };
  const t = tones[tone] || tones.accent;
  const sz = size === 'sm' ? {
    padding: '2px 8px',
    fontSize: 'var(--text-2xs)'
  } : {
    padding: '4px 10px',
    fontSize: 'var(--text-xs)'
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      background: t.bg,
      color: t.fg,
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      lineHeight: 1,
      borderRadius: 'var(--radius-pill)',
      ...sz,
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the primary action control.
 * Variants: primary (sunset gradient), secondary (glass), ghost, outline.
 */
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  iconLeft = null,
  iconRight = null,
  children,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '8px 14px',
      fontSize: 'var(--text-sm)',
      radius: 'var(--radius-sm)',
      gap: '6px'
    },
    md: {
      padding: '11px 20px',
      fontSize: 'var(--text-md)',
      radius: 'var(--radius-md)',
      gap: '8px'
    },
    lg: {
      padding: '15px 28px',
      fontSize: 'var(--text-lg)',
      radius: 'var(--radius-md)',
      gap: '10px'
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    padding: s.padding,
    fontSize: s.fontSize,
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    letterSpacing: '-0.01em',
    lineHeight: 1,
    border: '1px solid transparent',
    borderRadius: s.radius,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    width: fullWidth ? '100%' : 'auto',
    transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out)',
    whiteSpace: 'nowrap'
  };
  const variants = {
    primary: {
      background: 'var(--grad-sunset)',
      color: 'var(--color-on-primary)',
      boxShadow: 'var(--glow-sunset)'
    },
    secondary: {
      background: 'var(--glass-white-strong)',
      backdropFilter: 'var(--glass-blur)',
      WebkitBackdropFilter: 'var(--glass-blur)',
      color: 'var(--text-strong)',
      border: '1px solid var(--glass-border)',
      boxShadow: 'var(--shadow-sm)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-accent)',
      border: '1.5px solid var(--sunset-300)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...base,
      ...(variants[variant] || variants.primary),
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.97)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/GlassCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GlassCard — the signature frosted surface. Sits over photographic
 * backgrounds. Strength controls blur + opacity.
 */
function GlassCard({
  strength = 'standard',
  padding = 'var(--space-6)',
  interactive = false,
  style = {},
  children,
  ...rest
}) {
  const variants = {
    faint: {
      background: 'var(--glass-white-faint)',
      backdropFilter: 'blur(12px) saturate(130%)',
      WebkitBackdropFilter: 'blur(12px) saturate(130%)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-md)'
    },
    standard: {
      background: 'var(--glass-white)',
      backdropFilter: 'var(--glass-blur)',
      WebkitBackdropFilter: 'var(--glass-blur)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-glass)'
    },
    strong: {
      background: 'var(--glass-white-strong)',
      backdropFilter: 'var(--glass-blur-strong)',
      WebkitBackdropFilter: 'var(--glass-blur-strong)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-glass-lg)'
    }
  };
  const base = {
    border: '1px solid var(--glass-border)',
    padding,
    transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
    cursor: interactive ? 'pointer' : 'default'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...base,
      ...(variants[strength] || variants.standard),
      ...style
    },
    onMouseEnter: interactive ? e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-glass-lg)';
    } : undefined,
    onMouseLeave: interactive ? e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = (variants[strength] || variants.standard).boxShadow;
    } : undefined
  }, rest), children);
}
Object.assign(__ds_scope, { GlassCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/GlassCard.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — square/circular control wrapping a single icon (pass the icon
 * SVG as children, e.g. a Lucide icon).
 */
function IconButton({
  variant = 'glass',
  size = 'md',
  round = true,
  label = 'button',
  children,
  style = {},
  ...rest
}) {
  const dims = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const d = dims[size] || dims.md;
  const variants = {
    glass: {
      background: 'var(--glass-white-strong)',
      backdropFilter: 'var(--glass-blur)',
      WebkitBackdropFilter: 'var(--glass-blur)',
      border: '1px solid var(--glass-border)',
      color: 'var(--text-strong)',
      boxShadow: 'var(--shadow-sm)'
    },
    solid: {
      background: 'var(--grad-sunset)',
      color: '#fff',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-sunset)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)',
      border: '1px solid transparent'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    style: {
      width: d,
      height: d,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: round ? '50%' : 'var(--radius-sm)',
      cursor: 'pointer',
      padding: 0,
      transition: 'transform var(--dur-fast) var(--ease-out), background var(--dur-base) var(--ease-out)',
      ...(variants[variant] || variants.glass),
      ...style
    },
    onMouseDown: e => {
      e.currentTarget.style.transform = 'scale(0.92)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — filter / category chip. Optionally removable or selectable.
 */
function Tag({
  selected = false,
  onRemove = null,
  children,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '6px 12px',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      fontWeight: 500,
      lineHeight: 1,
      borderRadius: 'var(--radius-pill)',
      background: selected ? 'var(--sunset-400)' : 'var(--glass-white-strong)',
      color: selected ? '#fff' : 'var(--text-body)',
      border: `1px solid ${selected ? 'transparent' : 'var(--border-subtle)'}`,
      backdropFilter: 'var(--glass-blur)',
      WebkitBackdropFilter: 'var(--glass-blur)',
      cursor: 'pointer',
      transition: 'all var(--dur-fast) var(--ease-out)',
      ...style
    }
  }, rest), children, onRemove && /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      padding: 0,
      color: 'inherit',
      opacity: 0.7,
      fontSize: '14px',
      lineHeight: 1,
      display: 'inline-flex'
    },
    "aria-label": "Remove"
  }, "\xD7"));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — text field with optional label, leading icon, and hint/error.
 */
function Input({
  label = null,
  hint = null,
  error = null,
  iconLeft = null,
  size = 'md',
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const pad = size === 'lg' ? '14px 16px' : '11px 14px';
  const fs = size === 'lg' ? 'var(--text-lg)' : 'var(--text-md)';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-body)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: pad,
      background: 'var(--surface-card)',
      border: `1.5px solid ${error ? 'var(--danger-500)' : focus ? 'var(--sunset-400)' : 'var(--border-strong)'}`,
      borderRadius: 'var(--radius-sm)',
      boxShadow: focus ? `0 0 0 4px var(--focus-ring)` : 'none',
      transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
      ...style
    }
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      color: 'var(--text-muted)'
    }
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      border: 'none',
      outline: 'none',
      background: 'transparent',
      width: '100%',
      fontFamily: 'var(--font-body)',
      fontSize: fs,
      color: 'var(--text-strong)'
    }
  }, rest))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: error ? 'var(--danger-500)' : 'var(--text-muted)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/navigation/GlassNav.jsx
try { (() => {
/**
 * GlassNav — floating frosted navigation bar for published portfolios.
 */
function GlassNav({
  brand = 'Sri Harsha',
  links = ['Work', 'About', 'Contact'],
  active = 'Work',
  cta = 'Hire me',
  onCta = null,
  onNavigate = null,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-6)',
      padding: '10px 14px 10px 20px',
      background: 'var(--glass-white)',
      backdropFilter: 'var(--glass-blur)',
      WebkitBackdropFilter: 'var(--glass-blur)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--radius-pill)',
      boxShadow: 'var(--shadow-glass)',
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 'var(--text-lg)',
      letterSpacing: '-0.02em',
      color: 'var(--text-strong)',
      marginRight: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: '7px',
      background: 'var(--grad-sunset)',
      display: 'inline-block',
      boxShadow: 'var(--shadow-xs)'
    }
  }), brand), /*#__PURE__*/React.createElement("ul", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      listStyle: 'none',
      margin: 0,
      padding: 0
    }
  }, links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(l);
    },
    style: {
      textDecoration: 'none',
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: l === active ? 'var(--text-accent)' : 'var(--text-body)',
      transition: 'color var(--dur-fast) var(--ease-out)'
    }
  }, l)))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    variant: "primary",
    onClick: onCta
  }, cta));
}
Object.assign(__ds_scope, { GlassNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/GlassNav.jsx", error: String((e && e.message) || e) }); }

// portfolio.js
try { (() => {
/* ---------- reveal handled by scroll-driven 3D spiral engine (bottom of file) ---------- */

/* ---------- count up ---------- */
const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function countUp(el) {
  const target = parseFloat(el.dataset.target);
  const dec = parseInt(el.dataset.dec || '0');
  const suf = el.dataset.suffix || '';
  const pre = el.dataset.prefix || '';
  if (reduce) {
    el.innerHTML = pre + target.toFixed(dec) + '<span class="u">' + suf + '</span>';
    return;
  }
  let start = null,
    dur = 1300;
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
const mObs = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      countUp(e.target);
      mObs.unobserve(e.target);
    }
  });
}, {
  threshold: .6
});
document.querySelectorAll('.metric .num').forEach(el => mObs.observe(el));

/* ---------- hero sparkline (sunset) ---------- */
(function () {
  const c = document.getElementById('spark');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w,
    h,
    pts = [],
    dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    w = c.clientWidth;
    h = c.clientHeight;
    c.width = w * dpr;
    c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  window.addEventListener('resize', size);
  const N = 120;
  for (let i = 0; i < N; i++) pts.push(0.5);
  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    t += 0.05;
    pts.push(0.5 + 0.32 * Math.sin(t) * Math.sin(t * 0.37) + (Math.random() - 0.5) * 0.12);
    if (pts.length > N) pts.shift();
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const x = i / (N - 1) * w;
      const y = h - pts[i] * h;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, 'rgba(79,107,255,0.10)');
    g.addColorStop(.5, 'rgba(79,107,255,0.85)');
    g.addColorStop(1, 'rgba(39,199,230,0.30)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.8;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = 'rgba(79,107,255,0.07)';
    ctx.fill();
    if (!reduce) requestAnimationFrame(draw);
  }
  if (reduce) {
    for (let i = 0; i < N; i++) pts[i] = 0.5 + 0.25 * Math.sin(i * 0.2);
    draw();
  } else {
    requestAnimationFrame(draw);
  }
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
const AV = window.__resources && window.__resources.headshot || 'assets/portfolio/headshot.jpg';
function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function fmt(s) {
  s = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  return s.split(/\n\n+/).map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('');
}
function addMsg(role, html) {
  const d = document.createElement('div');
  d.className = 'msg ' + role;
  if (role === 'bot') {
    d.innerHTML = '<div class="av"><img src="' + AV + '" alt=""></div><div class="bub">' + html + '</div>';
  } else {
    d.innerHTML = '<div class="bub">' + html + '</div>';
  }
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
  return d;
}
function typing() {
  const d = document.createElement('div');
  d.className = 'msg bot';
  d.innerHTML = '<div class="av"><img src="' + AV + '" alt=""></div><div class="bub"><div class="typing"><span></span><span></span><span></span></div></div>';
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
  return d;
}

// greeting on first view
const greetObs = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting && !greeted) {
      greeted = true;
      addMsg('bot', fmt("Hey — I'm Sri Harsha's assistant, and I'll answer as him. Ask me about the fraud detection pipeline, my MLOps work at Assurant, fine-tuning LLMs, or why I'd be a strong hire. Tap a question below or type your own."));
      greetObs.disconnect();
    }
  });
}, {
  threshold: .3
});
greetObs.observe(document.querySelector('.chat-shell'));
async function ask(text) {
  if (!text.trim()) return;
  addMsg('user', esc(text));
  history.push({
    role: 'user',
    content: text
  });
  input.value = '';
  sendBtn.disabled = true;
  const tnode = typing();
  let reply = null;

  // Preferred: live Claude available in this environment
  if (window.claude && typeof window.claude.complete === 'function') {
    try {
      const transcript = history.map(m => (m.role === 'user' ? 'Recruiter' : 'Sri Harsha') + ': ' + m.content).join('\n\n');
      const prompt = SYSTEM_PROMPT + '\n\n--- Conversation so far ---\n' + transcript + '\n\nSri Harsha:';
      reply = ((await window.claude.complete(prompt)) || '').trim();
    } catch (e) {
      reply = null;
    }
  }

  // Fallback: direct API (self-hosted) then local canned answers
  if (!reply) {
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: history
        })
      });
      if (res.ok) {
        const data = await res.json();
        reply = (data.content || []).map(b => b.type === 'text' ? b.text : '').join('\n').trim();
      }
    } catch (e) {/* ignore */}
  }
  if (!reply) reply = localAnswer(text);
  tnode.remove();
  addMsg('bot', fmt(reply));
  speak(reply);
  history.push({
    role: 'assistant',
    content: reply
  });
  sendBtn.disabled = false;
  input.focus();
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
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') ask(input.value);
});
document.getElementById('chips').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) ask(b.dataset.q);
});

/* ---------- talking avatar: text-to-speech ---------- */
let voiceOn = true,
  chosenVoice = null;
const hasTTS = 'speechSynthesis' in window;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  if (!vs.length) return;
  // Prefer a MALE, Indian / Indian-English voice; humanised feel.
  const wantMale = v => /\b(male|man|guy|david|ravi|prabhat|hemant|aaron|arjun|rishi|kumar)\b/i.test(v.name) && !/female/i.test(v.name);
  const isIndian = v => /en[-_]IN/i.test(v.lang) || /(india|hindi|ravi|prabhat|hemant|heera|arjun|rishi|kumar)/i.test(v.name);
  // 1) male + Indian English
  let v = vs.find(x => isIndian(x) && wantMale(x));
  // 2) any Indian-English voice
  if (!v) v = vs.find(x => /en[-_]IN/i.test(x.lang));
  // 3) known good male English voices as a humanised fallback
  if (!v) {
    const pref = ['Microsoft Ravi', 'Google UK English Male', 'Microsoft Guy', 'Microsoft David', 'Daniel', 'Rishi', 'Alex'];
    for (const n of pref) {
      v = vs.find(x => x.name.includes(n));
      if (v) break;
    }
  }
  // 4) any male-sounding english voice
  if (!v) v = vs.find(x => /^en[-_]/i.test(x.lang) && wantMale(x));
  chosenVoice = v || vs.find(x => /^en[-_]/i.test(x.lang)) || vs[0];
}
if (hasTTS) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
function stripMd(s) {
  return s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/[#*_`>]/g, '').replace(/\s+/g, ' ').trim();
}
const heroPortrait = document.getElementById('heroPortrait');
function setSpeaking(on, portrait) {
  const av = document.querySelector('.chat-head .av');
  if (portrait) {
    heroPortrait && heroPortrait.classList.toggle('speaking', on);
  } else {
    av && av.classList.toggle('speaking', on);
  }
  if (!on) {
    heroPortrait && heroPortrait.classList.remove('speaking');
    av && av.classList.remove('speaking');
  }
}
function speak(text, portrait) {
  if (!voiceOn || !hasTTS) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(stripMd(text));
  if (chosenVoice) u.voice = chosenVoice;
  // Humanised, warm Indian-American male delivery: slightly slower, natural lower pitch.
  u.rate = 0.95;
  u.pitch = 0.92;
  u.lang = chosenVoice && chosenVoice.lang || 'en-IN';
  u.onstart = () => setSpeaking(true, portrait);
  u.onend = () => setSpeaking(false, portrait);
  u.onerror = () => setSpeaking(false, portrait);
  speechSynthesis.speak(u);
}
const vt = document.getElementById('voiceToggle');
if (vt) {
  if (!hasTTS) {
    vt.classList.add('off');
    vt.textContent = '🔇';
    vt.title = 'Voice not supported in this browser';
  }
  vt.addEventListener('click', () => {
    if (!hasTTS) return;
    voiceOn = !voiceOn;
    vt.textContent = voiceOn ? '🔊' : '🔇';
    vt.classList.toggle('off', !voiceOn);
    vt.setAttribute('aria-pressed', String(voiceOn));
    if (!voiceOn) {
      speechSynthesis.cancel();
      setSpeaking(false, false);
      setSpeaking(false, true);
    }
  });
}

/* ---------- cinematic 3D intro: multi-scene movie sequence ---------- */
(function () {
  const intro = document.getElementById('intro');
  if (!intro) return;
  if (localStorage.getItem('sh_intro') === 'off') {
    intro.remove();
    document.querySelectorAll('.hero-inner.reveal').forEach(el => el.classList.add('in'));
    return;
  }
  const gentle = reduce; // honor reduced-motion with a calmer, faster cut
  document.body.classList.add('intro-active');
  let done = false,
    hardFallback,
    timers = [];
  const T = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  };
  function endIntro() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    clearTimeout(hardFallback);
    intro.classList.add('done');
    document.body.classList.remove('intro-active');
    document.querySelectorAll('.hero-inner.reveal').forEach(el => el.classList.add('in'));
    setTimeout(() => {
      if (intro && intro.parentNode) intro.remove();
    }, 1000);
  }

  // build shuffled-letter name reveal inside scene 1
  function buildName() {
    const nameEl = document.getElementById('introName');
    const text = nameEl.textContent;
    nameEl.textContent = '';
    const ltrs = [];
    for (const ch of text) {
      const s = document.createElement('span');
      s.className = 'ltr';
      s.textContent = ch;
      const rx = Math.random() * 2 - 1,
        ry = Math.random() * 2 - 1;
      s.style.opacity = '0';
      s.style.transform = gentle ? 'translateY(8px)' : 'translate3d(' + (rx * 170).toFixed(0) + 'px,' + (ry * 120).toFixed(0) + 'px,' + (260 + Math.random() * 380).toFixed(0) + 'px) rotateX(' + (rx * 90).toFixed(0) + 'deg) rotateY(' + (ry * 90).toFixed(0) + 'deg)';
      nameEl.appendChild(s);
      ltrs.push(s);
    }
    const order = ltrs.map((_, i) => i).sort(() => Math.random() - 0.5);
    const step = gentle ? 22 : 56;
    requestAnimationFrame(() => {
      order.forEach((idx, k) => {
        const s = ltrs[idx];
        const d = (gentle ? 80 : 180) + k * step;
        s.style.transition = gentle ? 'transform .5s ease ' + d + 'ms, opacity .5s ease ' + d + 'ms' : 'transform 1s cubic-bezier(.22,1,.36,1) ' + d + 'ms, opacity .6s ease ' + d + 'ms';
        s.style.transform = gentle ? 'translateY(0)' : 'translate3d(0,0,0) rotateX(0) rotateY(0)';
        s.style.opacity = '1';
      });
    });
  }
  const scenes = ['scene1', 'scene2', 'scene3', 'scene4'].map(id => document.getElementById(id));
  function showScene(el) {
    el.classList.remove('out');
    el.classList.add('in');
  }
  function hideScene(el) {
    el.classList.remove('in');
    el.classList.add('out');
  }

  // Scene timings (ms). Slow + deliberate; reduced-motion = quicker cuts.
  const HOLD = gentle ? 1100 : 3200; // how long each scene stays
  const GAP = gentle ? 250 : 700; // overlap/cut time between scenes

  function run() {
    intro.classList.add('zoom'); // slow background dolly-in over whole sequence
    let t = 0;
    // Scene 1
    T(() => {
      showScene(scenes[0]);
      document.getElementById('introEyebrow').classList.add('on');
      buildName();
      T(() => document.getElementById('introRole').classList.add('on'), gentle ? 350 : 1100);
    }, t);
    t += HOLD + (gentle ? 300 : 900);
    // Scene 2
    T(() => {
      hideScene(scenes[0]);
      showScene(scenes[1]);
    }, t);
    t += HOLD;
    // Scene 3 — staggered reel items
    T(() => {
      hideScene(scenes[1]);
      showScene(scenes[2]);
      const items = scenes[2].querySelectorAll('.reel-item');
      items.forEach((it, i) => T(() => it.classList.add('on'), (gentle ? 120 : 360) * (i + 1)));
    }, t);
    t += HOLD + (gentle ? 200 : 900);
    // Scene 4
    T(() => {
      hideScene(scenes[2]);
      showScene(scenes[3]);
    }, t);
    t += HOLD - (gentle ? 200 : 400);
    // End → reveal real page
    T(endIntro, t);
    // progress bar
    const prog = document.getElementById('introProgress');
    if (prog) {
      prog.style.transition = 'width ' + t + 'ms linear';
      requestAnimationFrame(() => prog.style.width = '100%');
    }
    hardFallback = setTimeout(endIntro, t + 2500);
  }
  try {
    run();
  } catch (e) {
    endIntro();
  }
  document.getElementById('introSkip').addEventListener('click', endIntro);
  intro.addEventListener('click', e => {
    if (e.target.id === 'intro' || e.target.classList.contains('iveil') || e.target.classList.contains('ibg') || e.target.classList.contains('igrid')) endIntro();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === 'Escape') endIntro();
  });
})();
/* ---------- scroll-driven 3D spiral + unified card tilt ---------- */
const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce;
const spiralEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
spiralEls.forEach((el, i) => {
  el._dir = i % 2 ? -1 : 1;
  el._tx = 0;
  el._ty = 0;
  el._lift = 0;
});
if (finePointer) {
  document.querySelectorAll('.proj, .xp-card').forEach(el => {
    const amt = el.classList.contains('proj') ? 7 : 3.5;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el._tx = ((e.clientY - r.top) / r.height - 0.5) * -amt;
      el._ty = ((e.clientX - r.left) / r.width - 0.5) * amt;
      el._lift = -6;
    });
    el.addEventListener('pointerleave', () => {
      el._tx = 0;
      el._ty = 0;
      el._lift = 0;
    });
  });
}
let _vh = window.innerHeight;
window.addEventListener('resize', () => {
  _vh = window.innerHeight;
});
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
  spiralEls.forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
} else {
  spiralFrame();
  (function loop() {
    spiralFrame();
    requestAnimationFrame(loop);
  })();
}

/* ---------- magnetic + ripple buttons ---------- */
function rippleAt(el, e) {
  const r = el.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'rippler';
  const size = Math.max(r.width, r.height) * 1.7;
  s.style.width = s.style.height = size + 'px';
  s.style.left = e.clientX - r.left + 'px';
  s.style.top = e.clientY - r.top + 'px';
  el.appendChild(s);
  setTimeout(() => s.remove(), 640);
}
document.querySelectorAll('.btn, .chips button, .chat-input button, .navlinks .ask').forEach(el => {
  el.addEventListener('pointerdown', e => rippleAt(el, e));
});
if (finePointer) {
  document.querySelectorAll('.btn, .navlinks .ask').forEach(el => {
    el.addEventListener('pointermove', e => {
      if (window.__magnetic === false) {
        el.style.transition = 'transform .5s var(--ease-out)';
        el.style.transform = '';
        return;
      }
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
  window.addEventListener('pointermove', e => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    hsImg.style.transform = 'rotateX(' + (-y * 16).toFixed(2) + 'deg) rotateY(' + (x * 16).toFixed(2) + 'deg)';
  });
}
const introBtn = document.getElementById('introBtn');
const INTRO = "Hi, I'm Sri Harsha Joshi, an A.I. and Machine Learning Engineer. I build machine learning systems that run in production — real-time inference, M.L.Ops, fraud and anomaly detection, and large language models on A.W.S. The work I care about most is everything after the model trains: keeping it fast, reliable, and healthy at scale. Ask me anything about my projects below.";
if (introBtn) {
  if (!hasTTS) {
    introBtn.style.display = 'none';
  }
  introBtn.addEventListener('click', () => {
    if (!hasTTS) return;
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      setSpeaking(false, true);
      return;
    }
    voiceOn = true;
    if (vt) {
      vt.textContent = '🔊';
      vt.classList.remove('off');
      vt.setAttribute('aria-pressed', 'true');
    }
    speak(INTRO, true);
  });
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "portfolio.js", error: String((e && e.message) || e) }); }

// tweaks-app.jsx
try { (() => {
/* React Tweaks panel for the portfolio — applies via CSS vars + globals the
   vanilla portfolio.js already reads. Panel shows only when Tweaks mode is on. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#5b78ff",
  "spiral": 100,
  "magnetic": true,
  "frost": 24,
  "intro": true
} /*EDITMODE-END*/;

// Each accent maps to a full set of palette vars so gradients/glows stay cohesive.
const SH_THEMES = {
  '#5b78ff': {
    grad: 'linear-gradient(120deg,#4f6bff 0%,#27c7e6 100%)',
    c300: '#8aa6ff',
    c400: '#5b78ff',
    glow: 'rgba(79,107,255,.40)',
    ring: 'rgba(91,120,255,.45)',
    accent: '#3344cf'
  },
  '#8b6df0': {
    grad: 'linear-gradient(120deg,#7a5ae0 0%,#b06ae6 100%)',
    c300: '#b9a6ff',
    c400: '#8b6df0',
    glow: 'rgba(122,90,224,.40)',
    ring: 'rgba(139,109,240,.45)',
    accent: '#5b3fc0'
  },
  '#21b07a': {
    grad: 'linear-gradient(120deg,#1f8a5b 0%,#34d399 100%)',
    c300: '#7ee0bb',
    c400: '#21b07a',
    glow: 'rgba(31,138,91,.38)',
    ring: 'rgba(33,176,122,.45)',
    accent: '#1f7a52'
  },
  '#ff8a5b': {
    grad: 'linear-gradient(120deg,#ff7a4f 0%,#ffb648 100%)',
    c300: '#ffc28a',
    c400: '#ff8a5b',
    glow: 'rgba(255,122,79,.40)',
    ring: 'rgba(255,138,91,.45)',
    accent: '#d2622f'
  }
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
  React.useEffect(() => {
    window.__spiralMul = t.spiral / 100;
  }, [t.spiral]);
  React.useEffect(() => {
    window.__magnetic = t.magnetic;
  }, [t.magnetic]);
  React.useEffect(() => {
    document.documentElement.style.setProperty('--glass-blur', 'blur(' + t.frost + 'px) saturate(135%)');
  }, [t.frost]);
  React.useEffect(() => {
    localStorage.setItem('sh_intro', t.intro ? 'on' : 'off');
  }, [t.intro]);
  return /*#__PURE__*/React.createElement(TweaksPanel, {
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Accent"
  }), /*#__PURE__*/React.createElement(TweakColor, {
    label: "Theme",
    value: t.accent,
    options: Object.keys(SH_THEMES),
    onChange: v => setTweak('accent', v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Motion"
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Spiral intensity",
    value: t.spiral,
    min: 0,
    max: 160,
    step: 10,
    unit: "%",
    onChange: v => setTweak('spiral', v)
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Magnetic buttons",
    value: t.magnetic,
    onChange: v => setTweak('magnetic', v)
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Cinematic intro",
    value: t.intro,
    onChange: v => setTweak('intro', v)
  }), /*#__PURE__*/React.createElement(TweakButton, {
    label: "Replay intro \u21BB",
    onClick: () => {
      localStorage.setItem('sh_intro', 'on');
      location.reload();
    }
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Surface"
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Glass frost",
    value: t.frost,
    min: 6,
    max: 44,
    step: 2,
    unit: "px",
    onChange: v => setTweak('frost', v)
  }));
}
ReactDOM.createRoot(document.getElementById('tweaks-root')).render(/*#__PURE__*/React.createElement(TweaksApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "tweaks-app.jsx", error: String((e && e.message) || e) }); }

// tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/published-portfolio/App.jsx
try { (() => {
// App — ties the published portfolio together with a floating nav + footer.
function App() {
  const {
    GlassNav
  } = window.SriHarshaPortfolioDesignSystem_65ee94;
  const [route, setRoute] = React.useState({
    name: 'home',
    arg: null
  });
  const go = (name, arg = null) => {
    setRoute({
      name,
      arg
    });
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  };
  const navMap = {
    Work: 'work',
    About: 'work',
    Journal: 'work',
    Contact: 'contact',
    Home: 'home'
  };
  const activeLink = route.name === 'contact' ? 'Contact' : route.name === 'home' ? 'Home' : 'Work';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      background: 'var(--surface-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 16,
      zIndex: 50,
      display: 'flex',
      justifyContent: 'center',
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 760
    }
  }, /*#__PURE__*/React.createElement(GlassNav, {
    brand: "Sri Harsha",
    links: ['Home', 'Work', 'Contact'],
    active: activeLink,
    cta: "Hire me",
    onNavigate: l => go(navMap[l] || 'home'),
    onCta: () => go('contact')
  }))), /*#__PURE__*/React.createElement("main", {
    style: {
      marginTop: -64
    }
  }, route.name === 'home' && /*#__PURE__*/React.createElement(Hero, {
    go: go
  }), route.name === 'work' && /*#__PURE__*/React.createElement(Work, {
    go: go
  }), route.name === 'project' && /*#__PURE__*/React.createElement(ProjectDetail, {
    id: route.arg,
    go: go
  }), route.name === 'contact' && /*#__PURE__*/React.createElement(Contact, null)), /*#__PURE__*/React.createElement("footer", {
    style: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      padding: '28px 16px 36px',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)'
    }
  }, "\xA9 2026 Sri Harsha \xB7 Built with the Glass portfolio system"));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/published-portfolio/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/published-portfolio/Contact.jsx
try { (() => {
// Contact — closing call-to-action with a glass form.
function Contact() {
  const {
    Button,
    Input,
    GlassCard,
    Avatar
  } = window.SriHarshaPortfolioDesignSystem_65ee94;
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      minHeight: 600,
      display: 'flex',
      alignItems: 'center',
      padding: '64px 0'
    }
  }, /*#__PURE__*/React.createElement(PhotoBg, {
    src: window.SH_PHOTOS.coast,
    wash: 0.5
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      maxWidth: 920,
      margin: '0 auto',
      padding: '0 24px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 32,
      alignItems: 'center',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Let\u2019s talk"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 'clamp(32px,4.5vw,52px)',
      letterSpacing: '-0.03em',
      color: 'var(--text-strong)',
      margin: '12px 0 16px',
      lineHeight: 1.05
    }
  }, "Have a project in mind?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-lg)',
      lineHeight: 1.6,
      color: 'var(--text-body)',
      maxWidth: '40ch'
    }
  }, "I take on a few select engagements each quarter. Tell me what you\u2019re building."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    src: "https://i.pravatar.cc/120?img=33",
    name: "Sri Harsha",
    size: 48,
    ring: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Sri Harsha"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)'
    }
  }, "hello@sriharsha.design")))), /*#__PURE__*/React.createElement(GlassCard, {
    strength: "strong",
    padding: "28px"
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '32px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      marginBottom: 8
    }
  }, "\u2728"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'var(--text-xl)',
      color: 'var(--text-strong)'
    }
  }, "Thanks \u2014 talk soon.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Your name",
    placeholder: "Jane Doe"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    placeholder: "jane@studio.com"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Project",
    placeholder: "A portfolio for\u2026"
  }), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    fullWidth: true,
    onClick: () => setSent(true)
  }, "Send message")))));
}
window.Contact = Contact;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/published-portfolio/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/published-portfolio/Hero.jsx
try { (() => {
// Hero — the published portfolio landing view.
function Hero({
  go
}) {
  const {
    Button,
    Badge,
    Avatar
  } = window.SriHarshaPortfolioDesignSystem_65ee94;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      minHeight: 620,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(PhotoBg, {
    src: window.SH_PHOTOS.hero,
    wash: 0.45
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      maxWidth: 920,
      margin: '0 auto',
      padding: '0 24px',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    src: "https://i.pravatar.cc/120?img=33",
    name: "Sri Harsha",
    size: 44,
    ring: true,
    status: "online"
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Available for work")), /*#__PURE__*/React.createElement(Eyebrow, null, "Designer & Developer \xB7 Portfolio"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 'clamp(40px, 7vw, 76px)',
      lineHeight: 1.02,
      letterSpacing: '-0.035em',
      color: 'var(--text-strong)',
      margin: '14px 0 0',
      textWrap: 'balance'
    }
  }, "I craft interfaces that feel like ", /*#__PURE__*/React.createElement("span", {
    className: "sh-gradient-text"
  }, "light through glass"), "."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xl)',
      lineHeight: 1.55,
      color: 'var(--text-body)',
      maxWidth: '52ch',
      margin: '20px 0 0'
    }
  }, "Product design, brand systems, and front-end for teams who care about the last 5%."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 32,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: () => go('work')
  }, "View work"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary",
    onClick: () => go('contact')
  }, "Get in touch"))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/published-portfolio/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/published-portfolio/PhotoBg.jsx
try { (() => {
// Shared photographic background with light wash + slow drift.
function PhotoBg({
  src,
  blur = false,
  wash = 0.5,
  drift = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      zIndex: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '-4%',
      background: `url('${src}') center/cover`,
      filter: blur ? 'blur(4px)' : 'none',
      animation: drift ? 'sh-bg-drift var(--dur-ambient) var(--ease-in-out) infinite' : 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(180deg, rgba(255,255,255,${wash * 0.55}), rgba(255,247,240,${wash}))`
    }
  }));
}

// Section eyebrow label
function Eyebrow({
  children,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      color: 'var(--text-accent)',
      ...style
    }
  }, children);
}
window.PhotoBg = PhotoBg;
window.Eyebrow = Eyebrow;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/published-portfolio/PhotoBg.jsx", error: String((e && e.message) || e) }); }

// ui_kits/published-portfolio/ProjectDetail.jsx
try { (() => {
// ProjectDetail — a single case study view.
function ProjectDetail({
  id,
  go
}) {
  const {
    Button,
    Badge,
    GlassCard
  } = window.SriHarshaPortfolioDesignSystem_65ee94;
  const p = window.SH_PROJECTS.find(x => x.id === id) || window.SH_PROJECTS[0];
  const idx = window.SH_PROJECTS.indexOf(p);
  const next = window.SH_PROJECTS[(idx + 1) % window.SH_PROJECTS.length];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      minHeight: 640
    }
  }, /*#__PURE__*/React.createElement(PhotoBg, {
    src: p.cover,
    wash: 0.5
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      maxWidth: 880,
      margin: '0 auto',
      padding: '56px 24px 72px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: () => go('work'),
    iconLeft: /*#__PURE__*/React.createElement("span", null, "\u2190")
  }, "All work"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '20px 0 12px'
    }
  }, p.tags.map(t => /*#__PURE__*/React.createElement(Badge, {
    key: t,
    tone: "solid"
  }, t)), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, p.year)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 'clamp(34px,5.5vw,60px)',
      letterSpacing: '-0.035em',
      color: 'var(--text-strong)',
      margin: '0 0 16px',
      lineHeight: 1.04
    }
  }, p.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xl)',
      lineHeight: 1.55,
      color: 'var(--text-body)',
      maxWidth: '54ch',
      margin: '0 0 32px'
    }
  }, p.blurb), /*#__PURE__*/React.createElement(GlassCard, {
    strength: "strong",
    padding: "0",
    style: {
      overflow: 'hidden',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 320,
      background: `url('${p.cover}') center/cover`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16,
      marginBottom: 36
    }
  }, [['Role', 'Lead Designer'], ['Timeline', '12 weeks'], ['Team', '4 people']].map(([k, v]) => /*#__PURE__*/React.createElement(GlassCard, {
    key: k,
    strength: "standard",
    padding: "16px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--text-muted)',
      marginBottom: 6
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'var(--text-lg)',
      color: 'var(--text-strong)'
    }
  }, v)))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-md)',
      lineHeight: 1.7,
      color: 'var(--text-body)',
      maxWidth: '62ch',
      margin: '0 0 40px'
    }
  }, "We started by stripping the interface back to a single calm surface, then layered information through depth rather than borders \u2014 frosted panels that recede and advance as you move. The result reads instantly, even over a busy photographic backdrop."), /*#__PURE__*/React.createElement(GlassCard, {
    strength: "strong",
    interactive: true,
    padding: "20px 24px",
    onClick: () => go('project', next.id),
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--text-muted)'
    }
  }, "Next project"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'var(--text-xl)',
      color: 'var(--text-strong)'
    }
  }, next.title)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      color: 'var(--text-accent)'
    }
  }, "\u2192"))));
}
window.ProjectDetail = ProjectDetail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/published-portfolio/ProjectDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/published-portfolio/Work.jsx
try { (() => {
// Work — filterable project gallery in frosted glass cards.
function Work({
  go
}) {
  const {
    GlassCard,
    Badge,
    Tag
  } = window.SriHarshaPortfolioDesignSystem_65ee94;
  const [filter, setFilter] = React.useState('All');
  const filters = ['All', 'Product', 'Brand', 'Web'];
  const projects = window.SH_PROJECTS.filter(p => filter === 'All' || p.tags.includes(filter));
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      minHeight: 640,
      padding: '64px 0'
    }
  }, /*#__PURE__*/React.createElement(PhotoBg, {
    src: window.SH_PHOTOS.studio,
    wash: 0.6,
    blur: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      maxWidth: 1080,
      margin: '0 auto',
      padding: '0 24px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Selected work"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 'clamp(30px,4.5vw,48px)',
      letterSpacing: '-0.03em',
      color: 'var(--text-strong)',
      margin: '10px 0 24px'
    }
  }, "Things I\u2019ve made"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginBottom: 28,
      flexWrap: 'wrap'
    }
  }, filters.map(f => /*#__PURE__*/React.createElement(Tag, {
    key: f,
    selected: filter === f,
    onClick: () => setFilter(f)
  }, f))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: 20
    }
  }, projects.map(p => /*#__PURE__*/React.createElement(GlassCard, {
    key: p.id,
    strength: "strong",
    padding: "0",
    interactive: true,
    style: {
      overflow: 'hidden'
    },
    onClick: () => go('project', p.id)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 180,
      background: `url('${p.cover}') center/cover`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'var(--text-xl)',
      color: 'var(--text-strong)',
      margin: 0
    }
  }, p.title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, p.year)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      lineHeight: 1.5,
      color: 'var(--text-body)',
      margin: '8px 0 14px'
    }
  }, p.blurb), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, p.tags.map(t => /*#__PURE__*/React.createElement(Badge, {
    key: t,
    tone: "neutral",
    size: "sm"
  }, t)))))))));
}
window.Work = Work;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/published-portfolio/Work.jsx", error: String((e && e.message) || e) }); }

// ui_kits/published-portfolio/data.jsx
try { (() => {
// Demo content for the published portfolio.
const SH_PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=70',
  studio: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=70',
  coast: 'https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?w=1600&q=70',
  poppy: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1600&q=70'
};
const SH_PROJECTS = [{
  id: 'aurora',
  title: 'Aurora Banking',
  year: '2025',
  tags: ['Product', 'iOS'],
  cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=70',
  blurb: 'A calm, glass-forward banking app that makes saving feel effortless.'
}, {
  id: 'meadow',
  title: 'Meadow Studio',
  year: '2024',
  tags: ['Brand', 'Web'],
  cover: 'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?w=900&q=70',
  blurb: 'Identity & site for a landscape design studio rooted in the wild.'
}, {
  id: 'tide',
  title: 'Tide Health',
  year: '2024',
  tags: ['Product', 'Web'],
  cover: 'https://images.unsplash.com/photo-1559757175-08fda9d3f6c9?w=900&q=70',
  blurb: 'Patient dashboards that turn lab results into plain language.'
}, {
  id: 'lumen',
  title: 'Lumen Camera',
  year: '2023',
  tags: ['Hardware', 'UI'],
  cover: 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=900&q=70',
  blurb: 'Companion app for a mirrorless camera — fast, tactile, glassy.'
}];
window.SH_PHOTOS = SH_PHOTOS;
window.SH_PROJECTS = SH_PROJECTS;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/published-portfolio/data.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.GlassCard = __ds_scope.GlassCard;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.GlassNav = __ds_scope.GlassNav;

})();
