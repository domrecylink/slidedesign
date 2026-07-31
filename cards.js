/**
 * Recylink Card Kit — reusable card components for presentation decks.
 *
 * Ten custom elements, projection scale (not web scale). Drop the script in and
 * use the tags anywhere: inside a <section> of a deck, or in plain HTML.
 *
 *   <rec-metric   label="Toneladas" value="1.284" unit="t" description="…">
 *   <rec-person   name="María Soto" role="Operaciones" contribution="…">
 *   <rec-quote    text="…" attribution="…">
 *   <rec-info     icon="truck" title="…" body="…">
 *   <rec-compare  before="…" after="…" before-label="Antes" after-label="Después">
 *   <rec-section  number="01" title="…" subtitle="…">
 *   <rec-command  label="PowerShell · Claude Code">…comando como texto…</rec-command>
 *   <rec-flow     steps="Solicitud|Coordinación|Retiro|Certificado">
 *   <rec-table    columns="Material|Volumen" rows="Cartón|420 m³; Plástico|180 m³">
 *   <rec-callout  variant="warning" title="…" body="…">
 *
 * Every text attribute has a matching slot, so rich content works too — the
 * attribute is just the slot's fallback:
 *
 *   <rec-info icon="target" title="Meta 2026">
 *     Reducir <strong>18%</strong> el envío a relleno sanitario.
 *   </rec-info>
 *
 * In a .dc.html template load it from <helmet>:
 *   <helmet><script src="./cards.js"></script></helmet>
 *
 * Styles live in a shadow root, so slide-level CSS cannot leak in or out. The
 * webfont still applies — @font-face is document-scoped and inherits through.
 */
(() => {
  'use strict';
  if (window.__recCardsLoaded) return;
  window.__recCardsLoaded = true;

  /* ─── Tokens ───────────────────────────────────────────────────────────── */

  const T = {
    font: "'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    mono: "ui-monospace, 'Cascadia Mono', 'SFMono-Regular', Menlo, Consolas, monospace",
    surface: '#FFFFFF',
    border: '#E4E7EC',
    radius: '14px',
    ink: '#101828',
    inkSoft: '#475467',
    brand: '#0069A6',
    brandLight: '#B3DFF5',
    brandDark: '#00528B',
    brandTint: '#EAF4FB',
    successInk: '#05603A',
    successBg: '#D1FADF',
    neutralBg: '#F9FAFB',
    pad: '28px',
    // Terminal palette — light type on the deck's dark ink.
    codeBg: '#101828',
    codeInk: '#FCFCFD',
    codePrompt: '#5DCAA5',
    codeFlag: '#85B7EB',
    codeComment: '#667085',
    codeLabel: '#98A2B3',
    // Callout accents.
    warn: '#F79009',
    warnBg: '#FEF0C7',
    error: '#F04438',
    errorBg: '#FEE4E2',
    success: '#039855',
  };

  /* ─── Feather icons (MIT) — 24×24, stroke-based ────────────────────────── */

  const ICONS = {
    'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'alert-octagon': '<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'alert-triangle': '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    'bar-chart-2': '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    package: '<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    'refresh-cw': '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    'trending-up': '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  };

  /** Feather icon markup at `size` px. Unknown names fall back to `info`. */
  function icon(name, size) {
    const body = ICONS[name];
    if (!body) {
      console.warn(
        '[rec-cards] unknown Feather icon "' + name + '". Available: ' +
        Object.keys(ICONS).join(', ')
      );
    }
    return (
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (body || ICONS.info) +
      '</svg>'
    );
  }

  /* ─── Rhombus ──────────────────────────────────────────────────────────── */

  /**
   * The brand motif: a square rotated 45°. `size` is the square's side, so the
   * wrapper takes the diagonal (size × √2) and the box never overlaps whatever
   * sits next to it. Content is counter-rotated back to upright.
   */
  function rhombus(size, inner, cls) {
    const box = Math.round(size * 1.4142);
    return (
      '<span class="dia ' + (cls || '') + '" style="width:' + box + 'px;height:' + box + 'px" aria-hidden="true">' +
      '<span class="sq" style="width:' + size + 'px;height:' + size + 'px">' +
      '<span class="up">' + (inner || '') + '</span>' +
      '</span></span>'
    );
  }

  const esc = (s) =>
    String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  /** Split a `|`-separated attribute into trimmed, non-empty parts. */
  const parts = (s) =>
    String(s == null ? '' : s).split('|').map((x) => x.trim()).filter((x) => x !== '');

  /**
   * Strip the shared indentation from a block of source so a command written
   * indented inside a slide still starts at column 0 on screen.
   */
  function dedent(text) {
    const lines = String(text == null ? '' : text).replace(/\t/g, '  ').split('\n');
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
    const cut = indents.length ? Math.min.apply(null, indents) : 0;
    return lines.map((l) => l.slice(cut));
  }

  /**
   * Three-colour shell highlighting: prompt, flags, comments. Deliberately not
   * a full lexer — a slide only needs the eye to land on the right token.
   */
  function highlightLine(line) {
    const lead = line.match(/^\s*/)[0];
    const rest = line.slice(lead.length);
    if (rest === '') return '';
    if (rest.charAt(0) === '#') {
      return esc(lead) + '<span class="c">' + esc(rest) + '</span>';
    }
    let code = rest;
    let comment = '';
    const ci = rest.indexOf(' # ');
    if (ci !== -1) { code = rest.slice(0, ci); comment = rest.slice(ci); }

    let out = '';
    const prompt = code.match(/^(PS [^>]*>|[$>❯])[ ]?/);
    if (prompt) {
      out += '<span class="p">' + esc(prompt[1]) + '</span> ';
      code = code.slice(prompt[0].length);
    }
    out += esc(code).replace(/(^|\s)(--?[A-Za-z][\w-]*)/g, '$1<span class="f">$2</span>');
    return esc(lead) + out + (comment ? '<span class="c">' + esc(comment) + '</span>' : '');
  }

  /* ─── Shared card CSS ──────────────────────────────────────────────────── */

  const BASE = `
    :host {
      display: block;
      font-family: ${T.font};
      color: ${T.ink};
      -webkit-font-smoothing: antialiased;
    }
    * { box-sizing: border-box; }
    .card {
      position: relative;
      height: 100%;
      background: ${T.surface};
      border: 1px solid ${T.border};
      border-radius: ${T.radius};
      padding: ${T.pad};
    }
    .label {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: ${T.inkSoft};
    }
    .title { margin: 0; font-size: 20px; font-weight: 700; line-height: 1.25; }
    .body  { margin: 0; font-size: 16px; font-weight: 400; line-height: 1.5; color: ${T.inkSoft}; }
    .rule  { height: 1px; background: ${T.border}; border: 0; margin: 20px 0; }
    .dia { display: grid; place-items: center; flex: none; }
    .sq  { display: grid; place-items: center; transform: rotate(45deg); box-sizing: border-box; }
    .up  { display: grid; place-items: center; transform: rotate(-45deg); line-height: 1; }
    .stroke .sq { border: 1.5px solid ${T.brand}; }
  `;

  /* ─── Base class ───────────────────────────────────────────────────────── */

  class RecCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }
    connectedCallback() {
      this.render();
      /* Components that read their light DOM (rather than projecting it through
         a <slot>) have a timing problem: during HTML parsing the element is
         upgraded before its children exist, and a framework may append them a
         tick later. Watch instead of guessing. Renders only touch the shadow
         root, so this cannot loop. */
      if (this.constructor.readsChildren && !this._mo) {
        this._mo = new MutationObserver(() => this.render());
        this._mo.observe(this, { childList: true, characterData: true, subtree: true });
      }
    }
    disconnectedCallback() {
      if (this._mo) { this._mo.disconnect(); this._mo = null; }
    }
    attributeChangedCallback() { if (this.shadowRoot) this.render(); }
    /** Attribute value, or `fallback` when absent/empty. */
    attr(name, fallback) {
      const v = this.getAttribute(name);
      return v == null || v === '' ? (fallback == null ? '' : fallback) : v;
    }
    render() {
      this.shadowRoot.innerHTML =
        '<style>' + BASE + (this.constructor.css || '') + '</style>' + this.markup();
    }
  }

  /* ─── 01 · Métrica ─────────────────────────────────────────────────────── */

  class RecMetric extends RecCard {
    static get observedAttributes() { return ['label', 'value', 'unit', 'description']; }
    static css = `
      .card { padding-right: 76px; }
      .accent { position: absolute; top: 22px; right: 22px; }
      .value {
        display: flex; align-items: baseline; gap: 8px;
        margin: 18px 0 0; color: ${T.brand};
        font-size: 44px; font-weight: 700; line-height: 1.05; letter-spacing: -0.02em;
      }
      .unit { font-size: 24px; font-weight: 700; letter-spacing: 0; }
      .body { margin-top: 14px; }
    `;
    markup() {
      const unit = this.attr('unit');
      return (
        '<div class="card">' +
        rhombus(22, '', 'stroke accent') +
        '<p class="label">' + esc(this.attr('label')) + '</p>' +
        '<p class="value">' + esc(this.attr('value')) +
        (unit ? '<span class="unit">' + esc(unit) + '</span>' : '') + '</p>' +
        '<p class="body"><slot>' + esc(this.attr('description')) + '</slot></p>' +
        '</div>'
      );
    }
  }

  /* ─── 02 · Persona ─────────────────────────────────────────────────────── */

  class RecPerson extends RecCard {
    static get observedAttributes() { return ['name', 'role', 'initial', 'contribution']; }
    static css = `
      .head { display: flex; align-items: center; gap: 18px; }
      .sq { background: ${T.brandLight}; }
      .up {
        color: ${T.brandDark};
        font-size: 18px; font-weight: 700; letter-spacing: 0.01em;
      }
      .role { margin: 4px 0 0; font-size: 16px; font-weight: 400; color: ${T.inkSoft}; }
    `;
    markup() {
      const name = this.attr('name');
      const initial = this.attr('initial', name.trim().charAt(0).toUpperCase());
      return (
        '<div class="card">' +
        '<div class="head">' +
        rhombus(48, esc(initial)) +
        '<div><p class="title">' + esc(name) + '</p>' +
        '<p class="role">' + esc(this.attr('role')) + '</p></div>' +
        '</div>' +
        '<hr class="rule">' +
        '<p class="body"><slot>' + esc(this.attr('contribution')) + '</slot></p>' +
        '</div>'
      );
    }
  }

  /* ─── 03 · Destacado / Cita ────────────────────────────────────────────── */

  class RecQuote extends RecCard {
    static get observedAttributes() { return ['text', 'attribution']; }
    static css = `
      .card {
        border-left: 6px solid ${T.brand};
        border-radius: 0 ${T.radius} ${T.radius} 0;
        padding-left: 32px;
      }
      .quote {
        margin: 0;
        font-size: 24px; font-weight: 600; line-height: 1.4;
        letter-spacing: -0.01em; color: ${T.ink}; text-wrap: pretty;
      }
      .attribution { margin: 22px 0 0; font-size: 16px; font-weight: 400; color: ${T.inkSoft}; }
    `;
    markup() {
      const attribution = this.attr('attribution');
      return (
        '<div class="card">' +
        '<blockquote class="quote"><slot>' + esc(this.attr('text')) + '</slot></blockquote>' +
        (attribution ? '<p class="attribution">' + esc(attribution) + '</p>' : '') +
        '</div>'
      );
    }
  }

  /* ─── 04 · Info con ícono ──────────────────────────────────────────────── */

  class RecInfo extends RecCard {
    static get observedAttributes() { return ['icon', 'title', 'body']; }
    static css = `
      .up { color: ${T.brand}; }
      .title { margin: 20px 0 0; }
      .body { margin-top: 12px; }
    `;
    markup() {
      return (
        '<div class="card">' +
        rhombus(52, icon(this.attr('icon', 'info'), 22), 'stroke') +
        '<p class="title">' + esc(this.attr('title')) + '</p>' +
        '<p class="body"><slot>' + esc(this.attr('body')) + '</slot></p>' +
        '</div>'
      );
    }
  }

  /* ─── 05 · Antes → Después ─────────────────────────────────────────────── */

  class RecCompare extends RecCard {
    static get observedAttributes() {
      return ['label', 'before', 'after', 'before-label', 'after-label'];
    }
    static css = `
      .grid {
        display: grid; grid-template-columns: 1fr auto 1fr;
        align-items: stretch; gap: 20px;
      }
      .panel { border-radius: 10px; padding: 20px 22px; }
      .before { background: ${T.neutralBg}; border: 1px solid ${T.border}; }
      .after  { background: ${T.successBg}; border: 1px solid ${T.successBg}; }
      .panel .label { font-size: 14px; }
      .after .label { color: ${T.successInk}; }
      .panel .text { margin: 12px 0 0; font-size: 16px; font-weight: 400; line-height: 1.5; }
      .before .text { color: ${T.inkSoft}; }
      .after  .text { color: ${T.successInk}; }
      .arrow { display: grid; place-items: center; color: ${T.brand}; }
      .grid.spaced { margin-top: 22px; }
    `;
    markup() {
      const label = this.attr('label');
      return (
        '<div class="card">' +
        (label ? '<p class="label">' + esc(label) + '</p>' : '') +
        '<div class="grid' + (label ? ' spaced' : '') + '">' +
        '<div class="panel before">' +
        '<p class="label">' + esc(this.attr('before-label', 'Antes')) + '</p>' +
        '<p class="text"><slot name="before">' + esc(this.attr('before')) + '</slot></p>' +
        '</div>' +
        '<div class="arrow">' + icon('arrow-right', 26) + '</div>' +
        '<div class="panel after">' +
        '<p class="label">' + esc(this.attr('after-label', 'Después')) + '</p>' +
        '<p class="text"><slot name="after">' + esc(this.attr('after')) + '</slot></p>' +
        '</div>' +
        '</div></div>'
      );
    }
  }

  /* ─── 06 · Sección numerada ────────────────────────────────────────────── */

  class RecSection extends RecCard {
    static get observedAttributes() { return ['number', 'title', 'subtitle']; }
    static css = `
      .card { display: flex; align-items: center; gap: 24px; }
      .sq { background: ${T.brand}; }
      .up { color: ${T.surface}; font-size: 24px; font-weight: 700; letter-spacing: -0.01em; }
      .title { font-size: 22px; }
      .body { margin-top: 8px; }
    `;
    markup() {
      const subtitle = this.attr('subtitle');
      return (
        '<div class="card">' +
        rhombus(72, esc(this.attr('number'))) +
        '<div><p class="title">' + esc(this.attr('title')) + '</p>' +
        (subtitle ? '<p class="body"><slot>' + esc(subtitle) + '</slot></p>' : '') +
        '</div></div>'
      );
    }
  }

  /* ─── 07 · Bloque de comando ───────────────────────────────────────────── */

  class RecCommand extends RecCard {
    static readsChildren = true;
    static get observedAttributes() { return ['label', 'code']; }
    static css = `
      .card {
        background: ${T.codeBg};
        border-color: ${T.codeBg};
        padding: 0;
        overflow: hidden;
      }
      .bar {
        display: flex; align-items: center; gap: 14px;
        padding: 16px 24px;
        border-bottom: 1px solid rgba(252,252,253,0.12);
      }
      .bar .sq { border: 1.5px solid ${T.brandLight}; }
      .bar .label { color: ${T.codeLabel}; font-size: 14px; }
      pre {
        margin: 0;
        padding: 24px;
        font-family: ${T.mono};
        font-size: 16px;
        line-height: 1.65;
        color: ${T.codeInk};
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        tab-size: 2;
      }
      .p { color: ${T.codePrompt}; }
      .f { color: ${T.codeFlag}; }
      .c { color: ${T.codeComment}; }
    `;
    markup() {
      const label = this.attr('label');
      const source = this.attr('code', this.textContent);
      const lines = dedent(source).map(highlightLine).join('\n');
      return (
        '<div class="card">' +
        (label
          ? '<div class="bar">' + rhombus(16) + '<p class="label">' + esc(label) + '</p></div>'
          : '') +
        '<pre>' + lines + '</pre>' +
        '</div>'
      );
    }
  }

  /* ─── 08 · Diagrama de flujo ───────────────────────────────────────────── */

  class RecFlow extends RecCard {
    static get observedAttributes() { return ['label', 'steps']; }
    static NODE = 140;                       // side of the square, before rotation
    static css = `
      .card { display: flex; flex-direction: column; gap: 24px; }
      .flow {
        display: flex; align-items: center; justify-content: center;
        gap: 12px; flex-wrap: wrap;
      }
      .node .sq { background: ${T.brandTint}; border: 1.5px solid ${T.brand}; }
      .node .up { color: ${T.brandDark}; }
      .node.final .sq { background: ${T.brand}; border-color: ${T.brand}; }
      .node.final .up { color: ${T.surface}; }
      .nt {
        display: block;
        font-size: 15px; font-weight: 600; line-height: 1.25;
        text-align: center; text-wrap: balance;
      }
      .link { display: grid; place-items: center; color: ${T.brand}; flex: none; }
    `;
    markup() {
      const label = this.attr('label');
      const steps = parts(this.attr('steps'));
      const size = RecFlow.NODE;
      /* A centred text block of height h inside a diamond of diagonal D has
         D − h of usable width at its widest row, not the D/2 of the inscribed
         square — the square is only the limit for text that fills the full
         height. Budget h ≈ 2.5 lines and the sloped edges stay clear. */
      const diagonal = Math.round(size * 1.4142);
      const textWidth = diagonal - 50;
      const nodes = steps.map((step, i) => {
        const last = i === steps.length - 1;
        const inner = '<span class="nt" style="width:' + textWidth + 'px">' + esc(step) + '</span>';
        return (
          (i ? '<span class="link">' + icon('arrow-right', 30) + '</span>' : '') +
          rhombus(size, inner, 'node' + (last ? ' final' : ''))
        );
      }).join('');
      return (
        '<div class="card">' +
        (label ? '<p class="label">' + esc(label) + '</p>' : '') +
        '<div class="flow">' + nodes + '</div>' +
        '</div>'
      );
    }
  }

  /* ─── 09 · Tabla ───────────────────────────────────────────────────────── */

  class RecTable extends RecCard {
    static readsChildren = true;
    static get observedAttributes() { return ['columns', 'rows', 'align']; }
    static css = `
      .card { padding: 0; overflow: hidden; }
      .scroll { overflow-x: auto; }
      table { width: 100%; border-collapse: collapse; font-size: 16px; }
      th {
        background: ${T.brand}; color: ${T.surface};
        font-weight: 700; text-align: left;
        padding: 16px 24px; white-space: nowrap;
      }
      td { padding: 16px 24px; border-top: 1px solid ${T.border}; color: ${T.inkSoft}; line-height: 1.45; }
      tbody tr:nth-child(even) { background: ${T.neutralBg}; }
      tbody tr:first-child td { border-top: 0; }
      td:first-child { font-weight: 600; color: ${T.ink}; }
      .r { text-align: right; font-variant-numeric: tabular-nums; }
    `;
    /** Prefer a real <table> in the light DOM; fall back to the attributes. */
    data() {
      const src = this.querySelector('table');
      if (src && src.rows.length) {
        const all = [...src.rows].map((r) => [...r.cells].map((c) => c.textContent.trim()));
        const firstCell = src.rows[0].cells[0];
        const hasHead = !!src.tHead || (firstCell && firstCell.tagName === 'TH');
        return hasHead
          ? { columns: all[0], rows: all.slice(1) }
          : { columns: [], rows: all };
      }
      return {
        columns: parts(this.attr('columns')),
        rows: String(this.attr('rows')).split(';').map(parts).filter((r) => r.length),
      };
    }
    markup() {
      const { columns, rows } = this.data();
      const align = parts(this.attr('align'));
      const cls = (i) => (align[i] === 'right' ? ' class="r"' : '');
      const head = columns.length
        ? '<thead><tr>' + columns.map((c, i) => '<th' + cls(i) + '>' + esc(c) + '</th>').join('') + '</tr></thead>'
        : '';
      const body = '<tbody>' + rows.map((r) =>
        '<tr>' + r.map((c, i) => '<td' + cls(i) + '>' + esc(c) + '</td>').join('') + '</tr>'
      ).join('') + '</tbody>';
      return '<div class="card"><div class="scroll"><table>' + head + body + '</table></div></div>';
    }
  }

  /* ─── 10 · Callout ─────────────────────────────────────────────────────── */

  const VARIANTS = {
    info:    { accent: T.brand, bg: T.brandTint, icon: 'info' },
    warning: { accent: T.warn,  bg: T.warnBg,    icon: 'alert-triangle' },
    error:   { accent: T.error, bg: T.errorBg,   icon: 'alert-octagon' },
    success: { accent: T.success, bg: T.successBg, icon: 'check-circle' },
  };

  class RecCallout extends RecCard {
    static get observedAttributes() { return ['variant', 'icon', 'title', 'body']; }
    static css = `
      .card {
        display: flex; align-items: flex-start; gap: 18px;
        border-radius: 0 ${T.radius} ${T.radius} 0;
        padding: 24px 28px;
      }
      .ico { flex: none; display: grid; place-items: center; margin-top: 1px; }
      .title { margin: 0 0 8px; }
      .body { margin: 0; }
    `;
    markup() {
      const key = this.attr('variant', 'info');
      const v = VARIANTS[key];
      if (!v) {
        console.warn(
          '[rec-cards] unknown rec-callout variant "' + key + '". Use: ' +
          Object.keys(VARIANTS).join(', ')
        );
      }
      const { accent, bg, icon: fallbackIcon } = v || VARIANTS.info;
      const title = this.attr('title');
      return (
        '<div class="card" style="background:' + bg + ';border:1px solid ' + bg +
        ';border-left:5px solid ' + accent + '">' +
        '<span class="ico" style="color:' + accent + '">' +
        icon(this.attr('icon', fallbackIcon), 24) + '</span>' +
        '<div>' +
        (title ? '<p class="title">' + esc(title) + '</p>' : '') +
        '<p class="body"><slot>' + esc(this.attr('body')) + '</slot></p>' +
        '</div></div>'
      );
    }
  }

  /* ─── Registration ─────────────────────────────────────────────────────── */

  const TAGS = {
    'rec-metric': RecMetric,
    'rec-person': RecPerson,
    'rec-quote': RecQuote,
    'rec-info': RecInfo,
    'rec-compare': RecCompare,
    'rec-section': RecSection,
    'rec-command': RecCommand,
    'rec-flow': RecFlow,
    'rec-table': RecTable,
    'rec-callout': RecCallout,
  };

  for (const [tag, cls] of Object.entries(TAGS)) {
    if (!customElements.get(tag)) customElements.define(tag, cls);
  }

  // Exposed for tooling and for decks that want the motif or an icon inline.
  window.RecCards = { tokens: T, icons: ICONS, icon, rhombus };
})();
