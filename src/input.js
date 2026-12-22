export class Input {
 constructor(canvas,onFire,onRestart){
  this.keys=new Set();this.pointer=null;this.onFire=onFire;this.canvas=canvas;
  window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();this.keys.add(k);if(e.code==='Space')this.onFire();if(k==='r')onRestart();});
  window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()));
  canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();this.pointer={x:(e.clientX-r.left)/r.width*960,y:(e.clientY-r.top)/r.height*540};});
  canvas.addEventListener('pointermove',e=>{if(e.buttons){const r=canvas.getBoundingClientRect();this.pointer={x:(e.clientX-r.left)/r.width*960,y:(e.clientY-r.top)/r.height*540};}});
 }
 down(key){return this.keys.has(key);}
 takePointer(){const point=this.pointer;this.pointer=null;return point;}
}