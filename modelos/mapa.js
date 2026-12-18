/* Mapa de intervenciones 2025 con los vehículos (el mismo de la web actual), para los modelos de formato */
(function(){
const NS='http://www.w3.org/2000/svg',esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),nf=n=>Number(n).toLocaleString('es-ES');
const TIPOS25=[
 {k:'todas',n:'Todas las intervenciones',t:783,b:592,c:'#eef1ef',sub:[['Servicios apícolas',282],['Asistencias técnicas',231],['Incendios',89],['Accidentes de tráfico',64],['Prevención',54],['Acciones formativas',23],['Rescate de animales',21],['Rescate de personas',15],['Asistencias sanitarias',1]],nota:'Elige una tipología para verla en el plano.'},
 {k:'inc',n:'Incendios',t:89,b:77,c:'#ff6a4d',zonas:{'Gándara':14,'Santa Cecilia':4,'Alto del Castaño':16,'Piñeiros':19,'Couto':6,'Xuvia':7,'Val':3,'San Mateo':2,'Castro':6,'Sedes':2,'Pedroso':2,'San Xiao':3},zlab:'Incendios por zona',heat:'ae73ce108ee85a2cf651547c643ad50a',fuera:'Fuera de Narón: Ferrol 2, Neda 1, San Sadurniño 1, Cedeira 1.',sub:[['En vivienda',22],['Forestales',13],['En vehículo ligero',11],['Mobiliario urbano',9],['Falsas alarmas',9],['Olor a gas',7],['En vía pública',5],['Escapes de gas',5],['Industriales',3],['Garaje',2],['Otros',3]]},
 {k:'at',n:'Asistencias técnicas',t:231,b:197,c:'#4f9dff',zonas:{'Santa Cecilia':6,'Gándara':4,'Alto del Castaño':6,'Piñeiros':7,'Xuvia':3,'Castro':1,'Pedroso':1},zlab:'Aperturas de vivienda por zona',heat:'4e24bbf8d1c8a86d5567841ad57fa94c',sub:[['Corte y retirada de arbolado',46],['Saneamientos en edificios',36],['Limpiezas de vía',33],['Limpieza tras accidentes',26],['Aperturas de puertas',32],['Tendido eléctrico',17],['Inundaciones y achiques',16],['Postes de telefonía',10],['Otras',15]]},
 {k:'tr',n:'Accidentes de tráfico',t:64,b:39,c:'#f5b400',vias:{'AC-116':7,'AG-64':6,'AC-862':5,'AC-566':5},otras:'También AC-112 (5) y FE-12 (5).',heat:'cc4ffe7f30c1977a547895f5e5f74f3f',sub:[['Con heridos',30],['Sin heridos',16],['Sin intervención',8],['Motoristas',5],['Coche-furgoneta',2],['Con excarcelación',1],['Vehículo pesado',1],['Falsa alarma',1]]},
 {k:'api',n:'Servicios apícolas (velutina)',t:282,b:217,c:'#ffd23f',sub:[['Inspecciones',141],['Retirada de nidos',99],['Enjambres',25],['Neutralización con marcadora',10],['Cremación in situ',7]]},
 {k:'prev',n:'Prevención',t:54,b:43,c:'#2fc98a',sub:[['Planes de intervención (PIO)',24],['Revisión de hidrantes',17],['Simulacros',4],['Competiciones',3],['Revisión de instalaciones',2],['Otras',4]]},
 {k:'form',n:'Acciones formativas',t:23,b:6,c:'#a78bfa',sub:[['Jornadas internas',14],['Jornadas externas',9]]},
 {k:'anim',n:'Rescate de animales',t:21,b:13,c:'#ff9fd0',sub:[['Animales de compañía',12],['Aves',7],['Otros',2]]},
 {k:'pers',n:'Rescate de personas',t:15,b:6,c:'#38d6e8',sub:[['Ascensores',6],['En viviendas',2],['Medio natural',2],['Otros',5]]},
 {k:'san',n:'Asistencias sanitarias',t:1,b:0,c:'#ffffff',sub:[['Atragantamiento',1]]}];
const ZONAS=[['Gándara',172,316],['Santa Cecilia',262,372],['Alto del Castaño',345,318],['Piñeiros',448,348],['Couto',545,340],['Xuvia',652,366],['Val',345,60],['San Mateo',396,186],['Castro',520,228],['Sedes',680,168],['Pedroso',822,250],['San Xiao',600,290]];
const VIA_RD={'AC-862':'rd1','AG-64':'rd2','AC-116':'rd3','AC-566':'rd4'};
const SVG="<svg class=\"map\" id=\"map\" viewBox=\"0 0 1000 440\" preserveAspectRatio=\"xMidYMid meet\" role=\"img\" aria-label=\"Plano esquemático de Narón con el parque de bomberos, las carreteras principales y los incendios de 2025 por zona\">\n      <rect width=\"1000\" height=\"440\" fill=\"var(--m-bg)\"/><g id=\"mapg\">\n      <defs><radialGradient id=\"glow\"><stop offset=\"0\" stop-color=\"#3b82ff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#3b82ff\" stop-opacity=\"0\"/></radialGradient>\n        <path id=\"rd1\" d=\"M-520 380L40 364C120 344 170 342 250 348S400 358 470 360S600 372 660 384S860 402 1000 392\"/><path id=\"rd2\" d=\"M-520 330L120 292C200 256 300 248 420 244S700 214 1000 160\"/><path id=\"rd3\" d=\"M150 322C190 280 230 230 270 170S330 70 400 0\"/><path id=\"rd4\" d=\"M330 350C340 300 370 250 400 200S520 90 600 0\"/></defs>\n      <path d=\"M-520 384H0C140 364 300 384 430 392S600 404 664 390L668 406C600 428 470 432 360 428S120 440 0 440H-520Z\" fill=\"var(--m-water)\"/>\n      <text x=\"150\" y=\"424\" font-size=\"14\" font-style=\"italic\" class=\"dim\">Ría de Ferrol</text>\n      <rect x=\"150\" y=\"196\" width=\"132\" height=\"70\" rx=\"4\" fill=\"var(--m-zone)\" stroke=\"var(--m-line)\" stroke-width=\"1\"/>\n      <text x=\"158\" y=\"213\" font-size=\"12\" class=\"dim\">P.I. Río do Pozo</text>\n      <g fill=\"none\" stroke=\"var(--m-minor)\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M60 300L95 230L150 196\"/><path d=\"M282 210L340 196L420 244\"/><path d=\"M250 348L262 300L340 290\"/><path d=\"M470 360L500 300L560 290L600 232\"/><path d=\"M600 232L680 168L760 120\"/><path d=\"M560 290L640 290L700 330L820 340\"/><path d=\"M700 330L760 260L822 250\"/><path d=\"M760 260L860 200\"/><path d=\"M396 186L460 160L520 228\"/><path d=\"M180 120L270 170\"/><path d=\"M100 160L180 120L230 60\"/><path d=\"M640 290L660 384\"/><path d=\"M822 250L900 300L1000 290\"/><path d=\"M60 300L-60 310\"/></g>\n      <g fill=\"none\" stroke=\"var(--m-road)\" stroke-width=\"2.6\" stroke-linecap=\"round\"><use href=\"#rd1\"/><use href=\"#rd2\"/><use href=\"#rd3\"/><use href=\"#rd4\"/></g>\n      <g font-size=\"13\" letter-spacing=\"2\" class=\"road\"><text dy=\"-7\"><textPath href=\"#rd2\" startOffset=\"83%\">AG-64</textPath></text><text dy=\"-7\"><textPath href=\"#rd1\" startOffset=\"88%\">AC-862</textPath></text><text dy=\"-7\"><textPath href=\"#rd3\" startOffset=\"78%\">AC-116</textPath></text><text dy=\"-7\"><textPath href=\"#rd4\" startOffset=\"74%\">AC-566</textPath></text></g>\n      <g id=\"vias\"></g>\n      <g id=\"zonas\"></g>\n      <g id=\"rutas\"></g>\n      <circle class=\"pulso\" cx=\"215\" cy=\"232\" r=\"8\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"3\"/>\n      <circle cx=\"215\" cy=\"232\" r=\"9\" fill=\"var(--accent)\" stroke=\"var(--m-bg)\" stroke-width=\"3\"/>\n      <text x=\"230\" y=\"238\" font-size=\"16\" font-weight=\"700\">Parque de Bombeiros</text></g>\n    </svg>\n    <div class=\"mapnote mpanel\" id=\"mapnote\">Plano esquemático, no a escala.</div>";
const CSS=`.mi{--m-bg:#0e1714;--m-water:#10262c;--m-zone:#17221e;--m-line:#2a3833;--m-minor:#3c4a45;--m-road:#d4dad7;--m-text:#eef1ef;--m-dim:#93a09a;--rot:#2f7bff;--accent:var(--rojo,#d3271c);background:var(--m-bg);color:#eef1ef;padding-block:46px 0}
.mi .tt small{color:#ff8a80}.mi .tt small i{color:#93a09a}.mi .tt h2{color:#fff}.mi .tt h2::after{background:var(--rojo,#d3271c)}
.mi .mibar{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 20px}
.mi .tsel{display:flex;align-items:center;gap:10px;font-weight:700;margin-bottom:28px}
.mi .tsel select{font:600 .95rem var(--body);padding:9px 12px;border-radius:6px;border:2px solid var(--rojo,#d3271c);background:#16211d;color:#fff;min-width:260px}
.mi .mbox{position:relative}
.mi .map{display:block;width:100%;height:auto;max-height:560px}
.mi .map text{fill:var(--m-text);font-family:var(--body)}
.mi .map text.dim{fill:var(--m-dim)}.mi .map .road text{fill:var(--m-dim)}
.mi .map .vlab{font:700 13px var(--head);fill:#fff;paint-order:stroke;stroke:var(--m-bg);stroke-width:4px}
.mi .rot{fill:var(--rot);filter:drop-shadow(0 0 3px var(--rot));animation:mirot .5s steps(1) infinite}.mi .rot.b{animation-delay:.25s}
.mi .halo{animation:mirot 1s steps(1) infinite;opacity:.9}
@keyframes mirot{0%,49%{opacity:1}50%,100%{opacity:.08}}
.mi .pulso{animation:mipulso 1.8s ease-out infinite}@keyframes mipulso{0%{r:8;opacity:.9}100%{r:34;opacity:0}}
.mi .zc,.mi .vgl{animation:mizin .5s ease-out both}@keyframes mizin{from{opacity:0}to{opacity:1}}
.mi .mpanel{position:absolute;right:max(16px,env(safe-area-inset-right,0px));top:14px;display:flex;flex-direction:column;gap:6px;width:300px;padding:12px 14px;background:rgba(14,23,20,.9);color:#eef1ef;border:1px solid #2c3a35;border-radius:10px;font-size:.84rem}
.mi .mpk{display:inline-flex;align-items:center;gap:8px;font:700 .78rem var(--body);letter-spacing:.06em;text-transform:uppercase}
.mi .mpk::before{content:"";width:12px;height:12px;border-radius:50%;background:var(--tc);box-shadow:0 0 10px var(--tc)}
.mi .mpn{font:800 2.2rem/1 var(--head)}.mi .mpd{color:#b9c4bf}
.mi .mpsub{display:flex;flex-direction:column;gap:4px;margin-top:4px;max-height:190px;overflow:auto}
.mi .mpr{display:grid;grid-template-columns:minmax(0,1fr) 70px 30px;align-items:center;gap:8px}
.mi .mpr span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mi .mpr i{display:block;height:7px;border-radius:4px;background:linear-gradient(90deg,var(--tc) var(--w),rgba(255,255,255,.12) var(--w))}
.mi .mpr b{text-align:right}.mi .mpnota{color:#93a09a;line-height:1.35}
.mi .mpanel .btn{align-self:flex-start;background:transparent;color:#eef1ef;border:1px solid rgba(255,255,255,.4);padding:6px 12px;font-size:.8rem}
.mi .mpanel .btn:hover{background:var(--rojo,#d3271c);border-color:var(--rojo,#d3271c)}
.mi .mfoot{font-size:.8rem;color:#93a09a;padding-block:10px 18px}
.mi .mscroll{overflow-x:auto;-webkit-overflow-scrolling:touch}
@media (max-width:640px){.mi .map{width:720px;max-width:none}}
@media (max-width:860px){.mi .mpanel{position:static;width:auto;margin:12px 0 0}.mi .tsel{width:100%}.mi .tsel select{flex:1;min-width:0}}`;
let VE=[],tipo='inc',R0=document,BASE='/';
const gid=i=>R0.getElementById(i);
function html(){return `<section class="mi" aria-label="Mapa de intervenciones 2025"><div class="w"><div class="mibar"><div class="tt"><small>Dónde actuamos <i>| 2025</i></small><h2>Mapa de intervenciones</h2></div><label class="tsel"><span>Tipología</span><select id="tipSel" aria-label="Tipología de intervención"></select></label></div>
  <div class="mbox">${SVG.replace('<svg class="map"','<div class="mscroll"><svg class="map"').replace('</svg>','</svg></div>')}</div><div class="mfoot">Plano esquemático, no a escala. Datos de la memoria 2025 del servicio. Los vehículos salen del parque de Río do Pozo.</div></div></section>`}
function pinta(){const sel=gid('tipSel');if(!sel)return;
  if(!sel.options.length){sel.innerHTML=TIPOS25.map(t=>`<option value="${t.k}">${esc(t.n)} (${nf(t.t)})</option>`).join('');sel.onchange=()=>{tipo=sel.value;pinta();if(window.MotorTraduce)MotorTraduce(sel.closest('.mi'))}}
  const T=TIPOS25.find(t=>t.k===tipo)||TIPOS25[1];sel.value=T.k;
  const z=T.zonas||{};
  gid('zonas').innerHTML=ZONAS.map(([n,x,y])=>{const v=z[n];if(!T.zonas)return '';const r=v?7+Math.sqrt(v)*4.6:3.5;
    return `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${T.c}" fill-opacity="${v?.24:.35}" stroke="${T.c}" stroke-width="${v?1.6:1}" class="zc"/>${v?`<circle cx="${x}" cy="${y}" r="${(r*0.32).toFixed(1)}" fill="${T.c}"/>`:''}<text x="${x}" y="${y-r-6}" font-size="14" font-weight="${v?700:400}" text-anchor="middle" class="${v?'':'dim'}">${esc(n)}${v?' · '+v:''}</text>`}).join('');
  gid('vias').innerHTML=T.vias?Object.entries(T.vias).map(([v,n])=>`<use href="#${VIA_RD[v]}" fill="none" stroke="${T.c}" stroke-opacity=".85" stroke-width="${(3+n*1.3).toFixed(1)}" stroke-linecap="round" class="vgl"/><text dy="22" font-size="14" font-weight="700" style="fill:${T.c}"><textPath href="#${VIA_RD[v]}" startOffset="${v==='AC-862'?'62%':v==='AG-64'?'60%':'40%'}">${esc(v)} · ${n}</textPath></text>`).join(''):'';
  const d=T.b?Math.round((T.t-T.b)/T.b*100):null,smax=Math.max(...T.sub.map(x=>x[1]));
  gid('mapnote').innerHTML=`<span class="mpk" style="--tc:${T.c}">${esc(T.n)}</span><b class="mpn">${nf(T.t)}</b><span class="mpd">${d==null?'nuevo en 2025':(d>=0?'▲ ':'▼ ')+Math.abs(d)+'% respecto a 2024 ('+nf(T.b)+')'}</span>
   <div class="mpsub">${T.sub.map(([n,v])=>`<div class="mpr"><span>${esc(n)}</span><i style="--w:${(v/smax*100).toFixed(0)}%;--tc:${T.c}"></i><b>${v}</b></div>`).join('')}</div>
   <small class="mpnota">${T.zonas?esc(T.zlab)+' en el plano. ':''}${T.vias?'Accidentes por carretera en el plano. '+esc(T.otras||''):''}${T.fuera?esc(T.fuera):''}${!T.zonas&&!T.vias?esc(T.nota||'La memoria no reparte esta tipología por zonas: aquí tienes su desglose.'):''}</small>
   ${T.heat?`<button type="button" class="btn" data-gal="${T.heat}" data-i="0">Ver mapa de calor de la memoria</button>`:''}`;
  gid('map').setAttribute('aria-label','Plano esquemático de Narón: '+T.n+' en 2025')}
function vehiculos(){const R=gid('rutas');if(!R)return;R.innerHTML='';
  VE=[[BASE+'top-bnl5.png','BNL 5',.39,'M215 232C235 215 255 195 270 170S310 100 345 60',12000],[BASE+'top-aea4.png','AEA 4',.37,'M215 232C200 270 190 310 200 344C260 348 360 356 445 360',16000],[BASE+'top-aea2.png','AEA 2',.24,'M215 232C260 250 340 246 420 244S640 222 820 190',21000]].map(([img,nom,ar,d,dur],k)=>{
    const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');R.appendChild(p);
    const g=document.createElementNS(NS,'g'),L=54,H=L*ar;
    g.innerHTML=`<circle class="halo" cx="${L*.3}" cy="0" r="22" fill="url(#glow)"/><image href="${img}" x="${-L/2}" y="${-H/2}" width="${L}" height="${H}"/><circle class="rot" cx="${L*.3}" cy="${-H*.2}" r="3.4"/><circle class="rot b" cx="${L*.3}" cy="${H*.2}" r="3.4"/>`;
    const t=document.createElementNS(NS,'text');t.setAttribute('class','vlab');t.setAttribute('text-anchor','middle');t.textContent=nom;
    R.appendChild(g);R.appendChild(t);return {p,g,t,len:p.getTotalLength(),dur,off:k*3000}})}
function mover(t){VE.forEach(v=>{if(!v.g.isConnected)return;const u=((t+v.off)%v.dur)/v.dur,back=u>.5,q=Math.min(1,(back?1-u:u)*2.15)*v.len;
  const a=v.p.getPointAtLength(q),b=v.p.getPointAtLength(Math.min(v.len,q+1.5)),c=v.p.getPointAtLength(Math.max(0,q-1.5));
  v.t.setAttribute('x',a.x.toFixed(1));v.t.setAttribute('y',(a.y-24).toFixed(1));
  v.g.setAttribute('transform',`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${(Math.atan2(b.y-c.y,b.x-c.x)*180/Math.PI+(back?180:0)).toFixed(1)})`)})}
(function loop(t){if(VE.length)mover(t||0);requestAnimationFrame(loop)})(0);
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
window.MapaInt={html,css:CSS,init(r,base){R0=r||document;if(base!=null)BASE=base;if(!gid('map'))return;
  if(R0!==document&&!R0.querySelector('style[data-mi]')){const s2=document.createElement('style');s2.setAttribute('data-mi','');s2.textContent=CSS;R0.prepend(s2)}
  const sel=gid('tipSel');if(sel)sel.innerHTML='';pinta();vehiculos();mover(performance.now())}};
})();
