{
const $=i=>document.getElementById(i), KEY='varya-advent-b1';
let S={done:{},ans:{}};
const load=o=>{if(o&&o.done&&o.ans)S=o};
try{load(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
window.claude?.hot?.snapshot?.(()=>S);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const norm=s=>(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/-/g,' ').replace(/[.,!?;:]/g,'').replace(/\s+/g,' ').trim();
const same=(a,b)=>norm(a)===norm(b)||norm(a).replace(/ /g,'')===norm(b).replace(/ /g,'');
const shuffle=(a,seed)=>{a=[...a];let s=seed*7919+13;const o=a.join();do{for(let i=a.length-1;i>0;i--){s=(s*1103515245+12345)%2147483648;const j=Math.floor(s/2147483648*(i+1));[a[i],a[j]]=[a[j],a[i]]}}while(a.length>1&&a.join()===o);return a};

// ---------- календарь ----------
const ART={
gift:'<svg viewBox="0 0 100 100"><path d="M50 26C30 2 12 12 22 24q8 8 28 4 20 4 28-4C88 12 70 2 50 26Z" fill="#e0323c"/><rect x="14" y="44" width="72" height="50" rx="5" fill="#f4ece6"/><rect x="50" y="44" width="36" height="50" rx="5" fill="#e2d6cd"/><rect x="8" y="27" width="84" height="20" rx="5" fill="#fff"/><path d="M42 27h16v67H42Z" fill="#cf2530"/></svg>',
mug:'<svg viewBox="0 0 100 100"><path d="M72 48c26-4 26 32-4 30" fill="none" stroke="#fff" stroke-width="9"/><path d="M14 40h62l-5 46q-1 8-9 8H28q-8 0-9-8Z" fill="#fff"/><path d="M15 54h60l-2 14H17Z" fill="#cf2530"/><ellipse cx="45" cy="40" rx="31" ry="8" fill="#7c1420"/><circle cx="54" cy="37" r="9" fill="#f29a2e"/><path d="M32 26q-7-8 0-14m16 12q-7-8 0-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
tree:'<svg viewBox="0 0 100 130"><rect x="44" y="112" width="12" height="18" fill="#7a4a2a"/><g fill="#3f8a47"><path d="m50 62 42 52H8Z"/><path d="m50 34 34 46H16Z"/><path d="m50 10 24 38H26Z"/></g><circle cx="50" cy="10" r="7" fill="#f0bb58"/><g fill="#e0323c"><circle cx="40" cy="42" r="5"/><circle cx="68" cy="102" r="6"/><circle cx="34" cy="74" r="5"/></g><g fill="#fff"><circle cx="60" cy="70" r="4"/><circle cx="36" cy="104" r="5"/></g></svg>',
mandarin:'<svg viewBox="0 0 110 100"><circle cx="40" cy="60" r="34" fill="#f0952a"/><path d="M40 26a34 34 0 0 1 0 68 40 40 0 0 0 0-68Z" fill="#d97a16"/><path d="M40 28c2-18 20-24 34-20-2 14-16 24-34 20Z" fill="#7fbf6a"/><circle cx="82" cy="70" r="25" fill="#fff"/><circle cx="82" cy="70" r="21" fill="#f7a944"/><path d="M82 49v42M61 70h42M67 55l30 30M97 55 67 85" stroke="#fff" stroke-width="3"/></svg>',
cake:'<svg viewBox="0 0 100 110"><path d="M10 50 74 26l18 20v50H10Z" fill="#e2a656"/><path d="M10 50h82v8H10Zm0 16h82v6H10Zm0 15h82v6H10Z" fill="#fff3dc"/><path d="M10 50 74 26q14 6 18 24Z" fill="#fff8ea"/><circle cx="62" cy="34" r="9" fill="#cf2530"/><rect x="2" y="95" width="96" height="8" rx="4" fill="#fff"/></svg>',
balls:'<svg viewBox="0 0 120 100"><path d="M36 0v24M82 0v36" stroke="#f0bb58" stroke-width="3"/><circle cx="36" cy="46" r="23" fill="#eab04a"/><circle cx="28" cy="38" r="6" fill="#fff8" /><circle cx="82" cy="66" r="31" fill="#fff"/><path d="M54 54q28 16 56 0l3 12q-30 18-62 0Z" fill="#2f5c35"/><path d="M58 85q24 12 48 0" stroke="#2f5c35" stroke-width="6" fill="none"/></svg>'};
const LOOK=['g p1','d p1 w gift','o p2','g p1 t cake','o p3','d p3 t tree','l p2','r p1 w mandarin','l','r p1','g','o p1 t mug','d p1','l p3','o','r p2 w balls','d p1','l','d p2','g p1','r p3 b gift'];
const grid=$('grid');
DAYS.forEach((d,i)=>{const c=LOOK[i].split(' '),a=c.find(x=>ART[x]);const b=el('button','door '+c.filter(x=>!ART[x]).join(' '));
 b.append(el('span','num',i+1));if(a)b.insertAdjacentHTML('beforeend',ART[a]);b.onclick=()=>{location.hash='day-'+(i+1)};grid.append(b)});
function home(){const k=Object.keys(S.done).length;$('bar').style.width=k/21*100+'%';$('cnt').textContent=k+' из 21';
 [...grid.children].forEach((b,i)=>{b.classList.toggle('done',!!S.done[i+1]);b.setAttribute('aria-label',`Ячейка ${i+1}`+(S.done[i+1]?', выполнена':''))})}

// ---------- звук ----------
const audio=new Audio();let btnNow=null;
const stop=()=>{audio.pause();if(btnNow)btnNow.textContent=btnNow.dataset.t;btnNow=null};
audio.onended=stop;
function player(src,label){const w=el('div','au');[[label,1,'play'],['Медленнее',.75,'slow']].forEach(([t,r,c])=>{const b=el('button',c,(c=='play'?'▶ ':'')+t);b.dataset.t=b.textContent;
 b.onclick=()=>{const was=btnNow===b;stop();if(was)return;audio.src='audio/'+src+'.mp3';audio.playbackRate=audio.defaultPlaybackRate=r;audio.preservesPitch=true;btnNow=b;b.textContent='■ Стоп';audio.play().catch(e=>{if(e.name!='AbortError'&&btnNow===b){stop();$('msg').textContent='Не удалось включить звук. Попробуйте ещё раз.'}})};w.append(b)});return w}

// ---------- задания: каждое возвращает {check(),reveal()} ----------
let A,n; const body=$('body');
const card=(...k)=>{const c=el('div','card');c.append(...k.filter(Boolean));body.append(c);return c};
const hint=t=>body.append(el('p','hint',t));
const mark=(e,ok)=>{e.classList.toggle('y',ok);e.classList.toggle('n',!ok)};
const clear=(...e)=>e.forEach(x=>x.classList.remove('y','n'));
function gap(id,x,box){box.append(x.b+' ');const i=el('input');i.id='g-'+n+'-'+id;i.size=Math.max(9,x.w.length+2);i.value=A[id]||'';i.placeholder='…';i.autocomplete='off';i.autocapitalize='off';i.spellcheck=false;i.setAttribute('aria-label','Пропущенное слово');
 i.oninput=()=>{A[id]=i.value;clear(i);save()};box.append(i,(/^[.,;:]/.test(x.a)?'':' ')+x.a);
 return{check(){const ok=same(i.value,x.w);mark(i,ok);return ok},reveal(){A[id]=i.value=x.w;mark(i,true)}}}
function bank(list){const b=el('button','link','Показать слова для выбора'),c=el('div','chips');c.hidden=true;shuffle(list,n).forEach(w=>c.append(el('span','chip',w)));b.onclick=()=>{c.hidden=!c.hidden;b.textContent=c.hidden?'Показать слова для выбора':'Скрыть слова'};body.append(b,c)}
function choice(id,o,a,box){const c=el('div','chips'),bs=o.map((t,j)=>{const b=el('button','chip',t);b.setAttribute('aria-pressed',A[id]===j);b.classList.toggle('on',A[id]===j);b.onclick=()=>{A[id]=j;bs.forEach((z,k)=>{clear(z);z.classList.toggle('on',k===j);z.setAttribute('aria-pressed',k===j)});save()};c.append(b);return b});box.append(c);
 return{check(){const ok=A[id]===a;bs.forEach(b=>clear(b));if(A[id]!=null)mark(bs[A[id]],ok);return ok},reveal(){bs[a].click();mark(bs[a],true)}}}
const T={
listen(d){hint('Послушайте предложение и впишите пропущенное слово или выражение. Слушать можно сколько угодно раз.');bank(d.items.map(x=>x.w));
 return d.items.map((x,i)=>{const s=el('div','sent'),g=gap(i,x,s);card(player(n+'-'+(i+1),'Слушать'),s);return g})},
talk(d){hint('Послушайте разговор целиком, затем включите ещё раз и впишите пропущенные слова в реплики.');bank(d.lines.filter(x=>x.w).map(x=>x.w));
 const c=card(player(String(n),'Слушать разговор')),w=el('div'),R=[];c.append(w);d.lines.forEach((x,i)=>{const l=el('div','line'),s=el('span');l.append(el('b','',x.s),s);if(x.w)R.push(gap(i,x,s));else s.textContent=x.b;w.append(l)});return R},
build(d){hint('Нажимайте на части предложения по порядку. Нажмите на часть в строке ответа, чтобы вернуть её.');
 return d.items.map((it,i)=>{const mix=shuffle(it.map((_,j)=>j),n+i),sl=el('div','slot'),ch=el('div','chips'),c=card(sl,ch);A[i]=A[i]||[];
  const draw=()=>{sl.replaceChildren(...A[i].map(j=>{const b=el('button','chip',it[j]);b.onclick=()=>{A[i]=A[i].filter(k=>k!==j);clear(c);draw();save()};return b}));
   ch.replaceChildren(...mix.filter(j=>!A[i].includes(j)).map(j=>{const b=el('button','chip',it[j]);b.onclick=()=>{A[i].push(j);clear(c);draw();save()};return b}))};draw();
  return{check(){const ok=A[i].map(j=>it[j]).join()===it.join();mark(c,ok);return ok},reveal(){A[i]=it.map((_,j)=>j);draw();mark(c,true)}}})},
emoji(d){hint('Угадайте слово или выражение по эмодзи и выберите один вариант.');return d.items.map((x,i)=>{const c=card(el('div','emo',x.e));return choice(i,x.o,x.a,c)})},
text(d){hint('Сначала послушайте текст, потом прочитайте его и выполните три задания.');card(player(String(n),'Слушать текст'),el('p','long',d.text));
 const R=d.q.map((q,i)=>choice(i,q.o,q.a,card(el('p','q',q.q))));const s=el('div','sent');card(el('p','q','Впишите одно слово из текста.'),s);R.push(gap('f',d.fill,s));return R},
post(d){hint('Прочитайте пост и выберите слово или выражение для каждого пропуска.');const c=card();c.classList.add('post');const h=el('div','ph');h.append(el('span','av',d.who[0]),d.who);const p=el('p','sent'),R=[];
 d.text.split(/\{(\d)\}/).forEach((t,k)=>{if(k%2==0)return p.append(t);const g=d.gaps[t],s=el('select');s.id='s-'+n+'-'+t;s.setAttribute('aria-label','Пропуск '+(+t+1));s.append(new Option('……',''));g.o.forEach((o,j)=>s.append(new Option(o,j)));s.value=A[t]??'';s.onchange=()=>{A[t]=s.value;clear(s);save()};p.append(s);
  R.push({check(){const ok=s.value===String(g.a);mark(s,ok);return ok},reveal(){A[t]=s.value=String(g.a);mark(s,true)}})});
 c.append(h,el('h3','',d.head),p,el('p','tags',d.tags),el('p','hint','♥ '+d.likes));return R},
right(d){hint('Нажмите на все предложения без ошибок. Остальные не трогайте.');
 return d.items.map((x,i)=>{const b=el('button','chip',x.s);b.style.width='100%';const f=el('p','fix');f.hidden=true;const c=card(b,f);const st=()=>{b.classList.toggle('on',!!A[i]);b.setAttribute('aria-pressed',!!A[i])};st();b.onclick=()=>{A[i]=!A[i];clear(c);st();save()};
  return{check(){const ok=!!A[i]===!!x.ok;mark(c,ok);return ok},reveal(){A[i]=!!x.ok;st();mark(c,true);if(x.fix){f.textContent=x.fix;f.hidden=false}}}})},
fil(d){const G=GRIDS[d.key];A.f=A.f||[];hint('Найдите 8 слов по определениям. Слова идут только по прямой: слева направо или сверху вниз. Проведите по слову или нажмите на его первую и последнюю буквы. Из оставшихся букв сложится пожелание.');
 const w=el('div');w.id='fw';const W=G.w;w.style.gridTemplateColumns=`repeat(${W},minmax(0,1fr))`;w.style.maxWidth=W*56+'px';const C=['#cfe5cc','#f7d9a6','#f3c2bf','#c9dff0','#e4d0ea','#f8e39a','#d9d2c4','#bfe3dc'];let sel=[],drag=false;
 const B=[...G.grid].map((l,i)=>{const b=el('button','',l);b.dataset.i=i;w.append(b);return b});body.append(w);
 const ol=el('ol','cl');const L=d.words.map((x,i)=>{const li=el('li');ol.append(li);return li});card(ol);
 const owner=c=>A.f.find(k=>G.paths[k].includes(c)),line=(a,b)=>{const s=b%W===a%W?W:Math.floor(a/W)===Math.floor(b/W)?1:0;if(!s||b<a)return null;const p=[];for(let c=a;c<=b;c+=s)p.push(c);return p.some(c=>owner(c)!=null)?null:p};
 const draw=()=>{B.forEach((b,i)=>{const o=owner(i);b.style.background=o!=null?C[o]:'';b.classList.toggle('sel',sel.includes(i));b.classList.toggle('left',A.f.length===G.paths.length&&o==null);if(o!=null)b.classList.remove('hi')});
  L.forEach((li,k)=>{const f=A.f.includes(k);li.className=f?'f':'';li.textContent=d.clues[k]+(f?' → '+d.words[k][0]:` (${d.words[k][0].length})`)})};
 const test=()=>{const k=G.paths.findIndex((p,k)=>!A.f.includes(k)&&p.length===sel.length&&p.every((c,i)=>c===sel[i]));if(k<0)return;A.f.push(k);sel=[];drag=false;save();if(A.f.length===G.paths.length)finish()};
 const add=i=>{const p=sel.length&&line(sel[0],i);if(!p||p.length===sel.length)return;sel=p;test();draw()};
 const tap=i=>{if(owner(i)!=null)return;if(sel.length===1&&sel[0]===i)sel=[];else if(sel.length&&line(sel[0],i))return add(i);else sel=[i];draw()};
 w.onpointerdown=e=>{const i=e.target.dataset.i;if(i==null)return;try{e.target.releasePointerCapture(e.pointerId)}catch(_){}drag=true;tap(+i)};
 w.onpointermove=e=>{if(!drag)return;const t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.parentNode===w)add(+t.dataset.i)};
 window.onpointerup=window.onpointercancel=()=>{drag=false};w.onclick=e=>{if(e.detail===0&&e.target.dataset.i!=null)tap(+e.target.dataset.i)};
 draw();return{free:1,tip(){const k=G.paths.findIndex((_,k)=>!A.f.includes(k));if(k<0)return;B.forEach(b=>b.classList.remove('hi'));B[G.paths[k][0]].classList.add('hi');$('msg').textContent=`Здесь начинается слово ${k+1}`},reset(){A.f=[];sel=[];save();draw();B.forEach(b=>b.classList.remove('hi'))}}},
cross(d){const G=GRIDS[d.key];A.t=A.t||{};A.h=A.h||{};hint('Выберите клетку или определение и впишите слово по-английски в тёмную строку. Если трудно, нажимайте Give me a hint: откроется первая буква, потом гласные, потом последняя.');
 // подсказки: шаг 1 — первая буква, 2 — гласные, 3 — последняя; шаг, который ничего не открывает, пропускается
 const shown=(w,h)=>[...w].map((l,i)=>h>0&&i===0||h>1&&'aeiou'.includes(l)||h>2&&i===w.length-1?l:'');
 const next=w=>{const h=A.h[w]||0;for(let k=h+1;k<4;k++)if(shown(w,k).join('')!==shown(w,h).join(''))return k;return 0};
 const P=G.pl.map(([w,r,c,v])=>({w,r,c,v,clue:G.clues[w],cells:[...w].map((_,i)=>[r+v*i,c+(1-v)*i].join())})).sort((a,b)=>a.r-b.r||a.c-b.c);
 const num={};let q=0;P.forEach(p=>{const k=p.r+','+p.c;p.n=num[k]=num[k]||++q});
 let cur=P[0],marks=null;const st=el('div','strip'),lab=el('label'),inp=el('input');inp.id='cwi';lab.htmlFor='cwi';inp.autocomplete='off';inp.autocapitalize='off';inp.spellcheck=false;st.append(lab,inp);body.append(st);
 const w=el('div');w.id='cw';w.style.gridTemplateColumns=`repeat(${G.w},minmax(0,1fr))`;w.style.maxWidth=G.w*46+'px';body.append(w);const B={};
 P.forEach(p=>p.cells.forEach(k=>{if(B[k])return;const b=B[k]=el('button'),[r,c]=k.split(',');b.style.gridArea=`${+r+1}/${+c+1}`;b.append(el('small','',num[k]||''),el('span'));b.onclick=()=>{const o=P.filter(z=>z.cells.includes(k));pick(o[(o.indexOf(cur)+1)%o.length])};w.append(b)}));
 const cl=el('div','clues'),cc=card(cl);[[0,'По горизонтали'],[1,'По вертикали']].forEach(([v,t])=>{const z=el('div');z.append(el('h3','',t));P.filter(p=>p.v===v).forEach(p=>{p.b=el('button','',`${p.n}. ${p.clue} (${p.w.length})`);p.b.onclick=()=>pick(p);p.o=el('span','pat');p.k=el('button','give','Give me a hint');p.k.setAttribute('aria-label','Give me a hint: '+p.clue);p.k.onclick=()=>{const k=next(p.w);if(k)A.h[p.w]=k;save();pick(p,false)};const f=el('div','give-row');f.append(p.k,p.o);z.append(p.b,f)});cl.append(z)});
 const let_=k=>{const o=[cur,...P.filter(p=>p!==cur)];for(const p of o){const i=p.cells.indexOf(k);if(i>=0&&A.t[p.w]?.[i])return A.t[p.w][i]}return''};
 const tipAt=k=>{for(const p of P){const l=shown(p.w,A.h[p.w]||0)[p.cells.indexOf(k)];if(l)return l}return''};
 const draw=()=>{for(const k in B){const b=B[k];const l=let_(k);b.lastChild.textContent=(l||tipAt(k)).toUpperCase();b.lastChild.className=l?'':'tip';b.className=cur.cells.includes(k)?'on':'';if(marks){const o=P.filter(p=>p.cells.includes(k));b.className=o.some(p=>marks.get(p))?'y':'n'}b.setAttribute('aria-label','Клетка '+(let_(k)||tipAt(k)||'пустая'))}
  P.forEach(p=>{p.b.classList.toggle('on',p===cur);const h=A.h[p.w]||0;p.o.textContent=h?shown(p.w,h).map(l=>l||'_').join(' '):'';p.k.disabled=!next(p.w);p.k.textContent=p.k.disabled?'No more hints':'Give me a hint'});lab.textContent=`${cur.n} по ${cur.v?'вертикали':'горизонтали'}: ${cur.clue}, ${cur.w.length} букв`};
 const pick=(p,f=true)=>{cur=p;marks=null;inp.value=A.t[p.w]||'';inp.maxLength=p.w.length+2;draw();if(f)inp.focus({preventScroll:true})};
 inp.oninput=()=>{A.t[cur.w]=inp.value.toLowerCase().replace(/[^a-z]/g,'').slice(0,cur.w.length);marks=null;draw();save()};
 inp.onkeydown=e=>{if(e.key==='Enter')pick(P[(P.indexOf(cur)+1)%P.length])};pick(cur,false);
 return[{total:P.length,check(){marks=new Map(P.map(p=>[p,A.t[p.w]===p.w]));draw();return P.filter(p=>marks.get(p)).length},reveal(){P.forEach(p=>A.t[p.w]=p.w);marks=new Map(P.map(p=>[p,true]));inp.value=cur.w;draw();save()}}]}
};

// ---------- экран дня ----------
let task=null;
function finish(scroll=true){S.done[n]=true;save();home();stats();$('fin')?.remove();const d=DAYS[n-1],c=el('div','card');c.id='fin';
 const all=Object.keys(S.done).length===21;
 const head=d.type==='fil'?(d.key==='fil1'?'Happy New Year, Varya!':'Best wishes to Varya!'):n===21?'Happy New Year, Varya!':'Well done!';
 c.append(el('h3','',head));if(all)c.append(el('p','','Весь календарь пройден: 21 из 21. Varya, you achieved your goal!'));
 const dl=el('dl');d.words.forEach(([a,b])=>{const z=el('div');z.append(el('dt','',a),el('dd','',b));dl.append(z)});
 const a=el('div','ask');a.append(el('b','','К уроку подготовьте ответ:'),d.ask);c.append(dl,a);body.append(c);
 $('msg').textContent='Готово!';if(scroll)c.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})}
function stats(){}
function open(k){stop();n=k;const d=DAYS[k-1];A=S.ans[k]=S.ans[k]||{};body.replaceChildren();$('home').hidden=true;$('day').hidden=false;
 $('n').textContent=k;$('ttl').textContent=d.title;$('day').querySelector('header').className=LOOK[k-1].split(' ')[0];$('msg').textContent='';
 task=T[d.type](d);const f=!!task.free;$('check').hidden=f;$('tip').hidden=!f;$('again').hidden=false;$('show').hidden=true;
 if(S.done[k])finish(false);scrollTo(0,0);$('ttl').focus({preventScroll:true})}
$('check').onclick=()=>{let ok=0,all=0;task.forEach(t=>{const r=t.check();ok+=+r;all+=t.total||1});if(ok===all){$('show').hidden=true;if(DAYS[n-1].type==='right')task.forEach(t=>t.reveal());finish()}else{$('msg').textContent=`Верно ${ok} из ${all}`;$('show').hidden=false}};
$('show').onclick=()=>{task.forEach(t=>t.reveal());save();$('show').hidden=true;finish()};
$('tip').onclick=()=>task.tip();
$('again').onclick=()=>{delete S.ans[n];delete S.done[n];save();home();open(n)};
$('x').onclick=()=>{location.hash=''};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('day').hidden)$('x').click()});
function route(){const m=location.hash.match(/^#day-(\d+)$/),k=m?+m[1]:0;if(k>=1&&k<=21)return open(k);const was=n;stop();$('day').hidden=true;$('home').hidden=false;home();if(was)grid.children[was-1].focus()}
addEventListener('hashchange',route);
const start=s=>{load(s);route()};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
