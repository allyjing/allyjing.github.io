import { evaluate, goto, metrics, key, waitFor, close } from './drive.mjs';
const out=[]; const ok=(n,p,d='')=>out.push(`${p?'PASS':'FAIL'}  ${n}${d?'  — '+d:''}`);

await metrics(1400, 900);
await goto('http://localhost:8000/#/interior/experience');

// --- the interior and its panel must not change with the clock.
// Resolve the tokens' computed values rather than hardcoding hexes (harness note 4).
const themed = await evaluate(`
  const read = () => {
    const panel=document.querySelector('.panel__card');
    const body=document.getElementById('panel-body');
    const stage=document.getElementById('stage');
    const table=document.querySelector('.table');
    const cs=getComputedStyle;
    return {
      time: document.body.dataset.time,
      panelBg: cs(panel).backgroundColor,
      panelInk: cs(body).color,
      bar: cs(document.querySelector('.panel__bar')).backgroundColor,
      closeBg: cs(document.querySelector('.panel__close')).backgroundColor,
      closeInk: cs(document.querySelector('.panel__close')).color,
      bubbleBg: cs(document.querySelector('.bubble')).backgroundColor,
      closeRing: cs(document.querySelector('.panel__close')).backgroundColor,
      plate: cs(document.querySelector('.serving'),'::after').backgroundColor,
      tint: cs(document.querySelector('.layer--tint')).display,
      sceneFilter: cs(document.querySelector('.layer--scene')).filter,
    };
  };
  const seen=[read()];
  const clock=document.querySelector('.chrome--clock');
  for (let i=0;i<4;i++){ clock.click(); await new Promise(r=>setTimeout(r,750)); seen.push(read()); }
  return seen;
`);
const times = themed.map(s=>s.time);
ok('the clock really cycled all four states', new Set(times).size===4, times.join(' '));
for (const k of ['panelBg','panelInk','bar','closeBg','closeInk','bubbleBg','plate','tint','sceneFilter']) {
  const vals = new Set(themed.map(s=>s[k]));
  ok(`interior ${k} does not change with the clock`, vals.size===1, [...vals].join(' | '));
}

/* --- the surfaces INSIDE a panel must not change with the clock either.
 *
 * The block above samples the panel's own card and bar, and it passed for weeks
 * while everything laid ON that card went navy after dark: .journal__page, the
 * project cards and the photo thumbnails are --surface-raised / --surface-sunken,
 * and those two were the only time-flipping tokens missing from the interior
 * rebinding list in scenes.css. Sampling the container is not enough — sample the
 * things drawn on it. */
const insides = [
  ['life', `{
    journalPage: cs(document.querySelector('.journal__page')).backgroundColor,
    journalTab:  cs(document.querySelectorAll('.journal__tab')[0]).backgroundColor,
    journalTabInk: cs(document.querySelectorAll('.journal__tab')[0]).color,
  }`],
  ['projects', `{
    showcaseCard: cs(document.querySelector('.showcase__card')).backgroundColor,
    showcaseCardBorder: cs(document.querySelector('.showcase__card')).borderTopColor,
    // Only while some project has no photos (none does since 2026-12-21).
    showcaseNoCover: document.querySelector('.showcase__cover--none')
      ? cs(document.querySelector('.showcase__cover--none')).backgroundColor : 'no tile',
  }`],
  ['photography', `{
    thumbBg: cs(document.querySelector('.gallery__open')).backgroundColor,
    photoNotes: cs(document.querySelector('.photoset__notes')).backgroundColor,
  }`],
];

for (const [panel, shape] of insides) {
  await goto(`http://localhost:8000/#/interior/${panel}`);
  await waitFor(`document.querySelector('#panel-body').children.length`);
  const seen = await evaluate(`
    const cs = getComputedStyle;
    const read = () => Object.assign({ time: document.body.dataset.time }, ${shape});
    const seen = [read()];
    const clock = document.querySelector('.chrome--clock');
    for (let i=0;i<4;i++){ clock.click(); await new Promise(r=>setTimeout(r,700)); seen.push(read()); }
    return seen;
  `);
  ok(`${panel}: the clock cycled all four states`, new Set(seen.map(s=>s.time)).size===4,
     seen.map(s=>s.time).join(' '));
  for (const k of Object.keys(seen[0])) {
    if (k === 'time') continue;
    const vals = new Set(seen.map(s=>s[k]));
    ok(`${panel}: ${k} does not change with the clock`, vals.size===1, [...vals].join(' | '));
  }
}

// --- lightbox focus trap with a REAL Tab (programmatic focus does not fire :focus-visible)
await goto('http://localhost:8000/#/interior/photography');
await evaluate(`document.querySelectorAll('.gallery__open')[0].click(); await new Promise(r=>setTimeout(r,400));`);
const ids=[];
for (let i=0;i<6;i++){
  await key('Tab');
  ids.push(await evaluate(`return document.activeElement.id || document.activeElement.className;`));
}
ok('Tab stays inside the lightbox', ids.every(i=>i.startsWith('lightbox')), ids.join(' > '));

// backdrop click closes it; a click on the photo does not
const scrim = await evaluate(`
  document.querySelector('.lightbox__scrim').click();
  await new Promise(r=>setTimeout(r,300));
  return {closed: document.getElementById('lightbox').hidden};
`);
ok('backdrop click closes the lightbox', scrim.closed);

const onImg = await evaluate(`
  document.querySelectorAll('.gallery__open')[0].click(); await new Promise(r=>setTimeout(r,300));
  document.getElementById('lightbox-image').click(); await new Promise(r=>setTimeout(r,250));
  return {stillOpen: !document.getElementById('lightbox').hidden};
`);
ok('a click on the photograph does NOT close it', onImg.stillOpen);

// a scene change with the lightbox open must take both down
const both = await evaluate(`
  location.hash='#/exterior'; await new Promise(r=>setTimeout(r,600));
  return {lightbox:!document.getElementById('lightbox').hidden,
          panel:!document.getElementById('panel').hidden,
          panelInert:document.getElementById('panel').hasAttribute('inert')};
`);
ok('leaving the room closes the lightbox too', both.lightbox===false);
ok('...and the panel', both.panel===false);
ok('...and clears the panel inert left by the lightbox', both.panelInert===false);

// --- all five panels render real content
await goto('http://localhost:8000/#/interior');
const panels = await evaluate(`
  const ids=['experience','projects','photography','life','arts'];
  const seen=[];
  for (const id of ids){
    location.hash='#/interior/'+id;
    await new Promise(r=>setTimeout(r,420));
    const body=document.getElementById('panel-body');
    seen.push({id, title:document.getElementById('panel-title').textContent,
      entries:body.querySelectorAll('.entry').length,
      groups:[...body.querySelectorAll('.entrygroup__label')].map(function(h){return h.textContent;}),
      cards:body.querySelectorAll('.showcase__card').length,
      photos:body.querySelectorAll('.gallery__item').length,
      chars:body.textContent.length,
      placeholder:/Placeholder (bullet|heading|introduction|role|project|meta|set)|Organisation · City/i.test(body.textContent)});
  }
  return seen;
`);
for (const p of panels) {
  ok(`${p.id} panel has real content`, p.chars>200 && !p.placeholder,
     `${p.title}: ${p.entries} entries, ${p.cards} cards, ${p.photos} photos, ${p.chars} chars${p.placeholder?' PLACEHOLDER TEXT':''}`);
}
const exp = panels.find(p=>p.id==='experience');
// The group names follow the resume's headings since 2026-11-03. The 2026-12-21
// resume has no Leadership section; its second heading is Awards.
ok('Experience groups follow the resume: engineering experience, then awards',
   exp.groups.length===2 && /Engineering experience/i.test(exp.groups[0]) && /Awards/i.test(exp.groups[1]),
   exp.groups.join(' | '));

// --- the About me journal (id 'life')
await goto('http://localhost:8000/#/interior/life');
await waitFor("document.querySelectorAll('.journal__tab').length===4", {label:'journal tabs'});
const jr = await evaluate(`
  const img=document.querySelector('.portrait__image');
  const tabs=[...document.querySelectorAll('.journal__tab')];
  const list=document.querySelector('[role=tablist]');
  const page=document.querySelector('.journal__page');
  const t0=tabs[0].getBoundingClientRect(), pr=page.getBoundingClientRect();
  return {
    labels: tabs.map(function(b){return b.textContent;}),
    roles: tabs.every(function(b){return b.getAttribute('role')==='tab';}),
    listRole: list.getAttribute('role'),
    orientation: list.getAttribute('aria-orientation'),
    selected: tabs.filter(function(b){return b.getAttribute('aria-selected')==='true';}).length,
    controls: tabs.every(function(b){return document.getElementById(b.getAttribute('aria-controls'))!==null || b.getAttribute('aria-selected')==='false';}),
    roving: tabs.map(function(b){return b.tabIndex;}).join(','),
    pageRole: page.getAttribute('role'),
    pageLabelled: document.getElementById(page.getAttribute('aria-labelledby'))!==null,
    /* The notebook: dividers stick OUT past the page's right edge and TUCK behind
       it, the way they do in the reference. Both halves matter — protruding without
       tucking is a column of buttons beside a box. */
    protrudes: tabs.every(function(b){return b.getBoundingClientRect().right > pr.right;}),
    tucked: tabs.every(function(b){return b.getBoundingClientRect().left < pr.right;}),
    // the selected divider stands proud of the closed ones
    selectedProudest: (function(){
      var sel=tabs.find(function(b){return b.getAttribute('aria-selected')==='true';});
      var rest=tabs.filter(function(b){return b!==sel;});
      return rest.every(function(b){
        return sel.getBoundingClientRect().right > b.getBoundingClientRect().right + 4;});
    })(),
    firstTabNearTop: (t0.top - pr.top) < 60,
    spiral: getComputedStyle(page,'::before').backgroundImage !== 'none',
    beside: t0.right > pr.left,
    tappable: tabs.every(function(b){var r=b.getBoundingClientRect();return r.height>=44;}),
    portraitDecoded: img.naturalWidth,
    portraitAlt: img.alt,
    entries: document.querySelectorAll('.journal__entry').length,
    // one page at a time: the other tabs' content must NOT be in the DOM
    onlyOnePage: document.querySelectorAll('.journal__page').length===1,
  };
`);
ok('four journal tabs', jr.labels.join('|')==='About me|Hobbies|Locations|Absolutely adore', jr.labels.join(' | '));
ok('a real tablist, not buttons that look like one',
   jr.listRole==='tablist' && jr.roles && jr.pageRole==='tabpanel' && jr.pageLabelled);
ok('exactly one tab selected', jr.selected===1, String(jr.selected));
ok('roving tabindex', jr.roving==='0,-1,-1,-1', jr.roving);
ok('dividers stick out past the page edge', jr.protrudes);
ok('...and tuck behind it', jr.tucked);
ok('the open divider stands proud of the closed ones', jr.selectedProudest);
ok('dividers start near the top of the book', jr.firstTabNearTop);
ok('the page has its spiral binding', jr.spiral);
ok('aria-orientation matches the layout', jr.orientation==='vertical', jr.orientation);
ok('tabs are tappable', jr.tappable);
ok('one page at a time', jr.onlyOnePage);
/* ⚠️ The portrait is a FACE at 112px and it must have real resolution behind it. It
   used to ship a 240px file, which on a 2x screen left 7% of headroom over the 224
   device pixels needed — and a face downscaled from a 1700px crop in one step and
   encoded lossily at that size looked soft. The smallest file is 480 now. */
const res = await evaluate(`
  const i=document.querySelector('.portrait__image');
  const r=i.getBoundingClientRect();
  /* ⚠️ Backslashes DOUBLED: this is inside a JS template literal, so \\d would
     collapse to a bare d and the regex would never match. Trap 11 in the README,
     and it caught me a second time here. */
  const m=i.currentSrc.match(/-(\\d+)\\.webp$/);
  return {css:Math.round(r.width), file:m?Number(m[1]):0};
`);
ok('portrait has at least 2x the pixels of its box',
   res.file >= res.css * 2, `${res.file}px file for a ${res.css}px box`);

ok('portrait decoded with real alt text',
   jr.portraitDecoded>0 && (jr.portraitAlt||'').length>20, jr.portraitAlt);

const copy = await evaluate(`
  const body=document.getElementById('panel-body').textContent;
  var name=document.querySelector('.portrait__name');
  var tag=document.querySelector('.portrait__tagline');
  return {intro: (document.querySelector('.panel__intro')||{}).textContent,
          tagline: tag ? tag.textContent : null,
          // the tagline must come straight after her name, not up at the top
          taglineUnderName: Boolean(tag && name && name.nextElementSibling===tag),
          name: name ? name.textContent : null,
          role: document.querySelectorAll('.portrait__role').length,
          proprietor: body.indexOf('Proprietor')>=0,
          coursework: body.indexOf('coursework')>=0};
`);
ok('her line is "Bites", not "Bits"',
   copy.tagline==='Bites and pieces that make life whole', copy.tagline);
ok('...and it sits under her name', copy.taglineUnderName);
ok('...not as the panel intro up at the top', copy.intro===undefined, copy.intro);
ok('her pronouns are beside her name', copy.name==='Jingwen Huang (she/her)', copy.name);
ok('no job title under her name', copy.role===0 && !copy.proprietor);
ok('the old coursework line is gone', !copy.coursework);

// switching tab is a route change, and focus follows
await evaluate(`document.querySelectorAll('.journal__tab')[2].click();`);
await waitFor("location.hash==='#/interior/life/locations'", {label:'tab route'});
const sw = await evaluate(`
  return {hash: location.hash,
          focus: document.activeElement.id,
          selected: document.querySelector('[aria-selected=true]').textContent,
          heading: (document.querySelector('.journal__title')||{}).textContent,
          panelOpen: !document.getElementById('panel').hidden};
`);
ok('a tab is a shareable route', sw.hash==='#/interior/life/locations', sw.hash);
ok('the panel is refilled, not reopened', sw.panelOpen);
ok('focus follows to the chosen tab', sw.focus==='tab-locations', sw.focus);
ok('the page actually changed', sw.selected==='Locations' && sw.heading==='Los Angeles',
   `${sw.selected} / ${sw.heading}`);

// arrow keys move between tabs
await key('ArrowDown');
await waitFor("location.hash==='#/interior/life/absolutely-adore'", {label:'arrow to next tab'});
const arrow = await evaluate(`return document.querySelector('[aria-selected=true]').textContent;`);
ok('arrow keys move between tabs', arrow==='Absolutely adore', arrow);
await key('ArrowDown');
await waitFor("location.hash==='#/interior/life'  || location.hash==='#/interior/life/about-me'", {label:'wrap'});
const wrapped = await evaluate(`return document.querySelector('[aria-selected=true]').textContent;`);
ok('...and wrap round', wrapped==='About me', wrapped);

// a cold deep link to a tab
await goto('http://localhost:8000/#/interior/life/absolutely-adore');
await waitFor("document.querySelector('[aria-selected=true]')", {label:'cold tab'});
const cold = await evaluate(`
  return {selected: document.querySelector('[aria-selected=true]').textContent,
          focus: document.activeElement.className,
          heading: (document.querySelector('.journal__title')||{}).textContent};
`);
ok('a tab URL works on a cold load', cold.selected==='Absolutely adore', cold.selected);
ok('...and opening the dialog still focuses Close, not a tab',
   cold.focus==='panel__close', cold.focus);

// an unknown tab falls back to the first
await goto('http://localhost:8000/#/interior/life/nope');
await waitFor("document.querySelector('[aria-selected=true]')", {label:'fallback tab'});
const bad = await evaluate(`return document.querySelector('[aria-selected=true]').textContent;`);
ok('an unknown tab falls back to the first', bad==='About me', bad);

// ⚠️ the whole point of this change: no school in Life
const school = await evaluate(`
  const seen=[];
  for (const slug of ['about-me','hobbies','locations','absolutely-adore']) {
    location.hash='#/interior/life/'+slug;
    await new Promise(r=>setTimeout(r,350));
    seen.push(document.querySelector('.journal__page').textContent);
  }
  const text=seen.join(' ');
  const words=['Makers Club','Science Club','CADodile','Red Vest','Makerspace','makerspace'];
  return {hits: words.filter(function(w){return text.indexOf(w)>=0;})};
`);
ok('no academic clubs anywhere in About me', school.hits.length===0,
   school.hits.length ? school.hits.join(', ') : 'clean');

// ...and they are still findable where they belong
await goto('http://localhost:8000/#/interior/experience');
await waitFor("document.querySelectorAll('.entrygroup').length===2", {label:'experience groups'});
const moved = await evaluate(`
  const t=document.getElementById('panel-body').textContent;
  // Makers Club left with the 2026-11-03 resume, and Science Club for Girls with the
  // 2026-12-21 one. The Red Vest job is listed as plain "Student Helper" since then.
  return {team: t.indexOf('Electric Racing')>=0,
          work: t.indexOf('Student Helper')>=0 && t.indexOf('Makerspace')>=0,
          gone: ['Science Club','Citrus College','Tensile'].filter(function(w){return t.indexOf(w)>=0;})};
`);
ok('Electric Racing lives in Experience', moved.team);
ok('the makerspace job still lives in Experience', moved.work);
// The lab is a PROJECT on the new resume, with its own page, so it is not repeated here.
ok('nothing left over from the old resume in Experience', moved.gone.length===0,
   moved.gone.join(', ') || 'clean');

console.log(out.join('\n'));
close();
