(() => {
  'use strict';
  const canvas = document.querySelector('#view');
  const ctx = canvas.getContext('2d', { alpha: false });
  const $ = (s) => document.querySelector(s);
  const ui = { title: $('#title-screen'), pause: $('#pause-screen'), end: $('#end-screen'), hud: $('#hud'), objective: $('#objective'), cam: $('#cam-state'), camStatus: $('.cam-status'), battery: $('#battery-fill'), batteryLabel: $('#battery-label'), prompt: $('#prompt'), toast: $('#toast'), crosshair: $('#crosshair'), hint: $('#hint'), location: $('#location'), controls: $('#controls-hint'), mobile: $('#mobile-controls') };
  const W = 27, H = 19;
  let map, player, entities, monster, gameState = 'title', last = 0, time = 0, toastTimer = 0, cameraOn = false, battery = 100, keys = {}, isRunning = false, isCrouching = false, hidden = false, jumpTime = 0, bob = 0, walkDistance = 0, mouseDown = false, touchMove = { x: 0, y: 0 }, lookTouch = null;
  let renderW = 720, renderH = 405, zBuffer = new Float32Array(renderW);
  const fov = Math.PI / 3.1;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const setTile = (x, y, tile = '.') => { if (x >= 0 && y >= 0 && x < W && y < H) map[y][x] = tile; };
  function carve(x1, y1, x2, y2) { for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) setTile(x, y); }
  function buildMap() {
    map = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => (x === 0 || y === 0 || x === W - 1 || y === H - 1) ? '#' : '#'));
    carve(1,1,6,6); carve(6,3,10,4); carve(10,1,16,8); carve(16,5,19,6); carve(19,3,25,9);
    carve(12,8,13,11); carve(5,11,19,16); carve(19,13,21,14); carve(21,10,25,16);
    // Broken partitions make sightlines and routes feel like a real ward.
    for (let y=1;y<=3;y++) setTile(4,y,'#'); setTile(4,4,'.');
    for (let y=2;y<=7;y++) setTile(13,y,'#'); setTile(13,4,'.');
    for (let y=3;y<=7;y++) setTile(22,y,'#'); setTile(22,6,'.');
    for (let y=11;y<=14;y++) setTile(9,y,'#'); setTile(9,13,'.');
    for (let y=12;y<=15;y++) setTile(15,y,'#'); setTile(15,14,'.');
    for (let y=10;y<=13;y++) setTile(23,y,'#'); setTile(23,12,'.');
    // A toppled gurney and two collapsed floor spans: time your vault.
    setTile(7,3,'~'); setTile(12,9,'~'); setTile(20,13,'~');
    setTile(6,13,'v'); setTile(17,14,'v');
    return map;
  }
  function resetGame() {
    buildMap();
    player = { x: 2.4, y: 3.5, angle: 0.02, health: 1 };
    entities = [
      { type:'fuse', x:14.5, y:6.5, got:false, label:'FUSE CELL — WEST WARD' },
      { type:'fuse', x:7.5, y:14.5, got:false, label:'FUSE CELL — RECORDS' },
      { type:'fuse', x:24.4, y:15.1, got:false, label:'FUSE CELL — EAST WING' },
      { type:'locker', x:5.35, y:5.45, used:false },
      { type:'locker', x:17.65, y:12.25, used:false },
      { type:'locker', x:22.25, y:14.6, used:false },
      { type:'exit', x:24.6, y:11.2 }
    ];
    monster = { x:20.55, y:5.35, angle:Math.PI, active:false, state:'search', patrol:0, alert:0 };
    gameState='playing'; cameraOn=false; battery=100; hidden=false; jumpTime=0; bob=0; walkDistance=0; keys={};
    ui.title.classList.add('hidden'); ui.pause.classList.add('hidden'); ui.end.classList.add('hidden'); ui.hud.classList.remove('hidden'); ui.crosshair.classList.remove('hidden'); ui.location.classList.remove('hidden'); ui.controls.classList.remove('hidden'); ui.mobile.classList.toggle('hidden', !isTouch());
    ui.objective.textContent='FIND THE FUSE CELLS  ·  0/3'; ui.cam.textContent='OFF'; ui.camStatus.classList.remove('on'); updateBattery(); toast('THE ELEVATOR NEEDS THREE FUSE CELLS');
    last=performance.now(); requestPointer();
  }
  function isTouch(){ return matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0; }
  function requestPointer(){ if(!isTouch() && document.pointerLockElement!==canvas) canvas.requestPointerLock?.().catch?.(()=>{}); }
  function setEnd(won) {
    gameState='end'; document.exitPointerLock?.(); ui.end.classList.remove('hidden');
    $('#end-eyebrow').textContent=won?'CASE FILE CLOSED':'INCIDENT REPORT // 02:19 AM';
    $('#end-title').textContent=won?'YOU ESCAPED':'IT FOUND YOU';
    $('#end-copy').textContent=won?'You make it beyond the gate. Behind you, the ward lights come back on.':'A camera keeps recording long after you stop moving.';
    $('#restart-button').textContent=won?'RETURN TO THE NIGHT SHIFT':'TRY AGAIN';
  }
  function toast(text, duration=2.5) { ui.toast.textContent=text; ui.toast.classList.remove('hidden'); toastTimer=duration; }
  function updateBattery(){ ui.battery.style.width=`${battery}%`; ui.battery.classList.toggle('low',battery<25); ui.batteryLabel.textContent=`${Math.ceil(battery)}%`; }
  function wallAt(x,y){ const tx=Math.floor(x), ty=Math.floor(y); const c=(map[ty]||[])[tx]; return !c || c==='#' || (c==='v' && jumpTime<=0); }
  function movePlayer(dx,dy){
    const r=.2; const nx=player.x+dx, ny=player.y+dy;
    if(!wallAt(nx+r*Math.sign(dx),player.y) && !wallAt(nx-r*Math.sign(dx),player.y)) player.x=nx;
    if(!wallAt(player.x,ny+r*Math.sign(dy)) && !wallAt(player.x,ny-r*Math.sign(dy))) player.y=ny;
    if(map[Math.floor(player.y)]?.[Math.floor(player.x)]==='~' && jumpTime<=0){ setEnd(false); return; }
    if(map[Math.floor(player.y)]?.[Math.floor(player.x)]==='~' && jumpTime>0) { /* airborne over the collapsed span */ }
  }
  function nearestUse(){
    let best=null, bd=1.5;
    for(const e of entities){ if(e.got) continue; const d=dist(player,e); if(d<bd){bd=d;best=e;} }
    return best?{entity:best,d:bd}:null;
  }
  function interact(){
    if(gameState!=='playing')return;
    if(hidden){hidden=false;toast('YOU SLIP OUT OF THE LOCKER');return;}
    const near=nearestUse();
    if(near && near.entity.type==='fuse'){
      near.entity.got=true; const count=entities.filter(e=>e.type==='fuse'&&e.got).length;
      ui.objective.textContent=count===3?'REACH THE ELEVATOR':'FIND THE FUSE CELLS  ·  '+count+'/3'; toast(count===3?'POWER RESTORED. GET TO THE ELEVATOR.':near.entity.label+' RECOVERED'); return;
    }
    if(near && near.entity.type==='locker'){hidden=true;toast('HOLD STILL. HOLD YOUR BREATH.',2);return;}
    const exit=entities.find(e=>e.type==='exit');
    if(dist(player,exit)<1.55){ if(entities.filter(e=>e.type==='fuse'&&e.got).length===3)setEnd(true); else toast('THE ELEVATOR IS DEAD. FIND ALL THREE FUSE CELLS.'); }
  }
  function toggleCamera(){ if(gameState!=='playing'||hidden)return; if(battery<=0){toast('CAMERA BATTERY DEPLETED');return;} cameraOn=!cameraOn; ui.cam.textContent=cameraOn?'NIGHT VISION':'OFF'; ui.camStatus.classList.toggle('on',cameraOn); toast(cameraOn?'NIGHT VISION // ACTIVE':'CAMERA // STANDBY',1.2); }
  function keyDown(e){
    if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
    if(e.code==='Escape'&&gameState==='playing'){ gameState='paused'; ui.pause.classList.remove('hidden'); document.exitPointerLock?.(); return; }
    if(e.code==='Escape'&&gameState==='paused'){resume();return;}
    if(gameState!=='playing')return;
    keys[e.code]=true;
    if(e.repeat)return;
    if(e.code==='KeyF')toggleCamera();
    if(e.code==='KeyE')interact();
    if(e.code==='Space'&&jumpTime<=0&&!hidden){jumpTime=.62;}
  }
  function keyUp(e){keys[e.code]=false;}
  function resume(){gameState='playing';ui.pause.classList.add('hidden');last=performance.now();requestPointer();}
  window.addEventListener('keydown',keyDown); window.addEventListener('keyup',keyUp);
  $('#start-button').addEventListener('click',resetGame); $('#resume-button').addEventListener('click',resume); $('#restart-button').addEventListener('click',resetGame);
  canvas.addEventListener('click',()=>{if(gameState==='playing')requestPointer();});
  document.addEventListener('mousemove',e=>{ if(gameState==='playing'&&!hidden){ if(document.pointerLockElement===canvas)player.angle+=e.movementX*.0022; else if(mouseDown)player.angle+=e.movementX*.004; }});
  canvas.addEventListener('mousedown',()=>mouseDown=true); window.addEventListener('mouseup',()=>mouseDown=false);
  window.addEventListener('blur',()=>{keys={};});
  document.querySelectorAll('.mobile-actions button').forEach(btn=>{const action=btn.dataset.action;btn.addEventListener('pointerdown',e=>{e.preventDefault();if(action==='run')isRunning=true;else if(action==='jump')jumpTime=.62;else if(action==='camera')toggleCamera();else interact();});btn.addEventListener('pointerup',()=>{if(action==='run')isRunning=false;});btn.addEventListener('pointercancel',()=>isRunning=false);});
  const joy=$('#joystick'), knob=$('.joy-knob');
  joy.addEventListener('pointerdown',e=>{joy.setPointerCapture(e.pointerId);joy._id=e.pointerId;updateJoy(e);}); joy.addEventListener('pointermove',e=>{if(e.pointerId===joy._id)updateJoy(e);});
  joy.addEventListener('pointerup',e=>{if(e.pointerId===joy._id){touchMove={x:0,y:0};knob.style.transform='translate(0,0)';}});
  function updateJoy(e){const r=joy.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),m=Math.min(34,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);touchMove={x:Math.cos(a)*m/34,y:Math.sin(a)*m/34};knob.style.transform=`translate(${touchMove.x*34}px,${touchMove.y*34}px)`;}
  const lookPad=$('#look-pad'); lookPad.addEventListener('pointerdown',e=>{lookTouch={id:e.pointerId,x:e.clientX,y:e.clientY};lookPad.setPointerCapture(e.pointerId);}); lookPad.addEventListener('pointermove',e=>{if(lookTouch?.id===e.pointerId){player.angle+=(e.clientX-lookTouch.x)*.006;lookTouch.x=e.clientX;lookTouch.y=e.clientY;}});lookPad.addEventListener('pointerup',()=>lookTouch=null);
  window.addEventListener('resize',resize); function resize(){const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.floor(innerWidth*dpr);canvas.height=Math.floor(innerHeight*dpr);renderW=Math.min(850,Math.floor(canvas.width/1.5));renderH=Math.floor(renderW*canvas.height/canvas.width);zBuffer=new Float32Array(renderW);} resize();

  function canEnemyStep(x,y){const c=map[Math.floor(y)]?.[Math.floor(x)];return c!==undefined&&c!== '#'&&c!=='~'&&c!=='v';}
  function pathTo(sx,sy,tx,ty){
    const start=[Math.floor(sx),Math.floor(sy)],goal=[Math.floor(tx),Math.floor(ty)],q=[start],seen=new Map([[`${start[0]},${start[1]}`,null]]);let found=false;
    for(let i=0;i<q.length&&i<700;i++){const [x,y]=q[i];if(x===goal[0]&&y===goal[1]){found=true;break;}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=`${nx},${ny}`;if(!seen.has(k)&&canEnemyStep(nx+.5,ny+.5)){seen.set(k,`${x},${y}`);q.push([nx,ny]);}}}
    if(!found)return[];let key=`${goal[0]},${goal[1]}`,out=[];while(key!==`${start[0]},${start[1]}`){const [x,y]=key.split(',').map(Number);out.unshift({x:x+.5,y:y+.5});key=seen.get(key);if(!key)return[];}return out;
  }
  let path=[],pathTick=0;
  function update(dt){
    time+=dt;if(toastTimer>0&&(toastTimer-=dt)<=0)ui.toast.classList.add('hidden');
    if(gameState!=='playing')return;
    if(cameraOn){battery=Math.max(0,battery-dt*3.4);if(battery===0){cameraOn=false;ui.cam.textContent='OFF';ui.camStatus.classList.remove('on');toast('CAMERA BATTERY DEPLETED');}}
    else battery=Math.min(100,battery+dt*.22);updateBattery();
    if(hidden){ui.hint.textContent='HIDDEN // E TO LEAVE';ui.hint.classList.remove('hidden');}
    else ui.hint.classList.add('hidden');
    const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touchMove.y;
    const s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+touchMove.x;
    const moving=Math.abs(f)+Math.abs(s)>.08;
    isCrouching=!!(keys.ControlLeft||keys.ControlRight);isRunning=!!(keys.ShiftLeft||keys.ShiftRight)||isRunning&&isTouch();
    if(!hidden&&moving){const mag=Math.hypot(f,s)||1, speed=isCrouching?1.05:(isRunning?3.25:2.05);const forward=f/mag*speed*dt,side=s/mag*speed*dt;const dx=Math.cos(player.angle)*forward-Math.sin(player.angle)*side,dy=Math.sin(player.angle)*forward+Math.cos(player.angle)*side;movePlayer(dx,dy);walkDistance+=Math.hypot(dx,dy);bob=Math.sin(walkDistance*(isRunning?10:7))*(isCrouching?1.5:3.2);}
    else bob*=.82;
    if(jumpTime>0)jumpTime=Math.max(0,jumpTime-dt);
    const tx=player.x,ty=player.y,d=dist(player,monster);const runningNoise=moving&&isRunning&&!isCrouching;
    if(!hidden&&((d<(isCrouching?4.7:8.5))||(runningNoise&&d<12))){monster.active=true;monster.alert=Math.max(monster.alert,4);}
    if(monster.alert>0)monster.alert-=dt;
    if(monster.active&&monster.alert<=0&&d>13)monster.active=false;
    if(monster.active&&!hidden){pathTick-=dt;if(pathTick<=0){path=pathTo(monster.x,monster.y,tx,ty);pathTick=.4;}}
    if(monster.active&&path.length){const target=path[0],md=dist(monster,target);if(md<.18)path.shift();else{const step=Math.min(md,1.15*dt),dx=(target.x-monster.x)/md*step,dy=(target.y-monster.y)/md*step;const mx=monster.x+dx,my=monster.y+dy;if(canEnemyStep(mx,my)){monster.x=mx;monster.y=my;monster.angle=Math.atan2(dy,dx);}else pathTick=0;}}
    if(!hidden&&dist(player,monster)<.55)setEnd(false);
    const near=nearestUse();let prompt='';
    if(hidden)prompt='<b>E</b> LEAVE HIDING PLACE';
    else if(near?.entity.type==='fuse')prompt='<b>E</b> PICK UP FUSE CELL';
    else if(near?.entity.type==='locker')prompt='<b>E</b> HIDE';
    else{const exit=entities.find(e=>e.type==='exit');if(dist(player,exit)<1.55)prompt='<b>E</b> USE ELEVATOR';}
    if(prompt){ui.prompt.innerHTML=prompt;ui.prompt.classList.remove('hidden');}else ui.prompt.classList.add('hidden');
    if(player.x>16&&player.y<10)ui.location.innerHTML='EAST WING <span>—</span> 02:17 AM';else if(player.y>10)ui.location.innerHTML='RECORDS WING <span>—</span> 02:17 AM';else ui.location.innerHTML='WEST WING <span>—</span> 02:17 AM';
  }

  function castRay(angle){
    const dx=Math.cos(angle),dy=Math.sin(angle);let mx=Math.floor(player.x),my=Math.floor(player.y);
    const deltaX=Math.abs(1/(dx||1e-9)),deltaY=Math.abs(1/(dy||1e-9));const stepX=dx<0?-1:1,stepY=dy<0?-1:1;
    let sideX=dx<0?(player.x-mx)*deltaX:(mx+1-player.x)*deltaX,sideY=dy<0?(player.y-my)*deltaY:(my+1-player.y)*deltaY,side=0,hit=false,steps=0;
    while(!hit&&steps++<64){if(sideX<sideY){sideX+=deltaX;mx+=stepX;side=0;}else{sideY+=deltaY;my+=stepY;side=1;}if(mx<0||my<0||mx>=W||my>=H){hit=true;break;}if(map[my][mx]==='#'||map[my][mx]==='v')hit=true;}
    let distance=side===0?sideX-deltaX:sideY-deltaY;distance=Math.max(.08,distance);let tex=side===0?player.y+distance*dy:player.x+distance*dx;tex-=Math.floor(tex);
    return {distance,side,tex,mx,my,angle};
  }
  const wallColors=['#52534b','#4a4b45','#5c5b51','#454943','#57544d'];
  function shadeColor(hex,factor){const n=parseInt(hex.slice(1),16),r=clamp(((n>>16)&255)*factor,0,255)|0,g=clamp(((n>>8)&255)*factor,0,255)|0,b=clamp((n&255)*factor,0,255)|0;return `rgb(${r},${g},${b})`;}
  function render(){
    const w=renderW,h=renderH;if(!w||!h)return;
    const horizon=h*.48+bob-(jumpTime>0?Math.sin((.62-jumpTime)/.62*Math.PI)*h*.09:0);let grad=ctx.createLinearGradient(0,0,0,horizon);grad.addColorStop(0,cameraOn?'#101b16':'#171a18');grad.addColorStop(1,cameraOn?'#334438':'#292b27');ctx.fillStyle=grad;ctx.fillRect(0,0,w,horizon);
    grad=ctx.createLinearGradient(0,horizon,0,h);grad.addColorStop(0,cameraOn?'#343b32':'#38372f');grad.addColorStop(.24,cameraOn?'#202820':'#242520');grad.addColorStop(1,'#080a09');ctx.fillStyle=grad;ctx.fillRect(0,horizon,w,h-horizon);
    // Long tile seams give the floor depth without flattening the darkness.
    ctx.save();ctx.globalAlpha=.13;ctx.strokeStyle=cameraOn?'#9ca887':'#a19a82';ctx.lineWidth=1;
    for(let row=1;row<10;row++){const y=horizon+(h-horizon)*row*row/100;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
    for(let col=-8;col<=8;col++){ctx.beginPath();ctx.moveTo(w/2+col*4,horizon);ctx.lineTo(w/2+col*48,h);ctx.stroke();}ctx.restore();
    const step=2;
    for(let x=0;x<w;x+=step){const cam=(2*x/w)-1,angle=player.angle+Math.atan(cam*Math.tan(fov/2)),hit=castRay(angle),corrected=hit.distance*Math.cos(angle-player.angle);zBuffer[x]=corrected;zBuffer[Math.min(w-1,x+1)]=corrected;
      const wallH=Math.min(h*2,h/(corrected*.82)),top=horizon-wallH/2,bottom=horizon+wallH/2;
      let light=(cameraOn?1.12:.9)/(1+corrected*.26);if(hit.side===1)light*=.78;
      const cone=Math.max(0,1-Math.abs(cam)*1.5);light*=cameraOn?.95:(.3+cone*.85);light*=.83+Math.sin(hit.tex*62+hit.my*9+hit.mx*4)*.08;
      const base=wallColors[(hit.mx*3+hit.my*7)%wallColors.length];ctx.fillStyle=shadeColor(cameraOn?'#536955':base,light);ctx.fillRect(x,top,step+1,wallH);
      // Stained plaster striations and chipped vertical edges.
      const stripe=(Math.floor(hit.tex*12)%12===0);if(stripe){ctx.fillStyle=`rgba(13,15,13,${Math.min(.6,.2+corrected*.025)})`;ctx.fillRect(x,top,1,wallH);}
      if(Math.floor(hit.tex*29)%17===2){ctx.fillStyle=cameraOn?'rgba(147,170,126,.23)':'rgba(190,174,137,.16)';ctx.fillRect(x,top+wallH*.56,step+1,Math.max(1,wallH*.09));}
      if(hit.tex<.035||hit.tex>.965){ctx.fillStyle='rgba(0,0,0,.32)';ctx.fillRect(x,top,step+1,wallH);}
      ctx.fillStyle='rgba(4,5,5,.3)';ctx.fillRect(x,top,step+1,Math.max(1,wallH*.04));ctx.fillRect(x,bottom-wallH*.035,step+1,wallH*.035);
    }
    drawSprites(w,h,horizon);
    // Camera tubes / optical grime.
    if(cameraOn){ctx.fillStyle='rgba(91,143,91,.12)';ctx.fillRect(0,0,w,h);ctx.fillStyle='rgba(140,193,129,.08)';for(let y=0;y<h;y+=4)ctx.fillRect(0,y,w,1);ctx.strokeStyle='rgba(130,180,120,.2)';ctx.strokeRect(7,7,w-14,h-14);ctx.fillStyle='rgba(169,207,149,.7)';ctx.font=`${Math.max(7,h*.025)}px monospace`;ctx.fillText('REC ●  IR  /  2.1M',14,22);}
    if(hidden){ctx.fillStyle='rgba(3,5,4,.72)';ctx.fillRect(0,0,w,h);ctx.fillStyle='rgba(135,130,110,.16)';for(let x=0;x<w;x+=22)ctx.fillRect(x,0,4,h);ctx.fillStyle='rgba(205,196,166,.75)';ctx.font=`${Math.max(8,h*.025)}px monospace`;ctx.textAlign='center';ctx.fillText('KEEP QUIET',w/2,h*.75);ctx.textAlign='left';}
    if(monster.active&&!hidden&&dist(player,monster)<7){const danger=clamp((7-dist(player,monster))/7,0,1);ctx.fillStyle=`rgba(130,20,13,${danger*.12})`;ctx.fillRect(0,0,w,h);}
  }
  function drawSprites(w,h,horizon){
    const all=[...entities.filter(e=>!e.got),monster].map(e=>({...e,distance:dist(player,e),angle:Math.atan2(e.y-player.y,e.x-player.x)})).sort((a,b)=>b.distance-a.distance);
    for(const e of all){if(e.distance<.25)continue;let rel=e.angle-player.angle;while(rel>Math.PI)rel-=Math.PI*2;while(rel< -Math.PI)rel+=Math.PI*2;if(Math.abs(rel)>fov*.72)continue;
      const sx=(.5+Math.tan(rel)/Math.tan(fov/2)*.5)*w,zi=Math.round(clamp(sx,0,w-1));if(e.distance>zBuffer[zi]+.35)continue;
      const unit=h/(e.distance*.82),floorY=horizon+unit*.47;ctx.save();ctx.translate(sx,0);
      if(e.type==='fuse'){
        const size=unit*.4,yy=floorY-size*.32;ctx.globalAlpha=.32;ctx.fillStyle='#d5bc72';ctx.beginPath();ctx.ellipse(0,floorY,size*.9,size*.22,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
        ctx.shadowColor=cameraOn?'#b9e090':'#b38d4c';ctx.shadowBlur=cameraOn?unit*.17:unit*.07;ctx.fillStyle='#a89a73';ctx.fillRect(-size*.34,yy-size*.35,size*.68,size*.68);ctx.shadowBlur=0;ctx.fillStyle='#d8cfaa';ctx.fillRect(-size*.25,yy-size*.24,size*.5,size*.45);ctx.fillStyle='#73664e';ctx.fillRect(-size*.18,yy-size*.15,size*.36,size*.12);ctx.fillStyle='#bf4836';ctx.fillRect(-size*.1,yy+size*.02,size*.2,size*.18);
        ctx.fillStyle='rgba(232,222,184,.8)';ctx.fillRect(-size*.39,yy-size*.4,size*.78,size*.05);
      } else if(e.type==='locker'){
        const ww=unit*.48,hh=unit*1.15,top=floorY-hh;ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(-ww*.58,floorY-ww*.1,ww*1.16,ww*.2);ctx.fillStyle='#30332f';ctx.fillRect(-ww/2,top,ww,hh);ctx.fillStyle='#52554d';ctx.fillRect(-ww*.42,top+hh*.035,ww*.84,hh*.93);ctx.fillStyle='#272a27';ctx.fillRect(-ww*.32,top+hh*.06,ww*.64,hh*.88);
        for(let i=0;i<8;i++){ctx.fillStyle=i%2?'rgba(130,132,118,.2)':'rgba(0,0,0,.36)';ctx.fillRect(-ww*.29,top+hh*(.12+i*.09),ww*.58,hh*.035);}ctx.fillStyle='#aaa58f';ctx.fillRect(ww*.22,top+hh*.52,ww*.035,hh*.06);ctx.fillStyle='#858477';ctx.fillRect(-ww*.44,top+hh*.12,ww*.12,hh*.08);
      } else if(e.type==='exit'){
        const ww=unit*.72,hh=unit*1.9,top=floorY-hh;ctx.fillStyle='rgba(0,0,0,.42)';ctx.fillRect(-ww*.62,floorY-ww*.08,ww*1.24,ww*.16);ctx.fillStyle='#46483f';ctx.fillRect(-ww*.53,top-ww*.1,ww*1.06,hh+ww*.1);ctx.fillStyle='#1b201d';ctx.fillRect(-ww*.43,top+ww*.04,ww*.86,hh-ww*.04);ctx.fillStyle='#75786a';ctx.fillRect(-ww*.47,top,ww*.94,ww*.04);ctx.fillStyle='#b9ad86';ctx.fillRect(-ww*.12,top+hh*.48,ww*.24,hh*.055);ctx.fillStyle='#b24737';ctx.fillRect(-ww*.32,top+hh*.16,ww*.64,hh*.09);ctx.fillStyle='#e2d5ba';ctx.font=`${Math.max(5,unit*.09)}px monospace`;ctx.textAlign='center';ctx.fillText('ELEVATOR',0,top+hh*.22);ctx.textAlign='left';
      } else if(e.type==='undefined' || e===monster || e.x===monster.x&&e.y===monster.y){
        if(hidden){}const scale=unit,bodyH=scale*1.5,top=floorY-bodyH;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(0,floorY,scale*.31,scale*.09,0,0,Math.PI*2);ctx.fill();
        // A tall, human outline: a butcher's coat, crooked shoulders, and a blank pale face.
        ctx.fillStyle='#121413';ctx.beginPath();ctx.moveTo(-scale*.24,top+scale*.42);ctx.lineTo(-scale*.4,top+scale*.58);ctx.lineTo(-scale*.34,floorY-scale*.09);ctx.lineTo(-scale*.18,floorY);ctx.lineTo(-scale*.04,floorY-scale*.08);ctx.lineTo(scale*.05,floorY);ctx.lineTo(scale*.22,floorY-scale*.05);ctx.lineTo(scale*.34,floorY-scale*.12);ctx.lineTo(scale*.3,top+scale*.59);ctx.lineTo(scale*.22,top+scale*.38);ctx.lineTo(scale*.19,top+scale*.19);ctx.lineTo(-scale*.18,top+scale*.18);ctx.closePath();ctx.fill();
        ctx.fillStyle='#202321';ctx.beginPath();ctx.moveTo(-scale*.2,top+scale*.38);ctx.lineTo(-scale*.39,top+scale*.65);ctx.lineTo(-scale*.49,top+scale*.92);ctx.lineTo(-scale*.4,top+scale*.98);ctx.lineTo(-scale*.19,top+scale*.72);ctx.lineTo(-scale*.04,top+scale*.5);ctx.fill();ctx.beginPath();ctx.moveTo(scale*.17,top+scale*.38);ctx.lineTo(scale*.35,top+scale*.65);ctx.lineTo(scale*.43,top+scale*.9);ctx.lineTo(scale*.34,top+scale*.95);ctx.lineTo(scale*.14,top+scale*.68);ctx.lineTo(scale*.04,top+scale*.49);ctx.fill();
        ctx.fillStyle='#171918';ctx.beginPath();ctx.ellipse(0,top+scale*.17,scale*.18,scale*.22,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#6b675b';ctx.fillRect(-scale*.15,top+scale*.15,scale*.3,scale*.06);ctx.fillStyle='#d0b879';ctx.fillRect(-scale*.095,top+scale*.16,scale*.045,scale*.035);ctx.fillRect(scale*.05,top+scale*.16,scale*.045,scale*.035);ctx.fillStyle='#302c28';ctx.fillRect(-scale*.04,top+scale*.27,scale*.08,scale*.055);
        ctx.fillStyle='rgba(60,66,58,.34)';ctx.fillRect(-scale*.16,top+scale*.55,scale*.32,scale*.03);ctx.fillRect(-scale*.2,top+scale*.83,scale*.4,scale*.025);
      }
      ctx.restore();
    }
  }

  function frame(now){const dt=Math.min(.05,Math.max(0,(now-last)/1000||0));last=now;update(dt);render();requestAnimationFrame(frame);}
  buildMap();player={x:2.4,y:3.5,angle:0};entities=[];monster={x:20.55,y:5.35,angle:Math.PI,active:false,state:'search',patrol:0,alert:0};requestAnimationFrame(frame);
})();
