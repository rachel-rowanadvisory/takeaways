const g=require('./docs/graph.js'),a=require('node:assert/strict');
for(const s of ['','\n','2023-02-29','2026-00-01','2026-02-30','2025-10-31\n2026-10-31','<script/>','2026-03-10 <img>','2026-10-02\n'.repeat(10001)])a.throws(()=>g(s));
for(const s of ['a'.repeat(43),'\u0000','\udfff'])a.throws(()=>g('2024-01-01',s));
let d=g('2024-02-29\n2024-02-29\n2024-01-03','<script>alert("x")</script> & 🎉');
a.equal(d.count,'3 edits · 2 days');a(!d.svg.includes('<script>'));a(d.svg.includes('&lt;script&gt;'));a.equal(d.svg.match(/<circle/g).length,3);
for(let year=2000;year<2400;year++){
 const t=g(year+'-01-01\n'+year+'-12-31');
 a.equal(t.svg.match(/<circle/g).length,3);
 for(let [,x,y] of t.svg.matchAll(/circle cx="([.\d]+)" cy="([.\d]+)"/g)){a(+x>20&&+x<874);a(+y>20&&+y<208)}
}
console.log('Passed: 400 year cycle incl. 54-column calendars, duplicates, invalid dates, entry limits and XML escaping');
