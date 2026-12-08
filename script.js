const pages=[...document.querySelectorAll(".page")],fill=document.getElementById("progressFill"),levelText=document.getElementById("levelText");
let level=1;
function showLevel(n){level=Math.max(1,Math.min(5,n));pages.forEach((p,i)=>p.classList.toggle("active",i===level-1));fill.style.width=(level*20)+"%";levelText.textContent=`LEVEL ${level} / 5`;window.scrollTo({top:0,behavior:"smooth"});sound("tap")}
document.querySelectorAll("[data-next]").forEach(b=>b.addEventListener("click",()=>showLevel(+b.dataset.next)));
function sound(kind="tap"){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=window._audioCtx||(window._audioCtx=new C());if(c.state==="suspended")c.resume();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type="sine";o.frequency.value=kind==="pop"?660:kind==="sad"?240:kind==="chime"?880:520;g.gain.setValueAtTime(.045,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.16);o.start();o.stop(c.currentTime+.17)}catch(e){}}
document.getElementById("blow").addEventListener("click",()=>{document.getElementById("cake").classList.add("blown");document.getElementById("cakeText").textContent="Wish sent into the stars! ✨💗";sound("chime")});
document.getElementById("yes").addEventListener("click",()=>{sound("pop");document.getElementById("noMessage").textContent="Yay! The penguins are so excited! 🐧💖";setTimeout(()=>showLevel(3),650)});
document.getElementById("no").addEventListener("click",()=>{const p=document.getElementById("choicePenguin"),m=document.getElementById("noMessage");p.classList.add("cry");p.textContent="🐧💧";m.textContent="PLEASE CHOOSE YES 🥺💗";sound("sad");setTimeout(()=>{p.classList.remove("cry");p.textContent="🐧"},1800)});
const captions=[
"A little moment, a lovely smile, and a memory worth keeping. ❤️",
"Even the simplest moments can become special memories.",
"Two faces in one frame — a tiny memory to treasure. 🥹",
"Some moments are beautiful simply because we shared them.",
"A warm little memory from a day out. Keep smiling! ❤️",
"A close-up memory, full of little details I'll remember.",
"Even through a screen, your smile could brighten a day.",
"An ordinary day made brighter by your smile. ✨",
"A photo together, a memory I'll always be grateful for."
];
const files=Array.from({length:9},(_,i)=>`assets/photos/memory-${i+1}.jpg`);
// Shuffle display order while keeping each photo's own caption paired.
const memories=files.map((src,i)=>({src,caption:captions[i]})).sort(()=>Math.random()-.5);
const grid=document.getElementById("memoryGrid");
memories.forEach((item,i)=>{const card=document.createElement("article");card.className="memory";const wrap=document.createElement("div");wrap.className="scratch-wrap";const img=document.createElement("img");img.src=item.src;img.alt=`Birthday memory ${i+1}`;const canvas=document.createElement("canvas");const label=document.createElement("div");label.className="scratch-label";label.textContent="✨ Scratch to reveal ✨";wrap.append(img,canvas,label);const p=document.createElement("p");p.textContent=item.caption;card.append(wrap,p);grid.append(card);
const ctx=canvas.getContext("2d");let drawing=false,done=false;function setup(){const r=wrap.getBoundingClientRect();if(!r.width||!r.height)return;canvas.width=Math.round(r.width*devicePixelRatio);canvas.height=Math.round(r.height*devicePixelRatio);ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);ctx.globalCompositeOperation="source-over";const grad=ctx.createLinearGradient(0,0,r.width,r.height);grad.addColorStop(0,"#b9dce9");grad.addColorStop(1,"#f3a8c6");ctx.fillStyle=grad;ctx.fillRect(0,0,r.width,r.height);ctx.fillStyle="#fff";ctx.font="bold 15px system-ui";ctx.textAlign="center";ctx.fillText("A little memory is hiding here",r.width/2,r.height/2+32);ctx.globalCompositeOperation="destination-out";}
function scratch(e){if(!drawing||done)return;const r=canvas.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;ctx.beginPath();ctx.arc(x,y,23,0,Math.PI*2);ctx.fill();if(Math.random()<.1)sound("tap");}
canvas.addEventListener("pointerdown",e=>{drawing=true;canvas.setPointerCapture(e.pointerId);scratch(e)});canvas.addEventListener("pointermove",scratch);["pointerup","pointercancel","lostpointercapture"].forEach(ev=>canvas.addEventListener(ev,()=>drawing=false));canvas.addEventListener("pointerup",()=>{const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;let clear=0;for(let k=3;k<pixels.length;k+=4)if(pixels[k]<30)clear++;if(clear/(pixels.length/4)>.38){done=true;canvas.style.transition="opacity .5s";canvas.style.opacity="0";label.style.opacity="0";sound("chime");setTimeout(()=>{canvas.remove();label.remove()},550)}});
if(img.complete)setup();else img.addEventListener("load",setup);window.addEventListener("resize",()=>{if(!done)setup()},{passive:true});
});
const bgm=document.getElementById("bgm"),music=document.getElementById("music");music.addEventListener("click",async()=>{try{if(bgm.paused){await bgm.play();music.textContent="♫ Pause music"}else{bgm.pause();music.textContent="♫ Play music"}}catch(e){music.textContent="Tap to play music"}});
document.getElementById("restart").addEventListener("click",()=>{document.getElementById("cake").classList.remove("blown");document.getElementById("cakeText").textContent="Make a wish, birthday girl! ✨";showLevel(1)});
