(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k){try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* scroll progress + header + sticky */
const bar=$('#bar'),top=$('.top'),stick=$('.stick');
addEventListener('scroll',()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);if(bar)bar.style.width=(p*100)+'%';if(top)top.classList.toggle('s',h.scrollTop>innerHeight*.6);if(stick)stick.classList.toggle('in',p>.18&&p<.93);rail()},{passive:true});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.14});
const watch=r=>$$('.rv',r).forEach((e,i)=>{e.style.transitionDelay=(i%4*70)+'ms';io.observe(e)});
/* hero particles */
const cv=$('.hero canvas');if(cv&&!RM){const x=cv.getContext('2d');let W,H,P=[],mx=-999,my=-999;
 const rs=()=>{W=cv.width=cv.offsetWidth*devicePixelRatio;H=cv.height=cv.offsetHeight*devicePixelRatio;const n=Math.min(70,Math.floor(cv.offsetWidth/14));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,r:(1+Math.random()*2)*devicePixelRatio}))};
 rs();addEventListener('resize',rs);cv.parentElement.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();mx=(e.clientX-b.left)*devicePixelRatio;my=(e.clientY-b.top)*devicePixelRatio});
 const ac=getComputedStyle(document.body).getPropertyValue('--ac2').trim()||'#7FE3C4';
 (function f(){x.clearRect(0,0,W,H);const D=150*devicePixelRatio;P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<D){p.x+=dx/d*1.6;p.y+=dy/d*1.6}
  x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=ac;x.globalAlpha=.75;x.fill();for(let j=i+1;j<P.length;j++){const q=P[j],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<D){x.globalAlpha=(1-dd/D)*.28;x.strokeStyle='#fff';x.lineWidth=devicePixelRatio*.7;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});x.globalAlpha=1;if(cv.getBoundingClientRect().bottom>0)requestAnimationFrame(f);else setTimeout(()=>requestAnimationFrame(f),400)})()}
/* split title + counters */
$$('[data-split]').forEach(h=>{h.innerHTML=[...h.textContent].map((c,i)=>c===' '?' ':`<span style="animation-delay:${.25+i*.07}s">${esc(c)}</span>`).join('')});
$$('[data-n]').forEach(e=>{const n=+e.dataset.n,t0=performance.now()+1000;(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/1100));e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)});
/* confetti */
function boom(){if(RM)return;const c=$('#fx');if(!c)return;const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#7FE3C4','#4D86C6','#FFD166','#fff','#F78FB3'];
 const P=Array.from({length:150},()=>({x:innerWidth/2,y:innerHeight*.62,vx:(Math.random()-.5)*20,vy:-Math.random()*20-5,s:5+Math.random()*7,r:Math.random()*6,c:col[Math.random()*5|0],l:1}));
 (function f(){x.clearRect(0,0,c.width,c.height);let a=0;P.forEach(p=>{p.vy+=.5;p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.r+=.2;p.l-=.011;if(p.l>0){a++;x.save();x.globalAlpha=p.l;x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()}});if(a)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})()}
/* theme page */
const T=window.THEME;let cur=0,done={},KEY='';
function rail(){const l=$('.ladder'),f=$('.rail i');if(!l||!f)return;const b=l.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.62-b.top)/b.height));f.style.height=(p*100)+'%';
 $$('.stg',l).forEach(s=>{const r=s.getBoundingClientRect();const on=r.top<innerHeight*.62;if(on&&!s.classList.contains('act')){s.classList.add('act');type($('.q',s))}else if(!on)s.classList.remove('act')})}
function type(el){if(!el||el.dataset.t)return;el.dataset.t=1;el.classList.remove('wait');const tx=el.dataset.q;if(RM){el.textContent=tx;el.classList.add('done');return}let i=0;el.textContent='';(function f(){el.textContent=tx.slice(0,++i);if(i<tx.length)setTimeout(f,26);else el.classList.add('done')})()}
function prog(){const st=T.stems[cur];const tot=st.stages.reduce((a,s)=>a+s.method.length,0);const n=Object.keys(done).filter(k=>k.startsWith(cur+'-')&&done[k]).length;const p=tot?n/tot:0;
 const f=$('.ring .f');if(f)f.style.strokeDashoffset=283*(1-p);const b=$('.ring b');if(b)b.textContent=Math.round(p*100)+'%';
 const per=st.stages.map((s,i)=>s.method.some((m,j)=>done[cur+'-'+i+'-'+j]));const all=per.every(Boolean);
 $('#pt').textContent=all?'3년 줄기가 이어졌어요':p?'좋아요, 줄기가 자라고 있어요':'해 볼 탐구를 골라 체크해 보세요';
 $('#pd').textContent=all?'1학년·2학년·3학년 단계마다 해 볼 탐구를 하나 이상 골랐습니다. 이 계획을 실제 학교 수행 일정에 맞추는 일은 상담에서 함께 봐 드려요.':'학년 단계마다 탐구 방법을 하나씩만 체크해도 줄기가 완성됩니다. 체크는 이 기기에 저장돼요.';
 return all}
function render(first){const st=T.stems[cur];const v=$('#view');
 const H=`<p class="lead rv">${esc(st.lead)}</p><div class="maj rv">${st.majors.map((m,i)=>`<span class="chip" style="transition-delay:${i*70}ms">${esc(m)}</span>`).join('')}</div>
 <div class="ladder"><div class="rail"><i></i></div>${st.stages.map((s,i)=>`<div class="stg rv${i===0?' open':''}"><div class="dot">${i+1}</div><div class="card">
  <button class="hd" aria-expanded="${i===0}"><span class="gr"><b>${esc(s.g)}</b><span>${esc(s.ctype)} · ${esc(s.subj)}</span></span><div class="un">${esc(s.big)} › ${esc(s.unit)}</div><div class="q wait" data-q="${esc(s.q)}">${esc(s.q)}</div><div class="tg">탐구 설계 펼치기 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg></div></button>
  <div class="bd"><div><div class="bdi">
   <div class="blk"><h4>교과서 핵심 개념</h4><div class="cps">${s.concepts.map((c,j)=>`<span class="chip in" style="transition-delay:${j*60}ms">${esc(c)}</span>`).join('')}</div></div>
   ${s.src.title?`<div class="blk"><h4>출발점이 되는 ${esc(s.src.kind)}</h4><div class="src"><small>${esc(s.src.who)} · ${esc(s.src.date)}</small><b>${esc(s.src.title)}</b><ul>${s.read.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div></div>`:''}
   <div class="blk"><h4>교과서와 이렇게 이어져요</h4><p>${esc(s.link)}</p></div>
   <div class="blk"><h4>이렇게 탐구해요 · 눌러서 체크</h4><ul class="steps">${s.method.map((m,j)=>`<li data-k="${cur}-${i}-${j}" class="${done[cur+'-'+i+'-'+j]?'y':''}"><i class="ck"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></i><span>${esc(m)}</span></li>`).join('')}</ul>${s.output?`<div class="outp">산출물 · ${esc(s.output)}</div>`:''}</div>
   ${s.record?`<div class="blk"><h4>기록에서 눈에 띄는 지점</h4><div class="rec">${esc(s.record)}</div></div>`:''}
   <div class="blk"><h4>함께 읽을 신간</h4><p class="bkn">2025년 7월~2026년 11월 인터넷 서점 신간 중 이 탐구 주제와 연결한 책입니다.</p>${s.books.length?`<div class="books">${s.books.map(b=>`<div class="bk" role="button" tabindex="0"><div class="tagr"><i class="${b.g}">${b.g} 등급</i><i>${esc(b.lv)}</i><i>${esc(b.how)}</i></div><b>${esc(b.t)}</b><small>${esc(b.a)} · ${esc(b.p)}</small><div class="pl">탐구 질문 보기 +</div><div class="more"><div><p><strong>탐구 질문</strong><br>${esc(b.q)}</p><p><strong>수행에 이렇게</strong><br>${esc(b.use)}</p><a href="${esc(b.url)}" target="_blank" rel="noopener">책 정보 보기 ↗</a></div></div></div>`).join('')}</div>`:`<div class="nob">이 단계는 아직 딱 맞는 신간이 없어요. 위의 ${esc(s.src.kind||'자료')}와 교과서 탐구 활동으로 시작하면 충분합니다.</div>`}</div>
  </div></div></div></div></div>`).join('')}</div>
 ${st.avoid?`<div class="avoid rv"><h4>이런 주제는 겹치기 쉬워요</h4><p>${esc(st.avoid)}</p></div>`:''}`;
 const put=()=>{v.innerHTML=H;v.classList.remove('out');watch(v);bind();rail();prog()};
 if(first||RM)put();else{v.classList.add('out');setTimeout(put,280)}}
function bind(){const v=$('#view');
 $$('.hd',v).forEach(h=>h.onclick=()=>{const s=h.closest('.stg');s.classList.toggle('open');h.setAttribute('aria-expanded',s.classList.contains('open'));setTimeout(rail,560)});
 $$('.steps li',v).forEach(li=>li.onclick=()=>{const was=prog();li.classList.toggle('y');done[li.dataset.k]=li.classList.contains('y');store.set(KEY,done);const now=prog();if(now&&!was){boom();$('.prog').scrollIntoView({behavior:'smooth',block:'center'})}});
 $$('.bk',v).forEach(b=>{const f=e=>{if(e.target.tagName==='A')return;b.classList.toggle('open')};b.onclick=f;b.onkeydown=e=>{if(e.key==='Enter')f(e)}});
 if(!RM&&matchMedia('(hover:hover)').matches)$$('.card',v).forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(1200px) rotateX(${-((e.clientY-r.top)/r.height-.5)*1.6}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*1.6}deg)`};c.onpointerleave=()=>c.style.transform=''})}
if(T){KEY='stem3y_'+T.no;done=store.get(KEY);
 $$('.stem').forEach((b,i)=>b.onclick=()=>{if(i===cur)return;cur=i;$$('.stem').forEach((x,j)=>x.classList.toggle('on',j===i));render();const y=$('#pick').getBoundingClientRect().top+scrollY-70;scrollTo({top:y,behavior:'smooth'})});
 render(true)}
watch(document);dispatchEvent(new Event('scroll'));
})();
