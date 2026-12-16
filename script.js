document.documentElement.classList.add("js");
const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector("#primary-nav");
if(menuButton&&navigation){
 const closeMenu=()=>{navigation.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open navigation");};
 menuButton.addEventListener("click",()=>{const open=navigation.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
 navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
 document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});
 document.addEventListener("click",event=>{if(navigation.classList.contains("open")&&!navigation.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
}
const year=document.querySelector("#year");if(year)year.textContent=String(new Date().getFullYear());
const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}});},{threshold:.08,rootMargin:"0px 0px -35px 0px"});
 revealItems.forEach(item=>observer.observe(item));
}else{revealItems.forEach(item=>item.classList.add("is-visible"));}
const progress=document.querySelector(".reading-progress");let queued=false;
const updateProgress=()=>{if(progress){const max=document.documentElement.scrollHeight-window.innerHeight;const amount=max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0;progress.style.width=amount+"%";}queued=false;};
window.addEventListener("scroll",()=>{if(!queued){requestAnimationFrame(updateProgress);queued=true;}},{passive:true});window.addEventListener("resize",updateProgress,{passive:true});updateProgress();
const clock=document.querySelector(".desktop-clock");const updateClock=()=>{if(clock)clock.textContent=new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit"}).format(new Date());};updateClock();window.setInterval(updateClock,60000);
