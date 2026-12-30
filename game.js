import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';

const $=s=>document.querySelector(s), gameEl=$('#game');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x101212); scene.fog=new THREE.FogExp2(0x111312,.032);
const camera=new THREE.PerspectiveCamera(73,innerWidth/innerHeight,.08,90); camera.rotation.order='YXZ';
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'}); renderer.setSize(innerWidth,innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12; renderer.outputColorSpace=THREE.SRGBColorSpace; gameEl.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x788079,0x211c17,.48));
const moon=new THREE.DirectionalLight(0x94a6aa,.58); moon.position.set(-7,12,-9); moon.castShadow=true; moon.shadow.mapSize.set(1024,1024); moon.shadow.camera.left=-22;moon.shadow.camera.right=22;moon.shadow.camera.top=20;moon.shadow.camera.bottom=-24; scene.add(moon);
const player={x:0,y:0,z:7.7,vx:0,vy:0,vz:0,yaw:0,pitch:0,grounded:true,crouched:false,health:100,nerve:100,ammo:6,reserve:18,started:false,locked:false,items:0,key:false,fuse:false,escaped:false};
let colliders=[],interactables=[],bullets=[],enemy=null,gunGroup,torch,flashLight,worldTime=0,kick=0,toastTimer=0,gameOver=false,lastTime=0,walkPhase=0,shake=0;
const mat=(color,roughness=1,metalness=0,opts={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...opts});
function noiseTexture(base,accent,seed=1){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,256,256);let v=seed;const rand=()=>{v=(v*1664525+1013904223)>>>0;return v/4294967296};for(let i=0;i<2200;i++){const a=rand();x.globalAlpha=.025+rand()*.16;x.fillStyle=rand()>.5?accent:'#070707';x.fillRect(rand()*256,rand()*256,1+rand()*3,1+rand()*3)}x.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const plaster=mat(0x918a7a,.96,0,{map:noiseTexture('#777165','#d2c8b3',3)}), darkPlaster=mat(0x5b5750,.98,0,{map:noiseTexture('#49463f','#847b6c',7)}), floorMat=mat(0x382d23,.91,0,{map:noiseTexture('#241b15','#735b43',11)}), wood=mat(0x493729,.82,0,{map:noiseTexture('#37271d','#866648',14)}), trim=mat(0x26221d,.85), wallpaper=mat(0x686354,.98,0,{map:noiseTexture('#5d584b','#9e9179',23)}), rust=mat(0x633f32,.8), metal=mat(0x343b3b,.38,.72), glass=mat(0x758486,.18,.65,{transparent:true,opacity:.27}), black=mat(0x090b0c,.48,.2), cloth=mat(0x302b26,1);
const boxGeo=new THREE.BoxGeometry(1,1,1);
function box(name,x,y,z,w,h,d,m,collide=false,shadow=true){const o=new THREE.Mesh(boxGeo,m);o.name=name;o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=shadow;o.receiveShadow=true;scene.add(o);if(collide)colliders.push({x,z,hw:w/2,hd:d/2,top:y+h/2,bottom:y-h/2,mesh:o});return o}
function cylinder(x,y,z,r,h,m,seg=10){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
function roomShell(){box('floor',0,-.18,-1,28,.36,36,floorMat,true);box('ceiling',0,4.35,-1,28,.35,36,trim); // outer shell
box('north wall',0,2.1,-19,28,4.2,.6,darkPlaster,true);box('south wall',0,2.1,17,28,4.2,.6,darkPlaster,true);box('west wall',-14,2.1,-1,.6,4.2,36,darkPlaster,true);box('east wall',14,2.1,-1,.6,4.2,36,darkPlaster,true);
// front wall with entry gaps; central hall and two rooms separated by broken partitions
for(const z of [-5.7,4.2]){box('partition west',-4.1,1.7,z,.32,3.4,5.4,wallpaper,true);box('partition east',4.1,1.7,z,.32,3.4,5.4,wallpaper,true);}
// back bedroom partition with walk-through door gaps
box('bedroom wall L',-8.5,1.7,-7,10.8,3.4,.32,wallpaper,true);box('bedroom wall R',8.5,1.7,-7,10.8,3.4,.32,wallpaper,true);
box('bedroom divider left',-9.2,1.7,5,.32,3.4,10,wallpaper,true);box('bedroom divider right',9.2,1.7,5,.32,3.4,10,wallpaper,true);
// hallway lintels and broken exposed framing
for(const z of [-8,6]){box('header',0,3.58,z,8.5,.28,.35,trim)}
// peeling skirting / wall rails
for(const side of [-1,1]){box('baseboard',side*13.48,.2,-1,.18,.32,35,trim);box('wall rail',side*13.48,1.05,-1,.14,.08,35,wood)}
}
function addRoomDress(){
// living room debris, worn runner, collapsed furniture
box('runner',0,.012,9,3.6,.035,6,mat(0x3c3028,.99));
box('sofa base',-7.5,.72,9.3,4.5,1.3,1.65,cloth,true);box('sofa back',-7.5,1.5,8.55,4.5,1.4,.45,wood);for(let i=0;i<3;i++)box('cushion',-8.7+i*1.2,1.42,9.05,1.08,.24,1.05,mat(i===1?0x39312b:0x484039,.97));
box('tabletop',7,.85,9,3.2,.18,2,wood,true);for(const x of [5.7,8.3])for(const z of [8.2,9.8])box('table leg',x,.4,z,.15,.8,.15,trim);
box('fallen chair seat',10,.55,2.7,1.2,.18,1,wood);box('fallen chair back',10,.5,3.3,1.2,1.1,.14,wood);box('broken beam',-9,.12,-2,4,.2,.26,wood);
// kitchen cabinets and counters
for(let i=0;i<4;i++){const x=5.1+i*2.15;box('cabinet',x,.8,-5.7,1.9,1.5,.9,wood,true);box('counter',x,.95,-5.2,2.02,.16,1.1,mat(0x48463f,.55));box('upper cabinet',x,2.7,-7.2,1.8,1.25,.65,trim,true);box('cabinet door',x,2.7,-6.84,1.35,1.05,.05,wood)}
box('fridge',11.4,1.8,-3.3,1.4,3.5,1.35,mat(0x555551,.52,.45),true);box('fridge handle',10.72,1.9,-2.62,.08,.8,.08,metal);
// bedroom bed and nightstands
box('bed frame',-8.6,.5,-10.5,5.4,.7,4.3,wood,true);box('mattress',-8.6,.95,-10.45,5.2,.35,4,mat(0x665c4d,.99));box('sheet',-8.6,1.16,-10.7,5.1,.12,3.4,mat(0x777363,.99));box('pillow',-9.7,1.35,-12,1.7,.3,1,mat(0xaaa18e,.96));box('pillow',-7.5,1.35,-12,1.7,.3,1,mat(0x988d7b,.96));
box('nightstand',-5,.8,-12,1.5,1.6,1.4,wood,true);box('drawer',-4.98,1,-11.27,1.2,.26,.08,trim);
// stairs / raised landing as parkour route toward fuse
for(let i=0;i<7;i++){const z=4.5-i*.84,y=.22+i*.34;box('stair',-1.6,y,z,2.4,.34,.92,wood,true);box('stair nosing',-1.6,y+.13,z-.43,2.4,.08,.1,trim)}
box('upper landing',-1.6,2.58,-2.7,4.4,.3,5.8,wood,true);box('landing rail',-3.72,3.15,-3, .13,1.1,5,trim,true);box('landing rail',-.1,3.15,-4.65,4.0,1.1,.13,trim,true);
// upper platform reachable by vaulting around broken rail
box('balcony support',-1.6,1.2,-2.7,4.1,2.3,.25,trim);
// door at the front
box('front door',0,2,-18.55,3.4,4,.24,wood,true);box('door inset',0,2,-18.39,2.75,3.35,.04,trim);box('door panel',0,2,-18.36,2.4,3,.04,wood);cylinder(1.05,1.65,-18.25,.09,.08,mat(0xb78b50,.3,.7),12);
// windows with dirty panes
for(const x of [-10.2,10.2]){box('window frame',x,2.6,-17.65,4.2,2.5,.3,trim);box('window glass',x,2.62,-17.46,3.65,2.05,.04,glass);box('window cross',x,2.6,-17.4,.12,2.2,.08,wood);box('window cross',x,2.6,-17.38,3.9,.12,.08,wood)}
// picture frames, faded portraits as dark canvases
for(const [x,z] of [[-13.6,5],[13.6,6],[-13.6,-6],[13.6,-10]]){box('portrait frame',x,2.45,z,.17,2.0,1.5,wood);box('portrait',x+(x<0?.1:-.1),2.45,z,.08,1.65,1.18,mat(0x332e2a));}
}
function pointLight(x,y,z,color,intensity,distance,decay=2){const l=new THREE.PointLight(color,intensity,distance,decay);l.position.set(x,y,z);l.castShadow=false;scene.add(l);return l}
let lamps=[];
function makeLights(){
// dying ceiling lights, warm pools under cold moonlit windows
for(const [x,z,col,int] of [[0,7,0xffd69a,2.0],[-8,1,0xe6be82,1.1],[8,1,0xffd79c,1.15],[-7,-9,0xc5c6a9,.7],[8,-9,0xe1b979,.45],[-1.5,-2,0xb6b8a5,.9]]){const l=pointLight(x,3.55,z,col,int,8);lamps.push(l);cylinder(x,4.02,z,.18,.13,trim);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:col}));bulb.position.set(x,3.88,z);scene.add(bulb);}
// blood-red distant cellar glow
pointLight(0,.35,13.2,0xb53824,.7,7);
// broken chandelier
cylinder(0,4.02,6,.1,.24,metal);for(let a=0;a<6;a++){const ang=a*Math.PI/3;const arm=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,1,6),metal);arm.position.set(Math.cos(ang)*.42,3.95,6+Math.sin(ang)*.42);arm.rotation.z=Math.PI/2;arm.rotation.y=ang;scene.add(arm)}
}
function addPickup(kind,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);let emissive=0x9ed0c3;
if(kind==='key'){g.add(new THREE.Mesh(new THREE.TorusGeometry(.2,.045,8,18),mat(0xb99454,.28,.7)));const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.55,8),mat(0xb99454,.28,.7));shaft.rotation.z=Math.PI/2;shaft.position.x=.25;g.add(shaft);emissive=0xffcf78}
else if(kind==='fuse'){g.add(new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.52,10),mat(0xa6a48b,.28,.3)));const cap= new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.09,10),mat(0x9b6244,.35,.55));cap.position.y=.29;g.add(cap);emissive=0xc6f5cf}
else if(kind==='ammo'){g.add(new THREE.Mesh(new THREE.BoxGeometry(.52,.3,.32),mat(0x8c704a,.5,.5)));for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.19,7),mat(0xc5a66c,.28,.7));b.position.set(-.15+i*.15,.22,0);g.add(b)}}
else if(kind==='evidence'){g.add(new THREE.Mesh(new THREE.BoxGeometry(.52,.06,.36),mat(0x986346,.6)));const paper=new THREE.Mesh(new THREE.PlaneGeometry(.4,.25),mat(0xc5b99d,.98,0,{side:THREE.DoubleSide}));paper.position.y=.04;paper.rotation.x=-Math.PI/2;g.add(paper);emissive=0xe6a376}
const glow=new THREE.PointLight(emissive,kind==='key'?1.1:.6,2.2);glow.position.y=.25;g.add(glow);g.userData={kind,baseY:y,phase:Math.random()*6};interactables.push(g);return g}
function buildWorld(){roomShell();addRoomDress();makeLights();addPickup('key',-4.95,1.85,-12);addPickup('fuse',-1.6,3.15,-2.7);addPickup('evidence',9,1.4,-5.1);addPickup('evidence',-9,1.7,1.5);addPickup('ammo',7.1,1.5,8.9);addPickup('evidence',-10,.6,-16.3);}
buildWorld();
function makeGun(){
 gunGroup=new THREE.Group();camera.add(gunGroup);gunGroup.position.set(.31,-.34,-.58);gunGroup.rotation.set(-.04,-.04,0);
 const slide= new THREE.Mesh(new THREE.BoxGeometry(.13,.14,.42),mat(0x252a2a,.32,.78));slide.position.set(0,.1,-.12);gunGroup.add(slide);
 const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.28,10),metal);barrel.rotation.x=Math.PI/2;barrel.position.set(0,.105,-.4);gunGroup.add(barrel);
 const grip=new THREE.Mesh(new THREE.BoxGeometry(.115,.24,.13),mat(0x302a24,.74,.1));grip.position.set(0,-.08,.015);grip.rotation.x=-.14;gunGroup.add(grip);
 const muzzle=new THREE.PointLight(0xffc078,0,4);muzzle.position.set(0,.1,-.58);gunGroup.add(muzzle);gunGroup.userData.muzzle=muzzle;
 const sight=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,.055),black);sight.position.set(0,.19,-.12);gunGroup.add(sight);
 const hand=new THREE.Mesh(new THREE.BoxGeometry(.18,.13,.25),mat(0x756052,.95));hand.position.set(-.015,-.08,.14);gunGroup.add(hand);
 torch=new THREE.SpotLight(0xe4ddbb,19,23,Math.PI/7,.6,1.6);torch.position.set(0,.02,-.1);torch.target.position.set(0,-.04,-10);camera.add(torch);camera.add(torch.target);torch.castShadow=false;
}
makeGun();
function addGhost(){
 enemy=new THREE.Group();enemy.position.set(2,0,-12);scene.add(enemy);
 const ghostMat=new THREE.MeshStandardMaterial({color:0x9ea5a0,roughness:.83,transparent:true,opacity:.75,emissive:0x1a2321,side:THREE.DoubleSide});
 const body=new THREE.Mesh(new THREE.ConeGeometry(.66,2.1,9,3),ghostMat);body.position.y=1.6;body.scale.set(1,1,.65);body.castShadow=true;enemy.add(body);
 const hood=new THREE.Mesh(new THREE.SphereGeometry(.48,12,10),ghostMat);hood.position.y=2.75;hood.scale.set(.84,1.05,.72);enemy.add(hood);
 const shroud=new THREE.Mesh(new THREE.ConeGeometry(.78,1.5,9),ghostMat);shroud.position.y=.9;shroud.scale.set(1,.8,.68);enemy.add(shroud);
 const eyesMat=new THREE.MeshBasicMaterial({color:0xc6382c});for(const x of [-.16,.16]){const e=new THREE.Mesh(new THREE.SphereGeometry(.047,8,6),eyesMat);e.position.set(x,2.8,-.4);enemy.add(e)}
 const point=new THREE.PointLight(0x92aaa2,.65,4);point.position.y=2.5;enemy.add(point);enemy.userData={stun:0,material:ghostMat,body};
}
addGhost();
const keys={};
function toast(text){const el=$('#toast');el.textContent=text;el.classList.add('show');toastTimer=2.5}
function updateObjective(){let text=player.fuse?(player.key?'Unlock the front door and escape':'The key is in the upstairs bedroom'):player.key?'Restore power in the upper hall':'Find the cellar key';$('#objective').textContent=text;$('#powerState').textContent=player.fuse?'RESTORED':'OFFLINE';$('#powerState').style.color=player.fuse?'#9cae8c':'#bd5c43';}
function refreshInventory(){const icons=$('#inventoryIcons').children;for(let i=0;i<icons.length;i++){icons[i].textContent=i<player.items?'◆':'○';icons[i].style.color=i<player.items?'#dda774':''}}
function nearestInteractable(){let best=null,dist=2.15;for(const o of interactables){if(!o.visible)continue;const d=Math.hypot(o.position.x-player.x,o.position.z-player.z);if(d<dist&&Math.abs(o.position.y-(player.y+1.1))<2.8){best=o;dist=d}}
 const doorDist=Math.hypot(player.x,player.z+18.4);if(doorDist<2.35&&doorDist<dist) return {door:true};return best}
function interact(){const target=nearestInteractable();if(!target)return;
 if(target.door){if(!player.key){toast('LOCKED — FIND THE BRASS KEY');return}if(!player.fuse){toast('THE HOUSE IS STILL HOLDING THE DOOR');return}win();return}
 const kind=target.userData.kind;target.visible=false;const idx=interactables.indexOf(target);if(idx>=0)interactables.splice(idx,1);
 if(kind==='key'){player.key=true;toast('BRASS KEY — THE FRONT DOOR');}
 if(kind==='fuse'){player.fuse=true;lamps.forEach(l=>{l.intensity*=1.35});toast('POWER RESTORED — IT HEARD THAT');enemy.userData.awake=true;}
 if(kind==='evidence'){player.items++;refreshInventory();toast(`EVIDENCE RECOVERED · ${player.items}/3`);}
 if(kind==='ammo'){player.reserve=Math.min(36,player.reserve+8);$('#reserve').textContent=String(player.reserve).padStart(2,'0');toast('AMMUNITION +8');}
 updateObjective();}
function win(){gameOver=true;player.escaped=true;document.exitPointerLock?.();$('#endingTitle').textContent='YOU MADE IT OUT';$('#endingText').textContent=`You escaped Marrow House with ${player.items} of 3 case files. The dispatcher has gone quiet. For now.`;$('#ending').classList.remove('hidden')}
function lose(){if(gameOver)return;gameOver=true;document.exitPointerLock?.();$('#endingTitle').textContent='THE HOUSE KEPT YOU';$('#endingText').textContent='The radio is still transmitting. Something inside is answering.';$('#ending').classList.remove('hidden')}
function restart(){location.reload()}
$('#startButton').addEventListener('click',()=>{player.started=true;$('#title').classList.add('hidden');$('#hud').classList.remove('hidden');renderer.domElement.requestPointerLock?.();lastTime=performance.now()});
$('#restartButton').addEventListener('click',restart);
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement!==renderer.domElement&&player.started&&!gameOver)$('#prompt').classList.add('show')});
document.addEventListener('mousemove',e=>{if(document.pointerLockElement!==renderer.domElement||gameOver)return;player.yaw-=e.movementX*.0022;player.pitch=Math.max(-1.32,Math.min(1.32,player.pitch-e.movementY*.0018))});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();if(e.repeat)return;if(e.code==='KeyF'||e.code==='KeyE')interact();if(e.code==='Space'&&player.grounded){player.vy=6.9;player.grounded=false}if(e.code==='KeyR')reload();if(e.code==='Escape'&&player.started&&!gameOver){$('#prompt').textContent='CLICK TO RETURN';$('#prompt').classList.add('show')}});
document.addEventListener('keyup',e=>{keys[e.code]=false});
renderer.domElement.addEventListener('click',()=>{if(player.started&&!gameOver&&document.pointerLockElement!==renderer.domElement)renderer.domElement.requestPointerLock?.()});
renderer.domElement.addEventListener('mousedown',e=>{if(e.button===0&&document.pointerLockElement===renderer.domElement)shoot()});
function reload(){if(player.ammo>=6||player.reserve<=0)return;const n=Math.min(6-player.ammo,player.reserve);player.ammo+=n;player.reserve-=n;$('#ammo').textContent=String(player.ammo).padStart(2,'0');$('#reserve').textContent=String(player.reserve).padStart(2,'0');toast('RELOADED')}
function shoot(){if(gameOver||player.ammo<=0){if(player.ammo<=0)toast('EMPTY — PRESS R TO RELOAD');return}player.ammo--;$('#ammo').textContent=String(player.ammo).padStart(2,'0');kick=1;shake=.035;const muzzle=gunGroup.userData.muzzle;muzzle.intensity=8;setTimeout(()=>{if(muzzle)muzzle.intensity=0},65);$('#hitFlash').style.opacity='.6';setTimeout(()=>$('#hitFlash').style.opacity='0',70);
 if(enemy&&enemy.visible){const d=new THREE.Vector3(enemy.position.x-player.x,1.5-player.y,enemy.position.z-player.z);const len=d.length();d.normalize();const forward=new THREE.Vector3(-Math.sin(player.yaw),0,-Math.cos(player.yaw));if(len<20&&forward.dot(d)>.985&&Math.abs(player.pitch)<.38){enemy.userData.stun=4.2;enemy.userData.awake=true;enemy.userData.material.opacity=.35;toast('HIT — IT WILL NOT STAY DOWN');}}
}
function collides(nx,nz,footY,step=true){let adjusted=footY;for(const c of colliders){
  const overlapX=Math.abs(nx-c.x)<c.hw+playerRadius,overlapZ=Math.abs(nz-c.z)<c.hd+playerRadius;if(!overlapX||!overlapZ)continue;
  if(adjusted>=c.top-.06||adjusted+playerHeight<=c.bottom)continue;
  if(step&&c.top-adjusted<=.48&&c.top>=0){adjusted=c.top;continue}return {blocked:true,y:adjusted};}
 return {blocked:false,y:adjusted};}
const playerRadius=.34,playerHeight=1.72;
function move(dt){const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);player.crouched=!!(keys.ControlLeft||keys.ControlRight);const running=(keys.ShiftLeft||keys.ShiftRight)&&!player.crouched;const speed=player.crouched?1.8:running?5.4:3.4;const mag=Math.hypot(forward,side)||1;const sn=Math.sin(player.yaw),cs=Math.cos(player.yaw);const dx=(-sn*forward+cs*side)/mag*speed*dt,dz=(-cs*forward-sn*side)/mag*speed*dt;
 player.vx+=(dx/dt-player.vx)*Math.min(1,dt*12);player.vz+=(dz/dt-player.vz)*Math.min(1,dt*12);if(!forward&&!side){player.vx*=Math.max(0,1-dt*10);player.vz*=Math.max(0,1-dt*10)}
 let nx=player.x+player.vx*dt,nz=player.z+player.vz*dt;const cy=collides(nx,player.z,player.y);if(!cy.blocked){player.x=nx;player.y=cy.y}else player.vx=0;const cz=collides(player.x,nz,player.y);if(!cz.blocked){player.z=nz;player.y=cz.y}else player.vz=0;
 if(keys.Space&&player.grounded){player.vy=6.9;player.grounded=false}const previousY=player.y;player.vy-=17*dt;player.y+=player.vy*dt;let landed=false;if(player.vy<=0){for(const c of colliders){if(c.top<=.03||Math.abs(player.x-c.x)>=c.hw+playerRadius||Math.abs(player.z-c.z)>=c.hd+playerRadius)continue;if(previousY>=c.top-.08&&player.y<=c.top){player.y=c.top;player.vy=0;landed=true;}}}if(player.y<=0){player.y=0;player.vy=0;landed=true}player.grounded=landed;
 // room bounds and a gentle boundary around the house
 player.x=THREE.MathUtils.clamp(player.x,-13.55,13.55);player.z=THREE.MathUtils.clamp(player.z,-18.05,16.3);
 const moving=Math.hypot(player.vx,player.vz)>.4;if(moving)walkPhase+=dt*(running?11:7);const bob=moving?Math.sin(walkPhase)*.024:0;const eyeHeight=player.crouched?1.06:1.62;
 camera.position.set(player.x,player.y+eyeHeight+bob,player.z);camera.rotation.set(player.pitch+(moving?Math.sin(walkPhase*.5)*.003:0),player.yaw,0,'YXZ');
 gunGroup.position.y=-.34+(moving?Math.abs(Math.sin(walkPhase))*0.018:0)-kick*.08;gunGroup.rotation.x=-.04+kick*.1;kick=Math.max(0,kick-dt*4.6);
 if(running&&moving)player.nerve=Math.max(0,player.nerve-dt*.3);else player.nerve=Math.min(100,player.nerve+dt*.22);
}
function updateGhost(dt){if(!enemy)return;const data=enemy.userData;data.stun=Math.max(0,data.stun-dt);if(data.stun<=0)data.material.opacity=.72;
 const dist=Math.hypot(enemy.position.x-player.x,enemy.position.z-player.z);if(data.awake){const pace=data.stun>0?0:dist<4?1.5:1.05;if(dist>1.5&&data.stun<=0){const dx=player.x-enemy.position.x,dz=player.z-enemy.position.z,l=Math.hypot(dx,dz)||1;enemy.position.x+=dx/l*pace*dt;enemy.position.z+=dz/l*pace*dt;}enemy.lookAt(player.x,1.5,player.z);
 if(dist<1.6&&data.stun<=0){player.health-=dt*14;player.nerve=Math.max(0,player.nerve-dt*18);$('#damageFlash').style.opacity=String(Math.min(.65,(1.8-dist)*.35));shake=.025;if(player.health<=0)lose()}}
 else {enemy.position.x=2+Math.sin(worldTime*.28)*1.3;enemy.position.z=-12+Math.sin(worldTime*.19)*1.2;enemy.rotation.y=Math.sin(worldTime*.4)*.5}
 data.body.position.y=1.6+Math.sin(worldTime*2.7)*.09;enemy.visible=dist<27;}
function updateItems(dt){for(const o of interactables){o.rotation.y+=dt*.55;o.position.y=o.userData.baseY+Math.sin(worldTime*1.6+o.userData.phase)*.08}}
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.04,(now-lastTime)/1000||.016);lastTime=now;worldTime+=dt;if(player.started&&!gameOver){move(dt);updateGhost(dt);updateItems(dt);const near=nearestInteractable();const prompt=$('#prompt');if(near){prompt.innerHTML=near.door?'<b>F</b> &nbsp; TRY THE FRONT DOOR':'<b>F</b> &nbsp; '+({key:'TAKE THE BRASS KEY',fuse:'RESTORE THE HOUSE POWER',evidence:'COLLECT THE CASE FILE',ammo:'TAKE AMMUNITION'}[near.userData.kind]||'INTERACT');prompt.classList.add('show')}else if(document.pointerLockElement===renderer.domElement)prompt.classList.remove('show');
 if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('#toast').classList.remove('show')}
 const fill=$('#nerveFill');fill.style.width=player.nerve+'%';fill.style.background=player.nerve<35?'#a14638':'#d3d0c7';$('#nerveText').textContent=player.nerve<30?'PANICKING':player.nerve<60?'UNSTEADY':'STEADY';$('#vignette').style.background=`radial-gradient(ellipse at center,transparent ${Math.max(8,player.nerve*.37)}%,rgba(0,0,0,.24) 68%,rgba(0,0,0,${.82+(100-player.nerve)/300}) 130%)`;
 if(player.fuse&&Math.random()<dt*.75){const l=lamps[Math.floor(Math.random()*lamps.length)],orig=l.intensity;l.intensity=orig*.3;setTimeout(()=>l.intensity=orig,70+Math.random()*160)}
 }renderer.render(scene,camera)}
requestAnimationFrame(tick);
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
