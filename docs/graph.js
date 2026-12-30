/* Takeaways · Rachel McBride, Rowan Studio · MIT. No browser dependencies. */
(function(root) {
'use strict';
const escapeXML = s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const day=86400000;
function graph(input,caption=''){
 const dates=input.split(/\r?\n/), map=new Map();
 let year,total=0;
 for(const [i,raw] of dates.entries()){
  const s=raw.trim(); if(!s)continue;
  const ms=Date.parse(s+'T00:00:00Z');
  if(!/^[1-9]\d{3}-\d\d-\d\d$/.test(s)||!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==s)
    throw Error('Line '+(i+1)+' needs a real date like 2026-10-17.');
  if(year&&s.slice(0,4)!==year)throw Error('Use one year per graph. Check line '+(i+1)+'.');
  year=s.slice(0,4);map.set(ms,(map.get(ms)||0)+1);total++;
 }
 if(!year)throw Error('Add a date to start your graph.');
 if(total>10000)throw Error('Please use at most 10,000 dates.');
 caption=caption.trim();
 if(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\ufffe\uffff]|[\ud800-\udfff]/u.test(caption)||[...caption].length>42)throw Error('Use a single public line of up to 42 characters.');
 const first=Date.UTC(+year,0,1),end=Date.UTC(+year+1,0,1),offset=(new Date(first).getUTCDay()+6)%7;
 const cols=Math.ceil(((end-first)/day+offset)/7), pitch=848/cols;
 const count=total+' '+(total===1?'edit':'edits')+' · '+map.size+' '+(map.size===1?'day':'days');
 const alt=year+' Takeaways — '+count+'. Larger holes mean more edits on the same day.';
 const x=i=>26+Math.floor((i+offset)/7)*pitch;
 const cells=[],labels=[],holes=[];
 for(let i=0;first+i*day<end;i++){
  const ms=first+i*day, dt=new Date(ms),left=x(i),top=93+((i+offset)%7)*pitch;
  if(dt.getUTCDate()===1)labels.push('<text x="'+left.toFixed(2)+'" y="84">'+('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[dt.getUTCMonth()])+'</text>');
  cells.push('M'+left.toFixed(2)+' '+top.toFixed(2)+'h'+pitch.toFixed(2)+'v'+pitch.toFixed(2)+'h-'+pitch.toFixed(2)+'Z');
  if(map.has(ms)){
   const n=map.get(ms), r=3.45+3.95*(1-Math.exp(-(n-1)/3));
   holes.push('<circle cx="'+(left+pitch/2).toFixed(2)+'" cy="'+(top+pitch/2).toFixed(2)+'" r="'+r.toFixed(2)+'"/>');
  }
 }
 const height=caption?286:232;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="900" height="'+height+'" viewBox="0 0 900 '+height+'" role="img" aria-labelledby="title">'+
  '<title id="title">'+alt+'</title><rect width="900" height="'+height+'" fill="#211820"/><rect x="11" y="11" width="878" height="210" fill="#f5f0e6"/>'+
  '<g fill="#211820" font-family="Arial,Helvetica,sans-serif"><text x="25" y="56" font-size="43" font-weight="900" letter-spacing="-2">'+year+' takeaways</text><circle cx="338" cy="50" r="6" fill="#ff5a36"/>'+
  '<text x="874" y="53" text-anchor="end" font-size="24" font-weight="bold">'+count+'</text>'+
  '<g font-size="14">'+labels.join('')+'</g><path d="'+cells.join('')+'" fill="none" stroke="#d3cdc5" stroke-width=".65"/>'+holes.join('')+'</g>'+
  (caption?'<text x="450" y="262" text-anchor="middle" font-family="monospace" font-size="'+Math.min(25,Math.floor(805/([...caption].length+2)))+'" fill="#f5f0e6">“'+escapeXML(caption)+'”</text>':'')+'</svg>';
 return {svg,year,count,alt};
}
if(typeof module==='object'&&module.exports)module.exports=graph;else root.takeawaysGraph=graph;
})(globalThis);
