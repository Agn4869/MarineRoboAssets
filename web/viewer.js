import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

const $ = id => document.getElementById(id);
const repo = 'https://github.com/Agn4869/MarineRoboAssets/';
const canvas = $('scene');
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(34,1,.01,100);
const controls = new OrbitControls(camera,canvas);
controls.enablePan=false;
controls.minDistance=.45;
controls.maxDistance=12;
controls.autoRotateSpeed=1.5;
const loader = new GLTFLoader();
let renderer, model, models, selected, request, lastFrame, animation;
try {
  renderer = new T.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
} catch {
  renderer=null;
}
scene.add(new T.HemisphereLight(0xe2f6ff,0xa5b6d2,1.45));
function light(x,y,z,intensity){
  const key=new T.DirectionalLight(0xffffff,intensity);
  key.position.set(x,y,z);
  scene.add(key);
}
light(-3,6,4,2.05);
light(2,2,-4,1.25);
function draw(){ if(renderer && model) renderer.render(scene,camera); }
controls.addEventListener('change',draw);
const angles={iso:[1.2,.88,2.1],side:[0,0,1],top:[0,1,.00001]};
let preset='iso';
function markAngle(value){
  preset=value;
  for(const button of $('angles').children){
    button.setAttribute('aria-pressed',String(button.dataset.angle===value));
  }
}
function selectAngle(value){
  spin(false);
  markAngle(value);
  fit();
}
for(const button of $('angles').children) button.onclick=()=>selectAngle(button.dataset.angle);
function fit(){
  if(!model || !canvas.clientWidth) return;
  // Project vertices onto the camera axes with room for the controls.
  const direction=(preset ? new T.Vector3(...angles[preset]) : camera.position.clone()).normalize();
  const right=new T.Vector3().crossVectors(camera.up,direction).normalize();
  const up=new T.Vector3().crossVectors(direction,right);
  const slope=Math.tan(camera.fov*Math.PI/360);
  let distance=0;
  const point=new T.Vector3();
  model.traverse(o=>{
    if(!o.isMesh)return;
    const positions=o.geometry.attributes.position;
    for(let i=0;i<positions.count;i++){
      point.fromBufferAttribute(positions,i).applyMatrix4(o.matrixWorld);
      const x=Math.abs(point.dot(right))/(camera.aspect*.82);
      const y=Math.abs(point.dot(up)) / (canvas.clientHeight < 350 ? .58 : .70);
      distance=Math.max(distance, point.dot(direction)+Math.max(x,y)/slope);
    }
  });
  camera.position.copy(direction).multiplyScalar(distance);
  controls.target.set(0,0,0);
  controls.update();
  draw();
}
new ResizeObserver(()=>{
  if(!renderer || !canvas.clientWidth) return;
  camera.aspect=canvas.clientWidth/canvas.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  fit();
}).observe(canvas);

function frame(now){
  if(!controls.autoRotate) return;
  controls.update(Math.min(.1,(now-lastFrame)/1000));
  lastFrame=now;
  animation=requestAnimationFrame(frame);
}
function spin(on){
  if(on===controls.autoRotate) return;
  $('spin').setAttribute('aria-pressed',String(on));
  if(on) markAngle(null);
  controls.autoRotate=on;
  cancelAnimationFrame(animation);
  if(on){lastFrame=performance.now();animation=requestAnimationFrame(frame);}
}
function wire(on){
  $('wire').setAttribute('aria-pressed',String(on));
  model?.traverse(o=>{if(o.isMesh)o.material.wireframe=on;});
  draw();
}
function zoom(factor){
  camera.position.multiplyScalar(factor);
  controls.update();
}
$('plus').onclick=()=>zoom(.8);
$('minus').onclick=()=>zoom(1.25);
$('spin').onclick=()=>spin(!controls.autoRotate);
$('wire').onclick=()=>wire($('wire').getAttribute('aria-pressed')!=='true');
$('reset').onclick=()=>{wire(false);selectAngle('iso');};
canvas.addEventListener('pointermove',e=>{
  if(e.buttons && preset) markAngle(null);
});
const stage=$('stage');
function expanded(){
  return document.fullscreenElement===stage || stage.classList.contains('expanded');
}
function updateScreen(){
  $('expand').textContent=expanded()?'退出':'全屏';
  $('expand').setAttribute('aria-pressed',String(expanded()));
  document.body.classList.toggle('locked',stage.classList.contains('expanded'));
}
$('expand').onclick=async()=>{
  if(document.fullscreenElement===stage) return document.exitFullscreen();
  if(!expanded() && document.fullscreenEnabled){
    try{await stage.requestFullscreen();return;}catch{/* Embedded browser: use the viewport. */}
  }
  stage.classList.toggle('expanded');
  updateScreen();
};
document.addEventListener('fullscreenchange',updateScreen);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && stage.classList.contains('expanded')){
    stage.classList.remove('expanded');
    updateScreen();
  }
});
canvas.onkeydown=e=>{
  const pos=new T.Spherical().setFromVector3(camera.position);
  switch(e.key){
    case 'ArrowLeft':pos.theta-=.16;break;
    case 'ArrowRight':pos.theta+=.16;break;
    case 'ArrowUp':pos.phi-=.16;break;
    case 'ArrowDown':pos.phi+=.16;break;
    case '+':case '=':pos.radius*=.8;break;
    case '-':pos.radius*=1.25;break;
    default:return;
  }
  if(e.key.startsWith('Arrow')) markAngle(null);
  e.preventDefault();
  camera.position.setFromSpherical(pos.makeSafe());
  controls.update();
};
$('share').onclick=async()=>{
  const link=new URL(location.href);
  link.hash=selected.id;
  try{await navigator.clipboard.writeText(link.href);$('share').textContent='已复制 ✓';}
  catch{prompt('复制模型链接',link.href);}
};
function list(){
  const query=$('search').value.trim().toLowerCase();
  const results=models.filter(m=>(!$('group').value||m.group===$('group').value) &&
    [m.name,m.id,m.source,m.group].join(' ').toLowerCase().includes(query));
  $('count').textContent=results.length+' / '+models.length;
  $('list').innerHTML=results.map(m=>`<a href="#${m.id}" ${m===selected?'aria-current="true"':''}>
    <img src="thumbs/${m.id}.webp" alt=""><div>${m.name}<span>${m.group} · ${m.source.split('.').pop().toUpperCase()}</span></div></a>`).join('') || '没有匹配项，试试其他关键词。';
}
$('search').oninput=list;
$('group').onchange=list;
$('list').onclick=e=>{
  if(e.target.closest('a') && matchMedia('(max-width:800px)').matches) window.scrollTo(0,0);
};
function dispose(root){
  root?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});
}
function fallback(text){
  if(document.fullscreenElement===stage) document.exitFullscreen();
  stage.classList.remove('expanded');
  updateScreen();
  spin(false);
  canvas.hidden=true;
  $('fallback').src='thumbs/'+selected.id+'.webp';
  $('fallback').alt=selected.name;
  $('fallback').hidden=false;
  $('angles').hidden=$('hud').hidden=$('zoom').hidden=$('status').hidden=true;
  $('hint').textContent=text+' · 静态预览';
}
canvas.addEventListener('webglcontextlost',()=>{renderer=null;fallback('图形连接中断，请刷新');});
async function openModel(){
  request?.abort();
  const controller=request=new AbortController();
  const m=selected=models.find(x=>x.id===location.hash.slice(1))||models[0];
  list();
  const active=$('list').querySelector('[aria-current]');
  if(active && !matchMedia('(max-width:800px)').matches){
    requestAnimationFrame(()=>{if(active.isConnected) $('list').scrollTop+=active.getBoundingClientRect().top-$('list').getBoundingClientRect().top-$('list').clientHeight/2+35;});
  }
  $('name').textContent=m.name;
  document.title=m.name+' · MarineRoboAssets';
  $('share').textContent='复制链接';
  $('label').textContent=String(models.indexOf(m)+1).padStart(2,'0')+' / '+models.length+'　'+m.group;
  $('meta').textContent=m.faces.toLocaleString()+' 三角面　·　'+(m.size<100000 ? Math.round(m.size/1000)+' KB' : (m.size/1e6).toFixed(2)+' MB')+'　·　'+m.license;
  $('source').href=repo+'blob/main/assets/'+m.source;
  $('folder').href=repo+'tree/main/assets/'+(m.id==='uvdms'?'uvdms':m.source.slice(0,m.source.lastIndexOf('/')));
  $('license').href=repo+'blob/main/'+(m.id==='uvdms'?'NOTICE.md':'assets/studio/README.md');
  $('note').textContent=(m.id==='uvdms'?'按 URDF 零位装配，主船体已减面并重新配色。':'仅展示几何与示意配色，未加载贴图。')+'预览已统一缩放，实际尺度请查源文件。';
  if(!renderer) return fallback('浏览器未启用 WebGL 2');
  spin(false);wire(false);markAngle('iso');
  if(model){scene.remove(model);dispose(model);model=null;renderer.clear();}
  $('fallback').hidden=true;
  canvas.hidden=false;
  $('angles').hidden=$('hud').hidden=$('zoom').hidden=$('status').hidden=false;
  $('hint').textContent='拖动旋转　·　滚轮或双指缩放';
  $('status').textContent='正在载入 '+m.name+'…';
  try{
    const response=await fetch(m.id+'.glb',{signal:controller.signal});
    if(!response.ok)throw Error(response.status);
    const gltf=await loader.parseAsync(await response.arrayBuffer(),'');
    if(controller!==request || !renderer){dispose(gltf.scene);return;}
    model=gltf.scene;
    model.traverse(o=>{
      if(!o.isMesh)return;
      o.material.dispose();
      o.material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
        flatShading:true,roughness:.68,metalness:.12});
    });
    scene.add(model);
    model.updateMatrixWorld();

    fit();
    $('status').hidden=true;
  }catch(error){
    if(controller===request)fallback('模型加载失败');
  }
}
async function init(){
  models=await (await fetch('models.json')).json();
  for(const group of new Set(models.map(m=>m.group)))$('group').add(new Option(group,group));
  window.addEventListener('hashchange',openModel);
  await openModel();
}
init().catch(()=>{$('status').textContent='目录加载失败，请刷新页面。';});
