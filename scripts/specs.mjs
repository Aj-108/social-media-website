// One entry per exported page: where it goes, and the React behaviour that
// replaces the page's original inline <script>.
import {
  attr, classes, elements, textOf, findAll, byId, byClass, byAttr,
  set, toggle, showIf, content, append, extract,
} from './convert-lib.mjs';

const q = (s) => JSON.stringify(s);
const one = (root, test) => {
  const hit = findAll(root, test)[0];
  if (!hit) throw new Error('rule target not found');
  return hit;
};
const each = (root, test, fn) => {
  const hits = findAll(root, test);
  if (!hits.length) throw new Error('rule targets not found');
  hits.forEach(fn);
  return hits;
};
const ids = (root) => (id) => one(root, byId(id));
const icon = (root) => one(root, byClass('material-symbols-outlined'));
const withOnclick = (root, prefix, fn) =>
  each(root, (n) => attr(n, 'onclick')?.startsWith(prefix), fn);
const onclickArg = (n) => attr(n, 'onclick').match(/'(.*)'/s)[1];

/* Pill/tab group backed by one state value. */
function tabs(root, test, key, state, setter, on, off) {
  each(root, test, (n) => {
    const value = q(key(n));
    toggle(n, `${state} === ${value}`, on, off);
    set(n, 'onClick', `() => ${setter}(${value})`);
  });
}
const data = (name) => (n) => attr(n, name);

export const specs = [
  {
    page: 'home_page', file: 'pages/Home.tsx', name: 'Home', title: 'Grow With US. | Creative • Marketing • Technology',
    description: 'Creative, marketing and technology for restaurants and cafés in Chandigarh & Mohali.',
    rules(m) {
      const steps = findAll(m, byClass('journey-step'));
      steps.forEach((step, i) => {
        toggle(step, `activeStep === ${i}`, 'bg-surface-container-high', 'bg-surface-container');
        set(step, 'onClick', `() => setActiveStep(${i})`);
        toggle(one(step, (n) => n !== step && n.tagName === 'div'), `activeStep === ${i}`,
          'bg-secondary text-on-secondary', 'bg-surface-container-highest text-on-surface');
      });
      const bar = ids(m)('journey-progress');
      set(bar, 'style', `{ width: activeStep === 0 ? '16.66%' : \`\${((activeStep + 1) / ${steps.length}) * 100}%\` }`);
      return { imports: [`import { useState } from 'react';`], hooks: `  const [activeStep, setActiveStep] = useState(0);` };
    },
  },
  {
    page: 'about_us_page', file: 'pages/About.tsx', name: 'About', title: 'About | Grow With US.',
    description: 'Why Grow With US. exists: our mission, values and how we help hospitality brands grow.',
  },
  {
    page: 'services_overview_page', file: 'pages/ServicesOverview.tsx', name: 'ServicesOverview', title: 'Services | Grow With US.',
    description: 'Content, social media, design, ads, QR ordering, automation, websites and Google Business Profile.',
    rules(m) {
      tabs(m, byClass('filter-tab'), data('data-filter'), 'filter', 'setFilter',
        'bg-secondary text-on-secondary', 'bg-surface-container-high text-on-surface-variant');
      each(m, byClass('service-card'), (n) => {
        const cats = q(attr(n, 'data-category').split(' '));
        showIf(n, `filter === 'all' || ${cats}.includes(filter)`);
      });
      tabs(m, byClass('goal-btn'), data('data-goal'), 'goal', 'setGoal',
        'bg-secondary text-on-secondary', 'bg-surface-container text-on-surface');
      content(ids(m)('goal-title'), '{selected.title}');
      content(ids(m)('goal-summary'), '{selected.summary}');
      content(ids(m)('goal-services-list'), `{selected.services.map((service) => (
<div key={service.name} className="bg-surface-container-high rounded-lg p-space-md flex flex-col justify-between gap-space-xs">
<span className="font-label-sm text-label-sm uppercase text-secondary">{service.tag}</span>
<div className="font-title-lg text-title-lg text-on-surface">{service.name}</div>
</div>
))}`);
      return {
        imports: [`import { useState } from 'react';`, `import { goalsData, type GoalsDataKey } from '@/data/services';`],
        hooks: `  const [filter, setFilter] = useState('all');
  const [goal, setGoal] = useState<GoalsDataKey>('visibility');
  const selected = goalsData[goal];`,
      };
    },
  },
  {
    page: 'professional_content_creation_page', file: 'pages/services/ContentCreation.tsx', name: 'ContentCreation',
    title: 'Professional Content Creation | Grow With US.', description: 'Cinematic food photography, reels and video production for restaurants and cafés.',
    rules(m) {
      each(m, byClass('demo-video-card'), (card, i) => {
        const btn = one(card, byClass('demo-play-btn'));
        set(btn, 'onClick', `() => togglePlay(${i})`);
        content(icon(btn), `{playing[${i}] ? 'pause' : 'play_arrow'}`);
        const status = one(card, byClass('demo-status'));
        const original = textOf(status).trim();
        content(status, `{playing[${i}] === undefined ? ${q(original)} : playing[${i}] ? 'Playing Demo...' : 'Paused'}`);
        toggle(status, `playing[${i}]`, 'text-secondary', 'text-on-surface-variant');
        const bar = one(card, byClass('demo-progress'));
        const width = attr(bar, 'style')?.match(/width:\s*([^;]+)/)?.[1] ?? '';
        set(bar, 'style', `{ width: playing[${i}] === undefined ? ${width ? q(width) : 'undefined'} : playing[${i}] ? '78%' : '0%' }`);
      });
      each(m, byClass('style-tab'), (n) => {
        const key = q(attr(n, 'data-style'));
        toggle(n, `style === ${key}`, 'bg-surface-container-high text-on-surface', 'bg-surface-container-low text-on-surface-variant');
        set(n, 'onClick', `() => setStyle(${key})`);
        const ic = findAll(n, byClass('material-symbols-outlined')).at(-1);
        toggle(ic, `style === ${key}`, 'text-secondary', '');
      });
      for (const [id, field] of [['benefit-tag', 'tag'], ['benefit-stat-1', 'stat1'], ['benefit-label-1', 'label1'], ['benefit-stat-2', 'stat2'], ['benefit-label-2', 'label2']])
        content(ids(m)(id), `{styleData[style].${field}}`);
      return {
        imports: [`import { useState } from 'react';`, `import { styleData, type StyleDataKey } from '@/data/contentStyles';`],
        hooks: `  const [playing, setPlaying] = useState<Record<number, boolean>>({});
  const [style, setStyle] = useState<StyleDataKey>('editorial');
  const togglePlay = (id: number) => setPlaying((prev) => ({ ...prev, [id]: !prev[id] }));`,
      };
    },
  },
  {
    page: 'social_media_management_page', file: 'pages/services/SocialMediaManagement.tsx', name: 'SocialMediaManagement',
    title: 'Social Media Management | Grow With US.', description: 'Instagram management, content strategy and reporting for restaurants and cafés.',
    rules(m) {
      let initial = null;
      each(m, byClass('faq-item'), (item, i) => {
        const answer = one(item, byClass('faq-answer'));
        if (!classes(answer).includes('hidden')) initial = i;
        set(item, 'onClick', `() => setOpenFaq(openFaq === ${i} ? null : ${i})`);
        set(item, 'onKeyDown', `onActivate(() => setOpenFaq(openFaq === ${i} ? null : ${i}))`);
        set(item, 'role', `'button'`);
        set(item, 'tabIndex', '0');
        set(item, 'aria-expanded', `openFaq === ${i}`);
        showIf(answer, `openFaq === ${i}`);
        set(one(item, byClass('faq-icon')), 'style', `{ transform: openFaq === ${i} ? 'rotate(180deg)' : 'rotate(0deg)' }`);
      });
      return {
        imports: [`import { useState } from 'react';`, `import { onActivate } from '@/lib/a11y';`],
        hooks: `  const [openFaq, setOpenFaq] = useState<number | null>(${initial});`,
      };
    },
  },
  {
    page: 'graphic_designing_event_promotions_page', file: 'pages/services/GraphicDesign.tsx', name: 'GraphicDesign',
    title: 'Graphic Designing & Event Promotions | Grow With US.', description: 'Event flyers, menu designs, festival creatives and TV visuals that get noticed.',
    rules(m) {
      tabs(m, byClass('filter-btn'), data('data-filter'), 'filter', 'setFilter',
        'bg-secondary text-on-secondary', 'bg-surface-container-high text-on-surface-variant');
      const items = [];
      each(m, byClass('gallery-item'), (n, i) => {
        items.push({
          src: attr(one(n, (c) => c.tagName === 'img'), 'src'),
          title: attr(n, 'data-title') ?? '', label: attr(n, 'data-label') ?? '', desc: attr(n, 'data-desc') ?? '',
        });
        showIf(n, `filter === 'all' || filter === ${q(attr(n, 'data-category'))}`);
        set(n, 'onClick', `() => setLightbox(${i})`);
        set(n, 'onKeyDown', `onActivate(() => setLightbox(${i}))`);
        set(n, 'role', `'button'`);
        set(n, 'tabIndex', '0');
      });
      const $ = ids(m);
      const modal = $('lightbox-modal');
      toggle(modal, 'item', 'flex', 'hidden');
      set(modal, 'onClick', `(e: React.MouseEvent) => { if (e.target === e.currentTarget) close(); }`);
      set($('lightbox-close'), 'onClick', 'close');
      set($('lightbox-img'), 'src', 'item?.src');
      set($('lightbox-img'), 'alt', `item?.title ?? 'Design preview'`);
      content($('lightbox-label'), '{item?.label}');
      content($('lightbox-title'), '{item?.title}');
      content($('lightbox-desc'), '{item?.desc}');
      return {
        imports: [`import { useCallback, useState } from 'react';`, `import { useEscapeKey } from '@/hooks/useEscapeKey';`, `import { onActivate } from '@/lib/a11y';`],
        top: `const GALLERY = ${JSON.stringify(items, null, 2)};`,
        hooks: `  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const item = lightbox === null ? null : GALLERY[lightbox];
  const close = useCallback(() => setLightbox(null), []);
  useEscapeKey(close, lightbox !== null);`,
      };
    },
  },
  {
    page: 'paid_advertising_page', file: 'pages/services/PaidAdvertising.tsx', name: 'PaidAdvertising',
    title: 'Paid Advertising | Grow With US.', description: 'Hyper-local Meta and Google ad campaigns that bring diners through your door.',
    rules(m) {
      tabs(m, byClass('range-btn'), data('data-range'), 'range', 'setRange', 'bg-secondary text-on-secondary', 'text-on-surface-variant');
      for (const k of ['reach', 'clicks', 'enquiries', 'spend']) content(ids(m)(`kpi-${k}`), `{kpiData[range].${k}}`);
      const open = [];
      each(m, byClass('faq-trigger'), (trigger, i) => {
        const siblings = elements(trigger.parentNode);
        const answer = siblings[siblings.indexOf(trigger) + 1];
        if (!classes(answer).includes('hidden')) open.push(i);
        set(trigger, 'onClick', `() => toggleFaq(${i})`);
        set(trigger, 'aria-expanded', `openFaqs.includes(${i})`);
        showIf(answer, `openFaqs.includes(${i})`);
        set(icon(trigger), 'style', `{ transform: openFaqs.includes(${i}) ? 'rotate(180deg)' : 'rotate(0deg)' }`);
      });
      return {
        imports: [`import { useState } from 'react';`, `import { kpiData, type KpiDataKey } from '@/data/campaignKpis';`],
        hooks: `  const [range, setRange] = useState<KpiDataKey>('7d');
  const [openFaqs, setOpenFaqs] = useState<number[]>(${q(open)});
  const toggleFaq = (id: number) =>
    setOpenFaqs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));`,
      };
    },
  },
  {
    page: 'qr_menu_table_ordering_page', file: 'pages/services/QrOrdering.tsx', name: 'QrOrdering',
    title: 'QR Menu & Table Ordering | Grow With US.', description: 'Contactless QR menus and table ordering for faster service and bigger orders.',
    rules(m) {
      const $ = ids(m);
      for (const key of ['customer', 'restaurant']) {
        const btn = $(`tab-${key}`);
        toggle(btn, `tab === '${key}'`, 'bg-secondary text-on-secondary', 'text-on-surface-variant hover:text-on-surface');
        set(btn, 'onClick', `() => setTab('${key}')`);
        showIf($(`panel-${key}`), `tab === '${key}'`);
      }
      return { imports: [`import { useState } from 'react';`], hooks: `  const [tab, setTab] = useState<'customer' | 'restaurant'>('customer');` };
    },
  },
  {
    page: 'whatsapp_instagram_automation_page', file: 'pages/services/Automation.tsx', name: 'Automation',
    title: 'WhatsApp & Instagram Automation | Grow With US.', description: 'Automated DMs, bookings and menu sharing for restaurants on WhatsApp and Instagram.',
    rules(m) {
      const $ = ids(m);
      tabs(m, byClass('demo-tab-btn'), data('data-demo-tab'), 'demoTab', 'setDemoTab',
        'bg-secondary text-on-secondary', 'bg-transparent text-on-surface-variant');
      for (const k of ['chatbot', 'comment', 'booking']) showIf($(`demo-panel-${k}`), `demoTab === '${k}'`);
      for (const k of ['whatsapp', 'instagram']) {
        toggle($(`channel-${k}`), `channel === '${k}'`, 'bg-secondary text-on-secondary', 'text-on-surface-variant');
        set($(`channel-${k}`), 'onClick', `() => setChannel('${k}')`);
      }
      content($('chat-channel-title'), `{channel === 'whatsapp' ? 'WhatsApp Business Demo' : 'Instagram DM Demo'}`);
      content($('chat-channel-icon'), `{channel === 'whatsapp' ? 'chat' : 'photo_camera'}`);
      each(m, byClass('quick-prompt-btn'), (n) => set(n, 'onClick', `() => send(${q(attr(n, 'data-prompt'))})`));
      set($('reset-chat-btn'), 'onClick', 'resetChat');
      set($('chat-messages'), 'ref', 'chatRef');
      append($('chat-messages'), `{messages.map((message, i) => (
<div key={i} className={message.fromUser ? 'flex justify-end' : 'flex justify-start'}>
<div className={message.fromUser ? 'bg-secondary text-on-secondary rounded-2xl rounded-br-sm px-space-md py-space-sm max-w-[80%]' : 'bg-surface-container-high text-on-surface rounded-2xl rounded-bl-sm px-space-md py-space-sm max-w-[80%]'}>
<p className="font-body-sm text-body-sm">{message.text}</p>
</div>
</div>
))}`);
      set($('chat-demo-form'), 'onSubmit', `(e: React.FormEvent) => { e.preventDefault(); send(draft); setDraft(''); }`);
      set($('chat-demo-input'), 'value', 'draft');
      set($('chat-demo-input'), 'onChange', '(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)');
      each(m, byClass('trigger-comment-btn'), (n) => set(n, 'onClick', `() => setKeyword(${q(attr(n, 'data-keyword'))})`));
      const step = (id, expr) => content($(id), `{keyword ? ${expr} : ${q(textOf($(id)).replace(/\s+/g, ' ').trim())}}`);
      step('comment-step-1', '`@guest_chandigarh commented: "${keyword}" on your Reel.`');
      step('comment-step-2', '`Auto-replied: "Just sent the ${keyword.toLowerCase()} details to your DMs! Check your inbox."`');
      step('comment-step-3', '`DM delivered with interactive ${keyword} card & 1-tap table reservation link (Demo).`');
      const defaults = {};
      for (const [id, key] of [['demo-party-size', 'party'], ['demo-time-slot', 'time'], ['demo-seating', 'seat']]) {
        const select = $(id);
        const options = findAll(select, (n) => n.tagName === 'option');
        const chosen = options.find((o) => attr(o, 'selected') !== undefined) ?? options[0];
        defaults[key] = attr(chosen, 'value') ?? textOf(chosen).trim();
        set(select, 'value', `booking.${key}`);
        set(select, 'onChange', `(e: React.ChangeEvent<HTMLSelectElement>) => setBooking({ ...booking, ${key}: e.target.value })`);
      }
      set($('simulate-booking-btn'), 'onClick', '() => setConfirmation(`Simulated Confirmation: ${booking.party} • ${booking.time} • ${booking.seat} (No real booking created)`)');
      showIf($('booking-demo-result'), 'confirmation');
      content($('booking-demo-text'), '{confirmation}');
      return {
        imports: [`import { useState } from 'react';`, `import { useChatDemo } from '@/hooks/useChatDemo';`],
        hooks: `  const [demoTab, setDemoTab] = useState('chatbot');
  const [channel, setChannel] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const { messages, send, reset: resetChat, chatRef } = useChatDemo();
  const [draft, setDraft] = useState('');
  const [keyword, setKeyword] = useState('');
  const [booking, setBooking] = useState(${JSON.stringify(defaults)});
  const [confirmation, setConfirmation] = useState('');`,
      };
    },
  },
  {
    page: 'restaurant_website_development_page', file: 'pages/services/WebsiteDevelopment.tsx', name: 'WebsiteDevelopment',
    title: 'Restaurant Website Development | Grow With US.', description: 'Fast, mobile-first restaurant websites that turn browsers into diners.',
    rules(m) {
      tabs(m, byClass('device-btn'), data('data-device'), 'device', 'setDevice', 'bg-secondary text-on-secondary', 'text-on-surface-variant');
      set(ids(m)('device-frame'), 'style', `{ maxWidth: deviceWidths[device], marginInline: 'auto' }`);
      return {
        imports: [`import { useState } from 'react';`, `import { deviceWidths, type DeviceWidthsKey } from '@/data/deviceWidths';`],
        hooks: `  const [device, setDevice] = useState<DeviceWidthsKey>('laptop');`,
      };
    },
  },
  {
    page: 'google_business_profile_management_page', file: 'pages/services/GoogleBusinessProfile.tsx', name: 'GoogleBusinessProfile',
    title: 'Google Business Profile Management | Grow With US.', description: 'Get found on Google Search and Maps by diners in Chandigarh & Mohali.',
    rules(m) {
      tabs(m, byAttr('data-mockup-tab'), data('data-mockup-tab'), 'mockup', 'setMockup', 'bg-secondary text-on-secondary', 'text-on-surface-variant');
      for (const k of ['search', 'maps']) showIf(ids(m)(`mockup-${k}`), `mockup === '${k}'`);
      tabs(m, byAttr('data-reply-tab'), data('data-reply-tab'), 'tone', 'setTone',
        'bg-secondary text-on-secondary', 'bg-surface-container-high text-on-surface-variant');
      const preview = ids(m)('reply-preview-text');
      content(preview, `{tone === 'positive' ? ${q(textOf(preview).replace(/\s+/g, ' ').trim())} : reviewReplies[tone]}`);
      return {
        imports: [`import { useState } from 'react';`, `import { reviewReplies, type ReviewRepliesKey } from '@/data/reviewReplies';`],
        hooks: `  const [mockup, setMockup] = useState('search');
  const [tone, setTone] = useState<ReviewRepliesKey>('positive');`,
      };
    },
  },
  {
    page: 'pricing_packages_page', file: 'pages/Pricing.tsx', name: 'Pricing', title: 'Pricing & Packages | Grow With US.',
    description: 'Transparent monthly marketing packages from ₹14,999, plus one-time and recurring services.',
    rules(m) {
      // the comparison table must scroll sideways on narrow screens
      each(m, (n) => n.tagName === 'table', (t) => {
        const wrap = t.parentNode;
        if (!classes(wrap).includes('overflow-x-auto'))
          set(wrap, 'className', q([...classes(wrap), 'overflow-x-auto'].join(' ')));
      });
      return {};
    },
  },
  {
    page: 'contact_us_page', file: 'pages/Contact.tsx', name: 'Contact', title: 'Contact | Grow With US.',
    description: 'Tell us about your restaurant or café and get a growth plan.',
    rules(m) {
      const $ = ids(m);
      // The export's WhatsApp link is href="#"; point it at the same placeholder number the page shows.
      each(m, (n) => n.tagName === 'a' && attr(n, 'href') === '#', (n) => set(n, 'href', `'https://wa.me/910000000000'`));
      set($('contact-form'), 'onSubmit', 'form.submit');
      set($('contact-form'), 'ref', 'form.formRef');
      each(m, byClass('error-msg'), (span) => {
        let scope = span.parentNode;
        const field = findAll(scope, (n) => ['input', 'select', 'textarea'].includes(n.tagName))[0];
        showIf(span, `form.errors.includes(${q(attr(field, 'id'))})`);
        set(field, 'aria-invalid', `form.errors.includes(${q(attr(field, 'id'))})`);
      });
      each(m, byClass('service-pill'), (n) => {
        const s = q(attr(n, 'data-service'));
        toggle(n, `form.services.includes(${s})`, 'bg-secondary text-on-secondary font-semibold', 'bg-surface-container-high text-on-surface-variant');
        set(n, 'onClick', `() => form.toggleService(${s})`);
        set(n, 'aria-pressed', `form.services.includes(${s})`);
      });
      showIf($('services-error'), `form.errors.includes('services')`);
      showIf($('contact-form'), '!form.sent');
      toggle($('form-confirmation'), 'form.sent', 'flex', 'hidden');
      content($('confirm-name'), '{form.sent?.name}');
      content($('confirm-business'), '{form.sent?.business}');
      content($('confirm-services'), `{form.sent?.services.join(' • ')}`);
      set($('reset-form-btn'), 'onClick', 'form.reset');
      const submit = one($('contact-form'), (n) => attr(n, 'type') === 'submit');
      set(submit, 'disabled', 'form.sending');
      append(submit.parentNode, `{form.failure && (
<p role="alert" className="font-label-sm text-label-sm text-error">{form.failure}</p>
)}`);
      return {
        imports: [`import { useContactForm } from '@/hooks/useContactForm';`],
        hooks: `  const form = useContactForm();`,
      };
    },
  },
  {
    page: 'interactive_demo_hub', file: 'pages/demos/DemoHub.tsx', name: 'DemoHub', title: 'Interactive Demos | Grow With US.',
    description: 'Try our restaurant website, QR ordering and automation demos.',
    rules(m) {
      const $ = ids(m);
      tabs($('demo-filters'), byClass('filter-btn'), data('data-category'), 'category', 'setCategory',
        'bg-secondary text-on-secondary font-semibold', 'text-on-surface-variant');
      each($('showcase-grid'), byClass('demo-card'), (n) => showIf(n, `category === 'all' || category === ${q(attr(n, 'data-category'))}`));
      set($('reset-state-btn'), 'onClick', 'resetDemos');
      toggle($('reset-icon'), 'spinning', 'animate-spin', '');
      each(m, (n) => attr(n, 'onclick')?.startsWith('alert('), (n) => {
        const msg = attr(n, 'onclick').match(/^alert\('(.*)'\);?$/s)[1].replace(/\\'/g, "'");
        set(n, 'onClick', `() => showToast(${q(msg)})`);
      });
      append(m, '<Toast message={toast} />');
      return {
        imports: [`import { useState } from 'react';`, `import Toast from '@/components/ui/Toast';`, `import { useToast } from '@/hooks/useToast';`, `import { useTimeouts } from '@/hooks/useTimeouts';`],
        hooks: `  const [category, setCategory] = useState('all');
  const [spinning, setSpinning] = useState(false);
  const { toast, showToast } = useToast(4000);
  const later = useTimeouts();
  const resetDemos = () => {
    setSpinning(true);
    later(() => {
      setSpinning(false);
      setCategory('all');
      showToast('Simulated demo state, cart session, and order queues have been restored to initial defaults.');
    }, 500);
  };`,
      };
    },
  },
  {
    page: 'restaurant_website_demo', file: 'pages/demos/RestaurantWebsiteDemo.tsx', name: 'RestaurantWebsiteDemo',
    title: 'The Urban Café — Website Demo | Grow With US.', description: 'A live demo of a restaurant website with menu search and table reservations.',
    rules(m) {
      const $ = ids(m);
      for (const mode of ['desktop', 'tablet', 'mobile']) {
        const btn = $(`btn-view-${mode}`);
        toggle(btn, `view === '${mode}'`, 'bg-secondary text-on-secondary font-semibold', 'text-on-surface-variant');
        set(btn, 'onClick', `() => setView('${mode}')`);
        set(btn, 'aria-checked', `view === '${mode}'`);
      }
      set($('demo-viewport-shell'), 'className', `view === 'desktop' ? 'w-full transition-all duration-300 mx-auto flex flex-col items-center' : 'w-full transition-all duration-300 py-6 bg-surface-container-lowest flex flex-col items-center'`);
      const cafe = $('cafe-root');
      set(cafe, 'className', `clsx(${q(attr(cafe, 'class'))}, view === 'tablet' && 'shadow-2xl rounded-2xl overflow-hidden', view === 'mobile' && 'shadow-2xl rounded-3xl overflow-hidden')`);
      set(cafe, 'style', `{ maxWidth: view === 'desktop' ? '100%' : view === 'tablet' ? '768px' : '414px' }`);
      withOnclick(m, 'resetDemoState', (n) => set(n, 'onClick', 'resetDemo'));

      const search = $('menu-search-input');
      set(search, 'value', 'menu.query');
      set(search, 'onChange', '(e: React.ChangeEvent<HTMLInputElement>) => menu.search(e.target.value)');
      each(m, byClass('menu-tab-btn'), (n) => {
        const c = q(attr(n, 'data-category'));
        toggle(n, `menu.category === ${c}`, 'bg-secondary text-on-secondary font-bold', 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high');
        set(n, 'onClick', `() => menu.filter(${c})`);
        set(n, 'aria-selected', `menu.category === ${c}`);
      });
      const items = findAll(m, byClass('menu-item-card')).map((card) => {
        const item = { category: attr(card, 'data-category'), title: attr(card, 'data-title'), desc: attr(card, 'data-desc') };
        showIf(card, `menu.isVisible(${q(item.title)})`);
        return item;
      });
      toggle($('no-search-results'), 'menu.visibleCount === 0', 'flex', 'hidden');
      withOnclick(m, 'filterMenu', (n) => { if (!classes(n).includes('menu-tab-btn')) set(n, 'onClick', `() => menu.filter('all')`); });
      withOnclick(m, 'clearMenuSearch', (n) => set(n, 'onClick', 'menu.clear'));
      withOnclick(m, 'addToSimulatedOrder', (n) => {
        const [, name, price] = attr(n, 'onclick').match(/\('(.*)',\s*(\d+)\)/);
        set(n, 'onClick', `() => showToast(${q(`Added "${name}" (₹${price}) to simulated bill!`)}, 2600)`);
      });

      const toast = $('demo-order-toast');
      toggle(toast, 'toast', 'opacity-100 translate-y-0', 'opacity-0 translate-y-4 pointer-events-none');
      set(toast, 'role', `'status'`);
      content($('toast-message'), `{lastToast || ${q(textOf($('toast-message')).trim())}}`);
      withOnclick(m, 'triggerSimulatedWhatsApp', (n) => set(n, 'onClick', `() => showToast('Simulated WhatsApp Host desk opened (+91 98765 43210)', 3000)`));

      set($('reservation-form'), 'ref', 'formRef');
      set($('reservation-form'), 'onSubmit', 'reserve');
      withOnclick(m, 'selectGuests', (n) => {
        const v = q(onclickArg(n));
        toggle(n, `guests === ${v}`, 'bg-secondary text-on-secondary font-bold', 'bg-surface-container-high text-on-surface-variant hover:text-on-surface');
        set(n, 'onClick', `() => setGuests(${v})`);
      });
      set($('selected-guests-input'), 'value', 'guests');
      set($('selected-guests-input'), 'readOnly', 'true');
      const date = $('reservation-date');
      set(date, 'value', 'date');
      set(date, 'min', 'today');
      set(date, 'onChange', '(e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value)');

      const modal = $('reservation-modal');
      set(modal, 'ref', 'modalRef');
      withOnclick(m, 'closeReservationModal', (n) => set(n, 'onClick', '() => modalRef.current?.close()'));
      for (const [id, field] of [['modal-booking-id', 'id'], ['modal-guest-name', 'name'], ['modal-guest-count', 'guests'], ['modal-slot', 'slot']])
        content($(id), `{booking?.${field}}`);
      return {
        imports: [`import { useRef, useState } from 'react';`, `import { useCafeMenu } from '@/hooks/useCafeMenu';`, `import { useToast } from '@/hooks/useToast';`, `import { localToday } from '@/lib/date';`],
        top: `const MENU_ITEMS = ${JSON.stringify(items, null, 2)};`,
        hooks: `  const today = localToday();
  const [view, setView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const menu = useCafeMenu(MENU_ITEMS);
  const { toast, lastToast, showToast } = useToast();
  const [guests, setGuests] = useState('1-2 Guests');
  const [date, setDate] = useState(today);
  const [booking, setBooking] = useState<{ id: string; name: string; guests: string; slot: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const modalRef = useRef<HTMLDialogElement>(null);

  const reserve = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const field = (id: string) => e.currentTarget.querySelector<HTMLInputElement>(\`#\${id}\`)?.value ?? '';
    setBooking({
      id: \`TUC-\${Math.floor(1000 + Math.random() * 9000)}\`,
      name: field('guest-name') || 'Guest',
      guests,
      slot: \`\${date}, \${field('reservation-slot')}\`,
    });
    modalRef.current?.showModal();
  };

  const resetDemo = () => {
    setView('desktop');
    menu.clear();
    formRef.current?.reset();
    setDate(today);
    setGuests('1-2 Guests');
  };`,
      };
    },
  },
  {
    page: 'qr_table_ordering_customer_demo', file: 'pages/demos/qr-ordering/index.tsx', name: 'QrOrderingDemo',
    title: 'QR Table Ordering Demo | Grow With US.', description: 'Walk through a contactless QR table ordering flow, from scan to live tracking.',
    rules(m) {
      const $ = ids(m);
      const go = (n, screen) => set(n, 'onClick', `() => demo.go('${screen}')`);
      each(m, byClass('screen-tab-btn'), (n) => {
        const s = attr(n, 'data-screen-target');
        toggle(n, `demo.screen === '${s.replace('screen-', '')}'`, 'bg-secondary text-on-secondary font-semibold shadow-sm', 'text-on-surface-variant hover:bg-surface-container');
        go(n, s.replace('screen-', ''));
      });
      set($('globalResetBtn'), 'onClick', 'demo.reset');
      showIf($('navCartBadge'), 'demo.cartBadge');
      set($('phoneViewport'), 'ref', 'demo.viewportRef');

      // Welcome
      go($('startOrderingBtn'), 'menu');
      each(m, byClass('guest-btn'), (n) => {
        const g = q(attr(n, 'data-guests'));
        toggle(n, `demo.guests === ${g}`, 'bg-secondary text-on-secondary font-bold', 'bg-surface-container-high text-on-surface-variant');
        set(n, 'onClick', `() => demo.setGuests(${g})`);
      });

      // Menu
      const input = $('dishSearchInput');
      set(input, 'value', 'demo.menu.query');
      set(input, 'onChange', '(e: React.ChangeEvent<HTMLInputElement>) => demo.search(e.target.value)');
      showIf($('clearSearchBtn'), 'demo.menu.query.trim().length > 0');
      set($('clearSearchBtn'), 'onClick', `() => demo.search('')`);
      each(m, byClass('filter-chip'), (n) => {
        const c = q(attr(n, 'data-filter'));
        toggle(n, `demo.menu.chip === ${c}`, 'bg-secondary text-on-secondary font-semibold', 'bg-surface-container-high text-on-surface-variant');
        set(n, 'onClick', `() => demo.filter(${c})`);
      });
      each(m, byClass('menu-item-card'), (n) => {
        const info = { name: attr(n, 'data-name') ?? '', diet: attr(n, 'data-diet') ?? '', category: attr(n, 'data-category') ?? '' };
        showIf(n, `demo.isVisible(${JSON.stringify(info)})`);
      });
      go($('openCustomiseCard'), 'customise');
      each(m, byClass('quick-add-btn'), (n) => {
        const id = q(attr(n, 'data-id'));
        const label = textOf(n).replace(/\s+/g, ' ').trim();
        toggle(n, `demo.added.includes(${id})`, 'bg-secondary text-on-secondary', '');
        set(n, 'onClick', `(e: React.MouseEvent) => { e.stopPropagation(); demo.quickAdd(${id}); }`);
        content(n, `{demo.added.includes(${id}) ? (
<>
<span className="material-symbols-outlined text-[12px]">check</span> Added
</>
) : (
${q(label)}
)}`);
      });
      go($('goToCartFromBar'), 'cart');

      // Customise
      go($('closeCustomiseBtn'), 'menu');
      set($('saveCustomisedItemBtn'), 'onClick', 'demo.saveItem');
      each(m, (n) => attr(n, 'name') === 'crustOption', (n) => {
        const v = Number(attr(n, 'value'));
        set(n, 'checked', `demo.crust === ${v}`);
        set(n, 'onChange', `() => demo.setCrust(${v})`);
      });
      for (const [id, key] of [['addonStracciatella', 'stracciatella'], ['addonTruffleOil', 'truffle']]) {
        set($(id), 'checked', `demo.${key}`);
        set($(id), 'onChange', `() => demo.toggleAddon('${key}')`);
      }
      each(m, byClass('spice-btn'), (n, i) => {
        toggle(n, `demo.spice === ${i}`, 'bg-secondary text-on-secondary font-bold', 'bg-surface-container-high text-on-surface');
        set(n, 'onClick', `() => demo.setSpice(${i})`);
      });
      content($('stepperVal'), '{demo.quantity}');
      set($('stepperMinus'), 'onClick', '() => demo.step(-1)');
      set($('stepperPlus'), 'onClick', '() => demo.step(1)');
      content($('customisedPriceTotal'), '₹{demo.total}');

      // Cart, confirmation, tracking
      go($('backToMenuFromCart'), 'menu');
      go($('confirmOrderBtn'), 'confirmed');
      go($('goToTrackingBtn'), 'tracking');
      go($('backToMenuFromConfirmed'), 'menu');
      go($('trackingAddMoreBtn'), 'menu');
      const call = $('trackingCallServerBtn');
      set(call, 'onClick', 'demo.callServer');
      set(call, 'disabled', `demo.server !== 'idle'`);
      const idle = findAll(call, (n) => n.tagName === 'span');
      const idleIcon = textOf(idle[0]).trim();
      const idleLabel = textOf(call).replace(/\s+/g, ' ').trim().slice(idleIcon.length).trim();
      content(call, `<span className={clsx('material-symbols-outlined text-sm', demo.server === 'alerting' && 'animate-spin')}>
{demo.server === 'idle' ? ${q(idleIcon)} : demo.server === 'alerting' ? 'progress_activity' : 'check'}
</span>
<span>{demo.server === 'idle' ? ${q(idleLabel)} : demo.server === 'alerting' ? 'Alerting Floor...' : 'Server Coming!'}</span>`);

      for (const [key, Name] of [['welcome', 'WelcomeScreen'], ['menu', 'MenuScreen'], ['customise', 'CustomiseScreen'], ['cart', 'CartScreen'], ['confirmed', 'ConfirmedScreen'], ['tracking', 'TrackingScreen']]) {
        const screen = $(`screen-${key}`);
        showIf(screen, `demo.screen === '${key}'`);
        extract(screen, {
          name: Name, file: `pages/demos/qr-ordering/${Name}.tsx`, usage: `<${Name} demo={demo} />`,
          signature: '{ demo }: { demo: QrDemo }',
          imports: [`import type { QrDemo } from '@/hooks/useQrDemo';`],
        });
      }
      return {
        imports: [
          `import { useQrDemo } from '@/hooks/useQrDemo';`,
          ...['Welcome', 'Menu', 'Customise', 'Cart', 'Confirmed', 'Tracking'].map((n) => `import ${n}Screen from './${n}Screen';`),
        ],
        hooks: `  const demo = useQrDemo();`,
      };
    },
  },
];
