(function(){
const q=new URLSearchParams(location.search),d=q.get('d');if(!d)return;
const U=document.getElementById('under'),B=document.body;
const grid=document.querySelector('.grid');
if(d==='type'){ // GIANT TYPE AS FRAME, auto-fit to digit count
 const ep=String(parseInt(q.get('ep')||'2',10)).padStart(2,'0'),ch=[...ep];
 const g=(c,st)=>{for(const k of [0,1]){const el=document.createElement('div');el.className='abs';el.textContent=c;el.setAttribute('style',`top:120px;font:900 1720px/1 Mont;${k?'color:transparent;-webkit-text-stroke:4px rgba(255,255,255,.5)':'color:rgba(6,34,2,.40)'};${st}`);U.appendChild(el)}};
 const box=(c,pos)=>{const el=document.createElement('div');el.className='abs';el.style.cssText=`top:120px;font:900 1720px/1 Mont;visibility:hidden;${pos}`;el.textContent=c;B.appendChild(el);const r=el.getBoundingClientRect();el.remove();return r};
 const inL=box('0','left:-560px').right,inR=box('2','right:-560px').left; // inner edges of the approved EP 02 layout
 g(ch[0],`left:${inL-box(ch[0],'left:0').width}px`);g(ch[ch.length-1],`left:${inR}px`);
 const mid=ch.slice(1,-1);mid.forEach((c,k)=>{const cx=inL+(inR-inL)*(k+1)/(mid.length+1);g(c,`left:${cx}px;transform:translateX(-50%)`)});
 grid.style.opacity='.4';
 const epl=[...document.querySelectorAll('.abs span,.abs')].find(x=>x.childNodes.length&&[...x.childNodes].some(c=>c.nodeType===3&&c.textContent.includes('EP 002')));
 if(epl)for(const c of epl.childNodes)if(c.nodeType===3&&c.textContent.includes('EP 002'))c.textContent=c.textContent.replace('EP 002','EP '+String(parseInt(q.get('ep')||'2',10)).padStart(3,'0'));
 const m=24,L=56,k=5;let br='';for(const [x,y,sx,sy] of [[m,m,1,1],[1080-m,m,-1,1],[m,1920-m,1,-1],[1080-m,1920-m,-1,-1]])
  br+=`<div class="abs" style="left:${sx>0?x:x-L}px;top:${sy>0?y:y-k}px;width:${L}px;height:${k}px;background:rgba(6,34,2,.40);border-radius:2px"></div><div class="abs" style="left:${sx>0?x:x-k}px;top:${sy>0?y:y-L}px;width:${k}px;height:${L}px;background:rgba(6,34,2,.40);border-radius:2px"></div>`;
 B.insertAdjacentHTML('beforeend',br);}
if(d==='light'){ // LIGHT-ONLY EDGE
 B.style.background=`radial-gradient(700px 520px at 0% 0%,rgba(230,255,190,.75),transparent 70%),radial-gradient(1200px 1500px at 50% 52%,#5cc02a 0%,#3f9a18 38%,#1f5c0a 70%,#082204 100%)`;
 grid.style.display='none';
 U.innerHTML=`<div class="abs" style="left:-200px;top:-120px;width:900px;height:260px;transform:rotate(-28deg);background:linear-gradient(90deg,transparent,rgba(255,250,210,.55),transparent);filter:blur(40px)"></div>
 <div class="abs" style="left:140px;top:760px;width:800px;height:520px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.35),transparent);filter:blur(30px)"></div>
 <div class="abs" style="left:0;right:0;top:1060px;height:2px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7) 50%,transparent);filter:blur(1px);opacity:.6"></div>
 <div class="abs" style="inset:0;box-shadow:inset 0 0 220px rgba(2,12,1,.7)"></div>`;}
if(d==='content'){ // CONTENT-BUILT EDGES
 let L='',R='';for(let i=0;i<6;i++){const y=210+i*254;const ts=(i*0.8+0.4).toFixed(1);
  L+=`<div class="abs" style="left:26px;top:${y}px;width:132px"><div style="height:200px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,${i==2?'.95':'.25'}),0 10px 24px rgba(0,0,0,.35)"><img src="thumbs/t${i}.jpg" style="width:100%;height:100%;object-fit:cover;${i==2?'':'filter:saturate(.6) brightness(.75)'}"></div><div style="font:700 15px Mono;color:rgba(255,255,255,${i==2?'1':'.6'});margin-top:8px;letter-spacing:2px">${i==2?'▶ ':''}0${ts}s</div></div>`;
  R+=`<div class="abs" style="right:26px;top:${y+127}px;width:132px"><div style="height:200px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,.25),0 10px 24px rgba(0,0,0,.35)"><img src="thumbs/t${i+6}.jpg" style="width:100%;height:100%;object-fit:cover;filter:saturate(.6) brightness(.75)"></div><div style="font:700 15px Mono;color:rgba(255,255,255,.6);margin-top:8px;letter-spacing:2px;text-align:right">0${((i+6)*0.8+0.4).toFixed(1)}s</div></div>`;}
 U.insertAdjacentHTML('afterend',L+R+`<div class="abs" style="left:91px;top:190px;width:2px;height:1560px;background:linear-gradient(transparent,rgba(255,255,255,.35) 10%,rgba(255,255,255,.35) 90%,transparent);z-index:-1"></div>`);
 for(const el of document.querySelectorAll('.abs')){const st=el.getAttribute('style')||'';
  if(st.includes('left:126px;top:1176px'))el.style.left='196px';
  if(st.includes('left:196px;top:800px')){el.style.left='206px';el.style.width='648px'}
  if(st.includes('left:846px;top:782px'))el.style.left='830px';
  if(st.includes('right:130px;top:1430px')){el.style.left='180px';el.style.right='180px'}
  if(st.includes('text-align:center;font:900 98px'))el.style.fontSize='90px';
  if(el.id==='cap')el.style.fontSize='31px';}
}})();
