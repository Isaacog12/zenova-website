(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$("#year").textContent=new Date().getFullYear();

// Clock
const clock=$("#clock"),tick=()=>clock.textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});tick();setInterval(tick,3e4);

// Latest release from GitHub, with a plain fallback
fetch("https://api.github.com/repos/Isaacog12/zenova-os/releases?per_page=1").then(r=>r.ok?r.json():Promise.reject()).then(list=>{
 const r=list[0],el=$("#release-text"),dot=$(".dot");
 if(!r){el.textContent="No tagged release yet. Follow progress on GitHub.";return}
 dot.classList.add("ok");
 const d=new Date(r.published_at).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
 el.innerHTML=`Latest ${r.prerelease?"experimental ":""}build: <a href="${r.html_url}" target="_blank" rel="noopener">${(r.name||r.tag_name).replace(/</g,"&lt;")}</a>, ${d}`;
}).catch(()=>{$("#release-text").innerHTML='See the <a href="https://github.com/Isaacog12/zenova-os/releases" target="_blank" rel="noopener">releases page</a> for the latest build.'});

// Windows: open, close, zoom, drag
const stage=$("#stage"),appName=$("#app-name");let z=10;
const focusWin=w=>{w.style.zIndex=++z;const b=$(`[data-open="${w.id}"]`);appName.textContent=b?.dataset.name||"Zenova"};
const toggle=(id,show)=>{const w=$("#"+id),b=$(`[data-open="${id}"]`);w.hidden=!show;b?.classList.toggle("open",show);if(show){focusWin(w);if(id==="win-term")$("#cmd").focus()}};
$$("[data-open]").forEach(b=>b.addEventListener("click",()=>{const w=$("#"+b.dataset.open);toggle(w.id,w.hidden)}));
$$(".win").forEach(w=>{
 w.addEventListener("pointerdown",()=>focusWin(w));
 $$("[data-close]",w).forEach(b=>b.addEventListener("click",()=>toggle(w.id,false)));
 $("[data-zoom]",w).addEventListener("click",()=>w.classList.toggle("max"));
 const bar=$(".bar",w);let sx,sy,ox,oy;
 bar.addEventListener("pointerdown",e=>{if(e.target.closest(".lights")||w.classList.contains("max"))return;bar.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop});
 bar.addEventListener("pointermove",e=>{if(!bar.hasPointerCapture(e.pointerId))return;
  const x=Math.min(Math.max(ox+e.clientX-sx,-w.offsetWidth+80),stage.clientWidth-80),y=Math.min(Math.max(oy+e.clientY-sy,28),stage.clientHeight-40);
  w.style.left=x+"px";w.style.top=y+"px"});
});

// Dock magnification (pointer devices only)
const dock=$("#dock"),icons=$$("button",dock);
if(matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 dock.addEventListener("pointermove",e=>icons.forEach(i=>{const r=i.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));i.style.transform=`scale(${1+Math.max(0,1-d/110)*.5})`}));
 dock.addEventListener("pointerleave",()=>icons.forEach(i=>i.style.transform=""));
}

// Settings
const press=(group,btn)=>$$("button",group).forEach(b=>b.setAttribute("aria-pressed",b===btn));
$$("[data-theme]").forEach(b=>b.addEventListener("click",()=>{stage.classList.toggle("light",b.dataset.theme==="light");press(b.parentElement,b)}));
$$(".swatches [data-wall]").forEach(b=>b.addEventListener("click",()=>{stage.dataset.wall=b.dataset.wall;press(b.parentElement,b)}));
const sw=$("#sw-glass");sw.addEventListener("click",()=>{const on=sw.getAttribute("aria-checked")!=="true";sw.setAttribute("aria-checked",on);document.body.classList.toggle("reduce",on)});

// Terminal
const out=$("#out"),cmd=$("#cmd"),cmds={
 help:"Commands: about, status, roadmap, uname, clear",
 about:"Zenova OS is an experimental Linux-based desktop for laptops.",
 status:"Experimental. Not a stable release. Check GitHub for current builds.",
 roadmap:"Core system > Hardware confidence > Updates and apps > Public release",
 uname:"Zenova (Linux kernel) x86-64"};
$("#term-form").addEventListener("submit",e=>{e.preventDefault();const c=cmd.value.trim().toLowerCase();cmd.value="";if(!c)return;
 if(c==="clear"){out.innerHTML="";return}
 const p=document.createElement("p");p.textContent=`% ${c}\n${cmds[c]||"command not found: "+c+". Try help."}`;out.append(p);$("#term").scrollTop=1e5});
$("#term").addEventListener("click",()=>cmd.focus());

// Command palette
const items=[["Desktop preview","#desktop"],["Features","#features"],["Hardware support","#hardware"],["Roadmap","#roadmap"],["Questions","#faq"],
 ["Open Terminal","app:win-term"],["Open Settings","app:win-set"],["Download builds","https://github.com/Isaacog12/zenova-os/releases"],["Source on GitHub","https://github.com/Isaacog12/zenova-os"],["Report a problem","https://github.com/Isaacog12/zenova-os/issues"]];
const pal=$("#palette"),pq=$("#pq"),pl=$("#plist");let sel=0,shown=[];
const render=()=>{const q=pq.value.toLowerCase();shown=items.filter(i=>i[0].toLowerCase().includes(q));sel=Math.min(sel,Math.max(shown.length-1,0));
 pl.innerHTML=shown.map((i,n)=>`<li role="option" class="${n===sel?"sel":""}" data-n="${n}">${i[0]}<small>${i[1].startsWith("http")?"GitHub":i[1].startsWith("app:")?"App":"Jump to"}</small></li>`).join("")||"<li>No results</li>"};
const openPal=()=>{pal.hidden=false;pq.value="";sel=0;render();pq.focus()},closePal=()=>pal.hidden=true;
const go=i=>{if(!i)return;closePal();const t=i[1];if(t.startsWith("app:")){location.hash="#desktop";toggle(t.slice(4),true)}else if(t.startsWith("http"))open(t,"_blank","noopener");else location.hash=t};
$("#open-palette").addEventListener("click",openPal);
pq.addEventListener("input",()=>{sel=0;render()});
pl.addEventListener("click",e=>{const li=e.target.closest("li[data-n]");if(li)go(shown[li.dataset.n])});
pal.addEventListener("click",e=>{if(e.target===pal)closePal()});
addEventListener("keydown",e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();pal.hidden?openPal():closePal();return}
 if(pal.hidden)return;
 if(e.key==="Escape")closePal();
 else if(e.key==="ArrowDown"){e.preventDefault();sel=(sel+1)%shown.length;render()}
 else if(e.key==="ArrowUp"){e.preventDefault();sel=(sel-1+shown.length)%shown.length;render()}
 else if(e.key==="Enter"){e.preventDefault();go(shown[sel])}});
})();
