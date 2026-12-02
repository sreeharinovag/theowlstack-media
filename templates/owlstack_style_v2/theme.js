(function(){
if(new URLSearchParams(location.search).get('t')!=='light')return;
const G='29,84,10';
document.head.insertAdjacentHTML('beforeend',`<style>
body{color:rgb(${G})!important;background:radial-gradient(1100px 900px at 6% 0%,#ffffff,transparent 65%),radial-gradient(1000px 1000px at 100% 100%,rgba(155,245,59,.22),transparent 70%),linear-gradient(162deg,#ffffff 0%,#f1f9ec 45%,#e2f2d8 80%,#d3ebc4 100%)!important}
.grid{background:linear-gradient(rgba(${G},.07) 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,rgba(${G},.07) 1px,transparent 1px) 0 0/48px 48px!important}
.pill{border-color:rgba(${G},.35)!important;background:rgba(63,148,24,.08)!important;color:rgb(${G})!important}
.dot{background:rgb(${G})!important;box-shadow:none!important}.d0{background:rgba(${G},.25)!important}
.cap em{color:#fff!important;background:rgb(${G})!important}
.chip{background:rgba(255,255,255,.15)!important;color:#fff!important}
</style>`);
const map=(v)=>v.replace(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/g,(m,r,g,b,a)=>{r=+r;g=+g;b=+b;a=a===undefined?1:+a;
 if(r>240&&g>240&&b>240)return `rgba(${G},${a})`;                 // white -> brand dark green
 if(r<45&&g<65&&b<20&&g>r){return a>=.9?`rgba(255,255,255,${a})`:`rgba(63,148,24,${Math.min(.5,a*.45).toFixed(3)})`}  // dark greens -> white text / green tint
 return m;});
const dev=el=>el.closest('[style*="#1d2230"],[style*="29, 34, 48"]');
for(const el of document.body.querySelectorAll('*')){
 if(el.matches('[style*="#1d2230"],[style*="29, 34, 48"]')){el.style.color='#fff';continue}
 if(dev(el))continue;
 const st=el.style;for(const p of ['color','backgroundColor','borderTopColor','borderRightColor','borderBottomColor','borderLeftColor','webkitTextStrokeColor','boxShadow','textShadow','backgroundImage']){const v=st[p];if(v&&/rgb/.test(v))st[p]=map(v)}
 if(el.tagName==='svg'||el.closest('svg')){for(const a of ['fill','stroke']){const v=el.getAttribute(a);if(v&&/rgb/.test(v))el.setAttribute(a,map(v))}}
}})();
