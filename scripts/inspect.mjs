import fs from 'node:fs'; import { parse } from 'parse5';
const [page] = process.argv.slice(2);
const html = fs.readFileSync(`../stitch_grow_with_us_agency_platform/${page}/code.html`, 'utf8');
const attr = (n, a) => n.attrs?.find((x) => x.name === a)?.value;
const text = (n) => n.nodeName === '#text' ? n.value : (n.childNodes ?? []).map(text).join('');
let main; (function f(n) { if (n.nodeName === 'main') main = n; n.childNodes?.forEach(f); })(parse(html));
const seen = {};
(function walk(n) {
  if (n.attrs) {
    const hit = n.attrs.some((a) => a.name === 'id' || a.name.startsWith('data-') && a.name !== 'data-path' && a.name !== 'data-alt' || a.name.startsWith('on')) || ['input','select','textarea','button','form','dialog'].includes(n.nodeName);
    if (hit) {
      const a = n.attrs.filter((x) => !['data-alt','src','alt'].includes(x.name));
      const cls = attr(n, 'class') ?? '';
      const key = n.nodeName + a.filter(x=>x.name==='class').map(x=>x.value).join();
      const short = seen[key]; seen[key] = 1;
      console.log(`<${n.nodeName} ${a.map((x) => x.name === 'class' ? (short ? 'class=…same' : `class="${x.value}"`) : `${x.name}="${x.value.slice(0, 60)}"`).join(' ')}> ${text(n).replace(/\s+/g, ' ').trim().slice(0, 50)}`);
    }
  }
  n.childNodes?.forEach(walk);
})(main);
