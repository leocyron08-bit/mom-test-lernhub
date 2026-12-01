// Aufbau der Seite: Kreislauf-Übersicht mit 60-Sekunden-Tour, Bereich „Nachschlagen“, Themen-Leiste in Lektionen
const THEMEN=KURSE;

const setzeKopf=()=>document.documentElement.style.setProperty('--kopf',document.querySelector('header').offsetHeight+'px');setzeKopf();addEventListener('resize',setzeKopf);
// Übersicht entschlacken: alles zum Nachschlagen in einen eigenen Bereich
(function(){
  ['.regeln','.cta'].forEach(s=>{const e=document.querySelector('#v-uebersicht '+s);if(e)e.remove()});
  const h=$('s-inhalt');h.nextElementSibling.remove();h.remove();
  const sec=document.createElement('section');sec.className='view';sec.id='v-nachschlagen';
  sec.innerHTML='<div class="hero klein"><div class="eyebrow">Nachschlagen</div><h1>Alles zum Nachschlagen.</h1><p>Gute Fragen, die Faustregeln des Buchs und alle Begriffe, jeweils auf einen Blick.</p></div>';
  $('v-quiz').before(sec);
  const gr=[['s-fragen','Gute Fragen'],['s-regeln','Faustregeln'],['s-glossar','Glossar']],bar=document.createElement('div'),panels=[];
  bar.className='tabs';bar.setAttribute('role','tablist');sec.appendChild(bar);
  gr.forEach(([id,label],n)=>{const h2=$(id),p=document.createElement('div');p.className='panel'+(n?'':' on');
    const teile=[];let el=h2;while(el&&!(el!==h2&&el.tagName==='H2')&&!(el.classList&&el.classList.contains('cta'))){teile.push(el);el=el.nextElementSibling}
    teile.forEach(t=>p.appendChild(t));sec.appendChild(p);panels.push(p);
    const b=document.createElement('button');b.textContent=label;b.setAttribute('role','tab');b.setAttribute('aria-selected',n?'false':'true');
    b.onclick=()=>{panels.forEach((x,m)=>x.classList.toggle('on',m===n));bar.querySelectorAll('button').forEach((x,m)=>x.setAttribute('aria-selected',m===n?'true':'false'))};bar.appendChild(b)});
  const a=document.createElement('a');a.href='#nachschlagen';a.id='l-nach';a.textContent='Nachschlagen';$('l-lernen').after(a);
  $('such').parentNode.appendChild($('treffer'));
  document.addEventListener('click',e=>{if(!e.target.closest('.suche')&&$('treffer').innerHTML){$('treffer').innerHTML=''}});
  document.querySelector('#v-uebersicht .hero h1').textContent='The Mom Test auf einen Blick.';
  document.querySelector('#v-uebersicht .hero p').textContent='Wie du mit Kunden sprichst, ohne angelogen zu werden. Das Buch, geordnet nach seinen großen Fragen.';
})();
function nachRoute(){const n=location.hash==='#nachschlagen';$('l-nach').classList.toggle('on',n);$('l-nach').setAttribute('aria-current',n?'page':'false');if(!n)return;$('l-lernen').setAttribute('aria-current','false');
  document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-nachschlagen'));$('l-lernen').classList.remove('on');$('l-quiz').classList.remove('on');document.title='Nachschlagen · Mom Test Lernhub'}
addEventListener('hashchange',nachRoute);
// Lektion: Themen-Leiste und Nummern oben
const _lk=lektion;
lektion=function(id,i){_lk(id,i);const k=KURSE.find(x=>x.id===id),L=LEKTIONEN[id],st=document.createElement('div');st.className='stepper';st.style.setProperty('--f',k.farbe);
  st.innerHTML=`<div class="st-teile">${KURSE.map((x,n)=>`<a href="#lernen/${x.id}/${erstUngelesen(x.id)}" class="${x.id===id?'on':''}" style="--f:${x.farbe}">${n+1}. ${x.titel}</a>`).join('')}</div><div class="st-punkte" aria-label="Lektionen">${L.map((l,n)=>{const ok=gelesen[schluessel(id,n)];return `<a href="#lernen/${id}/${n}" title="${l.titel}" class="${n===i?'on':''} ${ok?'ok':''}">${ok&&n!==i?'✓':n+1}</a>`}).join('')}</div>`;
  document.querySelector('#v-lektion .lesen').before(st)};
function lektionsListe(t,mitKurz){return LEKTIONEN[t.id].map((l,i)=>{const ok=gelesen[schluessel(t.id,i)];return `<a href="#lernen/${t.id}/${i}" class="${ok?'ok':''}"><i>${ok?'✓':i+1}</i><span>${mitKurz?`<b>${l.titel}</b><small>${l.kap} · ${l.min} Min.</small>`:l.titel}</span></a>`}).join('')}
function knopf(t){const L=LEKTIONEN[t.id],g=anzahlGelesen(t.id);return `<a class="btn akzent" style="background:${t.farbe};border-color:${t.farbe}" href="#lernen/${t.id}/${erstUngelesen(t.id)}">${g===0?'Thema starten':g===L.length?'Nochmal ansehen':'Weiterlernen'} →</a>`}
function detailHTML(t,label){const k=KURSE.find(x=>x.id===t.id);
  return `<div class="detail" style="--f:${t.farbe}"><span class="st-nr">${label} · ${t.level}</span><h3>${t.frage}</h3><p class="d-kurz">${t.kurz}</p><ul class="punkte">${t.punkte.map(p=>`<li>${p}</li>`).join('')}</ul><div class="d-lek">${lektionsListe(t,true)}</div><div class="d-fuss">${fortBalken(k)}${knopf(t)}</div></div>`}
let gewaehlt='grund';
function waehle(id,ohneFokus){gewaehlt=id;uebersicht();const s=document.querySelector(`.kreis .seg[data-id="${id}"]`);if(s&&!ohneFokus)s.focus({preventScroll:true});
  if(matchMedia('(max-width:900px)').matches){const d=document.querySelector('#cards .detail');if(d)d.scrollIntoView({behavior:'smooth',block:'start'})}}
function gehFolie(n){folie=Math.max(0,Math.min(FOLIEN.length-1,n));uebersicht();const b=document.querySelector('.tour-nav .btn.akzent');if(b)b.focus({preventScroll:true})}

const T0=()=>THEMEN[0];
function miniLek(){return `<div class="mini-lek">${LEKTIONEN.grund.map((l,i)=>`<a href="#lernen/grund/${i}" class="${gelesen[schluessel('grund',i)]?'ok':''}">${gelesen[schluessel('grund',i)]?'✓ ':''}Lektion ${i+1}: ${l.titel}</a>`).join('')}</div>`}
const BSP=`<div class="bsp"><div class="schlecht"><b class="r-bad">Fällt durch</b><p>„Würdest du eine App kaufen, die deine Rezepte organisiert?“</p><small>→ „Klar, tolle Idee!“ Höflich, aber wertlos.</small></div><div class="gut"><b class="r-ok">Besteht</b><p>„Wie hast du zuletzt ein neues Rezept gesucht?“</p><small>→ „Kostenlos im Internet, am Ende hab ich doch das Alte gekocht.“ Echte Fakten.</small></div></div>`;
const REGELN3=`<div class="regeln3"><div><b>1</b>Sprich über ihr Leben, nicht über deine Idee</div><div><b>2</b>Frag nach konkreter Vergangenheit, nicht nach der Zukunft</div><div><b>3</b>Rede weniger, hör mehr zu</div></div>`;
const CHECK=`<ul class="check"><li>Geht es um <b>ihr Leben</b> oder um <b>meine Idee</b>?</li><li>Frage ich nach <b>Vergangenheit</b> oder nach der <b>Zukunft</b>?</li><li>Rede ich gerade <b>mehr</b> als die andere Person?</li></ul>`;
function fortschrittZeile(){const g=KURSE.reduce((s,k)=>s+anzahlGelesen(k.id),0),nx=naechsteLektion(),box=document.querySelector('.kreis>div:first-child');
  if(box)box.insertAdjacentHTML('beforeend',`<p class="fz">${g} von ${gesamtLektionen} Lektionen gelesen · ${nx?`<a href="#lernen/${nx.k.id}/${nx.i}">${g?'Weiterlernen':'Mit Lektion 1 starten'} →</a>`:'<a href="#quiz">Alles gelesen. Zum Quiz →</a>'}${g?' · <button class="link" onclick="zuruecksetzen()">Zurücksetzen</button>':''}</p>`)}

function bogen(cx,cy,r1,r2,a0,a1){const p=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)],[x1,y1]=p(r2,a0),[x2,y2]=p(r2,a1),[x3,y3]=p(r1,a1),[x4,y4]=p(r1,a0);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${r2} ${r2} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}L${x3.toFixed(1)} ${y3.toFixed(1)}A${r1} ${r1} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)}Z`}
const KURZ={kunden:['Kunden','finden'],fragen:['Gute Fragen','stellen'],prozess:['Prozess &','Commitment']};
const _ueb=uebersicht;
uebersicht=function(){_ueb();const t=THEMEN.find(x=>x.id===gewaehlt)||THEMEN[0],rad=d=>d*Math.PI/180;
  let svg='';THEMEN.slice(1).forEach((x,n)=>{const a0=-90+n*120+4,a1=a0+112,m=rad((a0+a1)/2),r=146,cx=200+r*Math.cos(m),cy=200+r*Math.sin(m),on=x.id===gewaehlt,f=on?'fill:#fff':'fill:var(--text)';
    const ap=rad(-90+(n+1)*120),ax=200+146*Math.cos(ap),ay=200+146*Math.sin(ap);
    svg+=`<g class="seg ${on?'on':''}" data-id="${x.id}" role="button" aria-pressed="${on}" tabindex="0" aria-label="${x.frage}" onclick="waehle('${x.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();waehle('${x.id}')}"><path d="${bogen(200,200,98,194,rad(a0),rad(a1))}" fill="${x.farbe}" fill-opacity=".2"/>
      <text x="${cx}" y="${cy-14}" text-anchor="middle" font-size="22" font-weight="800" style="${f}">${n+1}</text><text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="14" font-weight="700" style="${f}">${KURZ[x.id][0]}</text><text x="${cx}" y="${cy+24}" text-anchor="middle" font-size="14" font-weight="700" style="${f}">${KURZ[x.id][1]}</text></g>
      <path d="M-9 0 H7 M1 -6 L7 0 L1 6" fill="none" style="stroke:var(--text)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(${ax.toFixed(1)} ${ay.toFixed(1)}) rotate(${-90+(n+1)*120+90})"/>`});
  const g=THEMEN[0],gon=gewaehlt==='grund',gf=gon?'fill:#fff':'fill:var(--text)';
  svg+=`<g class="seg ${gon?'on':''}" data-id="grund" role="button" aria-pressed="${gon}" tabindex="0" aria-label="${g.frage}" onclick="waehle('grund')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();waehle('grund')}"><circle cx="200" cy="200" r="88" fill="${g.farbe}" fill-opacity="${gon?1:.2}"/><text x="200" y="188" text-anchor="middle" font-size="13" font-weight="700" style="${gf}">DAS PRINZIP</text><text x="200" y="210" text-anchor="middle" font-size="18" font-weight="800" style="${gf}">Der Mom Test</text><text x="200" y="230" text-anchor="middle" font-size="12.5" style="${gf}">Was ist das?</text></g>`;
  const label=t.id==='grund'?'Das Prinzip':'Schritt '+THEMEN.indexOf(t);
  $('cards').innerHTML=`<div class="kreis"><div><svg viewBox="0 0 400 400" role="group" aria-label="Kreislauf des Mom Tests">${svg}</svg><p class="unter">Ein Kreislauf: Nach dem Auswerten beginnt die nächste Gesprächsrunde.</p></div>${detailHTML(t,label)}</div>`};

let folie=0;
const FOLIEN=[
 ['1 · Das Problem','Alle lügen dich an, aus Höflichkeit.',`<p class="gross">Erzählst du Leuten von deiner Idee, wollen sie dich nicht enttäuschen. Komplimente kosten nichts, und über die Zukunft sind alle zu optimistisch.</p><div><span class="sprechblase du">Ich hab eine Idee für eine App. Würdest du die nutzen?</span></div><div><span class="sprechblase">Klar, klingt super!</span></div><p class="d-kurz" style="margin-top:12px">Fühlt sich gut an, ist aber wertlos.</p>`],
 ['2 · Der Test','Selbst deine Mutter darf dich nicht anlügen können.',`<div class="def">Eine Frage besteht den Mom Test, wenn dich selbst deine Mutter damit nicht anlügen kann.</div><p class="gross">Deine Mutter liebt dich und lobt jede Idee. Wenn deine Frage sogar bei ihr eine ehrliche, nützliche Antwort bringt, dann ist es eine gute Frage.</p>`],
 ['3 · Die Lösung','Frag nach ihrem Leben, nicht nach deiner Idee.',`<p class="gross">Über Fakten aus der Vergangenheit kann man kaum lügen. Daraus ergeben sich drei Regeln:</p>${REGELN3}`],
 ['4 · In der Praxis','So klingt der Unterschied.',`${BSP}<div class="d-h">Prüf jede Frage, bevor du sie stellst</div>${CHECK}`]
];
const _uebC=uebersicht;
uebersicht=function(){_uebC();
  if(gewaehlt==='grund'){const t=T0(),[nr,titel,inhalt]=FOLIEN[folie],letzte=folie===FOLIEN.length-1;
    document.querySelector('#cards .detail').outerHTML=`<div class="detail" style="--f:${t.farbe}"><div class="tour-kopf"><span class="st-nr">Der Mom Test in 60 Sekunden · ${nr}</span><div class="dots" aria-label="Folien">${FOLIEN.map((_,n)=>`<button aria-label="Folie ${n+1}" class="${n===folie?'on':''}" onclick="gehFolie(${n})"></button>`).join('')}</div></div>
    <div class="folie"><h3>${titel}</h3>${inhalt}</div>
    <div class="tour-nav">${folie?`<button class="btn ghost" onclick="gehFolie(folie-1)">← Zurück</button>`:'<span></span>'}${letzte?`<button class="btn akzent" style="background:${THEMEN[1].farbe};border-color:${THEMEN[1].farbe}" onclick="folie=0;waehle('kunden')">Weiter zu Schritt 1: Kunden finden →</button>`:`<button class="btn akzent" style="background:${t.farbe};border-color:${t.farbe}" onclick="gehFolie(folie+1)">Weiter →</button>`}</div>${miniLek()}</div>`}
  fortschrittZeile()};
