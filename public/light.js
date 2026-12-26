// Solar noon and hour angle at Kathmandu, following NOAA's solar equations.
// The apparent horizon is at -0.833 degrees. Nepal's civil offset is UTC+05:45.
function valleyClock(now=new Date()){
 const np=new Date(now.getTime()+345*60000);
 const minutes=np.getUTCHours()*60+np.getUTCMinutes()+np.getUTCSeconds()/60;
 const d=Date.UTC(np.getUTCFullYear(),np.getUTCMonth(),np.getUTCDate(),6,15)/86400000-10957.5;
 const rad=Math.PI/180,lat=27.7172*rad;
 const sin=Math.sin,cos=Math.cos;
 const g=(357.529+.98560028*d)*rad,L=(280.459+.98564736*d)*rad;
 const lambda=L+rad*(1.915*sin(g)+.020*sin(2*g)),ob=(23.439-.00000036*d)*rad;
 const dec=Math.asin(sin(ob)*sin(lambda));
 const ra=Math.atan2(cos(ob)*sin(lambda),cos(lambda));
 const eq=4*Math.atan2(sin(L-ra),cos(L-ra))/rad;
 const noon=720-4*85.324+345-eq;
 const arc=4*Math.acos((sin(-.833*rad)-sin(lat)*sin(dec))/(cos(lat)*cos(dec)))/rad;
 return {minutes,rise:noon-arc,set:noon+arc,noon}
}
function lighting(m,solar){
 const {rise,set,noon}=solar,span=Math.min(m-rise,set-m);
 const clamp01=n=>Math.min(1,Math.max(0,n));
 const smooth=x=>{const k=clamp01(x);return k*k*(3-2*k)};
 const day=smooth((span-3)/38),night=smooth((-span-4)/35);
 const dawn=m<noon?1-day-night:0;
 return {day,night,dawn,progress:clamp01((m-rise)/(set-rise)),phase:night>.58?'Night':day>.65?'Day':m<noon?'Dawn':'Dusk'}
}
function paintSky(values){
 const r=document.documentElement;
 const {day,night,dawn,phase,progress}=values;
 r.dataset.sky=phase;
 for(const [k,v] of Object.entries({day,night,dawn,progress,moon:1-day-dawn,sun:Math.min(1,day*1.8)}))
  r.style.setProperty('--'+k,v.toFixed(4))
}
const kathmandu=valleyClock();
const valleyLight=lighting(kathmandu.minutes,kathmandu);
paintSky(valleyLight);
