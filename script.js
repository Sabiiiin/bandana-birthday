'use strict';
const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const birthday=new Date('2026-12-28T00:00:00+05:45').getTime();
function countdown(){const ms=Math.max(0,birthday-Date.now());const sec=Math.floor(ms/1000);const vals=[Math.floor(sec/86400),Math.floor(sec/3600)%24,Math.floor(sec/60)%60,sec%60];['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=String(vals[i]).padStart(2,'0'));if(!ms)$('count-title').textContent="It's your special day!";}
countdown();setInterval(countdown,1000);
const starLayer=document.querySelector('.stars');for(let i=0;i<32;i++){const s=document.createElement('i');s.className='star';s.textContent=i%3===0?'♥':'♡';const size=Math.random()*13+9;Object.assign(s.style,{fontSize:size+'px',left:Math.random()*100+'%',top:Math.random()*100+'%',opacity:Math.random()*.17+.07,animationDelay:Math.random()*5+'s'});starLayer.appendChild(s);}
const canvas=$('celebration'),ctx=canvas.getContext('2d');let particles=[],running=false,W=0,H=0;
function resize(){W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0)}resize();addEventListener('resize',resize);
const colors=['#f7b0bb','#ff6c86','#eaa0b7','#fff0d7','#efce9b','#d95175'];
function burst(x,y,n=85,fire=true){if(reduced)n=12;const color=colors[Math.floor(Math.random()*colors.length)];for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=1.2+Math.random()*(fire?7:5);particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-(fire?0:3),life:1,decay:.008+Math.random()*.015,size:fire?1+Math.random()*2:3+Math.random()*4,color:fire?color:colors[i%colors.length],fire});}if(!running){running=true;animate()}}
function animate(){ctx.clearRect(0,0,W,H);particles=particles.filter(p=>p.life>0);for(const p of particles){p.vx*=.985;p.vy+=p.fire?.042:.09;p.x+=p.vx;p.y+=p.vy;p.life-=p.decay;ctx.globalAlpha=Math.max(p.life,0);ctx.fillStyle=p.color;if(p.fire){ctx.shadowColor=p.color;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}else{ctx.shadowBlur=0;ctx.beginPath();const r=p.size;ctx.moveTo(p.x,p.y+r*.8);ctx.bezierCurveTo(p.x-r*1.9,p.y-r*.5,p.x-r*.5,p.y-r*1.6,p.x,p.y-r*.55);ctx.bezierCurveTo(p.x+r*.5,p.y-r*1.6,p.x+r*1.9,p.y-r*.5,p.x,p.y+r*.8);ctx.fill()}}ctx.globalAlpha=1;ctx.shadowBlur=0;if(particles.length)requestAnimationFrame(animate);else running=false}
function confetti(el){const r=el.getBoundingClientRect();burst(r.left+r.width/2,Math.max(40,r.top+r.height/3),100,false)}
$('gift-button').addEventListener('click',()=>{if($('gift-button').classList.contains('opened'))return;$('gift-button').classList.add('opened');$('gift-button').setAttribute('aria-expanded','true');confetti($('gift-button'));$('gift-message').hidden=false;$('gift-hint').hidden=true;$('gift-button').setAttribute('aria-label','Your gift is open')});
let blown=false;$('blow').addEventListener('click',()=>{const art=document.querySelector('.cake-art');if(blown){art.classList.remove('blown');$('wish-result').textContent='';$('blow').textContent='Blow out the candles ♡';blown=false;return}art.classList.add('blown');$('blow').textContent='Light the candles again';$('wish-result').textContent='A wish from your heart! May it come true. ❤️';confetti(art);blown=true});
$('letter-button').addEventListener('click',()=>{const open=$('letter-paper').hidden;$('letter-paper').hidden=!open;$('letter-button').classList.toggle('unsealed',open);$('letter-button').setAttribute('aria-expanded',String(open));$('letter-hint').textContent=open?'Tap to fold your letter':'Tap to unseal your letter';if(open){confetti($('letter-button'));$('letter-paper').scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'})}});
let fireworksTimer=0;$('fireworks').addEventListener('click',()=>{clearInterval(fireworksTimer);$('firework-status').textContent='This whole little world is celebrating you, Bandana! ❤️';let n=0;function shoot(){burst(W*(.15+Math.random()*.7),H*(.12+Math.random()*.48),100);n++;if(n>=14)clearInterval(fireworksTimer)}shoot();fireworksTimer=setInterval(shoot,350)});
document.querySelectorAll('#gallery .photo').forEach(item=>item.addEventListener('click',()=>{const img=item.querySelector('img');$('large-photo').src=img.src;$('large-photo').alt=img.alt;$('photo-dialog').showModal()}));
$('close-photo').onclick=()=>$('photo-dialog').close();$('photo-dialog').onclick=e=>{if(e.target===$('photo-dialog'))$('photo-dialog').close()};
// Original, softly arpeggiated four-chord instrumental composed for this site.
let audio=null,musicTimer=null,master=null,playing=false,step=0;
const chords=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[196,246.94,293.66,392],[174.61,220,261.63,329.63]];
function playNote(freq,when,dur,vol,type='sine'){const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(vol,when+.035);g.gain.exponentialRampToValueAtTime(.001,when+dur);o.connect(g);g.connect(master);o.start(when);o.stop(when+dur+.025)}
function musicBeat(){if(!playing)return;const now=audio.currentTime+.025;const c=chords[Math.floor(step/8)%4];const arp=[0,2,1,3,2,1,2,3];playNote(c[arp[step%8]]*(step%8===7?2:1),now,.95,.095);if(step%8===0){playNote(c[0]/2,now,2.8,.10);playNote(c[2],now,2.2,.035)}step++}
$('music').onclick=async()=>{if(playing){playing=false;clearInterval(musicTimer);if(master)master.gain.setTargetAtTime(0,audio.currentTime,.12);$('music-label').textContent='Play music';$('music').setAttribute('aria-pressed','false');return}try{if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();master=audio.createGain();master.gain.value=.5;master.connect(audio.destination)}await audio.resume();master.gain.setTargetAtTime(.5,audio.currentTime,.05);playing=true;musicBeat();musicTimer=setInterval(musicBeat,470);$('music-label').textContent='Pause music';$('music').setAttribute('aria-pressed','true')}catch{$('music-label').textContent='Audio unavailable'}};

$('open-surprise').addEventListener('click',()=>{
  if(document.body.classList.contains('opening'))return;
  document.body.classList.add('opening');
  confetti($('open-surprise'));
  $('music').click();
  const reveal=()=>{
    $('welcome').hidden=true;
    document.querySelector('header').hidden=false;
    document.querySelector('main').hidden=false;
    document.querySelector('footer').hidden=false;
    document.body.classList.remove('awaiting-surprise','opening');
    window.scrollTo({top:0,behavior:'instant'});
    document.querySelector('main').setAttribute('tabindex','-1');
    document.querySelector('main').focus({preventScroll:true});
    burst(W/2,H*.30,120,false);
  };
  if(reduced)reveal();else setTimeout(reveal,450);
});
