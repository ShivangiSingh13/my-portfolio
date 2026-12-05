const $=id=>document.getElementById(id),root=document.documentElement;
$("yr").textContent=new Date().getFullYear();
/* project screenshots: use the real file if present, else a clear placeholder */
document.querySelectorAll(".shot").forEach(s=>{
 const img=new Image();img.decoding="async";img.alt="Screenshot of "+s.nextElementSibling.querySelector("h3").textContent;
 img.onload=()=>{s.classList.remove("empty");s.textContent="";const bg=img.cloneNode();bg.alt="";bg.setAttribute("aria-hidden","true");bg.className="bgfill";s.appendChild(bg);const z=document.createElement("button");z.className="zoom";z.type="button";z.setAttribute("aria-label","Enlarge screenshot: "+img.alt);z.onclick=()=>{$("zimg").src=img.src;$("zimg").alt=img.alt;$("zdlg").showModal()};z.appendChild(img);s.appendChild(z)};
 s.classList.add("empty");s.textContent="Screenshot to add: "+s.dataset.need;img.src=s.dataset.src});
/* skills */
const SK0={
"Programming":{u:"Python: all projects. SQL: Finance Tracker.",s:["Python","SQL"]},
"Data analysis":{u:"Used in: Waste Prediction, Hospital Readmission, Finance Tracker",s:["Pandas","NumPy","Matplotlib","Seaborn","Exploratory data analysis","Data cleaning","Data preprocessing","Feature engineering"]},
"Machine learning":{u:"Used in: Waste Prediction, Hospital Readmission",s:["Scikit-learn","Regression","Classification","Clustering","Predictive modelling","Model evaluation"]},
"Deep learning and CV":{u:"Used in: Tuberculosis Detection",s:["ResNet50","Transfer learning","Image preprocessing","Data augmentation","Grad-CAM"]},
"Big data":{u:"Used in: Hospital Readmission (PySpark)",s:["Hadoop","Apache Spark","PySpark","Spark SQL","MapReduce"]},
"Visualization and BI":{u:"Used in: School Education Dashboard, Waste Prediction, Finance Tracker",s:["Power BI","Microsoft Excel","Streamlit","Dashboard development"]},
"Databases":{u:"Used in: Waste Prediction (MongoDB, PyMongo), Finance Tracker (PostgreSQL)",s:["PostgreSQL","MySQL","MongoDB","PyMongo"]},
"Tools":{u:"",s:["Jupyter Notebook","Git","GitHub","VS Code"]}};
const SK={"All":{u:"",s:[...new Set(Object.values(SK0).flatMap(v=>v.s))]},...SK0};
const skc=$("skchips"),skg=$("skgrid");
const showSk=k=>{[...skc.children].forEach(c=>c.setAttribute("aria-pressed",c.textContent===k));
 skg.innerHTML=SK[k].s.map(x=>`<div class="sk">${x}</div>`).join("")+(SK[k].u?`<p class="note" style="grid-column:1/-1;margin:4px 0 0">${SK[k].u}</p>`:"")};
skc.innerHTML=Object.keys(SK).map(k=>`<button class="chip" aria-pressed="false">${k}</button>`).join("");
skc.onclick=e=>{const b=e.target.closest(".chip");if(b)showSk(b.textContent)};showSk("All");
/* profile picture: transparent cutout at assets/profile.webp */
(()=>{const p=$("pic"),try_=(l,i=0)=>{if(i>=l.length)return;const im=new Image();im.alt="Illustrated portrait of Shivangi Singh";im.onload=()=>{p.appendChild(im);p.hidden=false;$("about-grid").classList.add("has-pic")};im.onerror=()=>try_(l,i+1);im.src=l[i]};try_(["assets/profile.webp"])})();
/* mobile menu */
const menu=$("menu"),links=$("links");
const setMenu=o=>{links.classList.toggle("open",o);menu.setAttribute("aria-expanded",o);menu.setAttribute("aria-label",o?"Close menu":"Open menu");menu.textContent=o?"✕":"☰"};
menu.onclick=()=>setMenu(!links.classList.contains("open"));
links.onclick=e=>{if(e.target.closest("a"))setMenu(false)};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&links.classList.contains("open")){setMenu(false);menu.focus()}});
/* contact: mailto only */
$("send").onclick=()=>{const n=($("fn").value+" "+$("ln").value).trim(),e=$("ce").value.trim(),m=$("cm").value.trim(),sj=$("cs").value.trim();
 if(!/\S+@\S+\.\S+/.test(e)||!m){$("cstat").textContent="Please add a valid email and a message.";$("cstat").hidden=false;return}
 $("cstat").hidden=true;
 location.href=`mailto:2005shivangisingh@gmail.com?subject=${encodeURIComponent(sj||"Portfolio message"+(n?" from "+n:""))}&body=${encodeURIComponent(m+"\n\n"+(n?n+" ":"")+"("+e+")")}`};
/* theme */
let mode=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
if(mode==="dark")$("theme").setAttribute("aria-label","Switch to light mode");
$("theme").onclick=()=>{mode=mode==="dark"?"light":"dark";root.dataset.theme=mode;$("theme").setAttribute("aria-label",mode==="dark"?"Switch to light mode":"Switch to dark mode");draw()};
/* hero: live k-means */
const cv=$("cv"),cx=cv.getContext("2d"),COL=["#B5122E","#2F5D8A","#D99A1E","#4A4A5A","#2E8B7A","#8E5BA8"];
let pts=[],cen=[],asg=[],K=3,W=0,H=0,timer;
const gauss=()=>{let u=0;for(let i=0;i<4;i++)u+=Math.random();return(u-2)/.8};
const run=ms=>{clearInterval(timer);let n=0;timer=setInterval(()=>{if(!step()||++n>30)clearInterval(timer)},ms);step()};
function seed(){pts=[];[[.25,.3],[.7,.35],[.45,.75],[.8,.78]].forEach(m=>{for(let i=0;i<28;i++)pts.push([m[0]+gauss()*.07,m[1]+gauss()*.07])});init()}
function init(){cen=pts.slice().sort(()=>Math.random()-.5).slice(0,K).map(p=>p.slice());asg=pts.map(()=>0);run(650)}
function step(){let ch=false;pts.forEach((p,i)=>{let b=0,bd=1e9;cen.forEach((c,j)=>{const d=(p[0]-c[0])**2+(p[1]-c[1])**2;if(d<bd){bd=d;b=j}});if(asg[i]!==b){asg[i]=b;ch=true}});
 cen.forEach((c,j)=>{const m=pts.filter((_,i)=>asg[i]===j);if(m.length){c[0]=m.reduce((s,p)=>s+p[0],0)/m.length;c[1]=m.reduce((s,p)=>s+p[1],0)/m.length}});draw();return ch}
function draw(){const r=cv.getBoundingClientRect(),dpr=devicePixelRatio||1;W=r.width;H=r.height;if(!W)return;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
 const cs=getComputedStyle(root),line=cs.getPropertyValue("--line").trim(),sf=cs.getPropertyValue("--surface").trim();cx.clearRect(0,0,W,H);cx.strokeStyle=line;cx.lineWidth=1;
 for(let i=1;i<6;i++){cx.beginPath();cx.moveTo(W*i/6,0);cx.lineTo(W*i/6,H);cx.moveTo(0,H*i/6);cx.lineTo(W,H*i/6);cx.stroke()}
 pts.forEach((p,i)=>{const c=cen[asg[i]];if(c){cx.globalAlpha=.18;cx.strokeStyle=COL[asg[i]];cx.beginPath();cx.moveTo(p[0]*W,p[1]*H);cx.lineTo(c[0]*W,c[1]*H);cx.stroke()}
  cx.globalAlpha=1;cx.fillStyle=COL[asg[i]%6];cx.beginPath();cx.arc(p[0]*W,p[1]*H,4,0,7);cx.fill()});
 cen.forEach((c,j)=>{cx.lineWidth=3;cx.strokeStyle=COL[j];cx.fillStyle=sf;cx.beginPath();cx.arc(c[0]*W,c[1]*H,9,0,7);cx.fill();cx.stroke()});cx.lineWidth=1}
cv.onclick=e=>{const r=cv.getBoundingClientRect();pts.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);asg.push(0);run(400)};
$("k").oninput=e=>{K=+e.target.value;$("kv").textContent=K;init()};$("reset").onclick=seed;
addEventListener("resize",draw);seed();

$("zx").onclick=()=>$("zdlg").close();$("zdlg").onclick=e=>{if(e.target===$("zdlg"))$("zdlg").close()};

/* live GitHub data: public GitHub API plus a public contributions API. Falls back to the static list if blocked or offline. */
(async()=>{const U="ShivangiSingh13",SHORT=18e5,LONG=216e5,FEAT=["Tuberculosis-Detector","prediewaste","AI-Powered-Document-Summarizer-and-Q-A-Tool","School-Education-Analysis-PowerBI","Comparing-loss-functions-using-Robust-Supervised-Learning","finance-tracker"];
 let err="";
 /* cached fetch: fresh cache first, then network, then stale cache if the network fails */
 const get=async(u,ttl=LONG)=>{let c=null;try{c=JSON.parse(localStorage.getItem("gh:"+u)||"null")}catch(_){}
  if(c&&Date.now()-c.t<ttl)return c.d;
  const ac=new AbortController(),t=setTimeout(()=>ac.abort(),8000);
  try{const r=await fetch(u,{signal:ac.signal});if(!r.ok){err=r.status===403||r.status===429?"GitHub's request limit was reached":"GitHub returned error "+r.status;throw 0}
   const d=await r.json();try{localStorage.setItem("gh:"+u,JSON.stringify({t:Date.now(),d}))}catch(_){}return d}
  catch(e){if(!err)err="the browser could not reach GitHub";console.warn("GitHub fetch failed:",u,err,e);if(c)return c.d;throw e}finally{clearTimeout(t)}};
 const ago=d=>{const n=Math.max(0,Math.round((Date.now()-new Date(d))/864e5));return n<1?"today":n===1?"yesterday":n<60?n+" days ago":Math.round(n/30)+" months ago"};
 const fmt=d=>new Date(d+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
 const PAL=["#B5122E","#2F5D8A","#D99A1E","#4A4A5A","#2E8B7A","#8E5BA8","#8A7F82"];
 /* profile numbers */
 const SNAP={repos:40,fol:2,date:"Dec 2026"};
 const showRepos=list=>{const g=$("ghrepos");if(!g)return;g.textContent="";list.forEach(x=>{const d=document.createElement("div");d.className="ghr";
   const a=document.createElement("a");a.href=x.html_url;a.target="_blank";a.rel="noopener";a.textContent=x.name;
   const p=document.createElement("p");p.textContent=x.description||"No description yet";
   const s=document.createElement("small");s.textContent=[x.language,x.stars?"★ "+x.stars:"","Updated "+ago(x.pushed_at)].filter(Boolean).join(" · ");
   d.append(a,p,s);g.appendChild(d)})};
 const showLangs=(L,note)=>{const tot=Object.values(L).reduce((a,b)=>a+b,0);if(!tot)return;const bar=$("langbar"),key=$("langkey");bar.textContent="";key.textContent="";let other=0;
  const add=(n,v,col)=>{const pc=(v/tot*100).toFixed(1),seg=document.createElement("i");seg.style.cssText=`width:${pc}%;background:${col}`;seg.title=`${n} ${pc}%`;bar.appendChild(seg);
   const li=document.createElement("li");li.style.setProperty("--c",col);li.textContent=`${n} ${pc}%`;key.appendChild(li)};
  Object.entries(L).sort((a,b)=>b[1]-a[1]).forEach(([n,v],i)=>{if(i>=6||v/tot<.005){other+=v;return}add(n,v,PAL[i])});if(other)add("Other",other,PAL[6]);
  $("langnote").textContent=note;$("ghlang").hidden=false};
 /* 1) data/github.json, refreshed daily by the GitHub Action (no request limit for visitors) */
 let D=null;try{const r=await fetch("data/github.json",{cache:"no-store"});if(r.ok){const j=await r.json();if(j&&j.public_repos!=null)D=j}}catch(_){}
 if(D){$("ghn-repos").textContent=D.public_repos;$("ghn-fol").textContent=D.followers;$("ghn-stars").textContent=D.stars;
  showRepos(D.repos||[]);
  showLangs(D.languages||{},"By code size, featured repositories.")}
 else{
 /* 2) live GitHub API fallback (2 requests; GitHub allows 60 per hour per IP) */
 try{const u=await get("https://api.github.com/users/"+U);$("ghn-repos").textContent=u.public_repos;$("ghn-fol").textContent=u.followers}
 catch(_){$("ghn-repos").textContent=SNAP.repos;$("ghn-fol").textContent=SNAP.fol;}
 try{const r=await get("https://api.github.com/users/"+U+"/repos?per_page=100&sort=updated");
  const own=r.filter(x=>!x.fork);$("ghn-stars").textContent=own.reduce((s,x)=>s+x.stargazers_count,0);
  let feat=FEAT.map(n=>own.find(x=>x.name.toLowerCase()===n.toLowerCase())).filter(Boolean);if(!feat.length)feat=own.slice(0,6);
  showRepos(feat.map(x=>({name:x.name,html_url:x.html_url,description:x.description,language:x.language,stars:x.stargazers_count,pushed_at:x.pushed_at||x.updated_at})));
  
  const L={};feat.forEach(x=>{if(x.language)L[x.language]=(L[x.language]||0)+1});showLangs(L,"By repository count, featured repositories.")
 }catch(_){}
 }
 /* contributions: totals, streaks, snake */
 try{const j=await get("https://github-contributions-api.jogruber.de/v4/"+U+"?y=all",SHORT);
  const days=(j.contributions||[]).filter(x=>x.date).sort((a,b)=>a.date<b.date?-1:1);if(!days.length)throw 0;
  const today=new Date().toISOString().slice(0,10),ds=days.filter(x=>x.date<=today);
  const total=ds.reduce((s,x)=>s+x.count,0);
  let best=0,bs="",be="",run=0,rs="";ds.forEach(x=>{if(x.count>0){if(!run)rs=x.date;run++;if(run>best){best=run;bs=rs;be=x.date}}else run=0});
  let i=ds.length-1;if(i>=0&&ds[i].count===0&&ds[i].date===today)i--;let cur=0;while(i>=0&&ds[i].count>0){cur++;i--}
  $("ghn-total").textContent=total.toLocaleString("en-US");$("ghn-cur").textContent=cur;$("ghn-long").textContent=best;if(best)$("ghn-longd").textContent=fmt(bs)+" to "+fmt(be);
  snake(ds);
 }catch(_){}
 /* contribution snake: last 53 weeks, snake eats the active days */
 function snake(ds){const cv=$("snk"),cx=cv.getContext("2d"),map={};ds.forEach(x=>map[x.date]=x);
  const end=new Date();end.setHours(0,0,0,0);const st=new Date(end);st.setDate(st.getDate()-364-st.getDay());
  const cells=[];for(let w=0;w<53;w++)for(let d=0;d<7;d++){const dt=new Date(st);dt.setDate(st.getDate()+w*7+d);if(dt>end)continue;const k=dt.toISOString().slice(0,10);cells.push({w,d,lv:(map[k]||{}).level||0,n:(map[k]||{}).count||0})}
  const path=[];for(let w=0;w<53;w++){const col=cells.filter(c=>c.w===w);if(w%2)col.reverse();path.push(...col)}
  $("snknote").textContent=`${cells.reduce((s,c)=>s+c.n,0)} contributions in the last year.`;$("ghsnake").hidden=false;
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;let head=0,pause=0,vis=true,last=0,dpr=1,S=0,gap=0,W=0;
  const rgb=h=>{h=h.replace("#","");return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
  function size(){W=cv.parentElement.clientWidth-28;if(W<=0)return;dpr=devicePixelRatio||1;S=W/53;gap=Math.max(1,S*.18);const H=S*7;cv.style.height=H+"px";cv.width=W*dpr;cv.height=H*dpr;draw()}
  function draw(){if(!W)return;const cs=getComputedStyle(root),a=rgb(cs.getPropertyValue("--acc").trim()),line=cs.getPropertyValue("--line").trim(),ink=cs.getPropertyValue("--ink").trim();
   cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,S*7);const A=[.4,.62,.82,1],eaten=new Set(path.slice(0,head));
   cells.forEach(c=>{const x=c.w*S,y=c.d*S,e=eaten.has(c)&&!still;cx.fillStyle=(c.lv&&!e)?`rgba(${a[0]},${a[1]},${a[2]},${A[c.lv-1]})`:line;
    cx.beginPath();cx.roundRect(x,y,S-gap,S-gap,Math.max(1,S*.2));cx.fill()});
   if(!still)for(let k=0;k<6;k++){const c=path[head-k];if(!c)break;cx.fillStyle=ink;cx.globalAlpha=1-k*.13;const r=(S-gap)*(1-k*.06);cx.beginPath();cx.roundRect(c.w*S,c.d*S,r,r,Math.max(1,S*.3));cx.fill()}
   cx.globalAlpha=1}
  function tick(t){requestAnimationFrame(tick);if(!vis||still)return;if(pause>0){if(t-last>pause){pause=0;head=0}return}if(t-last<28)return;last=t;head++;if(head>=path.length){head=path.length-1;pause=1200;last=t}draw()}
  size();addEventListener("resize",size);new MutationObserver(draw).observe(root,{attributes:true,attributeFilter:["data-theme"]});
  if("IntersectionObserver"in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(cv);
  if(!still)requestAnimationFrame(tick)}
})();
