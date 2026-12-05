(()=>{"use strict";
const root=document.documentElement;
async function load(key,path){try{const r=await fetch(path);if(!r.ok)return;const encoded=(await r.text()).trim();const raw=atob(encoded);const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));const url=URL.createObjectURL(new Blob([bytes],{type:"image/png"}));root.style.setProperty(key,'url("'+url+'")');}catch(e){/* Retain themed fallback. */}}
const menu=document.body.dataset.game==="a1-games-menu";
const clock=document.body.classList.contains("adventure-clock");
if(menu) {load("--cafe-scene","assets/cafe-berlin-desktop.png.b64");load("--detective-scene","assets/verb-detective-desktop.png.b64");}
if(clock){load("--detective-scene",matchMedia("(max-width:560px)").matches?"assets/verb-detective-phone.png.b64":"assets/verb-detective-desktop.png.b64");}
})();