import {clamp} from './levels.js';
export class Spectroscope{
 constructor(facets){this.facets=facets.map(f=>({...f,angle:0}));this.selected=0;}
 update(dt,input){
  if(input.down('arrowleft')||input.down('a'))this.tune(-dt*1.1);
  if(input.down('arrowright')||input.down('d'))this.tune(dt*1.1);
  if(input.down('arrowup')||input.down('w'))this.selected=0;
  if(input.down('arrowdown')||input.down('s'))this.selected=1;
  const p=input.takePointer();
  if(p){this.selectAt(p);const f=this.facets[this.selected];if(Math.hypot(p.x-f.x,p.y-f.y)<65)f.angle=clamp((p.y-f.y)/45,-1.25,1.25);}
 }
 selectAt(p){let best=0,dist=70;this.facets.forEach((f,i)=>{const d=Math.hypot(p.x-f.x,p.y-f.y);if(d<dist){best=i;dist=d;}});this.selected=best;}
 tune(delta){this.facets[this.selected].angle=clamp(this.facets[this.selected].angle+delta,-1.25,1.25);}
 deviation(){return this.facets.reduce((sum,f)=>sum+f.angle,0);}
 wavelength(){const dispersion=this.facets[0].angle-this.facets[1].angle;return Math.max(0,Math.min(6,Math.round((dispersion+2.5)/5*6)));}
}