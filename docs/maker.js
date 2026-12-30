'use strict';
const $=id=>document.getElementById(id);
let url,example=true;
const dates=$('dates'),quote=$('quote');
function draw(){
 if(url)URL.revokeObjectURL(url);
 url=null;
 $('notice').textContent=$('copyStatus').textContent=$('markdown').value='';
 $('reset').textContent=example?'Clear example':'Clear all';
 $('preview').hidden=true;
 $('download').disabled=$('copy').disabled=true;
 $('status').textContent='';
 try{
  const data=takeawaysGraph(dates.value,quote.value);
  url=URL.createObjectURL(new Blob([data.svg],{type:'image/svg+xml;charset=utf-8'}));
  $('preview').src=url;$('preview').alt=data.alt;$('preview').hidden=false;
  $('status').textContent=example?'Example · Clear these dates to start your own.':'Your preview · '+data.count+' · Monday is the top row.';
  $('markdown').value='!['+data.alt+'](./takeaways.svg)';
  $('download').disabled=$('copy').disabled=false;
 }catch(e){$('notice').textContent=e.message}
}
function blank(){dates.value=quote.value='';example=false}
$('reset').onclick=()=>{blank();draw();dates.focus()};
$('today').onclick=()=>{
 if(example)blank();
 const d=new Date(), s=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 dates.value=(dates.value.trim()?dates.value.trim()+'\n':'')+s;draw();dates.scrollTop=dates.scrollHeight;
};
dates.oninput=()=>{if(example)quote.value='';example=false;draw()};
quote.oninput=()=>{draw()};
$('download').onclick=()=>{
 if(!url)return;
 const a=document.createElement('a');a.href=url;a.download='takeaways.svg';document.body.appendChild(a);a.click();a.remove();
};
$('copy').onclick=async()=>{
 $('markdown').select();
 try{await navigator.clipboard.writeText($('markdown').value);$('copyStatus').textContent='Copied'}
 catch{$('copyStatus').textContent='Selected · copy with ⌘C or Ctrl+C'}
};
dates.value=['01-04','02-02','03-22','04-10','04-10','04-10','05-01','05-09','05-28','06-08','07-19','08-03','08-03','08-03','08-12','09-14','09-14','09-27','10-04','10-16','11-19','11-20','11-22','11-22','11-22','11-22','12-02','12-11','12-16','12-17','12-18','12-27'].map(s=>'2026-'+s).join('\n');
quote.value='The meeting about the other meeting.';
draw();
