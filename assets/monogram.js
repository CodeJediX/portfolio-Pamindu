// The front and side samples use the same outlines as the static PK mark.
(() => {
  const button = document.querySelector('.pk-stage');
  if (!button) return;
  const canvas = button.querySelector('canvas');
  const context = canvas.getContext('2d');
  if (!context || !window.Path2D) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI} = Math;
  const clamp = (v, max=1) => Math.max(-max, Math.min(max, v));
  let seed = 4297;
  function random() {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const particles = [];
  const raster = document.createElement('canvas');
  raster.width = 400;
  raster.height = 240;
  const pen = raster.getContext('2d',{willReadFrequently:true});
  pen.scale(6,6);
  function point(x,y,z,group,edge) {
    // Overscan all four edges, even when the logo is far from screen centre.
    const targetX=random()*1.3-.15, targetY=random()*1.3-.15;
    particles.push({
      x:x-189, y:y-120, z, group, edge, tone:Math.floor(random()*4),
      r:(edge ? 1.64 : 1.94) + random()*.72,
      targetX, targetY, drift:random()-.5
    });
  }
  button.querySelectorAll('.pk-fallback path').forEach((path,group) => {
    pen.clearRect(0,0,68,40);
    pen.fill(new Path2D(path.getAttribute('d')), 'evenodd');
    const data=pen.getImageData(0,0,400,240).data;
    const inside=(x,y)=>data[4*(Math.round(y)*400+Math.round(x))+3]>120;
    // Offset alternate rows for even density on the planes.
    for(let row=0;row<78;row++) {
      for(let col=0;col<126;col++) {
        const x=col*3.15+(row%2)*1.57+(random()-.5)*.85;
        const y=row*3.15+(random()-.5)*.85;
        if (inside(x,y)) point(x,y,29,group,false);
      }
    }
    const length=path.getTotalLength()*6;
    for(let i=0;i<length;i+=2.45) {
      const p=path.getPointAtLength(i/6);
      for(let z=-29;z<29;z+=3.1) point(p.x*6,p.y*6,z,group,true);
    }
  });

  const tones = {
    light:['#11110f','#232320','#1a1918','#363532','#777670','#57544f','#97938d','#565550',
      '#f5410a','#ff5218','#ff6827','#ff4712','#9e2506','#cc3408','#b5350b','#762307'],
    dark:['#fffdfa','#f7f6ee','#dddcd7','#e9e7e0','#817d75','#958f89','#686661','#585855',
      '#ff7440','#ff5e27','#ff9260','#ff5519','#ae3714','#e24613','#bd4013','#963310']
  };
  let yaw=-.31, pitch=.24, aimX=0, aimY=0, turn=0, drag=null;
  let burst=-Infinity, frame=0, visible=true, stamp=0, hover=false, moved=false;
  let width=0, height=0, scale=1;
  // Only the burst needs a viewport surface. Keep it out of the clipped hero.
  const field=document.createElement('canvas');
  field.className='pk-burst';
  field.setAttribute('aria-hidden','true');
  const overlay=field.getContext('2d');
  let ratio=1;
  function resizeField(){
    ratio=Math.min(1.5,window.devicePixelRatio||1,Math.sqrt(4500000/(innerWidth*innerHeight)));
    field.width=Math.ceil(innerWidth*ratio);
    field.height=Math.ceil(innerHeight*ratio);
  }
  function endBurst(){
    burst=-Infinity;
    if(!field.isConnected) return;
    field.remove();
    field.width=field.height=0;
    window.removeEventListener('resize',resizeField);
  }
  function size(){
    const dpr=Math.min(2,window.devicePixelRatio||1);
    width=canvas.width=Math.round(canvas.clientWidth*dpr);
    height=canvas.height=Math.round(canvas.clientHeight*dpr);
    scale=width/485;
    request();
  }
  function request(){
    if(!frame && visible && !document.hidden) frame=requestAnimationFrame(draw);
  }
  function draw(now){
    frame=0;
    if(!visible || !scale) return;
    const dark=document.documentElement.dataset.theme==='dark';
    const palette=dark?tones.dark:tones.light;
    const blend=motion.matches?1:1-Math.exp(-Math.min(50,now-stamp)/86);
    stamp=now;
    const targetYaw=-.31+aimX*.48+turn, targetPitch=.24-aimY*.36;
    yaw+=(targetYaw-yaw)*blend;
    pitch+=(targetPitch-pitch)*blend;
    const progress=Math.max(0,Math.min(1,(now-burst)/1500));
    if(progress===1 || motion.matches) endBurst();
    const scattering=field.isConnected;
    const rect=canvas.getBoundingClientRect();
    const pxPerUnit=rect.width/485;
    // Keep the hover ripple local to the pointer, including on wide screens.
    const radius2=Math.min(19,21/pxPerUnit)**2;
    const ctx=scattering?overlay:context;
    const spread=scattering?sin(PI*progress**.74):0;
    const cy=cos(yaw),sy=sin(yaw),cx=cos(pitch),sx=sin(pitch);
    const roll=-.115+aimX*.045,cr=cos(roll),sr=sin(roll);
    context.clearRect(0,0,width,height);
    if(scattering){
      overlay.clearRect(0,0,field.width,field.height);
      overlay.setTransform(ratio,0,0,ratio,0,0);
      overlay.globalAlpha=1-.53*spread;
    } else context.setTransform(scale,0,0,scale,width/2,height/2);
    const startX=rect.left+rect.width/2, startY=rect.top+rect.height/2;
    const screenW=field.width/ratio, screenH=field.height/ratio;
    // Project the extruded shell. Side walls go underneath the front plane.
    for (let layer=1;layer>=0;layer--) {
      for(const p of particles) {
        if (+p.edge!==layer) continue;
        const x=p.x,y=p.y,z=cy<0?-p.z:p.z;
        const u=x*cy+z*sy,v=z*cy-x*sy;
        const depth=y*sx+v*cx,k=1080/(1080-depth);
        const b=y*cx-v*sx;
        let px=(u*cr-b*sr)*k,py=(u*sr+b*cr)*k;
        let bright=false;
        if(hover && !motion.matches && !drag && !scattering){
          const dx=px-aimX*242.5,dy=py-aimY*height/(2*scale);
          const dist=dx*dx+dy*dy;
          if(dist<radius2) {
            const force=(1-dist/radius2)**3;
            px+=dx*force*.72;py+=dy*force*.72;
            bright=force>.54;
          }
        }
        let r=p.r*k;
        if(scattering){
          // Arc away from the mark and return to its current position if scrolled.
          const t=spread*(1+p.drift*(1-spread));
          const ox=startX+px*pxPerUnit, oy=startY+py*pxPerUnit;
          const dx=p.targetX*screenW-ox, dy=p.targetY*screenH-oy;
          const curl=p.drift*sin(2*PI*progress)*spread*.48;
          px=ox+t*dx-curl*dy;
          py=oy+t*dy+curl*dx;
          r=r*pxPerUnit*(1-t)+(1.65+p.drift*1.5)*t;
        }
        ctx.fillStyle=bright?(p.group?'#ffa474':'#ff622b'):palette[p.group*8+layer*4+p.tone];
        ctx.fillRect(px-r/2,py-r/2,r,r);
      }
    }
    ctx.resetTransform();
    ctx.globalAlpha=1;
    button.classList.add('rendered');
    if(scattering || Math.abs(targetYaw-yaw)+Math.abs(targetPitch-pitch)>.001) request();
  }
  function reset(){
    drag=null;hover=false;aimX=aimY=turn=0;request();
  }
  button.addEventListener('pointerdown',e=>{
    if(e.button!==0) return;
    moved=false; drag={x:e.clientX,y:e.clientY,angle:turn};
    button.setPointerCapture(e.pointerId);
  });
  button.addEventListener('pointermove',e=>{
    const box=canvas.getBoundingClientRect();
    if(drag){
      const dx=e.clientX-drag.x;
      moved ||= Math.abs(dx)>5;
      turn=drag.angle+dx/box.width*PI*2;
      aimY=clamp((e.clientY-drag.y)/box.height*2);
    } else if(!motion.matches && e.pointerType==='mouse'){
      hover=true;
      aimX=clamp((e.clientX-box.left)*2/box.width-1);
      aimY=clamp((e.clientY-box.top)*2/box.height-1);
    }
    request();
  });
  button.addEventListener('pointerup',reset);
  button.addEventListener('pointercancel',reset);
  button.addEventListener('pointerleave',()=>{if(!drag) reset()});
  button.addEventListener('blur',reset);
  button.addEventListener('click',e=>{
    if(moved && e.detail) return;
    if(motion.matches) turn=turn?0:.8;
    else if(overlay && !field.isConnected){
      burst=performance.now();
      resizeField();
      document.body.append(field);
      window.addEventListener('resize',resizeField);
    }
    request();
  });
  button.addEventListener('keydown',e=>{
    if(e.key==='Escape'){endBurst();reset()}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      turn=clamp(turn+(e.key==='ArrowLeft'?-.22:.22),1);
      request();
    }
  });
  new MutationObserver(request).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  new ResizeObserver(size).observe(button);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request();else endBurst()}).observe(button);
  motion.addEventListener('change',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)endBurst();else request()});
  button.disabled=false;
  size();
})();
