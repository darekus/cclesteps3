(()=>{
"use strict";
const $=s=>document.querySelector(s);
const started=performance.now();
const loader=$("#loader"),site=$("#site");
const reveal=()=>{const remaining=Math.max(0,3000-(performance.now()-started));setTimeout(()=>{loader.classList.add("done");site.classList.add("ready")},remaining)};
if(document.readyState==="complete")reveal();
else window.addEventListener("load",reveal,{once:true});

const version=$("#ver-label"),notes=$("#ver-notes"),download=$("#download-btn"),list=$("#changelog-list");
fetch("./version.json",{cache:"no-store"})
.then(r=>{if(!r.ok)throw new Error("version unavailable");return r.json()})
.then(data=>{
  if(data.version){version.textContent="v"+data.version;notes.textContent=data.version}
  if(typeof data.pkg_url==="string"&&data.pkg_url.trim()&&!data.pkg_url.includes("SEU_USUARIO"))download.href=data.pkg_url;
  if(Array.isArray(data.changelog)){
    const fragment=document.createDocumentFragment();
    data.changelog.forEach(item=>{const li=document.createElement("li");li.textContent=String(item);fragment.appendChild(li)});
    list.replaceChildren(fragment);
  }
}).catch(()=>{});

const canvas=$("#snow"),ctx=canvas.getContext("2d",{alpha:true});
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let width=0,height=0,ratio=1,flakes=[],last=0,frame=0;
const random=(a,b)=>Math.random()*(b-a)+a;
const target=()=>Math.min(reduced?22:115,Math.max(28,Math.round(width*height/(reduced?30000:10500))));
function flake(initial=false){
  return{x:random(0,width),y:initial?random(-height,height):random(-35,-8),r:random(1,3.2),speed:random(.35,1.35),drift:random(-.35,.35),alpha:random(.3,.82),phase:random(0,Math.PI*2),sway:random(.006,.018)};
}
function resize(){
  ratio=Math.min(window.devicePixelRatio||1,1.5);
  width=window.innerWidth;height=window.innerHeight;
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
  canvas.style.width=width+"px";canvas.style.height=height+"px";
  ctx.setTransform(ratio,0,0,ratio,0,0);
  const amount=target();while(flakes.length<amount)flakes.push(flake(true));flakes.length=amount;
}
function render(time){
  const delta=Math.min((time-last||16.67)/16.67,2);last=time;
  ctx.clearRect(0,0,width,height);
  for(const f of flakes){
    f.phase+=f.sway*delta;f.x+=(f.drift+Math.sin(f.phase)*.28)*delta;f.y+=f.speed*delta;
    if(f.y>height+10||f.x<-18||f.x>width+18)Object.assign(f,flake());
    ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(226,244,255,${f.alpha})`;
    ctx.shadowBlur=f.r>2?9:4;ctx.shadowColor="#b9e7ff";ctx.fill();
  }
  ctx.shadowBlur=0;frame=requestAnimationFrame(render);
}
resize();
window.addEventListener("resize",resize,{passive:true});
if(!reduced)frame=requestAnimationFrame(render);
else{flakes=Array.from({length:target()},()=>flake(true));render(0)}
window.addEventListener("pagehide",()=>cancelAnimationFrame(frame),{once:true});
})();