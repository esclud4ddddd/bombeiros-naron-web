/* Motor común de los modelos de formato: lee el mismo contenido que la web actual (datos.json, /api/noticias,
   /api/alertas) y lo pinta con la plantilla de las webs del Concello de Narón. Cada modelo define window.MODELO. */
(function(){
const M=window.MODELO||{id:'concello',nombre:'Concello',color:'azul'};
const PAL={azul:['#0a5aa5','#06386b','#e8f0f9'],rojo:['#c8161d','#7a0d11','#fbeaea'],verde:['#0f7f74','#07504a','#e4f3f1'],violeta:['#6a2c91','#3f1a57','#f1e9f6'],naranja:['#d1580b','#7c3305','#fdf0e6'],gris:['#37495c','#1b2733','#eaeef2']};
const RAIZ=M.raiz||document,HOST=M.host||document.documentElement,INTERNO=M.router==='interno',CAPA=()=>RAIZ===document?document.body:RAIZ;
const ESCUDO=M.escudo||'/escudo.png';
let LANG=(()=>{try{const q=new URLSearchParams(location.search).get('lang');if(q==='gl'||q==='es')return q;return localStorage.getItem('bn_lang')==='gl'?'gl':'es'}catch(e){return 'es'}})();
let RUTA=M.ruta||'inicio';
const ruta=()=>INTERNO?RUTA:((location.hash||'#inicio').slice(1));
function ir(k){if(INTERNO){RUTA=k;anio='';pinta();(M.alIr||(()=>scrollTo(0,0)))()}else location.hash=k}
/* traducción al gallego de los textos fijos (el contenido se queda como se escribió) */
function trTxt(t){const D2=window.GL_DIC||{};const s=t.trim();if(!s)return t;let r=D2[s];
  if(r==null)for(const [re,rep] of (window.GL_REG||[]))if(re.test(s)){r=s.replace(re,rep);break}
  if(r==null){const m=/^(.+?) ?([▾›↗])$/.exec(s);if(m&&D2[m[1]])r=D2[m[1]]+' '+m[2]}
  if(r==null){const m=/^(.+) \((\d[\d.]*)\)$/.exec(s);if(m&&D2[m[1]])r=D2[m[1]]+' ('+m[2]+')'}
  if(r==null&&/[›·|] /.test(s)){const p=s.split(/(\s*[›·|]\s+)/);if(p.some(x=>D2[x.trim()]))r=p.map(x=>D2[x.trim()]||x).join('')}
  if(r==null&&/en el plano\. ?$/.test(s))r=s.replace(/ por zona en el plano\. ?$/,' por zona no plano. ').replace('Accidentes por carretera en el plano.','Accidentes por estrada no plano.');
  return r==null?t:t.replace(s,r)}
function traduce(el){if(LANG!=='gl'||!el)return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;const L=[];while(n=w.nextNode())L.push(n);
  for(const x of L){if(x.parentElement&&/^(SCRIPT|STYLE)$/.test(x.parentElement.tagName))continue;const v=trTxt(x.nodeValue);if(v!==x.nodeValue)x.nodeValue=v}
  el.querySelectorAll('[placeholder],[aria-label],[title]').forEach(e=>['placeholder','aria-label','title'].forEach(a=>{const v=e.getAttribute(a);if(v){const t=trTxt(v);if(t!==v)e.setAttribute(a,t)}}))}
window.MotorTraduce=traduce;
const qs=new URLSearchParams(location.search),col=PAL[qs.get('color')]?qs.get('color'):M.color,P=PAL[col]||PAL.azul;
if(M.letras){const L=PAL[M.letras]?PAL[M.letras][0]:M.letras;HOST.style.setProperty('--tx',L);HOST.style.setProperty('--tx2',L)}
if(M.grande)HOST.classList.add('grande');
HOST.style.setProperty('--p',P[0]);HOST.style.setProperty('--pd',P[1]);HOST.style.setProperty('--pl',P[2]);
const $=s=>RAIZ.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=u=>/^https:\/\//i.test(u||'')?u:'';
const MES_ES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],MES_GL=['xan','feb','mar','abr','mai','xuñ','xul','ago','set','out','nov','dec'];
let MESES=LANG==='gl'?MES_GL:MES_ES;
const fecha=f=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(f||'');return m?`${+m[3]} ${MESES[+m[2]-1]} ${m[1]}`:''};
const IC={
 avisos:'<path d="M3 10v4h3l7 4V6l-7 4zM16 9a4 4 0 0 1 0 6M6 14l1 5h3l-1-4"/>',
 noticias:'<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4"/>',
 alertas:'<path d="M12 3 2 20h20zM12 10v4M12 17v.5"/>',
 servicio:'<path d="M3 21h18M5 21V8l7-5 7 5v13M10 21v-6h4v6M9 10h.5M14.5 10h.5"/>',
 redes:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 11 7.6-4M8.2 13l7.6 4"/>',
 convocatorias:'<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 13l2 2 4-4"/>',
 intervenciones:'<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>',
 plantilla:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M17 14c2.5.5 4 2.5 4 6"/>',
 vehiculos:'<path d="M2 17V8h11v9M13 11h5l4 3v3h-2M2 17h2M10 17h4"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/><path d="M4 5h8"/>',
 prevencion:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4"/>',
 tiempo:'<path d="M7 17h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 10.5 3.5 3.5 0 0 0 7 17zM9 20l-.5 1.5M13 20l-.5 1.5M17 20l-.5 1.5"/>',
 memorias:'<path d="M4 20V4M4 20h16M8 17v-5M12 17V8M16 17v-8"/>',
 formacion:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
 enlaces:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 mapas:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
 ciudadania:'<circle cx="12" cy="7" r="3"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7M3 10h3M18 10h3"/>',
 contacto:'<path d="M4 5h16v14H4zM4 6l8 7 8-7"/>',
 personal:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/>',
 historia:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 tel:'<path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 buscar:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'};
/* iconos grandes que ilustran cada categoría («De tu interés») */
const ICG={
 servicio:'<path d="M8 56h48M12 56V26L32 12l20 14v30"/><path d="M22 56V38h20v18M22 44h20M22 50h20"/><path d="M32 12V4m0 0h9l-3 3 3 3h-9"/><circle cx="32" cy="27" r="4"/>',
 plantilla:'<path d="M10 42c0-13 10-23 22-23s22 10 22 23"/><path d="M6 42h52v5a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/><path d="M32 19v-5M27 14h10M20 42V31M44 42V31M32 23v19"/>',
 vehiculos:'<path d="M4 46V28h30v18M34 32h12l8 7v7h-4"/><path d="M4 46h4M18 46h18M46 46h-4"/><circle cx="13" cy="47" r="5"/><circle cx="41" cy="47" r="5"/><path d="M6 22l36-10M10 21l-1-4M18 19l-1-4M26 17l-1-4M34 15l-1-4M38 37h8"/>',
 prevencion:'<path d="M24 22h14a3 3 0 0 1 3 3v31a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V25a3 3 0 0 1 3-3z"/><path d="M27 22v-6h8v6M35 16h6l6-4M31 12V8M21 34h20"/><path d="M47 12c3 2 5 5 5 9"/>',
 formacion:'<path d="M4 24 32 12l28 12-28 12z"/><path d="M16 29v13c9 7 23 7 32 0V29M58 25v15"/><circle cx="58" cy="43" r="2.5"/>',
 ciudadania:'<circle cx="20" cy="20" r="7"/><circle cx="44" cy="20" r="7"/><path d="M6 50c0-9 6-16 14-16s14 7 14 16M30 50c0-9 6-16 14-16s14 7 14 16"/><path d="M32 30c-2-3-6-2-6 1 0 3 6 6 6 6s6-3 6-6c0-3-4-4-6-1z"/>',
 mapas:'<path d="M6 16l16-6 20 6 16-6v38l-16 6-20-6-16 6z"/><path d="M22 10v38M42 16v14"/><path d="M42 30c-5 0-8 4-8 8 0 6 8 14 8 14s8-8 8-14c0-4-3-8-8-8z"/><circle cx="42" cy="38" r="3"/>',
 redes:'<rect x="18" y="6" width="28" height="52" rx="5"/><path d="M28 52h8"/><circle cx="26" cy="30" r="3.5"/><circle cx="38" cy="22" r="3.5"/><circle cx="38" cy="38" r="3.5"/><path d="m29 28 6-4M29 32l6 4"/>'};
const ICS={servicio:'Quiénes somos y qué hacemos',plantilla:'El equipo del servicio',vehiculos:'Nuestro parque móvil',prevencion:'Simulacros, PIO’s y consejos',formacion:'Cursos y maniobras',ciudadania:'Trámites e información útil',mapas:'Mapas de Narón y del 112',redes:'Síguenos en redes'};
const ic=(k,c='')=>`<svg viewBox="0 0 24 24" aria-hidden="true"${c?` class="${c}"`:''}>${IC[k]||IC.noticias}</svg>`;
const SOC={Facebook:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8a0 0 0 0 1 0 0z"/>',Instagram:'<path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',TikTok:'<path d="M14 3h3a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.3V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3z"/>'};

/* páginas y menú (mismas secciones que la web actual, agrupadas como en naron.gal) */
const PG={servicio:'El servicio',historia:'Historia',plantilla:'Plantilla',vehiculos:'Vehículos',memorias:'Memorias',intervenciones:'Intervenciones relevantes',
 noticias:'Noticias',avisos:'Tablón de anuncios',alertas:'Alertas',ciudadania:'Ciudadanía',prevencion:'Prevención',mapas:'Mapas',
 convocatorias:'Convocatorias',formacion:'Formación',contacto:'Contacto',redes:'Redes sociales',enlaces:'Enlaces de interés'};
const MENU=[['El servicio',['servicio','historia','plantilla','vehiculos','memorias','intervenciones']],['Actualidad',['noticias','avisos','alertas']],
 ['Ciudadanía',['ciudadania','prevencion','mapas']],['Empleo y formación',['convocatorias','formacion']],['Contacto',['contacto','redes','enlaces']]];
const grupo=k=>MENU.find(g=>g[1].includes(k));
const SECFOTO={servicio:'servicio',historia:'servicio',plantilla:'plantilla',vehiculos:'vehiculos',memorias:'memorias',intervenciones:'intervenciones',noticias:'mapas',avisos:'convocatorias',
 alertas:'alertas',ciudadania:'ciudadania',prevencion:'prevencion',mapas:'mapas',convocatorias:'convocatorias',formacion:'documentos',contacto:'servicio',redes:'redes',enlaces:'enlaces'};

const D={},S={auto:[],al:null};
const lista=c=>(D[c]||[]);
const imgs=x=>(x&&x.files||[]).filter(f=>/^image\//.test(f.type||''));
const docs=x=>(x&&x.files||[]).filter(f=>!/^(image|video)\//.test(f.type||''));
const blob=f=>'/_blob/'+encodeURIComponent(f.id);
const pp=f=>/^\d{1,3}% \d{1,3}%$/.test((f&&f.pos)||'')?f.pos:'50% 50%';
const fotoSec=k=>{const s=lista('secciones').find(x=>x.id===(SECFOTO[k]||k));const f=s&&imgs(s)[0];return f?blob(f):''};
const clave=t=>String(t||'').toLowerCase().replace(/[^a-z0-9áéíóúñ]/g,'').slice(0,60);

let ULT='';
function cargaLocal(){const d=window.__MOTOR__.datos(),al=window.__MOTOR__.alertas?window.__MOTOR__.alertas():null,k2=JSON.stringify([d,al,ED()]);if(k2===ULT)return false;ULT=k2;
  for(const k in D)delete D[k];Object.assign(D,d);if(al)S.al=al;return true}
async function carga(){
  if(window.__MOTOR__&&window.__MOTOR__.datos){cargaLocal();pinta();window.__MOTOR__.refrescar=()=>{if(!cargaLocal())return;const y=scrollY,ab=[...RAIZ.querySelectorAll('details[data-k][open]')].map(d=>d.dataset.k),hs=slI;pinta(true);
    RAIZ.querySelectorAll('details[data-k]').forEach(d=>{if(ab.includes(d.dataset.k))d.open=true});if(hs)verSl(hs);scrollTo(0,y)};return}
  try{const d=await (await fetch('/datos.json',{cache:'no-cache'})).json();
    for(const k in d)D[k]=(d[k]||[]).map(x=>({id:x.id,...x.data})).sort((a,b)=>(+a.orden||0)-(+b.orden||0))}catch(e){}
  pinta();
  try{const j=await (await fetch('/api/noticias',{cache:'no-store'})).json();S.auto=(j.noticias||[]).map((n,i)=>({id:'auto'+i,titulo:n.titulo,medio:n.medio,url:n.url,fecha:String(n.fecha||'').slice(0,10),files:[]}));pinta()}catch(e){}
  try{const j=await (await fetch('/api/alertas',{cache:'no-store'})).json();S.al=j;pinta()}catch(e){}
}
function noticias(){const man=lista('noticias').filter(n=>!n.retirada),ks=new Set(man.map(n=>clave(n.titulo)));
  return [...man,...S.auto.filter(n=>!ks.has(clave(n.titulo)))].sort((a,b)=>String(b.fecha||'').localeCompare(String(a.fecha||''))||(+b.orden||0)-(+a.orden||0))}
const fuente=n=>n.medio||(()=>{try{return new URL(n.url).hostname.replace(/^www\./,'')}catch(e){return ''}})();
function nwHtml(n,big){const f=imgs(n)[0],u=href(n.url),t=u?'a':'div',fd=u&&!/news\.google\./.test(u)?'/api/foto?u='+encodeURIComponent(u):'';
  const ph=fd?`<img src="${esc(fd)}" alt="" loading="lazy" onerror="${f?`this.onerror=null;this.src='${blob(f)}'`:'this.remove()'}">`:f?`<img src="${blob(f)}" alt="" loading="lazy" style="object-position:${pp(f)}">`:'';
  return `<${t} class="nw${big?' big':''}"${u?` href="${esc(u)}" target="_blank" rel="noopener"`:''}><div class="ph"><span class="ph0">${ic('noticias')}</span>${ph}${n.fecha?`<span class="fe">${esc(fecha(n.fecha))}</span>`:''}</div><div class="bd"><h3>${esc(n.titulo)}</h3>${fuente(n)?`<span class="md">${esc(fuente(n))}</span>`:''}</div></${t}>`}
const galHtml=(fs,cls='')=>fs.length?`<div class="gal ${cls}">${fs.map((f,i)=>`<button type="button" data-gal="${esc(fs.map(x=>x.id).join(','))}" data-i="${i}" aria-label="Ver foto ${i+1}"><img src="${blob(f)}" alt="" loading="lazy" style="object-position:${pp(f)}"></button>`).join('')}</div>`:'';
const dlHtml=x=>{const d=docs(x),u=href(x.url),u2=href(x.url2);return d.length||u||u2?`<div class="dl">${d.map(f=>`<a href="${blob(f)}" target="_blank" rel="noopener">⭳ ${esc(f.name)}</a>`).join('')}${u?`<a href="${esc(u)}" target="_blank" rel="noopener">Abrir enlace ↗</a>`:''}${u2?`<a href="${esc(u2)}" target="_blank" rel="noopener">Otro enlace ↗</a>`:''}</div>`:''};
const vacio=t=>`<p class="vacio">${t}</p>`;
const hijos=(c,id)=>lista('bloques').filter(b=>b.padre===c+'/'+id);
const bloqueHtml=b=>`<div class="it">${b.etiqueta?`<span class="tag">${esc(b.etiqueta)}</span>`:''}<h3>${esc(b.titulo||'')}</h3>${b.fecha?`<span class="md">${esc(fecha(b.fecha))}${b.lugar?' · '+esc(b.lugar):''}</span>`:''}${b.texto?`<p>${esc(b.texto)}</p>`:''}${galHtml(imgs(b),'peq')}${dlHtml(b)}</div>`;
function nivelAl(){const j=S.al;if(!j)return null;const l=(j.alertas||[]).map(a=>+a.nivel||0);return Math.max(+j.galicia||0,...l,0)}

/* --------- cabecera y pie --------- */
function cabecera(){const r=lista('redes');
  $('#top').innerHTML=`<div class="w"><a href="#contacto">Contacto</a><span class="sp"></span><button type="button" id="bLang" lang="${LANG==='gl'?'es':'gl'}">${LANG==='gl'?'Castellano':'Galego'}</button><a class="em" href="tel:112">Emergencias 112 · 080</a><button type="button" id="bBus">${ic('buscar')}Buscar</button><span class="soc">${r.filter(x=>href(x.url)).map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="${esc(x.red)}"><svg viewBox="0 0 24 24">${SOC[x.red]||''}</svg></a>`).join('')}</span><a href="/personal">Acceso personal</a></div>`;
  $('#cab').innerHTML=`<div class="w"><a class="logo" href="#inicio"><img src="${ESCUDO}" alt="Escudo de Bombeiros Narón"><span><b>BOMBEIROS NARÓN</b><small>Concello de Narón · SPEIS</small></span></a>
   <button class="burger" type="button" id="burger" aria-expanded="false">☰ Menú</button>
   <nav class="nav" id="nav" aria-label="Menú principal"><div><a href="#inicio">Inicio</a></div>${MENU.map(([t,ks])=>`<div data-g="${esc(t)}"><button type="button">${esc(t)} ▾</button><div class="sub">${ks.map(k=>`<a href="#${k}">${esc(PG[k])}</a>`).join('')}</div></div>`).join('')}</nav></div>`;
  $('#burger').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
  $('#bBus').onclick=buscador;
  $('#bLang').onclick=()=>{LANG=LANG==='gl'?'es':'gl';MESES=LANG==='gl'?MES_GL:MES_ES;try{localStorage.setItem('bn_lang',LANG)}catch(e){}HOST.setAttribute('lang',LANG);pinta()};
  $('#pie').innerHTML=`<div class="w"><div class="g"><div><img src="${ESCUDO}" alt=""><p>Servicio de Prevención, Extinción de Incendios y Salvamento del Concello de Narón. Al servicio de la ciudadanía las 24 horas del día, los 365 días del año.</p></div>
   <div><h4>Contacto</h4><p>Parque de Bombeiros<br>Avda. Bernardo Romero, Polígono Río do Pozo<br>15578 Narón (A Coruña)</p><a href="tel:981390000">Parque: 981 390 000</a><a href="tel:112">Emergencias: 112 · 080</a></div>
   <div><h4>Directo a</h4>${lista('directo').filter(x=>href(x.url)).map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.nombre)}</a>`).join('')}${M.definitiva?'':'<a href="/">Web actual de Bombeiros Narón</a><a href="/modelos/">Otros modelos de formato</a>'}</div></div></div>
   <div class="w"><div class="leg"><span>© ${new Date().getFullYear()} Bombeiros Narón · Concello de Narón</span><a href="https://naron.gal" target="_blank" rel="noopener">naron.gal</a>${r.filter(x=>href(x.url)).map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.red)}</a>`).join('')}</div></div>`;
  if($('#modelo'))$('#modelo').textContent='Modelo: '+M.nombre+' · ver otros';
  {const g=nivelAl()||0,BT={0:'ALERTAS METEOROLÓGICAS · 112 GALICIA',1:'ALERTAS AMARILLAS ACTIVAS',2:'ALERTAS NARANJAS ACTIVAS',3:'ALERTAS ROJAS ACTIVAS'};
   $('#barras').innerHTML=`<div class="w"><a class="bar112 n${g}${g?' activa':''}" href="https://www.axega112.gal/gl" target="_blank" rel="noopener">${g?'<b class="faro" aria-hidden="true"></b>':''}${ic('alertas')}<span>${BT[g]}</span><i>▸</i></a></div>`}
}

/* --------- portada según el modelo --------- */
/* fotos de portada: las que eliges en tu página privada («Fotos de portada de los modelos»); si no hay, se usan fotos de noticias y secciones */
function heroFotos(){const el=lista('portadas').filter(x=>imgs(x)[0]).map(x=>{const f=imgs(x)[0];return {u:blob(f),pos:pp(f),t:x.titulo,x:x.texto,url:x.url,pid:x.id,fid:f.id}});if(el.length)return el;
  const fs=[];for(const n of noticias()){const f=imgs(n)[0];if(f&&!fs.some(o=>o.u===blob(f)))fs.push({u:blob(f),pos:pp(f)});if(fs.length>=3)break}
  for(const k of ['servicio','vehiculos','prevencion','alertas','plantilla']){const u=fotoSec(k);if(u&&!fs.some(o=>o.u===u))fs.push({u,pos:'50% 50%'})}return fs.slice(0,6)}
const ACC={avisos:['avisos','Tablón de anuncios'],alertas:['alertas','Alertas 112','https://www.axega112.gal/gl'],convocatorias:['convocatorias','Convocatorias'],prevencion:['prevencion','Prevención'],
 memorias:['memorias','Memorias de actividades'],personal:['personal','Acceso personal','/personal'],contacto:['contacto','Contacta con nosotros'],mapas:['mapas','Mapas'],formacion:['formacion','Formación'],vehiculos:['vehiculos','Vehículos']};
const accHtml=(ks,tres)=>`<section class="acc${tres?' tres':''}"><div class="w"><div class="g">${ks.map(k=>{const a=ACC[k];return `<a href="${a[2]||'#'+k}"${/^https/.test(a[2]||'')?' target="_blank" rel="noopener"':''}>${ic(a[0])}${esc(a[1])}</a>`}).join('')}</div></div></section>`;
const tt=(a,b,h)=>`<div class="tt"><small>${esc(a)} <i>| ${esc(b)}</i></small><h2>${esc(h)}</h2></div>`;
function portada(){const fs=heroFotos(),L=M.id,nl=noticias();
  const T0=L==='igualdade'?'Bombeiros en <span>NARÓN</span>':'Benvid@ a <span>BOMBEIROS NARÓN</span>',X0=L==='biblioteca'?'Servicio de Prevención, Extinción de Incendios y Salvamento. Emergencias: 112 · 080.':'Prevención, extinción de incendios y salvamento en el Concello de Narón, las 24 horas.';
  const go=u=>{const v=String(u||'');return /^#[a-z]+$/.test(v)?v:href(v)};
  let h=`<section class="hero${L==='concello'?'':' alto'}" id="hero">${fs.map((o,i)=>`<div class="sl${i?'':' on'}"><div class="bgi" style="background-image:url('${esc(o.u)}');background-position:${esc(o.pos)}"></div>
   ${ED()?`<div class="hed">${EDH().hero(o.pid,o.fid)}</div>`:''}<div class="txt"><div class="w"><h1>${o.t?esc(o.t):T0}</h1><p>${esc(o.x||'')||X0}</p>${go(o.url)?`<a class="btn" href="${esc(go(o.url))}"${/^https/.test(go(o.url))?' target="_blank" rel="noopener"':''}>Ver más ›</a>`:''}</div></div></div>`).join('')}
   ${fs.length>1?`<button type="button" class="hnav pr" data-sl="-1" aria-label="Foto anterior">‹</button><button type="button" class="hnav nx" data-sl="+1" aria-label="Foto siguiente">›</button><div class="dots">${fs.map((_,i)=>`<button type="button" class="${i?'':'on'}" data-sl="${i}" aria-label="Imagen ${i+1}"></button>`).join('')}</div>`:''}</section>`;
  h+='<!--edp-->';
  if(L==='concello'){
    h+=accHtml(['avisos','alertas','convocatorias','prevencion','memorias','personal']);
    h+=`<section class="blq"><div class="w">${tt('Noticias','Bombeiros Narón','Narón al día')}<div class="news cuatro">${nl.slice(0,4).map(n=>nwHtml(n)).join('')||vacio('Aún no hay noticias.')}</div><a class="mas" href="#noticias">Descubre más ›</a></div></section>`;
    h+=`<section class="blq gris"><div class="w">${tt('Secciones','Bombeiros Narón','De tu interés')}<div class="ics">${['servicio','plantilla','vehiculos','prevencion','formacion','ciudadania','mapas','redes'].map(k=>`<a class="icn" href="#${k}"><span class="ico"><svg viewBox="0 0 64 64" aria-hidden="true">${ICG[k]}</svg></span><b>${esc(PG[k])}</b><small>${esc(ICS[k])}</small></a>`).join('')}</div></div></section>`;
    h+=`<section class="blq"><div class="w"><div class="tri">${axenda()}${tiempoBox()}${ademas()}</div></div></section>`;
    h+=`<section class="blq gris"><div class="w"><div class="bans">${banners()}</div></div></section>`;
  }else if(L==='biblioteca'){
    h+=accHtml(['avisos','contacto','alertas'],true);
    h+=`<section class="blq"><div class="w">${tt('Noticias','Bombeiros Narón','Bombeiros al día')}<div class="news">${nl.slice(0,6).map(n=>nwHtml(n)).join('')||vacio('Aún no hay noticias.')}</div><a class="mas" href="#noticias">Descubre más ›</a></div></section>`;
    const g=[...lista('formacion'),...lista('bloques'),...lista('historia'),...lista('intervenciones')].flatMap(imgs).slice(0,8);
    h+=`<section class="blq gris"><div class="w">${tt('Fotografías','Bombeiros Narón','Galería de imágenes')}${galHtml(g)}<a class="mas" href="#formacion">Ver formación ›</a></div></section>`;
    h+=`<section class="blq"><div class="w">${tt('El servicio','Bombeiros Narón','En cifras')}${cifras()}</div></section>`;
  }else{
    h+=accHtml(['prevencion','mapas','formacion'],true);
    h+=`<section class="blq"><div class="w">${tt('Noticias','Bombeiros Narón','Narón al día')}<div class="news">${nl.slice(0,6).map((n,i)=>nwHtml(n,i===0)).join('')||vacio('Aún no hay noticias.')}</div><a class="mas" href="#noticias">Descubre más ›</a></div></section>`;
    h+=`<section class="blq gris"><div class="w">${tt('Servicios y recursos','Bombeiros Narón','Todo el servicio')}<div class="bans">${['servicio','plantilla','vehiculos','avisos','alertas','convocatorias','memorias','ciudadania','contacto'].map(k=>`<a class="ban" href="#${k}">${ic(k)}<span>${esc(PG[k])}</span></a>`).join('')}</div></div></section>`;
  }
  h+=window.MapaInt?MapaInt.html():'';
  if(ED())h=h.replace('<!--edp-->',`<section class="blq" style="padding-bottom:0"><div class="w">${EDH().panel(PCOLS.inicio)}</div></section>`);
  return h}
function axenda(){const av=lista('avisosweb'),cv=lista('convocatorias');const ev=[...av.map(a=>({...a,k:'avisos'})),...cv.map(c=>({...c,k:'convocatorias'}))].sort((a,b)=>String(b.fecha||'').localeCompare(String(a.fecha||''))).slice(0,4);
  return `<div class="box"><h3>${ic('avisos')}Tablón · En tu ciudad</h3>${ev.map(e=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(e.fecha||'');return `<a class="ev" href="#${e.k}"><span class="dt">${m?+m[3]:'·'}<small>${m?MESES[+m[2]-1]:''}</small></span><span><b>${esc(e.titulo)}</b><em>${esc(e.nivel||'Convocatoria')}</em></span></a>`}).join('')||vacio('No hay avisos.')}<a class="mas" href="#avisos">Ver el tablón ›</a></div>`}
function alertaHtml(){const n=nivelAl(),T=['Sin avisos activos','Alerta amarilla','Alerta naranja','Alerta roja'];
  return `<a class="al n${n||0}" href="https://www.axega112.gal/gl" target="_blank" rel="noopener">${ic('alertas')}<span><b>${n==null?'Consultando el 112...':T[n]}</b><span>${n?'Hay avisos meteorológicos activos en Galicia':'Avisos meteorológicos · 112 Galicia'}</span></span></a>`}
const tiempoBox=()=>`<div class="box"><h3>${ic('tiempo')}Tiempo en Narón</h3>${alertaHtml()}<div style="margin-top:10px">${lista('mapastiempo').filter(x=>href(x.url)).map(x=>`<a class="lk" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.nombre)} <small style="color:var(--muted);font-weight:400">· ${esc(x.detalle)}</small></a>`).join('')}</div></div>`;
const ademas=()=>`<div class="box"><h3>${ic('enlaces')}Y además…</h3>${[...lista('directo'),...lista('enlaces')].filter(x=>href(x.url)).map(x=>`<a class="lk" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.nombre)}</a>`).join('')}<a class="lk" href="/personal">Acceso personal</a></div>`;
function banners(){const m=lista('memorias')[0],md=m&&docs(m)[0];
  return `${md?`<a class="ban" href="${blob(md)}" target="_blank" rel="noopener">${ic('memorias')}<span>Memoria ${esc(m.anio)}<small>${esc(m.nota||'Descargar PDF')}</small></span></a>`:''}<a class="ban" href="#mapas">${ic('mapas')}<span>Mapas<small>ArcGIS del Concello, 112 e IRDI</small></span></a><a class="ban" href="#formacion">${ic('formacion')}<span>Formación<small>Cursos y prácticas del servicio</small></span></a><a class="ban" href="#redes">${ic('redes')}<span>Síguenos<small>Facebook, Instagram y TikTok</small></span></a>`}
function cifras(){const c=lista('config').find(x=>x.id==='cifras');if(!c)return '';const mx=Math.max(...(c.tipos||[]).map(t=>+t.a||0),1);
  return `<div class="cif"><div class="cf"><b>${esc(c.total)}</b><span>intervenciones en ${esc(c.anio)}</span></div><div class="cf"><b>${esc(c.km2)} km²</b><span>de término municipal</span></div><div class="cf"><b>${esc(c.hidrantes)}</b><span>hidrantes revisados</span></div><div class="cf"><b>+${Math.round((c.total-c.anterior)/Math.max(1,c.anterior)*100)}%</b><span>respecto a ${esc(c.anio-1)} (${esc(c.anterior)})</span></div></div>
   <div class="it" style="margin-top:22px"><h3>Intervenciones por tipo · ${esc(c.anio)}</h3>${(c.tipos||[]).map(t=>`<div class="bar"><span>${esc(t.n)}</span><i style="width:${Math.max(2,(+t.a||0)/mx*100)}%"></i><b>${esc(t.a)}</b></div>`).join('')}</div>`}

/* tarjetas grandes (como en el editor): portada, fecha, etiqueta, título y resumen; al pulsar, ficha con todo y sus fotos */
const txt=x=>x.desarrollo||x.texto||'';
const ordF=l=>[...l].sort((a,b)=>String(b.fecha||'').localeCompare(String(a.fecha||''))||(+b.orden||0)-(+a.orden||0));
function tarjetas(l,col,vac){l=ordF(l);if(!l.length)return vacio(vac);
  return `<div class="fcs">${l.map((x,i)=>{const f=imgs(x)[0],n=imgs(x).length,m=/^(\d{4})-(\d{2})-(\d{2})/.exec(x.fecha||'');
    return `<button type="button" class="fc${i===0&&l.length>2?' dest':''}" data-ficha="${col}|${esc(x.id)}"><span class="fcf">${f?`<img src="${blob(f)}" alt="" loading="lazy" style="object-position:${pp(f)}">`:`<span class="ph0">${ic(col==='formacion'?'formacion':'prevencion')}</span>`}
      ${m?`<span class="fcd">${+m[3]}<small>${MESES[+m[2]-1]} ${m[1]}</small></span>`:''}${n>1?`<span class="fcn">${n} fotos</span>`:''}</span>
      <span class="fcb">${x.etiqueta?`<span class="fce">${esc(x.etiqueta)}</span>`:''}<b>${esc(x.titulo||'')}</b>${txt(x)?`<span class="fct">${esc(txt(x))}</span>`:''}<span class="fcv">Ver más ›</span></span></button>`}).join('')}</div>`}
function ficha(col,id){const x=lista(col).find(o=>o.id===id);if(!x)return;const fs=imgs(x),u=href(x.url),u2=href(x.url2),d=docs(x);
  const v=document.createElement('div');v.className='det';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');
  v.innerHTML=`<div class="detc"><button type="button" class="detx" aria-label="Cerrar">✕</button>${fs[0]?`<button type="button" class="detf" data-gal="${esc(fs.map(o=>o.id).join(','))}" data-i="0"><img src="${blob(fs[0])}" alt="" style="object-position:${pp(fs[0])}"></button>`:''}
    <div class="detb">${x.etiqueta?`<span class="fce">${esc(x.etiqueta)}</span>`:''}<h2>${esc(x.titulo||'')}</h2><span class="md">${[x.fecha?fecha(x.fecha):'',x.lugar||''].filter(Boolean).map(esc).join(' · ')}</span>
    ${txt(x)?`<p class="dett">${esc(txt(x))}</p>`:''}${u||u2||d.length?`<div class="dl">${u?`<a href="${esc(u)}" target="_blank" rel="noopener">Abrir enlace ↗</a>`:''}${u2?`<a href="${esc(u2)}" target="_blank" rel="noopener">Otro enlace ↗</a>`:''}${d.map(f=>`<a href="${blob(f)}" target="_blank" rel="noopener">⭳ ${esc(f.name)}</a>`).join('')}</div>`:''}
    ${fs.length>1?`<h3 class="deth">Fotos (${fs.length})</h3><div class="mos">${fs.map((f,i)=>`<button type="button" data-gal="${esc(fs.map(o=>o.id).join(','))}" data-i="${i}" aria-label="Ver foto ${i+1}"><img src="${blob(f)}" alt="" loading="lazy" style="object-position:${pp(f)}"></button>`).join('')}</div>`:''}</div></div>`;
  const fin=()=>{v.remove();removeEventListener('keydown',kb)},kb=e=>{if(e.key==='Escape'&&!RAIZ.querySelector('.vis'))fin()};
  v.addEventListener('click',e=>{if(e.target===v||e.target.closest('.detx'))fin()});addEventListener('keydown',kb);CAPA().appendChild(v);traduce(v);v.querySelector('.detx').focus()}
function prevSub(id){const b=lista('prevbotones').find(o=>o.id===id);if(!b)return vacio('No encontrado.');
  return `${b.desarrollo?`<p class="intro">${esc(b.desarrollo)}</p>`:''}${galHtml(imgs(b))}${href(b.url)?`<div class="dl" style="margin-bottom:22px"><a href="${esc(b.url)}" target="_blank" rel="noopener">Abrir enlace ↗</a></div>`:''}
   ${tarjetas(hijos('prevbotones',b.id),'bloques','Próximamente.')}<a class="mas" href="#prevencion">‹ Volver a Prevención</a>`}
const EDH=()=>window.__MOTOR__&&window.__MOTOR__.ed;
const ED=()=>!!(EDH()&&EDH().on());
const PCOLS={servicio:['infoservicio','docservicio'],historia:['historia'],plantilla:['plantilla'],vehiculos:['vehiculos'],memorias:['memorias'],intervenciones:['intervenciones'],noticias:['noticias'],
 avisos:['avisosweb'],ciudadania:['ciudadania'],prevencion:['prevbotones','infoprevencion'],mapas:['mapasweb','mapastiempo'],convocatorias:['convocatorias'],formacion:['formacion'],redes:['redes'],enlaces:['directo','enlaces'],
 inicio:['portadas','noticias','avisosweb']};
/* --------- páginas interiores --------- */
let anio='';
const R={
 servicio:()=>`${lista('infoservicio').map(x=>`<div class="it"><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p>${galHtml(imgs(x),'peq')}</div>`).join('')}<div style="margin-top:26px">${cifras()}</div>
   ${lista('docservicio').length?`<h2 style="margin:34px 0 14px;font-size:1.4rem">Normativa</h2><div class="list">${lista('docservicio').map(x=>`<div class="it"><h3>${esc(x.nombre)}</h3><span class="md">${esc(x.detalle)}${x.fecha?' · '+esc(fecha(x.fecha)):''}</span>${dlHtml(x)}</div>`).join('')}</div>`:''}`,
 historia:()=>`<div class="tl">${lista('historia').map(h=>`<div><span class="y">${esc(h.anio)}</span><h3>${esc(h.titulo)}</h3><p>${esc(h.texto)}</p>${galHtml(imgs(h),'peq')}</div>`).join('')||vacio('Sin datos.')}</div>`,
 plantilla:()=>{const l=lista('plantilla'),t=l.reduce((s,p)=>s+(parseInt(p.numero)||0),0);return `<p class="intro">${t?t+' personas forman el servicio.':''}</p><div class="list">${l.map(p=>{const f=imgs(p);return `<div class="it"><div class="rg">${f[0]?`<img src="${blob(f[0])}" alt="Divisa de ${esc(p.rango)}">`:''}<div><h3>${esc(p.rango)}</h3><span class="md">${esc(p.nota)}</span></div><span class="n">${esc(p.numero)}</span></div>${galHtml(f.slice(1),'peq')}</div>`}).join('')}</div>`},
 vehiculos:()=>{const l=lista('vehiculos'),gs=[...new Set(l.map(v=>v.grupo||'Otros'))];return gs.map(g=>`<h2 style="margin:6px 0 14px;font-size:1.3rem">${esc(g)}</h2><div class="g2" style="margin-bottom:30px">${l.filter(v=>(v.grupo||'Otros')===g).map(v=>{const f=imgs(v);return `<div class="veh"><div class="im">${f[0]?`<img src="${blob(f[0])}" alt="${esc(v.codigo)}" loading="lazy">`:ic('vehiculos')}</div><div class="bd"><span class="cod">${esc(v.codigo)}</span><h3>${esc(v.nombre)}</h3><dl>${v.uso?`<dt>Uso</dt><dd>${esc(v.uso)}</dd>`:''}${v.capacidad?`<dt>Capacidad</dt><dd>${esc(v.capacidad)}</dd>`:''}${v.anio?`<dt>Año</dt><dd>${esc(v.anio)}</dd>`:''}</dl>${galHtml(f.slice(1),'peq')}</div></div>`}).join('')}</div>`).join('')||vacio('Vehículos pendientes.')},
 memorias:()=>`<div class="g2">${lista('memorias').map(m=>`<div class="it"><span class="tag">Memoria</span><h3>Memoria ${esc(m.anio)}</h3><p>${esc(m.nota)}</p>${dlHtml(m)}</div>`).join('')||vacio('Sin memorias.')}</div>`,
 intervenciones:()=>`<div class="list">${lista('intervenciones').map(i=>`<div class="it"><span class="tag">${esc(i.tipo||'Intervención')}</span><h3>${esc(i.titulo)}</h3><span class="md">${esc(fecha(i.fecha))}</span><p>${esc(i.texto)}</p>${galHtml(imgs(i),'peq')}</div>`).join('')||vacio('Todavía no hay intervenciones publicadas. Puedes ver las de prensa en Noticias.')}</div>`,
 noticias:()=>{const l=noticias(),ys=[...new Set(l.map(n=>String(n.fecha||'').slice(0,4)).filter(Boolean))];const v=anio?l.filter(n=>String(n.fecha||'').startsWith(anio)):l.slice(0,24);
   return `<div class="yrs"><button type="button" data-y="" class="${anio?'':'on'}">Últimas</button>${ys.map(y=>`<button type="button" data-y="${y}" class="${anio===y?'on':''}">${y}</button>`).join('')}</div><div class="news">${v.map(n=>nwHtml(n)).join('')||vacio('No hay noticias.')}</div>`},
 avisos:()=>`<div class="list">${lista('avisosweb').sort((a,b)=>({Urgente:0,Importante:1}[a.nivel]??2)-({Urgente:0,Importante:1}[b.nivel]??2)).map(a=>{const k={Urgente:'urg',Importante:'imp'}[a.nivel]||'info';return `<div class="it"><span class="tag ${k}">${esc(a.nivel||'Informativo')}</span>${a.fuente?`<span class="md">${esc(a.fuente)}</span>`:''}<h3 style="margin-top:8px">${esc(a.titulo)}</h3>${a.fecha?`<span class="md">${esc(fecha(a.fecha))}</span>`:''}${a.texto?`<p>${esc(a.texto)}</p>`:''}${galHtml(imgs(a),'peq')}${dlHtml(a)}</div>`}).join('')||vacio('No hay anuncios.')}</div>`,
 alertas:()=>{const j=S.al,T=['Sin avisos','Amarilla','Naranja','Roja'];return `${alertaHtml()}<div class="list" style="margin-top:18px">${(j&&j.alertas||[]).map(a=>`<div class="it"><span class="tag ${+a.nivel>=3?'urg':+a.nivel===2?'imp':'info'}">Alerta ${esc(T[+a.nivel]||'')}</span><h3 style="margin-top:8px">${esc(a.tipo_es||a.tipo||'Aviso meteorológico')}</h3><span class="md">${esc(a.zona||'Narón')}</span></div>`).join('')}</div>
   <div class="dl" style="margin-top:20px"><a href="https://www.axega112.gal/gl" target="_blank" rel="noopener">Avisos del 112 Galicia ↗</a>${lista('mapastiempo').filter(x=>href(x.url)).map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.nombre)} ↗</a>`).join('')}</div>`},
 ciudadania:()=>{const l=lista('ciudadania'),ap=[...new Set(l.map(x=>x.apartado||'Otros'))];return ap.map(a=>`<h2 style="margin:6px 0 14px;font-size:1.3rem">${esc(a)}</h2><div class="list" style="margin-bottom:28px">${l.filter(x=>(x.apartado||'Otros')===a).map(x=>`<div class="it"><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p>${galHtml(imgs(x),'peq')}${dlHtml(x)}</div>`).join('')}</div>`).join('')||vacio('Sin contenido.')},
 prevencion:()=>`<div class="pvg" style="margin-top:0">${lista('prevbotones').map(b=>{const h=hijos('prevbotones',b.id),f=imgs(b)[0]||h.map(x=>imgs(x)[0]).find(Boolean),nf=h.reduce((s2,x)=>s2+imgs(x).length,0);
     return `<a class="pv" href="#prevencion-${esc(b.id)}"><span class="pvf">${f?`<img src="${blob(f)}" alt="" loading="lazy" style="object-position:${pp(f)}">`:`<span class="ph0">${ic('prevencion')}</span>`}</span>
       <span class="pvb"><b>${esc(b.titulo)}</b>${b.desarrollo?`<span class="pvd">${esc(b.desarrollo)}</span>`:''}<span class="pvm">${h.length?`${h.length} ${h.length===1?'publicación':'publicaciones'}${nf?` · ${nf} fotos`:''}`:'Próximamente'}</span><span class="pvv">Ver ›</span></span></a>`}).join('')}</div>
   ${lista('infoprevencion').length?`<h2 style="margin:40px 0 14px;font-size:1.3rem">Más información</h2><div class="acord">${lista('infoprevencion').map(x=>`<details><summary>${esc(x.titulo)}</summary><p>${esc(x.texto)}</p></details>`).join('')}</div>`:''}`,
 mapas:()=>`<div class="g2">${lista('mapasweb').map(m=>{const f=imgs(m)[0],u=href(m.url);return `<a class="veh" style="text-decoration:none" ${u?`href="${esc(u)}" target="_blank" rel="noopener"`:''}><div class="im" style="padding:0">${f?`<img src="${blob(f)}" alt="" style="width:100%;height:100%;object-fit:cover">`:ic('mapas')}</div><div class="bd"><h3>${esc(m.titulo)} ↗</h3></div></a>`}).join('')}</div>
   <h2 style="margin:34px 0 14px;font-size:1.3rem">Tiempo</h2><div class="box">${lista('mapastiempo').filter(x=>href(x.url)).map(x=>`<a class="lk" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.nombre)} · ${esc(x.detalle)}</a>`).join('')}</div>`,
 convocatorias:()=>`<div class="list">${lista('convocatorias').map(c=>`<div class="it"><span class="tag">${esc(c.estado||'Convocatoria')}</span><h3 style="margin-top:8px">${esc(c.titulo)}</h3>${c.fecha?`<span class="md">${esc(fecha(c.fecha))}</span>`:''}<p>${esc(c.detalle||c.texto||'')}</p>${dlHtml(c)}</div>`).join('')||vacio('Ahora mismo no hay convocatorias abiertas.')}</div>`,
 formacion:()=>tarjetas(lista('formacion'),'formacion','Sin formaciones publicadas.'),
 contacto:()=>`<div class="tri"><div class="box"><h3>${ic('servicio')}Parque de Bombeiros</h3><p>Avda. Bernardo Romero, Polígono Río do Pozo<br>15578 Narón (A Coruña)</p><a class="btn" href="https://www.google.com/maps/search/?api=1&query=Parque+de+Bombeiros+Nar%C3%B3n+R%C3%ADo+do+Pozo" target="_blank" rel="noopener">Cómo llegar ↗</a></div>
   <div class="box"><h3>${ic('tel')}Teléfonos</h3><a class="lk" href="tel:112">Emergencias: 112</a><a class="lk" href="tel:080">Bomberos: 080</a><a class="lk" href="tel:981390000">Parque: 981 390 000</a></div>
   <div class="box"><h3>${ic('redes')}Redes sociales</h3>${lista('redes').filter(x=>href(x.url)).map(x=>`<a class="lk" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.red)} · ${esc(x.usuario||'')}</a>`).join('')}</div></div>`,
 redes:()=>`<div class="g2">${lista('redes').map(r=>{const f=imgs(r)[0],u=href(r.url);return `<a class="veh" style="text-decoration:none" ${u?`href="${esc(u)}" target="_blank" rel="noopener"`:''}><div class="im" style="padding:0">${f?`<img src="${blob(f)}" alt="" style="width:100%;height:100%;object-fit:cover">`:`<svg viewBox="0 0 24 24" style="width:60px;fill:var(--p)">${SOC[r.red]||''}</svg>`}</div><div class="bd"><span class="cod">${esc(r.red)}</span><h3>${esc(r.usuario||'')}</h3></div></a>`}).join('')}</div>`,
 enlaces:()=>`<div class="box">${[...lista('directo'),...lista('enlaces')].filter(x=>href(x.url)).map(x=>`<a class="lk" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.nombre)}${x.detalle?` <small style="color:var(--muted);font-weight:400">· ${esc(x.detalle)}</small>`:''}</a>`).join('')}</div>`};
const INTRO={servicio:'Quiénes somos, qué hacemos y cómo trabajamos.',plantilla:'Personal del servicio por categorías.',vehiculos:'Parque móvil del SPEIS de Narón.',noticias:'Noticias de prensa sobre el servicio, ordenadas por año.',
 avisos:'Comunicados y anuncios de Bombeiros Narón.',alertas:'Avisos meteorológicos del 112 Galicia que afectan a Narón.',ciudadania:'Información útil para vecinos y vecinas.',prevencion:'Simulacros, revisiones y consejos de prevención.',
 mapas:'Mapas del Concello, incidencias del 112 y riesgo de incendio.',convocatorias:'Procesos de selección y empleo del servicio.',formacion:'Cursos, prácticas y maniobras del personal.',memorias:'Memorias anuales de actividad.',historia:'Los hitos del servicio desde su creación.'};
function pagina(k,sub){const g=grupo(k),bt=sub&&lista('prevbotones').find(o=>o.id===sub),f=(bt&&(imgs(bt)[0]?blob(imgs(bt)[0]):''))||fotoSec(k),T=bt?bt.titulo:PG[k];
  return `<section class="pcab"${f?` style="background-image:url('${esc(f)}')"`:''}><div class="w"><div class="miga"><a href="#inicio">Inicio</a> › ${esc(g?g[0]:'')} › ${sub?`<a href="#${k}">${esc(PG[k])}</a> › `:''}${esc(sub?T:PG[k])}</div><h1>${esc(T)}</h1>${ED()&&!sub?EDH().sec(SECFOTO[k]||k):''}</div></section>
   <div class="w pag"><aside class="lat"><b>${esc(g?g[0]:'')}</b>${(g?g[1]:[]).map(x=>`<a href="#${x}" class="${x===k?'on':''}">${esc(PG[x])}</a>`).join('')}</aside><div>${ED()?EDH().panel(sub?['bloques']:(PCOLS[k]||[]),sub?'prevbotones/'+sub:null):''}${sub?prevSub(sub):`${INTRO[k]?`<p class="intro">${esc(INTRO[k])}</p>`:''}${R[k]()}`}</div></div>${k==='intervenciones'&&window.MapaInt?MapaInt.html():''}`}

/* --------- render, rutas y visor --------- */
let slI=0,slT=null;
function pinta(){slI=0;cabecera();const k=ruta(),sm=/^prevencion-(.+)$/.exec(k),sub=sm?sm[1]:null;const pg=sub?'prevencion':R[k]?k:'inicio';
  $('#main').innerHTML=pg==='inicio'?portada():pagina(pg,sub);
  if(window.MapaInt)MapaInt.init(RAIZ===document?document:RAIZ,M.base!=null?M.base:'/');
  RAIZ.querySelectorAll('.nav>div[data-g]').forEach(d=>d.classList.toggle('on',!!(grupo(pg)&&grupo(pg)[0]===d.dataset.g)));
  if(!INTERNO)document.title=(pg==='inicio'?'':PG[pg]+' · ')+'Bombeiros Narón';
  traduce(RAIZ===document?document.body:RAIZ);if(M.trasPintar)M.trasPintar(pg);
  clearInterval(slT);const sl=RAIZ.querySelectorAll('#hero .sl');if(sl.length>1&&!ED())slT=setInterval(()=>verSl(slI+1),6500)}
function verSl(i){const sl=RAIZ.querySelectorAll('#hero .sl'),d=RAIZ.querySelectorAll('#hero .dots button');if(!sl.length)return;slI=(i+sl.length)%sl.length;sl.forEach((s,j)=>s.classList.toggle('on',j===slI));d.forEach((b,j)=>b.classList.toggle('on',j===slI))}
if(!INTERNO)addEventListener('hashchange',()=>{anio='';$('#nav')&&$('#nav').classList.remove('open');pinta();scrollTo(0,0)});
RAIZ.addEventListener('click',e=>{
  const fc=e.target.closest('[data-ficha]');if(fc){const [c,i]=fc.dataset.ficha.split('|');return ficha(c,i)}
  if(INTERNO){const a=e.target.closest('a[href]');if(a){const h=a.getAttribute('href');if(/^#[a-z0-9-]*$/.test(h)){e.preventDefault();$('#nav')&&$('#nav').classList.remove('open');return ir(h.slice(1)||'inicio')}if(h==='/personal'&&M.onPersonal){e.preventDefault();return M.onPersonal()}}}const t=e.target.closest('[data-sl],[data-gal],[data-y],.nav>div>button');if(!t)return;
  if(t.dataset.sl!=null){const v=t.dataset.sl;clearInterval(slT);slT=setInterval(()=>verSl(slI+1),6500);return verSl(/^[+-]/.test(v)?slI+ +v:+v)}
  if(t.dataset.y!=null){anio=t.dataset.y;return pinta()}
  if(t.dataset.gal)return visor(t.dataset.gal.split(','),+t.dataset.i);
  if(matchMedia('(max-width:1020px)').matches)t.parentElement.classList.toggle('abre')});
function visor(ids,i){const v=document.createElement('div');v.className='vis';v.setAttribute('role','dialog');
  const ver=()=>{v.innerHTML=`<img src="/_blob/${encodeURIComponent(ids[i])}" alt=""><button class="x" aria-label="Cerrar">✕</button>${ids.length>1?`<button class="pr" aria-label="Anterior">‹</button><button class="nx" aria-label="Siguiente">›</button>`:''}<span class="c">${i+1} / ${ids.length}</span>`};
  const go=d=>{i=(i+d+ids.length)%ids.length;ver()},fin=()=>{v.remove();removeEventListener('keydown',kb)},kb=e=>{if(e.key==='Escape')fin();if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)};
  v.onclick=e=>{if(e.target.closest('.x')||e.target===v)fin();else if(e.target.closest('.pr'))go(-1);else if(e.target.closest('.nx'))go(1)};
  let x0=null;v.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});v.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(dx<0?1:-1);x0=null});
  addEventListener('keydown',kb);ver();CAPA().appendChild(v)}
function buscador(){const b=document.createElement('div');b.className='bus';b.innerHTML=`<div><input type="search" placeholder="Buscar noticias, avisos, formación, consejos…" aria-label="Buscar"><div class="res"></div></div>`;
  const inp=b.querySelector('input'),res=b.querySelector('.res');
  const todo=[...noticias().map(n=>({t:n.titulo,s:'Noticias',u:href(n.url)||'#noticias',x:1})),...lista('avisosweb').map(a=>({t:a.titulo,s:'Tablón',u:'#avisos',d:a.texto})),...lista('formacion').map(a=>({t:a.titulo,s:'Formación',u:'#formacion',d:a.desarrollo})),
    ...lista('ciudadania').map(a=>({t:a.titulo,s:'Ciudadanía',u:'#ciudadania',d:a.texto})),...lista('bloques').map(a=>({t:a.titulo,s:'Prevención',u:'#prevencion',d:a.texto})),...lista('vehiculos').map(v=>({t:v.codigo+' · '+v.nombre,s:'Vehículos',u:'#vehiculos'})),
    ...Object.keys(PG).map(k=>({t:PG[k],s:'Sección',u:'#'+k}))];
  const nrm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  inp.oninput=()=>{const q=nrm(inp.value.trim());if(q.length<2){res.innerHTML='';return}const r=todo.filter(o=>nrm(o.t+' '+(o.d||'')).includes(q)).slice(0,30);
    res.innerHTML=r.map(o=>`<a class="r" href="${esc(o.u)}"${o.x&&/^https/.test(o.u)?' target="_blank" rel="noopener"':''}><small>${esc(o.s)}</small>${esc(o.t)}</a>`).join('')||'<p class="vacio">Sin resultados.</p>';traduce(res)};
  b.onclick=e=>{if(e.target===b||e.target.closest('.r'))b.remove()};addEventListener('keydown',function k(e){if(e.key==='Escape'){b.remove();removeEventListener('keydown',k)}});
  CAPA().appendChild(b);traduce(b);inp.focus()}
if(!$('#main')){const w=document.createElement('div');w.className='mroot';w.innerHTML='<div class="top" id="top"></div><header class="cab" id="cab"></header><div class="barras" id="barras"></div><main id="main"></main><footer class="pie" id="pie"></footer>';CAPA().appendChild(w)}
HOST.setAttribute('lang',LANG);
carga();
})();
