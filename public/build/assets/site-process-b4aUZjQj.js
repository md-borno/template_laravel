import{a as e,n as t,t as n}from"./jsx-runtime-D3jfb0Ew.js";import{r}from"./dist-D6NfnNlq.js";var i=e(t(),1),a=n(),o=[{id:`01`,title:`Discovery & Understanding`,subtitle:`Business & workflow clarity`,items:[`Understand your business model, goals, and daily bottlenecks`,`Map target users, roles, and real operational requirements`]},{id:`02`,title:`Analysis & Planning`,subtitle:`Scope, architecture & timeline`,items:[`Define clear scope, deliverables, milestones, and budget`,`Design system architecture and integration plan before coding`]},{id:`03`,title:`UI/UX Design & Prototyping`,subtitle:`Usable, clean interfaces`,items:[`Map user journeys, wireframes, and visual design systems`,`Build interactive prototypes for early feedback`]},{id:`04`,title:`Development & Engineering`,subtitle:`Reliable full-stack build`,items:[`Build with proven technologies like Laravel, React, and TypeScript`,`Regular milestone demos and transparent progress reporting`]},{id:`05`,title:`Testing & QA`,subtitle:`Functionality, security & reliability`,items:[`Test core workflows, access controls, and mobile responsiveness`,`Verify performance, compatibility, and data validation`]},{id:`06`,title:`Deployment & Launch`,subtitle:`Production setup`,items:[`Configure production hosting, HTTPS, and daily backup schedules`,`Smooth go-live ready for real users`]},{id:`07`,title:`Handover & Knowledge Transfer`,subtitle:`Training & documentation`,items:[`Complete documentation and secure credential handover`,`User training and operational guidance for your team`]},{id:`08`,title:`Ongoing Support & Improvement`,subtitle:`Maintain, monitor & evolve`,items:[`Bug fixing, security updates, and database maintenance`,`Feature enhancements and guidance via phone, WhatsApp, and email`]}],s=`https://fonts.googleapis.com/css2?family=Sora:wght@600;800&family=Manrope:wght@400;600&display=swap`;function c(){if(typeof window>`u`||window.THREE)return Promise.resolve();let e=document.querySelector(`script[src="/banner/three.min.js"]`);return e?new Promise(t=>{e.addEventListener(`load`,()=>t(),{once:!0}),setTimeout(t,300)}):new Promise((e,t)=>{let n=document.createElement(`script`);n.src=`/banner/three.min.js`,n.async=!1,n.onload=()=>e(),n.onerror=()=>t(Error(`Failed to load three.min.js`)),document.head.appendChild(n)})}var l=({data:e,showUfo:t=!0})=>{let n=e?.heading_line1??`Our 8-Step Delivery Process:`,l=e?.heading_highlight??`Clear Scope, Honest Milestones`,d=e?.description??`Every custom project follows a documented, transparent process—so you know what is being built, when it will be tested, and how it will be supported after launch.`,f=e?.cta_text??`Get a Free Consultation`,p=e?.cta_href??`/contact-us`,m=e?.steps??o,h=(0,i.useRef)(null),g=(0,i.useRef)(null),_=(0,i.useRef)(null),v=(0,i.useRef)([]),y=(0,i.useRef)([]),[b,x]=(0,i.useState)(0);return(0,i.useEffect)(()=>{if(!document.querySelector(`link[href="${s}"]`)){let e=document.createElement(`link`);e.rel=`stylesheet`,e.href=s,document.head.appendChild(e)}let e=h.current,n=g.current,r=_.current;if(!e||!n)return;let i=n.getContext(`2d`),a=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()*1.4+.3]),l=!1,u=0,d=-1,f,p=null;t&&r&&c().then(()=>{if(l||!t)return;let e=window.THREE;if(e)try{let t=new e.WebGLRenderer({canvas:r,alpha:!0,antialias:!0});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let n=new e.Scene,i=new e.OrthographicCamera(-1,1,1,-1,1,3e3);i.position.z=1e3,n.add(new e.HemisphereLight(16777215,1056864,.9));let o=new e.DirectionalLight(16777215,.9);o.position.set(-1,2,2),n.add(o);let s=(t,n={})=>new e.MeshPhongMaterial({color:t,shininess:120,specular:16777215,...n}),c=new e.Group,l=new e.Group;c.add(l),n.add(c);let u=(t,n,r,i=0,a=0,o=0)=>{let s=new e.Mesh(n,r);return s.position.set(i,a,o),t.add(s),s},d=[[0,-.3],[.45,-.27],[.85,-.12],[1,0],[.85,.11],[.5,.22],[0,.26]].map(t=>new e.Vector2(t[0],t[1]));u(l,new e.LatheGeometry(d,48),s(14674175)),u(l,new e.TorusGeometry(.99,.07,12,64),s(19947)).rotation.x=Math.PI/2;let m=[16765503,16735370,6094769,53492],h=Array.from({length:12},(t,n)=>{let r=n/12*Math.PI*2;return u(l,new e.SphereGeometry(.085,12,12),new e.MeshBasicMaterial({color:m[n%4]}),Math.cos(r)*1.04,0,Math.sin(r)*1.04)}),g=new e.Group;c.add(g),u(g,new e.SphereGeometry(.2,20,20),s(7208860),0,.42),[-.08,.08].forEach(t=>u(g,new e.SphereGeometry(.05,10,10),s(528426),t,.46,.18)),u(c,new e.SphereGeometry(.47,32,20,0,Math.PI*2,0,Math.PI/2),s(8253436,{transparent:!0,opacity:.32,depthWrite:!1}),0,.22),u(c,new e.CylinderGeometry(.02,.02,.24),s(14674175),0,.8),u(c,new e.SphereGeometry(.07,12,12),s(16735370),0,.94);let _=u(n,new e.CylinderGeometry(.22,.75,1,32,1,!0),new e.MeshBasicMaterial({color:53492,transparent:!0,opacity:0,side:e.DoubleSide,depthWrite:!1,blending:e.AdditiveBlending})),v=0,b=0,x=-200,S=-120,C=0,w=0,T=0,E=()=>{v=window.innerWidth,b=window.innerHeight,t.setSize(v,b,!1),i.left=-v/2,i.right=v/2,i.top=b/2,i.bottom=-b/2,i.updateProjectionMatrix()};E(),window.addEventListener(`resize`,E);let D=e=>{Math.hypot(e.clientX-x,e.clientY-S)<90&&(T=Math.PI*2)};window.addEventListener(`click`,D),p={boost(){T=Math.PI*2},draw(e,r,o){let s=y.current[r],u=v<821,d=u?27:66,f=u?v-52:v*.86,p=u?64:b*.24,m=null;if(o<b*.8&&s){let e=s.getBoundingClientRect();m=e.top+e.height/2,f=Math.max(e.left+e.width/2,d+4),p=Math.max(m-(u?80:140),d)}a?(x=f,S=p,T=0):(C=(C+(f-x)*.012)*.88,w=(w+(p-S)*.012)*.88,x+=C,S+=w);let E=a?0:Math.sin(e*2.4)*d*.09;c.position.set(x-v/2,b/2-S+E,0),c.scale.setScalar(d),c.rotation.set(.3,0,Math.max(-.5,Math.min(.5,-C*.025))+T),T*=.92,l.rotation.y=a?0:e*1.6,g.rotation.y=Math.sin(e*1.3)*.6,h.forEach((t,n)=>t.scale.setScalar(.8+.45*Math.max(0,Math.sin(e*5-n*1.05))));let D=m===null?0:Math.max(0,m-S);_.scale.set(d,D||1,d*.3),_.position.set(x-v/2,b/2-S-D/2+E,-d*2);let O=D>0&&Math.hypot(C,w)<3;_.material.opacity+=((O?.26+Math.sin(e*8)*.04:0)-_.material.opacity)*.12,t.render(n,i)}},f=()=>{window.removeEventListener(`resize`,E),window.removeEventListener(`click`,D),t.dispose()}}catch{}}).catch(()=>{});let m=t=>{if(l)return;let s=t/1e3,c=e.getBoundingClientRect(),f=window.innerHeight,h=c.bottom>80&&c.top<f-80;if(r&&(r.style.opacity=h?`1`:`0`),i){let t=e.clientWidth||window.innerWidth,r=e.clientHeight||f;(n.width!==t||n.height!==r)&&(n.width=t,n.height=r),i.clearRect(0,0,t,r),i.fillStyle=`#bcd2ff`,o.forEach(([e,n,o],c)=>{i.globalAlpha=a?.5:.35+.35*Math.sin(s+c),i.beginPath(),i.arc(e*t,((n*r-window.scrollY*o*.08)%r+r)%r,o,0,7),i.fill()})}let g=0,_=1e9;v.current.forEach((e,t)=>{if(!e)return;let n=e.getBoundingClientRect(),r=Math.abs(n.top+158-f*.55);r<_&&(_=r,g=t)}),g!==d&&(d>=0&&p?.boost(),d=g,x(g));let y=v.current[0];y&&h&&p?.draw(s,Math.max(0,d),y.getBoundingClientRect().top+158),u=requestAnimationFrame(m)};return u=requestAnimationFrame(m),()=>{l=!0,cancelAnimationFrame(u),f?.()}},[m.length,t]),(0,a.jsxs)(`section`,{ref:h,className:`sp-wrap`,"aria-label":n,children:[(0,a.jsx)(`style`,{children:u}),(0,a.jsx)(`canvas`,{ref:g,className:`sp-sky`,"aria-hidden":`true`}),t&&(0,a.jsx)(`canvas`,{ref:_,className:`sp-ufo`,"aria-hidden":`true`}),(0,a.jsxs)(`div`,{className:`sp-main`,children:[(0,a.jsxs)(`header`,{className:`sp-header`,children:[(0,a.jsxs)(`h2`,{children:[n,(0,a.jsx)(`br`,{}),l]}),(0,a.jsx)(`p`,{children:d}),f&&(0,a.jsx)(r,{href:p,className:`sp-cta`,children:f})]}),(0,a.jsx)(`ol`,{className:`sp-steps`,children:m.map((e,t)=>(0,a.jsxs)(`li`,{ref:e=>{v.current[t]=e},className:`sp-step ${b===t?`sp-on`:``}`,children:[(0,a.jsx)(`div`,{ref:e=>{y.current[t]=e},className:`sp-num`,children:parseInt(e.id,10)||t+1}),(0,a.jsxs)(`div`,{className:`sp-card`,children:[(0,a.jsx)(`h3`,{children:e.title}),e.subtitle&&(0,a.jsx)(`small`,{children:e.subtitle}),Array.isArray(e.items)&&e.items.length>0&&(0,a.jsx)(`ul`,{children:e.items.map((e,t)=>(0,a.jsx)(`li`,{children:e},t))})]})]},`${e.id}-${t}`))})]})]})},u=`
.sp-wrap {
  position: relative;
  width: 100%;
  overflow: clip;
  font: 16px/1.65 "Manrope", system-ui, sans-serif;
  color: #E8EEFF;
  background: #050B1E radial-gradient(900px 600px at 50% 0, #0d2466, transparent);
}
.sp-sky {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
.sp-ufo {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 40;
  transition: opacity .35s ease;
}
.sp-main {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: auto;
  padding: 40px 16px 120px;
}
.sp-header {
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}
.sp-header h2, .sp-card h3 {
  font-family: "Sora", system-ui, sans-serif;
  letter-spacing: -.03em;
}
.sp-header h2 {
  font-size: clamp(28px, 5.5vw, 62px);
  line-height: 1.08;
  margin: 0 0 20px;
  background: linear-gradient(#fff 40%, #8fb4ff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.sp-header p {
  max-width: 560px;
  color: #AAB8DA;
  font-size: clamp(15px, 1.5vw, 18px);
}
.sp-cta {
  margin-top: 20px;
  padding: 14px 32px;
  border-radius: 99px;
  background: #fff;
  color: #06205f;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 0 44px #00d0f466;
  transition: transform .2s ease, box-shadow .2s ease;
}
.sp-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 54px #00d0f499;
}
.sp-steps {
  list-style: none;
  margin: 0;
  padding: 0;
}
.sp-step {
  position: relative;
  min-height: 330px;
  margin-bottom: 40px;
}
.sp-step::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 0;
  bottom: -40px;
  width: 1px;
  background: linear-gradient(transparent, #3a63c4, transparent);
}
.sp-num {
  position: absolute;
  left: 50%;
  top: 130px;
  width: 56px;
  height: 56px;
  margin-left: -28px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font: 800 18px "Sora", sans-serif;
  background: #0b1739;
  border: 1px solid #38539a;
  color: #E8EEFF;
  transition: .5s;
}
.sp-card {
  width: calc(50% - 84px);
  padding: 30px;
  border-radius: 26px;
  border: 1px solid transparent;
  background:
    linear-gradient(#0c1737, #09112b) padding-box,
    linear-gradient(150deg, #5272bd66, #1b2a55 50%) border-box;
  opacity: .35;
  transform: translateY(30px) scale(.97);
  transition: .6s cubic-bezier(.2,.8,.2,1);
}
.sp-step:nth-child(even) .sp-card {
  margin-left: auto;
}
.sp-card h3 {
  font-size: clamp(20px, 2.2vw, 25px);
  line-height: 1.25;
  margin: 0 0 4px;
  color: #fff;
}
.sp-card small {
  color: #7DEFFC;
  font-size: 14px;
}
.sp-card ul {
  padding-left: 18px;
  margin: 16px 0 0;
  color: #C3CEEA;
  list-style: disc;
}
.sp-card li {
  margin-bottom: 8px;
}
.sp-card li::marker {
  color: #00D0F4;
}
.sp-on .sp-card {
  opacity: 1;
  transform: none;
  background:
    linear-gradient(#101f4a, #0a1433) padding-box,
    linear-gradient(150deg, #7DEFFC, #004DEB 45%, #16254f) border-box;
  box-shadow:
    0 0 0 1px #00d0f480,
    0 0 38px #00d0f44d,
    0 30px 80px -20px #004deb99;
}
.sp-on .sp-num {
  background: linear-gradient(135deg, #004DEB, #00D0F4);
  border-color: #fff8;
  box-shadow: 0 0 0 8px #00d0f422, 0 0 40px #00d0f4;
  transform: scale(1.15);
}
@media (max-width: 820px) {
  .sp-num, .sp-step::before {
    left: 24px;
  }
  .sp-num {
    width: 44px;
    height: 44px;
    margin-left: -22px;
    font-size: 15px;
  }
  .sp-card, .sp-step:nth-child(even) .sp-card {
    width: auto;
    margin-left: 60px;
    padding: 22px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sp-card {
    transition: none;
    transform: none;
  }
}
`;export{l as default};