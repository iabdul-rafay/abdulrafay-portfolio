const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const store={get(k,fb){try{const v=localStorage.getItem(k);return v?JSON.parse(v):fb}catch{return fb}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const SECTIONS=["home","skills","education","achievements","projects","blog","resume","contact"];

/* ===== LOADING SCREEN ===== */
function runLoader(){
  const loader=$("#loader"),fill=$("#loaderFill"),pct=$("#loaderPct"),msg=$("#loaderMsg");
  if(!loader)return Promise.resolve();
  document.body.classList.add("loading");
  const messages=["Initializing systems","Loading 3D models","Compiling experiences","Almost there"];
  let progress=0;
  const startTime=performance.now();
  const minDuration=2600;
  return new Promise(resolve=>{
    const tick=()=>{
      const elapsed=performance.now()-startTime;
      const targetByTime=Math.min(100,(elapsed/minDuration)*100);
      progress=Math.min(targetByTime,progress+Math.random()*2.2+0.7);
      if(fill)fill.style.width=progress+"%";
      if(pct)pct.innerHTML="Loading <b>"+Math.floor(progress)+"%</b>";
      const msgIdx=Math.min(messages.length-1,Math.floor(progress/25));
      if(msg&&msg.dataset.idx!=msgIdx){msg.dataset.idx=msgIdx;msg.textContent=messages[msgIdx]}
      if(progress<100)requestAnimationFrame(tick);
      else{setTimeout(()=>{loader.classList.add("hide");document.body.classList.remove("loading");setTimeout(resolve,700)},350)}
    };
    requestAnimationFrame(tick);
  });
}

/* ===== SOCIALS ===== */
function sHtml(){return SOCIALS.map(s=>`<a href="${s.url}" ${s.url.startsWith("mailto")?"":'target="_blank" rel="noopener"'} title="${s.name}"><svg viewBox="0 0 24 24" ${s.f?'fill="currentColor"':'fill="none"'}>${s.svg}</svg></a>`).join("")}
function injectSocials(){$$(".si").forEach(el=>el.innerHTML=sHtml())}

/* ===== THEME ===== */
function applyTheme(t){document.documentElement.setAttribute("data-theme",t);store.set("ar_theme",t);
  const i=$("#themeIcon");if(i)i.innerHTML=t==="dark"?'<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';}

/* ===== CONSTELLATION ===== */
function constellation(){const c=$("#bgCanvas");if(!c)return;const ctx=c.getContext("2d");
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){c.style.display="none";return}
  let w,h,pts,mouse={x:-999,y:-999};
  function sz(){w=c.width=innerWidth;h=c.height=innerHeight;pts=Array.from({length:Math.min(50,Math.floor(w*h/28000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}))}
  function acc(){return getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#00ff9c"}
  function h2r(x){x=x.replace("#","");if(x.length===3)x=x.split("").map(c=>c+c).join("");const n=parseInt(x,16);return[(n>>16)&255,(n>>8)&255,n&255]}
  function draw(){ctx.clearRect(0,0,w,h);const[r,g,b]=h2r(acc());
    for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,1.3,0,7);ctx.fillStyle=`rgba(${r},${g},${b},.42)`;ctx.fill()}
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],bb=pts[j],d=Math.hypot(a.x-bb.x,a.y-bb.y);if(d<115){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(bb.x,bb.y);ctx.strokeStyle=`rgba(${r},${g},${b},${.09*(1-d/115)})`;ctx.lineWidth=1;ctx.stroke()}}
    for(const p of pts){const d=Math.hypot(p.x-mouse.x,p.y-mouse.y);if(d<135){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mouse.x,mouse.y);ctx.strokeStyle=`rgba(${r},${g},${b},${.14*(1-d/135)})`;ctx.stroke()}}
    requestAnimationFrame(draw)}
  addEventListener("resize",sz);addEventListener("mousemove",e=>{mouse.x=e.clientX;mouse.y=e.clientY});addEventListener("mouseout",()=>{mouse.x=mouse.y=-999});sz();draw()}

/* ===== ANIMATED NAME ===== */
const TYPED=["I am Abdul Rafay","I am Software Engineer","Web Developer","Creator | Designer"];
let tIdx=0;
function typeHero(){const box=$("#heroTyped");if(!box)return;
  function show(idx){box.innerHTML="";const line=TYPED[idx];const el=document.createElement("div");el.className="typed-line";box.appendChild(el);
    let i=0;const t=setInterval(()=>{i++;el.textContent=line.slice(0,i);if(i>=line.length){clearInterval(t);setTimeout(()=>{el.classList.add("done");setTimeout(()=>{tIdx=(tIdx+1)%TYPED.length;show(tIdx)},1900)},700)}},60)}
  show(0)}

/* ===== TERMINAL ===== */
function runTerminal(){const t=$("#term");if(!t)return;t.innerHTML="";
  const lines=[{h:'<span class="tp">rafay@dev</span> <span class="tc">~$</span> whoami'},{t:'<span class="tk">name</span>     : <span class="tv">Abdul Rafay</span>'},{t:'<span class="tk">role</span>     : <span class="tv">Software Engineer</span>'},{t:'<span class="tk">focus</span>    : <span class="tv">Agentic AI \u00B7 Full-Stack</span>'},{t:'<span class="tk">location</span> : <span class="tv">Islamabad, Pakistan</span>'},{t:'<span class="tk">status</span>   : <span class="tv">open to internships</span>'},{h:'<span class="tp">rafay@dev</span> <span class="tc">~$</span> <span class="tc">// building the future \u2192</span>'}];
  let i=0;(function next(){if(i>=lines.length){const c=document.createElement("span");c.className="cursor";t.appendChild(c);return}
    const l=lines[i];if(l.h!==undefined){const d=document.createElement("div");d.className="term-line";t.appendChild(d);const tmp=document.createElement("div");tmp.innerHTML=l.h;const txt=tmp.textContent;let j=0;const ti=setInterval(()=>{d.textContent=txt.slice(0,j++);if(j>txt.length){clearInterval(ti);d.innerHTML=l.h;i++;setTimeout(next,240)}},20)}else{const d=document.createElement("div");d.className="term-line";d.innerHTML=l.t;t.appendChild(d);i++;setTimeout(next,180)}})()}

/* ===== COUNTERS ===== */
let cDone=false;function counters(){if(cDone)return;cDone=true;$$("[data-count]").forEach(el=>{const tgt=+el.dataset.count,sfx=el.dataset.suffix||"";let c=0;const s=Math.max(1,tgt/40);const t=setInterval(()=>{c+=s;if(c>=tgt){c=tgt;clearInterval(t)}el.textContent=Math.floor(c)+sfx},28)})}

/* ===== SKILLS ===== */
function renderSkills(){
  const g=$("#skillCards");if(g)g.innerHTML=SKILL_CARDS.map((s,i)=>`<div class="skill-card" data-aos="fade-up" data-aos-delay="${i*60}"><div class="sc-head"><div class="sc-icon">${s.icon}</div><h3>${s.title}</h3></div><div class="sc-tags">${s.tags.map(t=>`<span>${t}</span>`).join("")}</div></div>`).join("");
  const sb=$("#skillBars");if(sb)sb.innerHTML=SKILL_BARS.map(s=>`<div class="skill"><div class="top"><span>${s.name}</span><span class="lv">${s.lv}%</span></div><div class="track"><div class="fill" data-lv="${s.lv}"></div></div></div>`).join("");
  if(window.AOS)AOS.refresh()}
function animBars(){$$(".fill").forEach(f=>{if(!f.style.width)f.style.width=f.dataset.lv+"%"})}

/* ===== PROJECTS ===== */
const FILT=["All","AI","Web","Blockchain","IoT"];let aFilt="All";
function renderFilters(){const f=$("#filters");if(!f)return;f.innerHTML=FILT.map(x=>`<button class="filter ${x===aFilt?"active":""}" data-f="${x}">${x}</button>`).join("");$$(".filter[data-f]").forEach(b=>b.onclick=()=>{aFilt=b.dataset.f;renderFilters();renderProjects()})}
function renderProjects(){const g=$("#projGrid");if(!g)return;const ghI='<svg viewBox="0 0 24 24" fill="currentColor">'+SOCIALS[0].svg+'</svg>';
  const list=PROJECTS.filter(p=>aFilt==="All"||p.cat===aFilt);
  g.innerHTML=list.map((p,i)=>{const lk=[];if(p.live)lk.push(`<a href="${p.live}" target="_blank"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3h7v7M10 14L21 3M21 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h5"/></svg>Live</a>`);if(p.repo)lk.push(`<a href="${p.repo}" target="_blank">${ghI}Code</a>`);if(!lk.length)lk.push(`<span class="status">\u25CF ${p.status||"Showcase"}</span>`);return`<article class="proj" data-aos="fade-up" data-aos-delay="${(i%3)*80}"><div class="proj-top"><div class="proj-icon">${p.icon}</div><span class="proj-year">${p.year}</span></div><h3>${p.title}</h3><p>${p.desc}</p><div class="proj-tags">${(p.tags||[]).map(t=>`<span>${t}</span>`).join("")}</div><div class="proj-links">${lk.join("")}</div></article>`}).join("");
  $$(".proj").forEach(c=>c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")});
  if(window.AOS)AOS.refresh()}

/* ===== CERTS ===== */
function renderCerts(){const cg=$("#certGrid");if(!cg)return;const ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/></svg>';cg.innerHTML=CERTS.map((c,i)=>`<div class="cert" data-aos="fade-up" data-aos-delay="${i*50}"><div class="badge">${ic}</div><div><div class="t">${c.t}</div><div class="y">${c.y}</div></div></div>`).join("");if(window.AOS)AOS.refresh()}

/* ===== BLOG ===== */
let posts=store.get("ar_posts",DEFAULT_POSTS),likes=store.get("ar_likes",{}),bSearch="",bTag="All",curPost=null;
function rt(t){return Math.max(1,Math.round(t.split(/\s+/).length/200))+" min read"}
function fd(d){try{return new Date(d).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})}catch{return d}}
function exc(b){const f=b.replace(/^#.*$/gm,"").trim().split("\n").find(l=>l.trim());return(f||"").slice(0,135)+((f||"").length>135?"\u2026":"")}
function lc(p){return(p.likes||0)+(likes[p.id]?1:0)}
function bHTML(b){return b.split(/\n{2,}/).map(k=>{k=k.trim();if(k.startsWith("#"))return"<h4>"+k.replace(/^#+\s*/,"")+"</h4>";if(/^- /m.test(k))return"<ul>"+k.split("\n").map(l=>"<li>"+l.replace(/^-\s*/,"")+"</li>").join("")+"</ul>";return"<p>"+k.replace(/`([^`]+)`/g,"<code>$1</code>")+"</p>"}).join("")}
function renderBTags(){const bt=$("#blogTags");if(!bt)return;bt.innerHTML=["All",...new Set(posts.map(p=>p.tag))].map(t=>`<button class="filter ${t===bTag?"active":""}" data-bt="${t}">${t}</button>`).join("");$$("[data-bt]").forEach(b=>b.onclick=()=>{bTag=b.dataset.bt;renderBTags();renderBlog()})}
function renderBlog(){const g=$("#blogGrid");if(!g)return;const q=bSearch.toLowerCase();const list=posts.filter(p=>(bTag==="All"||p.tag===bTag)&&(p.title+p.body+p.tag).toLowerCase().includes(q));
  if(!list.length){g.innerHTML='<div class="blog-empty">No posts found.</div>';return}
  g.innerHTML=list.map((p,i)=>`<article class="post" data-open="${p.id}" data-aos="fade-up" data-aos-delay="${(i%3)*70}"><div class="aline"></div><div class="post-body"><div class="post-meta"><span>${fd(p.date)}</span><span>\u00B7</span><span>${rt(p.body)}</span></div><h3>${p.title}</h3><p class="excerpt">${exc(p.body)}</p><div class="post-foot"><span class="ptag">${p.tag}</span><span class="lm"><svg viewBox="0 0 24 24" fill="${likes[p.id]?"currentColor":"none"}" stroke="currentColor" stroke-width="2"><path d="M20.8 5.6a5 5 0 00-7.1 0L12 7.3l-1.7-1.7a5 5 0 10-7.1 7.1L12 21l8.8-8.3a5 5 0 000-7.1z"/></svg>${lc(p)}</span></div></div></article>`).join("");
  $$("[data-open]").forEach(el=>el.onclick=()=>openR(el.dataset.open));
  if(window.AOS)AOS.refresh()}
function openR(id){const p=posts.find(x=>x.id===id);if(!p)return;curPost=p;$("#rmeta").textContent=fd(p.date)+"  \u00B7  "+rt(p.body);$("#rtitle").textContent=p.title;$("#rtags").innerHTML=`<span>${p.tag}</span>`;$("#rbody").innerHTML=bHTML(p.body);$("#rlike").classList.toggle("liked",!!likes[p.id]);$("#rlikes").textContent=lc(p);$("#reader").scrollTop=0;$("#readerBg").classList.add("open")}
function closeR(){$("#readerBg").classList.remove("open");curPost=null}
function wireBlog(){
  const bs=$("#blogSearch");if(bs)bs.oninput=e=>{bSearch=e.target.value;renderBlog()};
  $("#closeR").onclick=closeR;$("#readerBg").onclick=e=>{if(e.target===$("#readerBg"))closeR()};
  $("#rlike").onclick=()=>{if(!curPost)return;likes[curPost.id]=!likes[curPost.id];store.set("ar_likes",likes);$("#rlike").classList.toggle("liked",likes[curPost.id]);$("#rlikes").textContent=lc(curPost);renderBlog()};
  $("#rdelete").onclick=()=>{if(!curPost||!confirm("Delete?"))return;posts=posts.filter(p=>p.id!==curPost.id);store.set("ar_posts",posts);closeR();renderBTags();renderBlog()};
  $("#writeBtn").onclick=()=>{$("#composeBg").classList.add("open");$("#bTitle").focus()};
  $("#closeC").onclick=()=>$("#composeBg").classList.remove("open");
  $("#composeBg").onclick=e=>{if(e.target===$("#composeBg"))$("#composeBg").classList.remove("open")};
  $("#pubPost").onclick=()=>{const tt=($("#bTitle")||{}).value;if(!tt||!tt.trim()){$("#bTitle").focus();return}
    posts.unshift({id:"u"+Date.now(),title:tt.trim(),date:new Date().toISOString().slice(0,10),tag:($("#bTags").value||"").split(",")[0].trim()||"Notes",likes:0,body:($("#bBody").value||"").trim()||"(empty)"});
    store.set("ar_posts",posts);["bTitle","bBody","bTags"].forEach(id=>{const el=$("#"+id);if(el)el.value=""});bTag="All";bSearch="";if($("#blogSearch"))$("#blogSearch").value="";$("#composeBg").classList.remove("open");renderBTags();renderBlog()}}

/* ===== CONTACT ===== */
function wireContact(){const f=$("#contactForm");if(!f)return;f.onsubmit=e=>{e.preventDefault();const n=$("#cn").value,em=$("#ce").value,s=$("#cs").value||"Portfolio enquiry from "+n,m=$("#cm").value;location.href=`mailto:iamrafay64@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent("Name: "+n+"\nEmail: "+em+"\n\n"+m)}`}}

/* ===== SCROLL-SPY ===== */
function scrollSpy(){
  let cur="home",best=Infinity;const mid=innerHeight*0.35;
  SECTIONS.forEach(id=>{const sec=$("#sec-"+id);if(!sec)return;const r=sec.getBoundingClientRect();const dist=Math.abs(r.top-mid);if(r.top<innerHeight*0.55&&dist<best){best=dist;cur=id}});
  $$(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.go===cur))}

/* ===== INIT ===== */
async function init(){
  applyTheme(store.get("ar_theme","dark"));injectSocials();constellation();
  renderSkills();renderFilters();renderProjects();renderCerts();renderBTags();renderBlog();wireBlog();wireContact();

  /* AOS init */
  if(window.AOS){
    AOS.init({duration:700,easing:"ease-out-cubic",once:true,offset:80,delay:0});
  }

  /* nav */
  $$(".nav-link, [data-go]").forEach(a=>{if(a.dataset.go)a.onclick=e=>{e.preventDefault();const t=$("#sec-"+a.dataset.go);if(t)t.scrollIntoView({behavior:"smooth"});$(".nav-center").classList.remove("open");$("#hamb").classList.remove("open")}});
  $("#hamb").onclick=()=>{$("#hamb").classList.toggle("open");$(".nav-center").classList.toggle("open")};
  $("#themeToggle").onclick=()=>applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");

  /* scroll handlers */
  let ticking=false;
  addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{
    const sc=document.documentElement;$("#progress").style.width=Math.min(100,scrollY/(sc.scrollHeight-innerHeight||1)*100)+"%";
    document.querySelector("header").classList.toggle("scrolled",scrollY>30);
    $("#toTop").classList.toggle("show",scrollY>500);
    if(scrollY>innerHeight*0.6)animBars();
    scrollSpy();ticking=false})},{passive:true});

  $("#toTop").onclick=()=>scrollTo({top:0,behavior:"smooth"});
  $("#year").textContent=new Date().getFullYear();

  /* Spline bot minimize toggle */
  const splineBot=$("#splineBot"),splineToggle=$("#splineToggle");
  if(splineToggle&&splineBot){splineToggle.onclick=e=>{e.stopPropagation();splineBot.classList.toggle("minimized");
    splineToggle.innerHTML=splineBot.classList.contains("minimized")
      ?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
      :'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/></svg>';}}

  addEventListener("keydown",e=>{if(e.key==="Escape")$$(".mbg.open").forEach(m=>m.classList.remove("open"))});

  /* Wait for loader to finish, then start hero animations */
  await runLoader();
  typeHero();runTerminal();counters();scrollSpy();
  if(window.AOS)AOS.refresh();
}

document.readyState==="loading"?addEventListener("DOMContentLoaded",init):init();
