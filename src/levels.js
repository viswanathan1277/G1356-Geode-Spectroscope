export const WIDTH=960,HEIGHT=540,PHASES=['red','amber','cyan'],PHASE_MS=5200;
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const LEVELS=[
{name:'01 / First Refraction',duration:105,targets:[{x:770,y:180,element:'Cu',wavelength:2,deviation:-.08,phase:'red'},{x:770,y:360,element:'Ag',wavelength:4,deviation:.22,phase:'cyan'}],shards:[],facets:[{x:315,y:265},{x:490,y:265}]},
{name:'02 / Resonance Run',duration:125,targets:[{x:770,y:145,element:'Fe',wavelength:1,deviation:-.2,phase:'amber'},{x:770,y:270,element:'Au',wavelength:5,deviation:.42,phase:'cyan'},{x:770,y:395,element:'Na',wavelength:3,deviation:.08,phase:'red'}],shards:[{x:525,y:140,r:17,vx:1.5,vy:1.1},{x:625,y:365,r:20,vx:-1.2,vy:1.45},{x:400,y:420,r:14,vx:1.7,vy:-1.3}],facets:[{x:280,y:265},{x:460,y:265}]}
];