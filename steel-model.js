(() => {
  const tau = Math.PI * 2;
  const segments = 48;
  const plate = [];
  const dumbbell = [];
  const point = (r,a,z) => [r * Math.cos(a),r * Math.sin(a),z];
  function ring(mesh, inner, outer, depth, offset, material){
    const layers = [[inner,-depth/2],[outer-.06,-depth/2],[outer,-depth/2+.055],[outer,depth/2-.055],[outer-.06,depth/2],[inner,depth/2]];
    layers.forEach(([r,z], layer) => {
      const [nextR,nextZ] = layers[(layer+1)%layers.length];
      for(let i=0;i<segments;i++){
        const a=i/segments*tau,b=(i+1)/segments*tau;
        const dr=nextR-r,dz=nextZ-z,length=Math.hypot(dr,dz);
        const mid=(a+b)/2;
        mesh.push({
          vertices:[point(r,a,z+offset),point(r,b,z+offset),point(nextR,b,nextZ+offset),point(nextR,a,nextZ+offset)],
          normal:[Math.cos(mid)*dz/length,Math.sin(mid)*dz/length,-dr/length],
          sheen:material+(layer===1||layer===3?24:0)
        });
      }
    });
  }
  ring(plate,.24,1,.26,0,40);
  ring(plate,.24,.43,.12,.17,60);
  ring(plate,.91,.982,.09,.16,70);
  ring(plate,.24,.84,.12,-.17,15);

  ring(dumbbell,0,.19,1.66,0,66);
  for(const z of [-.79,.79]){
    ring(dumbbell,0,.53,.30,z,48);
    ring(dumbbell,0,.38,.16,z*1.17,64);
    ring(dumbbell,0,.60,.19,z*.73,39);
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const loadedModels = new Map();
  const requestedModels = new Set();
  let glbRenderer;

  function prepareModel(canvas){
    const kind = canvas.dataset.steelModel === 'dumbbell' ? 'dumbbell' : 'plate';
    if (requestedModels.has(kind)) return;
    requestedModels.add(kind);
    import('./steel-glb.js?v=glb-1').then(module => {
      glbRenderer = module;
      return module.loadModel(kind);
    }).then(model => {
      loadedModels.set(kind,model);
      document.querySelectorAll('canvas[data-steel-model]').forEach(target => {
        if (!target.closest('[hidden]')) draw(target,.72,-.36);
      });
    }).catch(() => { /* Keep the procedural model when loading or WebGL fails. */ });
  }

  function draw(canvas, turn, tilt){
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(2,devicePixelRatio || 1);
    const width = Math.round(box.width*dpr), height = Math.round(box.height*dpr);
    if (!width || !height) return;
    if (canvas.width!==width || canvas.height!==height) {
      canvas.width=width;
      canvas.height=height;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const kind = canvas.dataset.steelModel === 'dumbbell' ? 'dumbbell' : 'plate';
    const model = loadedModels.get(kind);
    if (model) {
      try {
        if (glbRenderer.paintModel(canvas,model,turn,tilt,kind)) {
          canvas.dataset.modelSource = 'glb';
          return;
        }
      } catch {
        loadedModels.delete(kind);
      }
    }
    canvas.dataset.modelSource = 'procedural';
    ctx.clearRect(0,0,width,height);
    const isDumbbell = canvas.dataset.steelModel === 'dumbbell';
    if (isDumbbell) {
      turn += .59;
      tilt -= .22;
    }
    const mesh = isDumbbell ? dumbbell : plate;
    const c=Math.cos(turn),s=Math.sin(turn),q=Math.cos(tilt),t=Math.sin(tilt);
    const rotate=([x,y,z])=>[x*c+z*s, y*q-(-x*s+z*c)*t, y*t+(-x*s+z*c)*q];
    const scale=Math.min(width,height)*.43;
    const project=([x,y,z])=>{
      const perspective=5/(5-z);
      return [width*.5+x*scale*perspective,height*.5-y*scale*perspective];
    };
    const surfaces = mesh.flatMap(face=>{
      const [nx,ny,nz]=rotate(face.normal);
      if (nz<-.12) return [];
      const vertices=face.vertices.map(rotate);
      const light=Math.max(0, -.55*nx+.61*ny+.52*nz);
      const shine=Math.pow(Math.max(0,-.24*nx+.36*ny+.90*nz),10);
      return [{vertices,depth:vertices.reduce((sum,v)=>sum+v[2],0)/4,shade:Math.min(245,Math.round(face.sheen+light*126+shine*78))}];
    }).sort((a,b)=>a.depth-b.depth);
    surfaces.forEach(face=>{
      ctx.beginPath();
      face.vertices.forEach((v,i)=>{const [x,y]=project(v); if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});
      ctx.closePath();
      ctx.strokeStyle=ctx.fillStyle=`rgb(${face.shade} ${face.shade} ${face.shade})`;
      ctx.lineWidth=.85;
      ctx.fill();
      ctx.stroke();
    });
  }
  const visible = new Set();
  const layouts = new ResizeObserver(entries=>entries.forEach(({target})=>{
    if (target.isConnected) draw(target,.72,-.36);
  }));
  function mountModels(){
    const canvases = new Set(document.querySelectorAll('#app canvas[data-steel-model]'));
    for(const canvas of visible) if(!canvases.has(canvas)){
      layouts.unobserve(canvas);
      visible.delete(canvas);
    }
    for(const canvas of canvases) if(!visible.has(canvas)){
      visible.add(canvas);
      prepareModel(canvas);
      layouts.observe(canvas);
      canvas.addEventListener('planchange', event => {
        if (reduced.matches) return;
        canvas.getAnimations().forEach(animation => animation.cancel());
        canvas.animate([{rotate: event.detail * 8 + 'deg', scale:.94},{rotate:'0deg', scale:1}],
          {duration:420,easing:'cubic-bezier(.16,.76,.25,1)'});
      });
      if (reduced.matches || !canvas.closest('.screen-enter')) {
        draw(canvas,.72,-.36);
        continue;
      }
      const start=performance.now();
      const recap=canvas.closest('.session-recap');
      const duration=recap ? 820 : 580;
      function frame(now){
        if(!canvas.isConnected || canvas.closest('[hidden]'))return;
        const progress=Math.min(1,(now-start)/duration);
        const eased=1-Math.pow(1-progress,3);
        const settle = recap && progress>.72 ? Math.sin((progress-.72)/.28*Math.PI)*.055 : 0;
        draw(canvas,.72+(1-eased)*(recap?1.95:1.15)-settle,-.36+(1-eased)*.27);
        if(progress<1&&!reduced.matches)requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
  }
  new MutationObserver(mountModels).observe(document.querySelector('#app'),{childList:true});
  mountModels();

  const launch = document.querySelector('#app-launch');
  let first = false;
  try {
    first = !sessionStorage.getItem('gymtrack-launch-v1');
    sessionStorage.setItem('gymtrack-launch-v1','1');
  } catch { /* Continue without a launch replay preference. */ }
  if(first&&!reduced.matches){
    launch.hidden=false;
    const close=()=>{
      if(launch.classList.contains('launch-out')) return;
      launch.classList.add('launch-out');
      setTimeout(()=>{launch.hidden=true;},220);
    };
    launch.addEventListener('click',close,{once:true});
    document.addEventListener('keydown',close,{once:true});
    window.addEventListener('pageshow',()=>setTimeout(close,580),{once:true});
    setTimeout(close,900);
    const model=launch.querySelector('canvas');
    const start=performance.now();
    function spin(now){
      if(launch.hidden)return;
      const elapsed=Math.min(1,(now-start)/780);
      draw(model,.72+(1-elapsed)**3*1.38,-.36);
      if(elapsed<1&&!reduced.matches)requestAnimationFrame(spin);
    }
    requestAnimationFrame(spin);
  }
})();
