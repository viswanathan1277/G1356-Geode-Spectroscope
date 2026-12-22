import {createGame} from './game.js';
import {Renderer} from './renderer.js';
import {Input} from './input.js';
import {HUD} from './hud.js';
import {AudioFX} from './audio.js';
const canvas=document.querySelector('#game'),overlay=document.querySelector('#overlay'),start=document.querySelector('#start');
const renderer=new Renderer(canvas),hud=new HUD(),audio=new AudioFX();
let state=null,raf=0,last=0;
const show=(win,reason)=>{state.status=win?'won':'lost';cancelAnimationFrame(raf);document.querySelector('#overline').textContent=win?'SPECTRUM ALIGNED':'EXPEDITION ENDED';document.querySelector('#title').innerHTML=win?(state.level===0?'A new light<br><em>awakens</em>':'The heart is<br><em>revealed</em>'):'Lost in the<br><em>hollow</em>';document.querySelector('#message').textContent=reason;start.textContent=win&&state.level===0?'ENTER LEVEL 02 ↗':'PLAY AGAIN ↗';overlay.classList.remove('hide');};
const fire=()=>{if(state?.status==='playing'&&!state.pulse){state.pulse={progress:0};audio.beep(660,.1);}};
function begin(level=0){cancelAnimationFrame(raf);state=createGame(level);overlay.classList.add('hide');last=performance.now();raf=requestAnimationFrame(loop);}
const input=new Input(canvas,fire,()=>begin(state?.level||0));
function loop(now){if(!state||state.status!=='playing')return;const dt=Math.min((now-last)/1000,.04);last=now;state.update(dt,input,fire,show,audio);renderer.draw(state);hud.update(state);raf=requestAnimationFrame(loop);}
start.addEventListener('click',()=>begin(state?.status==='won'&&state.level===0?1:0));
document.querySelector('#sound').addEventListener('click',e=>{const on=audio.toggle();e.currentTarget.textContent=on?'♫ SOUND ON':'♫ SOUND OFF';});
beginPreview();
function beginPreview(){const preview=createGame(0);preview.status='preview';renderer.draw(preview);}
