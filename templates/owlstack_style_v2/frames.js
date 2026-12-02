(function(){
const q=new URLSearchParams(location.search),n=q.get('n');if(!n)return;
const W=1080,H=1920,NS='http://www.w3.org/2000/svg';let e=64,t=0,html='';
const svg=(inner,extra='')=>`<svg class="abs" style="left:0;top:0;pointer-events:none;${extra}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${inner}</svg>`;
const NAVY='#0b1222',LIME='#9BF53B';
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const rr=(x,y,w,h,r)=>`M${x+r},${y}H${x+w-r}A${r},${r} 0 0 1 ${x+w},${y+r}V${y+h-r}A${r},${r} 0 0 1 ${x+w-r},${y+h}H${x+r}A${r},${r} 0 0 1 ${x},${y+h-r}V${y+r}A${r},${r} 0 0 1 ${x+r},${y}Z`;
if(n==='1'){ // FILM STRIP
 e=104;let h='';for(const x0 of [0,W-78]){h+=`<rect x="${x0}" y="0" width="78" height="${H}" fill="${NAVY}"/>`;for(let y=10;y<H;y+=58)h+=`<rect x="${x0+24}" y="${y}" width="30" height="40" rx="7" fill="rgba(240,255,225,.92)"/>`;}
 for(let y=150,i=1;y<H-100;y+=300,i++){h+=`<text x="${W-30}" y="${y}" fill="${LIME}" font-family="Mono" font-size="17" font-weight="700" transform="rotate(90 ${W-30} ${y})" letter-spacing="3">${String(i).padStart(2,'0')}A ▸ OWL</text>`;h+=`<text x="30" y="${y+120}" fill="${LIME}" font-family="Mono" font-size="17" font-weight="700" transform="rotate(-90 30 ${y+120})" letter-spacing="3">KODAK·${i*24}</text>`;}
 html=svg(h);}
if(n==='2'){ // TORN PAPER
 const m=34,pts=[];const edge=(x1,y1,x2,y2,steps)=>{for(let i=0;i<steps;i++){const f=i/steps,x=x1+(x2-x1)*f,y=y1+(y2-y1)*f,a=(rnd()-.5)*18;pts.push([x+(y1==y2?0:a),y+(x1==x2?0:a)])}};
 edge(m,m,W-m,m,70);edge(W-m,m,W-m,H-m,120);edge(W-m,H-m,m,H-m,70);edge(m,H-m,m,m,120);
 const p='M'+pts.map(p=>p.join(',')).join('L')+'Z';
 html=svg(`<defs><filter id="sh"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#000" flood-opacity=".45"/></filter></defs><path d="M0,0H${W}V${H}H0Z ${p}" fill="#f2efe6" fill-rule="evenodd" filter="url(#sh)"/><path d="${p}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="3"/>`);e=72;}
if(n==='3'){ // LIQUID WAVE
 const m=40,A=12,L=96;let d='';const seg=(x1,y1,x2,y2)=>{const len=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/len,ny=(x2-x1)/len;for(let s=0;s<=len;s+=6){const f=s/len,o=A*Math.sin(s/L*2*Math.PI);d+=(d?'L':'M')+(x1+(x2-x1)*f+nx*o).toFixed(1)+','+(y1+(y2-y1)*f+ny*o).toFixed(1)}};
 seg(m,m,W-m,m);seg(W-m,m,W-m,H-m);seg(W-m,H-m,m,H-m);seg(m,H-m,m,m);
 html=svg(`<path d="M0,0H${W}V${H}H0Z ${d}Z" fill="${NAVY}" fill-rule="evenodd"/><path d="${d}Z" fill="none" stroke="${LIME}" stroke-width="3"/>`);e=84;t=26;}
if(n==='4'){ // TICKER RING
 t=40;e=82;const txt='CLAUDE UNLOCKED ✦ EP 002 ✦ REMOTION AGENT SKILLS ✦ ONE SENTENCE → ONE AD ✦ ';const T=txt.repeat(8);const B=52;
 html=svg(`<path d="M0,0H${W}V${H}H0Z ${rr(B,B,W-2*B,H-2*B,34)}" fill="${NAVY}" fill-rule="evenodd"/><path id="ring" d="${rr(26,26,W-52,H-52,20)}" fill="none"/><text font-family="Mono" font-size="20" font-weight="700" fill="${LIME}" letter-spacing="4" dy="7"><textPath href="#ring">${T}</textPath></text><path d="${rr(B,B,W-2*B,H-2*B,34)}" fill="none" stroke="rgba(155,245,59,.6)" stroke-width="2"/>`);}
if(n==='5'){ // CIRCUIT TRACES
 let h='';const tr=(pts,end=true)=>{h+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="3" stroke-linejoin="round"/>`;const [x,y]=pts[pts.length-1];if(end)h+=`<circle cx="${x}" cy="${y}" r="8" fill="${NAVY}" stroke="#fff" stroke-width="3"/>`;};
 const corner=(sx,sy)=>{const X=v=>sx>0?v:W-v,Y=v=>sy>0?v:H-v;tr([[X(20),Y(150)],[X(20),Y(60)],[X(60),Y(20)],[X(300),Y(20)]]);tr([[X(36),Y(260)],[X(36),Y(120)],[X(76),Y(80)],[X(76),Y(36)],[X(150),Y(36)]]);tr([[X(20),Y(420)],[X(20),Y(330)],[X(48),Y(302)],[X(48),Y(220)]]);h+=`<rect x="${(sx>0?X(28):X(28)-40)}" y="${(sy>0?Y(470):Y(470)-26)}" width="40" height="26" rx="4" fill="${NAVY}" stroke="#fff" stroke-width="2.5"/>`;};
 corner(1,1);corner(-1,1);corner(1,-1);corner(-1,-1);
 for(const y of [760,1180]){tr([[0,y],[22,y],[22,y+120]]);tr([[W,y+60],[W-22,y+60],[W-22,y+200]])}
 html=svg(h);e=104;t=36;}
if(n==='6'){ // BOARDING PASS
 const m=24,R=40,Y=1640;let bars='';let x=250;while(x<830){const w=[3,5,8,3,4,10,3][Math.floor(rnd()*7)];bars+=`<rect x="${x}" y="${Y+52}" width="${w}" height="70" fill="${NAVY}"/>`;x+=w+[3,4,6][Math.floor(rnd()*3)]}
 html=svg(`<path d="M0,0H${W}V${H}H0Z ${rr(m,m,W-2*m,H-2*m,40)}" fill="${NAVY}" fill-rule="evenodd"/><circle cx="${m}" cy="${Y}" r="${R}" fill="${NAVY}"/><circle cx="${W-m}" cy="${Y}" r="${R}" fill="${NAVY}"/><line x1="${m+R+14}" y1="${Y}" x2="${W-m-R-14}" y2="${Y}" stroke="rgba(255,255,255,.7)" stroke-width="3" stroke-dasharray="4 12" stroke-linecap="round"/>
 <rect x="220" y="${Y+36}" width="640" height="102" rx="12" fill="rgba(255,255,255,.9)"/>${bars}<text x="${W/2}" y="${Y+168}" text-anchor="middle" fill="rgba(255,255,255,.85)" font-family="Mono" font-size="18" letter-spacing="6">TOS · EP002 · GATE 03 · SEAT 3/7</text>`);e=70;}
if(n==='7'){ // PIXEL 8-BIT
 const P=16;let h='';const px=(x,y,c='#fff')=>h+=`<rect x="${x}" y="${y}" width="${P}" height="${P}" fill="${c}"/>`;
 for(let x=5*P;x<W-5*P;x+=P){px(x,P);if((x/P)%2)px(x,2*P,'rgba(255,255,255,.35)');px(x,H-2*P);if((x/P)%2)px(x,H-3*P,'rgba(255,255,255,.35)')}
 for(let y=5*P;y<H-5*P;y+=P){px(P,y);if((y/P)%2)px(2*P,y,'rgba(255,255,255,.35)');px(W-2*P,y);if((y/P)%2)px(W-3*P,y,'rgba(255,255,255,.35)')}
 const stair=[[1,4],[2,3],[3,2],[4,1]];for(const [a,b] of stair){px(a*P,b*P);px(W-(a+1)*P,b*P);px(a*P,H-(b+1)*P);px(W-(a+1)*P,H-(b+1)*P)}
 for(const [x,y] of [[900,690],[150,1330],[930,1520],[120,560]]){px(x,y,LIME);px(x-P,y+P,'#fff');px(x+P,y+P,'#fff');px(x,y+2*P,LIME)}
 html=svg(h,'shape-rendering:crispEdges');e=72;}
if(n==='8'){ // HALFTONE EDGE
 let h='';const G=22,D=110;for(let y=G/2;y<H;y+=G)for(let x=G/2;x<W;x+=G){const d=Math.min(x,W-x);if(d>D)continue;const r=(1-d/D)**1.4*G*.62;if(r>.6)h+=`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${NAVY}"/>`}
 html=svg(h);e=118;}
if(n==='9'){ // NEON TUBE
 const m=36,p=rr(m,m,W-2*m,H-2*m,60);const per=2*(W-2*m+H-2*m)-(8-2*Math.PI)*60;
 html=svg(`<defs><filter id="g" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
 <path d="${p}" fill="none" stroke="rgba(10,40,4,.35)" stroke-width="14"/>
 <path d="${p}" fill="none" stroke="#eaffd6" stroke-width="6" stroke-linecap="round" filter="url(#g)" stroke-dasharray="${per*0.46} 70 ${per*0.47} 70" stroke-dashoffset="${-per*0.06}"/>
 ${[[W/2-35,m],[W/2+35,m]].map(([x,y])=>`<rect x="${x-9}" y="${y-12}" width="18" height="24" rx="4" fill="${NAVY}" stroke="rgba(255,255,255,.5)"/>`).join('')}`);e=82;}
if(n==='10'){ // GLITCH RGB
 const m=34,p=rr(m,m,W-2*m,H-2*m,28);let sl='';for(const [y,dx,w] of [[310,-18,260],[318,14,120],[1150,22,300],[1162,-12,90],[1700,-20,220]])sl+=`<rect x="${dx>0?W-m-w+dx:m+dx}" y="${y}" width="${w}" height="6" fill="#fff" opacity=".85"/>`;
 html=svg(`<g style="mix-blend-mode:screen"><path d="${p}" fill="none" stroke="#00e5ff" stroke-width="4" transform="translate(-7,5)"/><path d="${p}" fill="none" stroke="#ff2bd6" stroke-width="4" transform="translate(7,-5)"/></g><path d="${p}" fill="none" stroke="#fff" stroke-width="3"/>${sl}`)+`<div class="abs" style="inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.07) 0 2px,transparent 2px 5px);pointer-events:none"></div>`;e=78;}
document.documentElement.style.setProperty('--e',e+'px');document.documentElement.style.setProperty('--t',t+'px');
document.body.insertAdjacentHTML('beforeend',html);
})();
