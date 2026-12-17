/* Codlexa 3D hero banner scripts (original banner-v3 code, wrapped for mount/unmount) */
window.CodlexaHero3D = function (root) {
  let alive = true;
  const disposers = [];

(function () {
  const container = root.querySelector('#canvas-container');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 14.5);

  const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true, powerPreference:'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.appendChild(renderer.domElement);
  var fb=root.querySelector('#logo-fallback'); if(fb) fb.remove();

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.rotateSpeed = 0.8;
  controls.enablePan = false;
  controls.enableZoom = false;          // don't hijack page scroll inside a banner
  controls.minPolarAngle = Math.PI * 0.22;
  controls.maxPolarAngle = Math.PI * 0.78;

  function createStudioEnvMap() {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#1e3a8a');
    grad.addColorStop(0.5, '#0f172a');
    grad.addColorStop(1.0, '#1e293b');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(30, 22, 170, 24);
    ctx.fillRect(290, 30, 180, 26);
    ctx.fillRect(140, 115, 220, 16);
    ctx.fillStyle = 'rgba(186,230,253,0.75)';
    ctx.fillRect(60, 200, 390, 20);
    const tex = new THREE.CanvasTexture(canvas);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    return tex;
  }
  scene.environment = createStudioEnvMap();

  scene.add(new THREE.AmbientLight(0xffffff, 0.85));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
  keyLight.position.set(6, 9, 10); scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.9);
  fillLight.position.set(-8, -4, 8); scene.add(fillLight);
  const backRimLight = new THREE.DirectionalLight(0xffffff, 1.35);
  backRimLight.position.set(-5, 6, -10); scene.add(backRimLight);
  const bottomRimLight = new THREE.DirectionalLight(0x7dd3fc, 0.75);
  bottomRimLight.position.set(5, -8, -8); scene.add(bottomRimLight);
  // Crimson rim to match the banner's red energy
  const redRim = new THREE.PointLight(0x00D0F4, 2.2, 40);
  redRim.position.set(0, -6, -6); scene.add(redRim);

  const logoGroup = new THREE.Group();
  scene.add(logoGroup);

  const royalBlueMaterial = new THREE.MeshPhysicalMaterial({
    color:0x014DEC, emissive:0x012a80, emissiveIntensity:0.3,
    metalness:0.35, roughness:0.22, clearcoat:0.8, clearcoatRoughness:0.14
  });
  const electricCyanMaterial = new THREE.MeshPhysicalMaterial({
    color:0x00D0F4, emissive:0x007a90, emissiveIntensity:0.45,
    metalness:0.25, roughness:0.20, clearcoat:0.85, clearcoatRoughness:0.12
  });

  const extrudeDepth = 1.15, bevelSize = 0.055, bevelThickness = 0.065;
  function buildExtrudedPart(shape, material) {
    const geo = new THREE.ExtrudeGeometry(shape, {
      steps:1, depth:extrudeDepth, bevelEnabled:true,
      bevelThickness, bevelSize, bevelSegments:4
    });
    geo.translate(-6.5, -6.5, -extrudeDepth / 2);
    return new THREE.Mesh(geo, material);
  }

  const W = 1.65, G = 0.85, S = 13.0;

  const outerL = new THREE.Shape();
  outerL.moveTo(0, S); outerL.lineTo(W, S); outerL.lineTo(W, W);
  outerL.lineTo(S - W, W); outerL.lineTo(S - W, 4.35); outerL.lineTo(S, 4.35);
  outerL.lineTo(S, 0); outerL.lineTo(0, 0); outerL.closePath();
  logoGroup.add(buildExtrudedPart(outerL, royalBlueMaterial));

  const x2 = W + G, x2In = x2 + W, y2Bot = W + G, y2BotIn = y2Bot + W;
  const y2TopIn = S - W, x2RightIn = S - W;
  const midBlueC = new THREE.Shape();
  midBlueC.moveTo(x2, S); midBlueC.lineTo(S, S); midBlueC.lineTo(S, 8.65);
  midBlueC.lineTo(x2RightIn, 8.65); midBlueC.lineTo(x2RightIn, y2TopIn);
  midBlueC.lineTo(x2In, y2TopIn); midBlueC.lineTo(x2In, y2BotIn);
  midBlueC.lineTo(10.5, y2BotIn); midBlueC.lineTo(10.5, y2Bot);
  midBlueC.lineTo(x2, y2Bot); midBlueC.closePath();
  logoGroup.add(buildExtrudedPart(midBlueC, royalBlueMaterial));

  const x3 = x2In + G, x3In = x3 + W, y3Bot = 4.35, y3BotIn = y3Bot + W;
  const y3Top = y2TopIn - G, y3TopIn = y3Top - W;
  const innerCyanC = new THREE.Shape();
  innerCyanC.moveTo(x3, y3Top); innerCyanC.lineTo(10.5, y3Top);
  innerCyanC.lineTo(10.5, 9.65); innerCyanC.lineTo(x2RightIn, 9.65);
  innerCyanC.lineTo(x2RightIn, 8.65); innerCyanC.lineTo(9.35, 8.65);
  innerCyanC.lineTo(9.35, y3TopIn); innerCyanC.lineTo(x3In, y3TopIn);
  innerCyanC.lineTo(x3In, y3BotIn); innerCyanC.lineTo(9.35, y3BotIn);
  innerCyanC.lineTo(9.35, 6.45); innerCyanC.lineTo(10.5, 6.45);
  innerCyanC.lineTo(10.5, y3Bot); innerCyanC.lineTo(x3, y3Bot);
  innerCyanC.closePath();
  logoGroup.add(buildExtrudedPart(innerCyanC, electricCyanMaterial));

  logoGroup.scale.setScalar(0.48);
  // Isometric hero angle like the reference image
  logoGroup.rotation.set(-0.32, -0.42, -0.42);

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  const roLogo = new ResizeObserver(resize); roLogo.observe(container);
  disposers.push(() => { roLogo.disconnect(); controls.dispose(); renderer.dispose(); renderer.domElement.remove(); });
  resize();

  // Gentle sway (readable in a banner) — pause while dragging.
  // For full 360° spin like the original, replace sway with:
  //   logoGroup.rotation.y += delta * 0.95;
  const parts = logoGroup.children.slice();
  const from = [[-8,6,5,-1.3],[8,-6,-6,1.1],[0,1.5,13,2.6]];   // x,y,z,rotZ start offsets
  const layer = [-1, 0, 1];                                     // exploded-view depth
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const backOut = k => { const c = 1.6; return 1 + (c+1)*Math.pow(k-1,3) + c*Math.pow(k-1,2); };
  let intro = still ? 1 : 0, explode = 0, explodeT = 0, spin = 0, spinT = 0, mx = 0, my = 0, smx = 0, smy = 0;
  const pulse = () => window.dispatchEvent(new Event('logo:pulse'));
  container.addEventListener('pointerenter', () => explodeT = 1);
  container.addEventListener('pointerleave', () => explodeT = 0);
  let down = null;
  container.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
  container.addEventListener('pointerup', e => {
    if (down && Math.hypot(e.clientX-down[0], e.clientY-down[1]) < 5) { spinT += Math.PI*2; pulse(); }
    down = null;
  });
  const onWinMove = e => {
    const b = container.closest('.banner'); if (!b) return;
    const r = b.getBoundingClientRect();
    mx = (e.clientX - r.left)/r.width - .5; my = (e.clientY - r.top)/r.height - .5;
  };
  window.addEventListener('pointermove', onWinMove);
  disposers.push(() => window.removeEventListener('pointermove', onWinMove));
  let dragging = false, t = 0;
  controls.addEventListener('start', () => dragging = true);
  controls.addEventListener('end',   () => dragging = false);
  const clock = new THREE.Clock();
  (function animate() {
    if (!alive) return;
    requestAnimationFrame(animate);
    const delta = clock.getDelta();
    if (intro < 1) { intro = Math.min(1, intro + delta/2); if (intro === 1) pulse(); }
    explode += (explodeT - explode) * 0.07;
    spin += (spinT - spin) * 0.05;
    smx += (mx - smx) * 0.05; smy += (my - smy) * 0.05;
    parts.forEach((m, i) => {
      const k = Math.min(1, Math.max(0, (intro*2 - i*0.3) / 1.4)), e = 1 - (k < 1 ? backOut(k) : 1), f = from[i];
      m.position.set(f[0]*e, f[1]*e, f[2]*e + layer[i]*explode*1.4);
      m.rotation.z = f[3]*e;
    });
    if (!dragging) {
      t += delta;
      logoGroup.rotation.y = -0.42 + Math.sin(t * 0.5) * 0.16 + smx*0.5 + spin;
      logoGroup.rotation.x = -0.32 + Math.sin(t * 0.40) * 0.05 + smy*0.35;
      logoGroup.position.y = Math.sin(t * 0.9) * 0.14;
    }
    controls.update();
    renderer.render(scene, camera);
  })();
})();

(function(){
  const c=root.querySelector('#fx'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,DPR=1,t=0;
  function rs(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);DPR=d;W=c.width=r.width*d;H=c.height=r.height*d;}
  const roFx=new ResizeObserver(rs);roFx.observe(c);disposers.push(()=>roFx.disconnect());rs();
  const waves=[];let surge=0;const onPulse=()=>{waves.push({v:0});surge=1;};addEventListener('logo:pulse',onPulse);disposers.push(()=>removeEventListener('logo:pulse',onPulse));
  const rings=[[.15,.35,.006],[.19,-.25,-.004],[.235,.5,.003],[.28,.15,-.0025],[.33,.4,.0018],[.39,-.1,-.0012]];
  const P=[];for(let i=0;i<320;i++)P.push({r:.08+Math.random()**.7*.5,a:Math.random()*6.283,s:(.001+Math.random()*.004)*(Math.random()<.5?-1:1),z:.4+Math.random()*1.8,o:.2+Math.random()*.8});
  (function f(){
    if(!alive)return;t++;x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
    const isMob=(W/DPR)<=900;
    const cx=isMob?W*.5:W*.55,cy=isMob?H*.64:(H*.51+36*DPR),u=isMob?W:Math.min(W,Math.max(400,(H-80*DPR)*2.04),1800*DPR);
    rings.forEach(([r,tilt,sp],i)=>{
      x.save();x.translate(cx,cy);x.rotate(-.35);x.scale(1,.55);
      x.strokeStyle='rgba(0,208,244,.16)';x.lineWidth=1.2;x.beginPath();x.arc(0,0,r*u,0,6.283);x.stroke();
      const a=tilt*10+t*sp*(still?0:1);
      for(let k=0;k<3;k++){x.strokeStyle=`rgba(${k*60},${208-k*40},${244},${.55-k*.15})`;x.lineWidth=(3-k)*W/1400;
        x.beginPath();x.arc(0,0,r*u,a,a+1.4-k*.3);x.stroke();}
      x.restore();
    });
    for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.v+=.014;if(w.v>=1){waves.splice(i,1);continue;}
      x.save();x.translate(cx,cy);x.rotate(-.35);x.scale(1,.55);
      x.strokeStyle=`rgba(0,208,244,${(1-w.v)*.9})`;x.lineWidth=(1-w.v)*W/220;
      x.beginPath();x.arc(0,0,(.06+w.v*.6)*u,0,6.283);x.stroke();x.restore();}
    surge*=.96;
    const sa=Math.sin(-.35),ca=Math.cos(-.35);
    P.forEach(p=>{if(!still)p.a+=p.s*(1+surge*7);
      const ex=Math.cos(p.a)*p.r*u,ey=Math.sin(p.a)*p.r*u*.55;
      const px=cx+ex*ca-ey*sa,py=cy+ex*sa+ey*ca,tw=.6+.4*Math.sin(t*.05+p.o*9);
      x.fillStyle=`rgba(${p.o*40},${120+p.o*88},244,${Math.min(1,p.o*tw*(1+surge*2))})`;x.beginPath();x.arc(px,py,p.z*(1+surge)*W/1600,0,6.283);x.fill();});
    if(!still)requestAnimationFrame(f);
  })();
})();

(function(){
  const banner=root.querySelector('.banner');
  const layers=[['.copy',6],['.p-doctor',14],['.p-camview',18],['.p-analytics',22],['.p-code',12],['.p-mobile',16]]
    .map(([s,d])=>[root.querySelector(s),d]).filter(([e])=>e);
  const logo=root.querySelector('.logo-wrap');
  let tx=0,ty=0,cx=0,cy=0;
  banner.addEventListener('pointermove',e=>{
    const r=banner.getBoundingClientRect();
    tx=(e.clientX-r.left)/r.width-.5; ty=(e.clientY-r.top)/r.height-.5;
  });
  banner.addEventListener('pointerleave',()=>{tx=0;ty=0;});
  (function loop(){
    if(!alive)return;
    cx+=(tx-cx)*.06; cy+=(ty-cy)*.06;
    layers.forEach(([el,d])=>{ el.style.marginLeft=`${-cx*d}px`; el.style.marginTop=`${-cy*d}px`; });
    if(logo){logo.style.marginLeft=`${cx*18}px`;logo.style.marginTop=`${cy*12}px`;}
    requestAnimationFrame(loop);
  })();
})();

  return function dispose() {
    alive = false;
    disposers.forEach(function (f) { try { f(); } catch (e) {} });
  };
};
