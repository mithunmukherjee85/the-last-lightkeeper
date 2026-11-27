import * as THREE from 'three';
import './style.css';

const mount = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9aabb0);
scene.fog = new THREE.FogExp2(0x9aabb0, 0.009);
const camera = new THREE.PerspectiveCamera(58, innerWidth/innerHeight, 0.1, 500);
const renderer = new THREE.WebGLRenderer({antialias:false, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
mount.appendChild(renderer.domElement);

const hemi = new THREE.HemisphereLight(0xc8d9dc, 0x44392d, 2.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffd39a, 2.7);
sun.position.set(-35,55,20); sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024); sun.shadow.camera.left=-60; sun.shadow.camera.right=60; sun.shadow.camera.top=60; sun.shadow.camera.bottom=-60; scene.add(sun);

const mat = (color, roughness=1, metalness=0) => new THREE.MeshStandardMaterial({color,roughness,metalness});
const stone = mat(0x858078), paleStone=mat(0xa59a84), darkStone=mat(0x55534d), sand=mat(0xb39a70), bronze=mat(0x986c35,.38,.72), water= new THREE.MeshStandardMaterial({color:0x285466,roughness:.32,metalness:.18});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(240,240), sand); ground.rotation.x=-Math.PI/2; ground.position.y=-.3; ground.receiveShadow=true; scene.add(ground);
const sea = new THREE.Mesh(new THREE.PlaneGeometry(240,90,40,20), water); sea.rotation.x=-Math.PI/2; sea.position.set(0,-.18,-65); scene.add(sea);

// rocky headland, built from overlapping low-poly forms
function rock(x,y,z,sx,sy,sz, material=stone){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(Math.random()*.3,Math.random()*2,Math.random()*.2);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;}
for(let i=0;i<38;i++){const x=(Math.random()-.5)*95,z=-15-Math.random()*48;rock(x,-1.1,z,3+Math.random()*5,1.3+Math.random()*2,3+Math.random()*5,i%4?stone:darkStone);}
for(let i=0;i<20;i++){const x=(Math.random()-.5)*130,z=12+Math.random()*35;rock(x,-1.0,z,2+Math.random()*3,1+Math.random()*1.5,2+Math.random()*3,sand);}

// Pallava-inspired square temple-lighthouse on the headland
const tower = new THREE.Group(); tower.position.set(0,0,-27); scene.add(tower);
function block(parent,w,h,d,x,y,z,material){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
block(tower,15,1.2,13,0,.2,0,darkStone);
block(tower,12.8,4.8,10.8,0,3.1,0,stone);
block(tower,13.5,.65,11.5,0,5.55,0,paleStone);
block(tower,10.5,2.3,8.8,0,7.0,0,paleStone);
block(tower,8.7,.55,7.2,0,8.4,0,stone);
block(tower,7.2,1.9,6.0,0,9.55,0,stone);
block(tower,8.2,.45,7.0,0,10.72,0,paleStone);
// stepped pyramidal roof
for(let i=0;i<4;i++){const s=6.5-i*1.25;block(tower,s,1.05,s*.82,0,11.35+i*1.02,0,i%2?stone:paleStone);}
const cap = new THREE.Mesh(new THREE.ConeGeometry(1.65,2.3,4),paleStone);cap.position.set(0,16.1,0);cap.rotation.y=Math.PI/4;cap.castShadow=true;tower.add(cap);
// entrance and pilasters
block(tower,2.4,3.5,.18,-0,2.35,5.48,darkStone);
for(const x of [-4.8,-3.4,3.4,4.8]){const p=block(tower,.38,4.0,.45,x,3.0,5.55,paleStone);const base=block(tower,.8,.35,.8,x,1.0,5.55,bronze);}
// stylised lion reliefs flanking doorway
for(const x of [-5.7,5.7]){const lion=new THREE.Mesh(new THREE.SphereGeometry(.72,8,6),bronze);lion.position.set(x,1.45,5.5);lion.scale.set(1,.8,.5);tower.add(lion);}

// bronze sun beacon visible in upper chamber
const beaconGroup=new THREE.Group(); beaconGroup.position.set(0,13.0,0); tower.add(beaconGroup);
const basin=new THREE.Mesh(new THREE.CylinderGeometry(1.6,2.0,.55,12),bronze); basin.position.y=.1; basin.castShadow=true;beaconGroup.add(basin);
const flameMat=new THREE.MeshBasicMaterial({color:0x5c4934});
const flame=new THREE.Mesh(new THREE.ConeGeometry(.55,1.6,7),flameMat);flame.position.y=1.15;beaconGroup.add(flame);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.6,.12,8,32),bronze);ring.rotation.x=Math.PI/2;ring.position.y=.5;beaconGroup.add(ring);
for(let i=0;i<8;i++){const a=i*Math.PI/4;const reflector=new THREE.Mesh(new THREE.BoxGeometry(.16,2.1,.75),bronze);reflector.position.set(Math.cos(a)*2.1,1.25,Math.sin(a)*2.1);reflector.lookAt(0,1.25,0);beaconGroup.add(reflector);}
const beaconLight=new THREE.PointLight(0xffb84d,0,65,2);beaconLight.position.set(0,15,0);tower.add(beaconLight);

// scattered coastal props
for(let i=0;i<12;i++){const x=-35+i*6.5,z=8+Math.sin(i*1.7)*5;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.25,2.2,5),mat(0x594631));trunk.position.set(x,1,z);trunk.rotation.z=(Math.random()-.5)*.25;scene.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(1.5,3.2,6),mat(0x53644b));crown.position.set(x,3.3,z);crown.rotation.z=.15;scene.add(crown);}

// player character placeholder: stylised young explorer
const player=new THREE.Group();scene.add(player);
const skin=mat(0x9a684b), cloth=mat(0x9b4932), dark=mat(0x302c29);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.95,4,7),cloth);body.position.y=1.35;body.castShadow=true;player.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.38,10,8),skin);head.position.y=2.25;head.castShadow=true;player.add(head);
const hair=new THREE.Mesh(new THREE.SphereGeometry(.4,9,7),dark);hair.scale.set(1,.55,1);hair.position.set(0,2.48,-.02);player.add(hair);
const scarf=new THREE.Mesh(new THREE.BoxGeometry(.9,.18,.5),mat(0xc18a3d));scarf.position.set(0,1.8,.05);player.add(scarf);
player.position.set(0,0,12);

// oil vessel pickup
const pickup=new THREE.Group();pickup.position.set(5,0,1);scene.add(pickup);
const pot=new THREE.Mesh(new THREE.CylinderGeometry(.28,.42,.75,9),bronze);pot.position.y=.45;pot.castShadow=true;pickup.add(pot);
const neck=new THREE.Mesh(new THREE.CylinderGeometry(.19,.22,.18,9),darkStone);neck.position.y=.9;pickup.add(neck);

// UI
const hud=document.createElement('div');hud.id='hud';hud.innerHTML=`
<div class="brand">THE LAST LIGHTKEEPER</div><div class="chapter">CHAPTER I · THE LIGHTHOUSE</div>
<div id="status">OIL VESSELS <span id="oil">0 / 1</span></div>
<div id="objective"><strong>YOUR TASK</strong><span id="task">Find the oil vessel near the shore. The Bronze Sun has gone dark.</span></div>
<div id="prompt">Press E to interact</div>
<div id="controls">W A S D · MOVE &nbsp; MOUSE · LOOK<br>SHIFT · WALK FASTER &nbsp; E · INTERACT</div>
<div id="intro"><div class="panel"><h1>THE LAST LIGHTKEEPER</h1><p>The beacon has gone dark. Ships have vanished beyond the headland, and your father has not returned. Follow the coast. Find the oil. Restore the Bronze Sun.</p><button id="start">BEGIN EXPLORATION</button></div></div>`;
mount.appendChild(hud);
const task=document.querySelector('#task'), prompt=document.querySelector('#prompt'), oilLabel=document.querySelector('#oil');
let started=false, hasOil=false, lit=false;
document.querySelector('#start').addEventListener('click',()=>{started=true;document.querySelector('#intro').style.opacity='0';setTimeout(()=>document.querySelector('#intro')?.remove(),750);});
const keys={};addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE'&&started)interact();});addEventListener('keyup',e=>keys[e.code]=false);
let yaw=0, pitch=.25, dragging=false,lastX=0,lastY=0;
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging||!started)return;yaw-=(e.clientX-lastX)*.004;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-lastY)*.003,-.1,.8);lastX=e.clientX;lastY=e.clientY;});
function interact(){const d=player.position.distanceTo(pickup.position);const lighthouse=player.position.distanceTo(new THREE.Vector3(0,0,-27));if(!hasOil&&d<3.2){hasOil=true;pickup.visible=false;oilLabel.textContent='1 / 1';task.textContent='Return to the lighthouse and restore the Bronze Sun.';}else if(hasOil&&!lit&&lighthouse<11){lit=true;beaconLight.intensity=5;flame.material.color.set(0xffa52b);task.textContent='The Bronze Sun awakens. A narrow beam crosses the water. Something answers from below…';prompt.textContent='The Bronze Sun is restored';}}
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);const t=clock.elapsedTime;
 sea.position.z=-65+Math.sin(t*.25)*.3; sea.material.color.setHSL(.54,.38,.22+Math.sin(t*.18)*.015);
 pickup.rotation.y+=dt*.7;pickup.position.y=Math.sin(t*2)*.12;
 if(started){const forward=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));const right=new THREE.Vector3(forward.z,0,-forward.x);let move=new THREE.Vector3();if(keys.KeyW||keys.ArrowUp)move.add(forward);if(keys.KeyS||keys.ArrowDown)move.sub(forward);if(keys.KeyD||keys.ArrowRight)move.add(right);if(keys.KeyA||keys.ArrowLeft)move.sub(right);if(move.lengthSq()>0){move.normalize();player.position.addScaledVector(move,dt*(keys.ShiftLeft?7:4));player.rotation.y=Math.atan2(move.x,move.z);}
 player.position.x=THREE.MathUtils.clamp(player.position.x,-58,58);player.position.z=THREE.MathUtils.clamp(player.position.z,-53,38);
 const target=new THREE.Vector3(player.position.x,player.position.y+2.0,player.position.z);const offset=new THREE.Vector3(Math.sin(yaw)*10,5+pitch*5,Math.cos(yaw)*10);camera.position.lerp(target.clone().add(offset),1-Math.pow(.001,dt));camera.lookAt(target);
 const d=player.position.distanceTo(pickup.position), l=player.position.distanceTo(new THREE.Vector3(0,0,-27));prompt.style.opacity=(!hasOil&&d<3.2)|| (hasOil&&!lit&&l<11)?'1':'0';prompt.textContent=!hasOil?'Press E to collect oil': 'Press E to restore the Bronze Sun';
 } else {camera.position.set(0,11,32);camera.lookAt(0,5,-12);}
 if(lit){beaconLight.intensity=4.5+Math.sin(t*4)*.45;flame.scale.y=1+Math.sin(t*9)*.12;}
 renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
