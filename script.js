(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$("#year").textContent=new Date().getFullYear();

// Real app catalog sourced from zenova-store (DEBIAN/control, store-assets, README)
const ZENOVA_APPS=[
  {name:"Zenova Store",pkg:"zenova-store",ver:"0.2.4",cat:"core",icon:"assets/icons/store.svg",runtime:"GTK 4 · Libadwaita",tag:"In development",
   desc:"Desktop app store discovering software from system AppStream metadata and the Zenova online feed, with protected APT transactions."},
  {name:"Zenova Files",pkg:"zenova-files",ver:"0.3.0",cat:"core",icon:"assets/icons/files.svg",runtime:"GTK 4 · Libadwaita",tag:"In development",
   desc:"Native file manager with folder navigation, in-folder search, copy, cut, paste, rename, new folders, default-app opening and Trash integration."},
  {name:"Zenova Browser",pkg:"zenova-browser",ver:"0.2.0",cat:"core",icon:"assets/icons/browser.svg",runtime:"GTK 4 · WebKitGTK 6.0",tag:"In development",
   desc:"Safari-inspired WebKitGTK browser with tabs, bookmarks, history, downloads and ephemeral private tabs stored locally per user."},
  {name:"Zenova Music",pkg:"zenova-music",ver:"0.2.1",cat:"media",icon:"assets/icons/music.svg",runtime:"GTK 4 · GStreamer · Mutagen",tag:"In development",
   desc:"Local music library and player with a resizable remembered sidebar, search, albums, artists, playlists and favourites. Supports MP3, FLAC, M4A, Ogg, Opus, WAV, AAC, WMA and AIFF without moving your files."},
  {name:"Zenova Notes",pkg:"zenova-notes",ver:"1.0.2",cat:"core",icon:"assets/icons/notes.svg",runtime:"GTK 4 · SQLite",tag:"In development",
   desc:"Simple offline-first notes. Create, organise, search, autosave to local SQLite and export as Markdown (.md)—no account or internet required."},
  {name:"Zenova Gallery",pkg:"zenova-gallery",ver:"0.2.2",cat:"media",icon:"assets/icons/gallery.svg",runtime:"GTK 4 · Libadwaita",tag:"In development",
   desc:"Browse official Zenova wallpapers, download once with SHA-256 verification and apply to desktop or lock screen in one click. Works offline."},
  {name:"Zenova Battery",pkg:"zenova-battery",ver:"0.1.2",cat:"utilities",icon:"assets/icons/battery.svg",runtime:"GTK 4 · procps",tag:"In development",
   desc:"Shows battery level, health compared with new and the busiest apps by average CPU %. Switch between power saver and balanced modes."},
  {name:"Zenova Data Saver",pkg:"zenova-data-saver",ver:"0.1.2",cat:"utilities",icon:"assets/icons/data-saver.svg",runtime:"GTK 4 · libnotify",tag:"In development",
   desc:"Tracks daily and monthly network usage locally. Set a monthly limit and get warnings at 80% and 100%."},
  {name:"Zenova Recovery",pkg:"zenova-recovery",ver:"0.1.2",cat:"utilities",icon:"assets/icons/recovery.svg",runtime:"GTK 4 · Polkit",tag:"In development",
   desc:"Checks for broken or half-installed packages, previews repairs before applying them and copies personal folders to a USB drive. Does not repair startup problems."},
  {name:"Zenova Hello",pkg:"zenova-hello",ver:"0.1.1",cat:"utilities",icon:"assets/icons/hello.svg",runtime:"GTK 4",tag:"Test package",
   desc:"Small test application used to verify Zenova Store discovery, installation, launch and removal end to end."}
];

// Official wallpaper catalog sourced from zenova-store/gallery-content/catalogue.json
const WALLPAPERS=[
  {id:"zenova-signature",name:"Zenova",category:"Signature"},
  {id:"zenova-dawn",name:"Zenova Dawn",category:"Time of day"},
  {id:"zenova-day",name:"Zenova Day",category:"Time of day"},
  {id:"zenova-dusk",name:"Zenova Dusk",category:"Time of day"},
  {id:"zenova-night",name:"Zenova Night",category:"Time of day"},
  {id:"zenova-tide-dark",name:"Zenova Tide Dark",category:"Scenes"},
  {id:"zenova-tide-light",name:"Zenova Tide Light",category:"Scenes"},
  {id:"zenova-ridge-dark",name:"Zenova Ridge Dark",category:"Scenes"},
  {id:"zenova-ridge-light",name:"Zenova Ridge Light",category:"Scenes"},
  {id:"zenova-ember-dark",name:"Zenova Ember Dark",category:"Scenes"},
  {id:"zenova-ember-light",name:"Zenova Ember Light",category:"Scenes"},
  {id:"zenova-bloom-dark",name:"Zenova Bloom Dark",category:"Scenes"},
  {id:"zenova-bloom-light",name:"Zenova Bloom Light",category:"Scenes"}
];

// Clock
const clock=$("#clock"),tick=()=>clock.textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
tick();setInterval(tick,3e4);

// Render Store app cards
const appGrid=$("#app-grid");
appGrid.innerHTML=ZENOVA_APPS.map(a=>`
  <article class="app-card glass" data-cat="${a.cat}">
    <img class="app-icon" src="${a.icon}" alt="" width="56" height="56" loading="lazy">
    <div class="app-body">
      <div class="app-top"><h3>${a.name}</h3><span class="app-ver">v${a.ver}</span></div>
      <div class="app-pkg">${a.pkg}</div>
      <p>${a.desc}</p>
      <div class="app-meta"><span class="tag">${a.tag}</span><span class="app-runtime">${a.runtime}</span></div>
    </div>
  </article>`).join("");

// Render mini Store window inside desktop preview
$("#mini-store-list").innerHTML=ZENOVA_APPS.map(a=>`
  <li><img src="${a.icon}" alt="" width="30" height="30"><div><b>${a.name}</b><small>v${a.ver}</small></div></li>`).join("");

// App category filters
const appCards=$$(".app-card",appGrid);
$$("#app-filters button").forEach(btn=>btn.addEventListener("click",()=>{
  const f=btn.dataset.filter;
  $$("#app-filters button").forEach(b=>b.setAttribute("aria-selected",b===btn));
  appCards.forEach(c=>{c.hidden=f!=="all"&&c.dataset.cat!==f});
}));

// Render Wallpaper Gallery
const wallGrid=$("#wall-grid");
wallGrid.innerHTML=WALLPAPERS.map(w=>`
  <button class="wall-card" type="button" data-wall-id="${w.id}" data-wcat="${w.category}" aria-pressed="${w.id==="zenova-signature"}" aria-label="Apply ${w.name} to desktop preview">
    <img class="wall-thumb" src="assets/wallpapers/thumbs/${w.id}.jpg" alt="${w.name} wallpaper" width="320" height="180" loading="lazy">
    <span class="wall-info"><span><b>${w.name}</b><small>${w.category}</small></span><span class="wall-badge" aria-hidden="true"><svg><use href="#i-check"/></svg></span></span>
  </button>`).join("");

const stage=$("#stage");
const wallCards=$$(".wall-card",wallGrid);
let toastTimer;
const showToast=msg=>{
  const t=$("#toast");
  $("#toast-text").textContent=msg;
  t.hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{t.hidden=true},4200);
};
const applyWallpaper=(id,notify=false)=>{
  const meta=WALLPAPERS.find(w=>w.id===id);
  if(!meta)return;
  stage.dataset.wall=id;
  stage.style.backgroundImage=`url(assets/wallpapers/full/${id}.jpg)`;
  $$(".swatches [data-wall]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.wall===id));
  wallCards.forEach(c=>c.setAttribute("aria-pressed",c.dataset.wallId===id));
  if(notify)showToast(`Applied ${meta.name} to desktop preview`);
};
wallCards.forEach(c=>c.addEventListener("click",()=>applyWallpaper(c.dataset.wallId,true)));

// Wallpaper category filters
$$("#wall-filters button").forEach(btn=>btn.addEventListener("click",()=>{
  const f=btn.dataset.wfilter;
  $$("#wall-filters button").forEach(b=>b.setAttribute("aria-selected",b===btn));
  wallCards.forEach(c=>{c.hidden=f!=="all"&&c.dataset.wcat!==f});
}));

// Latest installable ISO across the two maintained source mirrors
const releaseRepos=["Isaacog12/zenova-os","Tifebot/zenova-os"];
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
const appName=$("#app-name");let z=10;
const focusWin=w=>{w.style.zIndex=++z;const b=$(`[data-open="${w.id}"]`);appName.textContent=b?.dataset.name||"Zenova"};
const toggle=(id,show)=>{const w=$("#"+id),b=$(`[data-open="${id}"]`);w.hidden=!show;b?.classList.toggle("open",show);if(show){focusWin(w);if(id==="win-term")$("#cmd").focus({preventScroll:true})}};
$$("[data-open]").forEach(b=>b.addEventListener("click",()=>{const w=$("#"+b.dataset.open);toggle(w.id,w.hidden)}));
$$(".win").forEach(w=>{
  w.addEventListener("pointerdown",()=>focusWin(w));
  $$("[data-close]",w).forEach(b=>b.addEventListener("click",()=>toggle(w.id,false)));
  $("[data-zoom]",w).addEventListener("click",()=>w.classList.toggle("max"));
  const bar=$(".bar",w);let sx,sy,ox,oy;
  bar.addEventListener("pointerdown",e=>{
    if(e.target.closest(".lights")||w.classList.contains("max"))return;
    bar.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop;
  });
  bar.addEventListener("pointermove",e=>{
    if(!bar.hasPointerCapture(e.pointerId))return;
    const x=Math.min(Math.max(ox+e.clientX-sx,-w.offsetWidth+80),stage.clientWidth-80);
    const y=Math.min(Math.max(oy+e.clientY-sy,28),stage.clientHeight-40);
    w.style.left=x+"px";w.style.top=y+"px";
  });
});

// Show Files on load so the preview is not empty
toggle("win-files",true);

// Dock magnification (pointer devices only)
const dock=$("#dock"),icons=$$("button",dock);
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
  dock.addEventListener("pointermove",e=>icons.forEach(i=>{
    const r=i.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));
    i.style.transform=`scale(${1+Math.max(0,1-d/108)*.44})`;
  }));
  dock.addEventListener("pointerleave",()=>icons.forEach(i=>i.style.transform=""));
}

// Settings controls
const press=(group,btn)=>$$("button",group).forEach(b=>b.setAttribute("aria-pressed",b===btn));
$$("[data-theme]").forEach(b=>b.addEventListener("click",()=>{stage.classList.toggle("light",b.dataset.theme==="light");press(b.parentElement,b)}));
$$(".swatches [data-wall]").forEach(b=>b.addEventListener("click",()=>applyWallpaper(b.dataset.wall,false)));
const sw=$("#sw-glass");
sw.addEventListener("click",()=>{
  const on=sw.getAttribute("aria-checked")!=="true";
  sw.setAttribute("aria-checked",on);
  document.body.classList.toggle("reduce",on);
});

// Terminal commands grounded in repo facts
const out=$("#out"),cmd=$("#cmd"),cmds={
  help:"Commands: about, status, apps, lockscreen, settings, wallpapers, security, installer, roadmap, uname, clear",
  about:"Zenova OS 0.1 Pre-Alpha (Debian 13 Trixie, amd64). GNOME Shell 48, Mutter, GDM & Wayland. 'A New Era of Computing.'",
  status:"Pre-alpha. Dash2Dock Lite schema verified 20 Dec 2026 on an installed system; full ISO build & QEMU acceptance still pending.",
  apps:"10 packages in zenova-store: store 0.2.4, files 0.3.0, browser 0.2.0, music 0.2.1, notes 1.0.2, gallery 0.2.2, battery 0.1.2, data-saver 0.1.2, recovery 0.1.2, hello 0.1.1.",
  lockscreen:"lockscreen@zenova (GNOME Shell 48): macOS-style clock repositioning, date, battery and weather cards + lock-screen notifications.",
  settings:"zenova-dock-performance 1.2.1: GTK 4 Control Center with Search, Google Account (GOA), live Dash2Dock Lite controls & updater 1.0.9.",
  wallpapers:"13 official 1920x1080 wallpapers across Signature, Time of day and Scenes — pick any in #wallpapers to apply here.",
  security:"AppArmor, firewalld (public zone drops unmatched inbound), signed APT requirements, security-only auto-updates, no telemetry by default.",
  installer:"Guided GPT free-space picker creates one ext4 root partition & reuses the EFI partition unformatted. QEMU runtime acceptance pending.",
  roadmap:"M0 Platform & CI -> M1 Zenova shell -> M2-M3 Setup & dual-boot -> M4-M5 Signed APT, Btrfs/Snapper rollback & release.",
  uname:"Zenova OS 0.1 Pre-Alpha / Debian 13 Trixie / amd64 / GNOME Shell 48 / Wayland"
};
$("#term-form").addEventListener("submit",e=>{
  e.preventDefault();
  const c=cmd.value.trim().toLowerCase();
  cmd.value="";
  if(!c)return;
  if(c==="clear"){out.innerHTML="";return}
  const p=document.createElement("p");
  p.textContent=`% ${c}\n${cmds[c]||"command not found: "+c+". Try help."}`;
  out.append(p);
  $("#term").scrollTop=$("#term").scrollHeight;
});
$("#term").addEventListener("click",()=>cmd.focus());

// Command palette (instant open/close for keyboard shortcut feel)
const items=[
  ["Desktop concept preview","#desktop"],
  ["Features & OS foundation","#features"],
  ["Zenova app suite (10 apps)","#applications"],
  ["Official wallpapers (13)","#wallpapers"],
  ["Development status & evidence","#project-status"],
  ["Hardware support","#hardware"],
  ["Engineering roadmap (M0–M5)","#roadmap"],
  ["Questions (FAQ)","#faq"],
  ["Open Zenova Store preview","app:win-store"],
  ["Open Zenova Notes preview","app:win-notes"],
  ["Open Zenova Files preview","app:win-files"],
  ["Open Terminal preview","app:win-term"],
  ["Open Zenova Settings preview","app:win-set"],
  ["Check ISO releases","https://github.com/Isaacog12/zenova-os/releases"],
  ["OS source (Isaacog12)","https://github.com/Isaacog12/zenova-os"],
  ["Zenova Store source","https://github.com/Isaacog12/zenova-store"],
  ["Control Center record","https://github.com/Isaacog12/zenova-os/blob/main/docs/CONTROL-CENTER.md"],
  ["Feature evidence report","https://github.com/Isaacog12/zenova-os/blob/main/docs/FEATURE-STATUS.md"],
  ["Report a problem","https://github.com/Isaacog12/zenova-os/issues"]
];
const pal=$("#palette"),pq=$("#pq"),pl=$("#plist");let sel=0,shown=[];
const render=()=>{
  const q=pq.value.toLowerCase();
  shown=items.filter(i=>i[0].toLowerCase().includes(q));
  sel=Math.min(sel,Math.max(shown.length-1,0));
  pl.innerHTML=shown.map((i,n)=>`<li role="option" class="${n===sel?"sel":""}" data-n="${n}">${i[0]}<small>${i[1].startsWith("http")?"GitHub":i[1].startsWith("app:")?"Preview":"Jump to"}</small></li>`).join("")||"<li>No results</li>";
};
const openPal=()=>{pal.hidden=false;pq.value="";sel=0;render();pq.focus()};
const closePal=()=>{pal.hidden=true};
const go=i=>{
  if(!i)return;
  closePal();
  const t=i[1];
  if(t.startsWith("app:")){location.hash="#desktop";toggle(t.slice(4),true)}
  else if(t.startsWith("http"))window.open(t,"_blank","noopener");
  else location.hash=t;
};
$("#open-palette").addEventListener("click",openPal);
pq.addEventListener("input",()=>{sel=0;render()});
pl.addEventListener("click",e=>{const li=e.target.closest("li[data-n]");if(li)go(shown[li.dataset.n])});
pal.addEventListener("click",e=>{if(e.target===pal)closePal()});
addEventListener("keydown",e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();pal.hidden?openPal():closePal();return}
  if(pal.hidden)return;
  if(e.key==="Escape")closePal();
  else if(e.key==="ArrowDown"){e.preventDefault();if(shown.length){sel=(sel+1)%shown.length;render()}}
  else if(e.key==="ArrowUp"){e.preventDefault();if(shown.length){sel=(sel-1+shown.length)%shown.length;render()}}
  else if(e.key==="Enter"){e.preventDefault();go(shown[sel])}
});
})();
