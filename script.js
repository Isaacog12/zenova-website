(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$("#year").textContent=new Date().getFullYear();

// Clock
const clock=$("#clock"),tick=()=>clock.textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});tick();setInterval(tick,3e4);

// Latest installable ISO across the two maintained source mirrors.
const releaseRepos=["Isaacog12/zenova-os","Tifebot/zenova-os"];
const releaseLinks=releaseRepos.map(r=>`https://github.com/${r}/releases`);
Promise.all(releaseRepos.map(async repo=>{
 const response=await fetch(`https://api.github.com/repos/${repo}/releases?per_page=30`);
 if(!response.ok)throw new Error(`Release lookup failed for ${repo}`);
 return (await response.json()).map(release=>({...release,sourceRepo:repo}));
})).then(groups=>{
 const releases=groups.flat().filter(r=>!r.draft&&r.assets?.some(a=>/\.iso($|\.)/i.test(a.name)));
 releases.sort((a,b)=>new Date(b.published_at||0)-new Date(a.published_at||0));
 const release=releases[0],el=$("#release-text");
 if(!release){el.textContent="No installable ISO is published yet. Follow source and build progress on GitHub.";return}
 $(".dot").classList.add("ok");
 const a=document.createElement("a");a.href=release.html_url;a.target="_blank";a.rel="noopener";a.textContent=release.name||release.tag_name;
 el.replaceChildren(`Latest ${release.prerelease?"experimental ":""}ISO: `,a,` · ${release.sourceRepo} · ${new Date(release.published_at).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}`);
}).catch(()=>{
 $("#release-text").textContent="Check the OS repositories for current image and build availability: "+releaseRepos.join(" / ");
});
// Shortcut label
if(!/Mac|iPhone|iPad/.test(navigator.platform))$("#open-palette kbd").textContent="Ctrl K";

// Windows: open, close, zoom, drag
const stage=$("#stage"),appName=$("#app-name");let z=10;
const focusWin=w=>{w.style.zIndex=++z;const b=$(`[data-open="${w.id}"]`);appName.textContent=b?.dataset.name||"Zenova"};
const toggle=(id,show)=>{const w=$("#"+id),b=$(`[data-open="${id}"]`);w.hidden=!show;b?.classList.toggle("open",show);if(show){focusWin(w);if(id==="win-term")$("#cmd").focus({preventScroll:true})}};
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

// Show one window on load so the preview is not an empty desktop
toggle("win-files",true);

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
 help:"Commands: about, status, apps, security, installer, roadmap, uname, clear",
 about:"Zenova is a pre-alpha Debian 13 Trixie amd64 operating system using GNOME Shell, Mutter, GDM and Wayland.",
 status:"Pre-alpha. No successful ISO build, QEMU boot or full installer acceptance is documented yet. Do not install on a primary machine.",
 apps:"APT and Flatpak paths are configured. AppImage support, optional Wine/Winetricks and Waydroid helpers are in source; runtime compatibility is unverified.",
 security:"AppArmor, firewalld and signed APT configuration are in source. This is experimental software and must not hold sensitive data.",
 installer:"The guided path targets unallocated space and preserves the existing EFI partition. QEMU runtime acceptance has not passed; do not use on a physical disk.",
 roadmap:"Current source validation > ISO build > QEMU boot/install acceptance > hardware testing > stable release.",
 uname:"Zenova / Debian 13 Trixie / amd64 / GNOME"};
$("#term-form").addEventListener("submit",e=>{e.preventDefault();const c=cmd.value.trim().toLowerCase();cmd.value="";if(!c)return;
 if(c==="clear"){out.innerHTML="";return}
 const p=document.createElement("p");p.textContent=`% ${c}\n${cmds[c]||"command not found: "+c+". Try help."}`;out.append(p);$("#term").scrollTop=1e5});
$("#term").addEventListener("click",()=>cmd.focus());

// Command palette
const items=[["Desktop concept preview","#desktop"],["Features","#features"],["Development status","#project-status"],["Applications and software sources","#applications"],["Hardware support","#hardware"],["Roadmap","#roadmap"],["Questions","#faq"],
 ["Open Terminal","app:win-term"],["Open Settings","app:win-set"],["Check ISO releases","https://github.com/Isaacog12/zenova-os/releases"],["OS source (Isaacog12)","https://github.com/Isaacog12/zenova-os"],["OS source mirror (Tifebot)","https://github.com/Tifebot/zenova-os"],["Feature evidence report","https://github.com/Isaacog12/zenova-os/blob/main/docs/FEATURE-STATUS.md"],["Report a problem","https://github.com/Isaacog12/zenova-os/issues"]];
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