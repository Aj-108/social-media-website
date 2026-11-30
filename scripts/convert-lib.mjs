// Converts the <main> of a Stitch export into TSX. Page-specific React behaviour
// is attached to individual nodes by the rules in specs.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const SOURCE = path.resolve(ROOT, '../stitch_grow_with_us_agency_platform');

export const ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  'services-content-creation': '/services/content-creation',
  'services-social-media-management': '/services/social-media-management',
  'services-graphic-design': '/services/graphic-design',
  'services-paid-advertising': '/services/paid-advertising',
  'services-qr-ordering': '/services/qr-ordering',
  'services-automation': '/services/automation',
  'services-website-development': '/services/website-development',
  'services-google-business-profile': '/services/google-business-profile',
  pricing: '/pricing',
  demos: '/demos',
  'restaurant-website-demo': '/demos/restaurant-website',
  'qr-ordering-demo': '/demos/qr-ordering',
  'automation-demo': '/services/automation#automation-demo',
  'order-management-demo': '/demos/order-management',
  'our-work': '/our-work',
  contact: '/contact',
  'privacy-policy': '/privacy-policy',
  'terms-and-conditions': '/terms-and-conditions',
};

// Links that point at the generic "services" path but sit inside a specific service card.
const SERVICE_TITLES = {
  'professional content creation': '/services/content-creation',
  'social media management': '/services/social-media-management',
  'graphic designing & promotions': '/services/graphic-design',
  'graphic designing & event promotions': '/services/graphic-design',
  'paid advertising': '/services/paid-advertising',
  'qr menu & table ordering': '/services/qr-ordering',
  'whatsapp & instagram automation': '/services/automation',
  'restaurant website development': '/services/website-development',
  'google business profile management': '/services/google-business-profile',
};

/* ---------- DOM helpers ---------- */
export const attr = (n, name) => n.attrs?.find((a) => a.name === name)?.value;
export const classes = (n) => (attr(n, 'class') ?? '').split(/\s+/).filter(Boolean);
export const elements = (n) => (n.childNodes ?? []).filter((c) => c.tagName);
export const textOf = (n) =>
  n.nodeName === '#text' ? n.value : (n.childNodes ?? []).map(textOf).join('');
export function findAll(root, test, out = []) {
  if (root.tagName && test(root)) out.push(root);
  root.childNodes?.forEach((c) => findAll(c, test, out));
  return out;
}
export const byId = (id) => (n) => attr(n, 'id') === id;
export const byClass = (c) => (n) => classes(n).includes(c);
export const byAttr = (name) => (n) => attr(n, name) !== undefined;

/* ---------- node annotations ---------- */
const meta = (n) => (n.jsx ??= { props: {} });
const q = (s) => JSON.stringify(s);

/** Set a JSX prop to a raw JS expression. */
export function set(n, name, expr) {
  meta(n).props[name] = expr;
}
/** Swap between two class lists depending on `cond`; all other classes are kept. */
export function toggle(n, cond, on, off) {
  const drop = new Set(`${on} ${off}`.split(/\s+/));
  const base = classes(n).filter((c) => !drop.has(c));
  meta(n).cls = `clsx(${q(base.join(' '))}, (${cond}) ? ${q(on)} : ${q(off)})`;
}
export const showIf = (n, cond) => toggle(n, cond, '', 'hidden');
/** Replace the element's children with raw JSX. */
export function content(n, jsx) {
  meta(n).children = jsx;
}
export function append(n, jsx) {
  meta(n).append = jsx;
}
/** Move this subtree into its own component file. */
export function extract(n, spec) {
  meta(n).extract = spec;
}

/* ---------- serialisation ---------- */
const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'source', 'area', 'col', 'wbr']);
const BLOCK = new Set(
  ('address article aside blockquote dialog div dl dt dd fieldset figcaption figure footer form ' +
    'h1 h2 h3 h4 h5 h6 header hr li main nav ol p section table tbody td tfoot th thead tr ul ' +
    'option select').split(' '),
);
const RENAME = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', maxlength: 'maxLength',
  minlength: 'minLength', autocomplete: 'autoComplete', readonly: 'readOnly',
  colspan: 'colSpan', rowspan: 'rowSpan', crossorigin: 'crossOrigin', srcset: 'srcSet',
  autofocus: 'autoFocus', novalidate: 'noValidate', playsinline: 'playsInline',
  autoplay: 'autoPlay', 'xlink:href': 'xlinkHref',
};
const NUMERIC = new Set(['rows', 'cols', 'tabIndex', 'maxLength', 'minLength', 'colSpan', 'rowSpan']);
const BOOLEAN = new Set(['required', 'disabled', 'readOnly', 'multiple', 'autoFocus', 'noValidate', 'open']);

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function styleObject(css) {
  const entries = css
    .split(/;(?![^(]*\))/)
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const i = d.indexOf(':');
      const key = d.slice(0, i).trim();
      const name = key.startsWith('--') ? q(key) : camel(key);
      return `${name}: ${q(d.slice(i + 1).trim())}`;
    });
  return `{ ${entries.join(', ')} }`;
}

function propString(name, value) {
  return !/["\\\n]/.test(value) && !value.includes('&') ? `${name}="${value}"` : `${name}={${q(value)}}`;
}

export function createRenderer(ctx) {
  function serviceRoute(a) {
    const own = textOf(a).replace(/\s+/g, ' ').toLowerCase();
    for (const [title, route] of Object.entries(SERVICE_TITLES)) if (own.includes(title)) return route;
    for (let p = a.parentNode, depth = 0; p && depth < 5; p = p.parentNode, depth++) {
      const heads = findAll(p, (n) => /^h[2-4]$/.test(n.tagName))
        .map((h) => textOf(h).replace(/\s+/g, ' ').trim().toLowerCase())
        .filter((t) => SERVICE_TITLES[t]);
      if (heads.length === 1) return SERVICE_TITLES[heads[0]];
      if (heads.length > 1) break;
    }
    return null;
  }

  function attributes(n) {
    const m = n.jsx ?? { props: {} };
    const props = m.props;
    const out = [];
    let tag = n.tagName;
    const type = attr(n, 'type');
    const dataPath = attr(n, 'data-path');
    let isLink = false;

    if (dataPath !== undefined) {
      if (tag === 'a' && ROUTES[dataPath]) {
        const to = (dataPath === 'services' && serviceRoute(n)) || ROUTES[dataPath];
        tag = 'Link';
        isLink = true;
        ctx.uses.add('Link');
        out.push(`to="${to}"`);
      } else ctx.warnings.push(`data-path on <${tag}>: ${dataPath}`);
    }

    for (const { name, value, prefix } of n.attrs) {
      let key = prefix ? `${prefix}:${name}` : name;
      if (key === 'data-path' || key === 'data-alt' || (isLink && key === 'href')) continue;
      if (key.startsWith('on')) {
        if (!Object.keys(props).some((p) => p.toLowerCase() === key.toLowerCase() || p === 'onChange'))
          ctx.warnings.push(`unhandled ${key}="${value}"`);
        continue;
      }
      if (RENAME[key]) key = RENAME[key];
      else if (!key.startsWith('data-') && !key.startsWith('aria-') && key.includes('-')) key = camel(key);

      if (key === 'checked') {
        if (!('checked' in props)) out.push('defaultChecked');
        continue;
      }
      if (key === 'selected') continue;
      if (key === 'value' && (tag === 'input' || tag === 'textarea') && !['radio', 'checkbox', 'submit', 'button'].includes(type)) {
        if (!('value' in props)) out.push(propString('defaultValue', value));
        continue;
      }
      if (key in props || (key === 'className' && m.cls)) continue;
      if (key === 'style') out.push(`style={${styleObject(value)}}`);
      else if (NUMERIC.has(key)) out.push(`${key}={${Number(value)}}`);
      else if (BOOLEAN.has(key)) out.push(key);
      else out.push(propString(key, value));
    }

    if (tag === 'select' && !('value' in props)) {
      const chosen = findAll(n, (c) => c.tagName === 'option' && attr(c, 'selected') !== undefined)[0];
      if (chosen) out.push(propString('defaultValue', attr(chosen, 'value') ?? textOf(chosen)));
    }
    if (tag === 'textarea' && textOf(n).trim()) out.push(propString('defaultValue', textOf(n).trim()));
    if (tag === 'img' && ctx.lazy && attr(n, 'loading') === undefined) out.push('loading="lazy"');

    if (m.cls) {
      ctx.uses.add('clsx');
      out.push(`className={${m.cls}}`);
    }
    for (const [key, expr] of Object.entries(props)) out.push(`${key}={${expr}}`);
    return { tag, out };
  }

  function children(n) {
    const kids = (n.childNodes ?? []).filter((c) => c.nodeName !== '#comment');
    const parentIsBox = BLOCK.has(n.tagName) || n.tagName === 'button' || classes(n).some((c) => /^(inline-)?(flex|grid)$/.test(c));
    const flexOrGrid = classes(n).some((c) => /^(inline-)?(flex|grid)$/.test(c));
    const isBlock = (c) => c?.tagName && (BLOCK.has(c.tagName) || c.tagName === 'br');
    const parts = [];
    kids.forEach((c, i) => {
      if (c.nodeName !== '#text') return parts.push(node(c));
      let t = c.value.replace(/[ \t\r\n\f]+/g, ' ');
      const prev = kids[i - 1];
      const next = kids[i + 1];
      if (t === ' ' && (flexOrGrid || isBlock(prev) || isBlock(next) || (parentIsBox && (!prev || !next)))) return;
      if ((parentIsBox && !prev) || isBlock(prev)) t = t.replace(/^ /, '');
      if ((parentIsBox && !next) || isBlock(next)) t = t.replace(/ $/, '');
      if (!t) return;
      const unsafe = /[{}<>&]/.test(t) || t !== t.trim() || t.includes(' ');
      parts.push(unsafe ? `{${q(t)}}` : t);
    });
    return parts.join('\n');
  }

  function element(n) {
    const m = n.jsx;
    const { tag, out } = attributes(n);
    const open = [tag, ...out].join(' ');
    let inner = '';
    if (tag !== 'textarea') inner = m?.children ?? children(n);
    if (m?.append) inner += `\n${m.append}`;
    if (VOID.has(tag) || !inner) return `<${open} />`;
    return `<${open}>\n${inner}\n</${tag}>`;
  }

  function node(n) {
    if (n.jsx?.extract) {
      const { name, usage } = n.jsx.extract;
      const spec = n.jsx.extract;
      delete n.jsx.extract;
      ctx.extract(spec, n);
      return usage ?? `<${name} />`;
    }
    return element(n);
  }

  return { node, children };
}

export function loadMain(page) {
  const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/url-map.json'), 'utf8'));
  let html = fs.readFileSync(path.join(SOURCE, page, 'code.html'), 'utf8');
  // longest first so no URL is replaced by a shorter prefix of itself
  for (const url of Object.keys(map).sort((a, b) => b.length - a.length)) html = html.replaceAll(url, map[url]);
  html = html.replace(/https:\/\/lh3\.googleusercontent\.com\/aida\/[^"'()\s<>]+/g, '/images/avatar.svg');
  return findAll(parse(html), (n) => n.tagName === 'main')[0];
}

const isDynamic = (n) => Boolean(n.jsx) || (n.childNodes ?? []).some(isDynamic);

function pascal(text) {
  return text
    .replace(/&/g, ' and ')
    .replace(/[’']/g, '')
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .slice(0, 5)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join('');
}

export function convert(spec) {
  const main = loadMain(spec.page);
  const rel = (file) => {
    const depth = file.split('/').length - 1;
    return depth ? '../'.repeat(depth) : './';
  };
  const warnings = [];
  const files = [];

  const prepared = spec.rules?.(main) ?? {};

  function emit(file, name, extraImports, build) {
    const ctx = { uses: new Set(), warnings, lazy: false };
    ctx.extract = (s, n) =>
      emit(s.file, s.name, s.imports, (r) => ({ signature: s.signature, hooks: s.hooks, jsx: r.node(n) }));
    const renderer = createRenderer(ctx);
    const { signature = '', hooks = '', jsx, top = '', after = '' } = build(renderer, ctx);
    const imports = [];
    if (ctx.uses.has('Link')) imports.push(`import { Link } from 'react-router-dom';`);
    if (ctx.uses.has('clsx')) imports.push(`import clsx from 'clsx';`);
    for (const line of extraImports ?? []) imports.push(line.replaceAll('@/', rel(file)));
    const code = [
      imports.join('\n'),
      top,
      `export default function ${name}(${signature}) {\n${hooks}\n  return (\n${jsx}\n  );\n}`,
      after,
    ]
      .filter(Boolean)
      .join('\n\n');
    files.push({ file, code: `${code}\n` });
  }

  emit(spec.file, spec.name, [`import PageMeta from '@/components/ui/PageMeta';`, ...(prepared.imports ?? [])], (r, ctx) => {
    // Hoist untouched sections into named components to keep the page readable.
    const sections = [];
    const taken = new Set([spec.name]);
    const containers = [main, ...elements(main).filter((c) => c.tagName === 'div')];
    let index = 0;
    for (const container of containers) {
      for (const child of elements(container)) {
        if (!['section', 'header'].includes(child.tagName)) continue;
        const first = index++ === 0;
        if (isDynamic(child)) continue;
        const heading = findAll(child, (n) => /^h[1-3]$/.test(n.tagName))[0];
        let name = `${(heading && pascal(textOf(heading))) || `Block${index}`}Section`;
        if (/^\d/.test(name)) name = `S${name}`;
        while (taken.has(name)) name += 'Alt';
        taken.add(name);
        ctx.lazy = !first;
        sections.push(`function ${name}() {\n  return (\n${r.node(child)}\n  );\n}`);
        child.jsx = { props: {}, extract: { name, inline: true } };
      }
    }
    const inlineExtract = ctx.extract;
    ctx.extract = (s, n) => (s.inline ? null : inlineExtract(s, n));
    ctx.lazy = false;
    const body = [r.children(main), main.jsx?.append].filter(Boolean).join('\n');
    const metaTag = `<PageMeta title=${q(spec.title)} description=${q(spec.description)} />`;
    return {
      top: prepared.top,
      hooks: prepared.hooks,
      jsx: `<>\n${metaTag}\n${body}\n</>`,
      after: sections.join('\n\n'),
    };
  });

  return { files, warnings };
}
