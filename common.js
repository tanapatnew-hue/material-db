/* ส่วนกลางของทุกหน้า: โหลดข้อมูลแบบแสดงของเก่าก่อนแล้วอัปเดต, การ์ด, แอนิเมชันเลื่อนถึง */
const API=(window.APP_CONFIG||{}).API||"",$=id=>document.getElementById(id);
const REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const BR=["Fashion & Lifestyle","Furniture & Home Decor","Packaging","Jewelry & Aeccessories","Craft","Cosmetics","Others"];
const REG=["เหนือ","ตะวันออกเฉียงเหนือ","กลาง","ตะวันออก","ตะวันตก","ใต้"];
const GG={"ไม้ไผ่และหวาย":["ไผ่","หวาย"],"เส้นใยจากพืช":["กก","กระจูด","ผักตบชวา","ฟางข้าว","กัญชง","ปอสา","กล้วย"],"เศษเหลือทางการเกษตร":["มะพร้าว","สับปะรด","ข้าวโพด","ทุเรียน","มังคุด","หมาก","กาแฟ"]};
const pal=n=>{const h=[...n].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,7);return[`hsl(${h} 55% 72%)`,`hsl(${h} 45% 42%)`,`hsl(${(h+30)%360} 60% 85%)`]};
const COL={ไผ่:["#b7d37a","#5a9a4e","#e5efb8"],มะพร้าว:["#d9c3a0","#8a6a45","#f1e6d2"],ผักตบชวา:["#8fd0a0","#3f8f6a","#c7ecc9"],ฟางข้าว:["#f0dc8a","#c9a23c","#fff1b8"],กก:["#a7c88b","#6b8f55","#dbe8c4"],สับปะรด:["#ffd166","#e89a2c","#fff0a8"],กระจูด:["#9fc9a8","#5d8f78","#d2e6d6"],หวาย:["#d8a86b","#9a6a3a","#f0d3a3"],กัญชง:["#9bd18a","#3f8f4a","#d6f0b8"],กล้วย:["#f6e27a","#b9b04a","#fff5b5"],ข้าวโพด:["#ffe07a","#e0a82e","#fff3b0"],ทุเรียน:["#cfd96a","#8aa03a","#eef2a8"],มังคุด:["#b58bd6","#6a3f8f","#e3cdf2"],หมาก:["#e8a07a","#a8503a","#f6cdb8"],กาแฟ:["#c49a6c","#6b4630","#e6cfb2"],ปอสา:["#e6dcc8","#b3a584","#f7f1e4"]};
const key=x=>String(x).toLowerCase().replace(/^\s*\d+\.\s*/,"").slice(0,5);
const gOf=m=>m.grp||Object.keys(GG).find(g=>GG[g].includes(m.name))||"อื่นๆ";
const cov=f=>"images/cover/"+encodeURIComponent(f).replace(/'/g,"%27");
const colorOf=m=>COL[m.name]||pal(m.name);
const bgOf=m=>{const c=colorOf(m);return m.cover?`url('${cov(m.cover)}') center/cover no-repeat`:`conic-gradient(from 20deg,${c[0]},${c[1]},${c[2]},${c[1]},${c[0]})`};
function prep(R){R.materials.forEach(m=>{m.br=BR.filter(b=>Object.keys(R.branches||{}).some(k=>key(k)==key(b)&&R.branches[k].includes(m.name)));m.g=gOf(m)});return R}
const tel=c=>esc(c).replace(/(\+?\d[\d\s\-]{7,}\d)/g,m=>`<a class="tel" href="tel:${m.replace(/[^\d+]/g,"")}">📞&nbsp;${m.trim().replace(/[ ]/g,"&nbsp;")}</a>`);
function cardHtml(m){
 const c=colorOf(m),bg=m.cover?`url('${cov(m.cover)}')`:`linear-gradient(135deg,${c[0]},${c[1]})`;
 const sub=m.has?(m.nv?`${m.nv} สายพันธุ์ · ${m.ns} แหล่ง`:`${m.np} ผลิตภัณฑ์`):"กำลังรวบรวมข้อมูล",br=m.br||[];
 return `<a class="card${m.has?"":" soon"}" href="material.html?m=${encodeURIComponent(m.name)}"><div class="ph" style="--bg2:${bg}"></div><div class="bd"><h3>${esc(m.name)}</h3><div class="meta">${esc(m.g||gOf(m))} · ${sub}</div>${br.slice(0,2).map(b=>`<span class="tag">${esc(b)}</span>`).join("")}${br.length>2?`<span class="tag">+${br.length-2}</span>`:""}</div></a>`}
/* โหลดข้อมูล: ถ้ามีของเก่าในเครื่องแสดงทันที แล้วดึงของใหม่มาอัปเดตเบื้องหลัง */
async function swr(q,cb){
 const k="mdb3:"+q;let c=null;try{c=JSON.parse(localStorage.getItem(k)||"null")}catch(e){}
 if(c){cb(c.d,true);if(Date.now()-c.t<6e4)return}
 if(!API)throw new Error("ยังไม่ได้ตั้งค่า API ใน config.js");
 const d=await (await fetch(API+"?"+q)).json();
 if(d.error)throw new Error(d.error);
 try{localStorage.setItem(k,JSON.stringify({t:Date.now(),d}))}catch(e){}
 if(!c||JSON.stringify(c.d)!==JSON.stringify(d))cb(d,false);
}
/* แอนิเมชันตัวเลข/หลอดเมื่อเลื่อนถึง */
function countUp(el,quick){const to=+el.dataset.count||0,f0=n=>n.toLocaleString("en-US");
 if(quick||REDUCED){el.textContent=f0(to);return}
 const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1100);el.textContent=f0(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const io=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");e.target.querySelectorAll("[data-count]").forEach(x=>countUp(x));if(e.target.dataset.count)countUp(e.target);io.unobserve(e.target)}}),{threshold:.15}):null;
function mount(el,html,quick){el.innerHTML=html;el.querySelectorAll(".rv").forEach(x=>{if(quick||!io||REDUCED){x.classList.add("in");x.querySelectorAll("[data-count]").forEach(n=>countUp(n,true))}else io.observe(x)})}
const showErr=(el,msg)=>{el.insertAdjacentHTML("afterbegin",`<div class="err">${esc(msg)}</div>`)};
/* สถิติผู้เข้าชม (GoatCounter: ไม่ใช้คุกกี้) — ทำงานเมื่อใส่ GC ใน config.js */
const GCODE=((window.APP_CONFIG||{}).GC||"").trim();
const GC_OK=/^[a-z0-9-]+$/i.test(GCODE);
/* path ที่ใช้นับ: หน้าวัสดุ/หน้าภาคแยกตามชื่อ ส่วนหน้าอื่นนับรวมหน้าเดียว (ไม่แยกตามตัวกรอง) */
function pagePath(){const f=location.pathname.split("/").pop(),q=new URLSearchParams(location.search);
 if(f=="material.html")return location.pathname+"?m="+encodeURIComponent(q.get("m")||"");
 if(f=="region.html")return location.pathname+"?r="+encodeURIComponent(q.get("r")||"");
 return location.pathname}
/* อ่านจำนวนผู้เข้าชมของ path (ต้องเปิด "Allow adding visitor counts on your website" ใน GoatCounter) คืน null ถ้าอ่านไม่ได้ */
async function visitCount(path){if(!GC_OK)return null;
 try{const r=await fetch("https://"+GCODE+".goatcounter.com/counter/"+encodeURIComponent(path)+".json");
  if(r.status==404)return "0";if(!r.ok)return null;const j=await r.json();return j.count==null?null:String(j.count)}catch(e){return null}}
(function(){if(!GC_OK)return;window.goatcounter={path:pagePath};
 const s=document.createElement("script");s.async=true;s.setAttribute("data-goatcounter","https://"+GCODE+".goatcounter.com/count");s.src="https://gc.zgo.at/count.js";document.head.appendChild(s)})();
