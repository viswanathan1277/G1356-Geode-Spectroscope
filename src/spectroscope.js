import {clamp} from './levels.js';
export class Spectroscope{constructor(facets){this.facets=facets.map(f=>({...f,angle:0}));this.selected=0;}
update(dt,input){if(input.down('arrowleft')||input.down('a'))this.tune(-dt*1.1);if(input.down('arrowright')||input.down('d'))this.tune(dt*1.1);if(input.down('arrowup')||input.down('w'))this.selected=0;if(input.down('arrowdown')||input.down('s'))this.selected=1;const p=input.pointer;if(p){const f=this.facets[this.selected];if(Math.hypot(p.x-f.x,p.y-f.y)<65){this.selected=this.facets.indexOf(f);f.angle=clamp((p.y-f.y)/45,-1.25,1.25);}else this.selectAt(p);}}
selectAt(p){let best=0,dist=70;this.facets.forEach((f,i)=>{const d=Math.hypot(p.x-f.x,p.y-f.y);if(d<dist){best=i;dist=d;}});this.selected=best;}
tune(delta){this.facets[this.selected].angle=clamp(this.facets[this.selected].angle+delta,-1.25,1.25);}
deviation(){return this.facets.reduce((s,f)=>s+f.angle,0);}
wavelength(){return Math.round((this.facets[0].angle+1.25)/2.5*3+(this.facets[1].angle+1.25)/2.5*3)%7;}
}