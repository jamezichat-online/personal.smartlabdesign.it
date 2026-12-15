import * as T from './vendor/three.module.min.js';

// Preserve local transforms, shadow flags and material identity. Only static,
// unmodified single-material boxes are eligible, never animated props.
export function batchCourtBoxes(parent){
 const groups=new Map(),scale=new T.Vector3();
 for(const o of parent.children){
  if(o.geometry?.type!=='BoxGeometry'||o.isInstancedMesh||o.children.length||
     Array.isArray(o.material)||o.material.transparent||!o.visible)continue;
  const key=o.material.uuid+':'+o.castShadow+':'+o.receiveShadow;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(o);
 }
 for(const items of groups.values()){
  if(items.length<3)continue;
  const first=items[0],batch=new T.InstancedMesh(new T.BoxGeometry(),first.material,items.length);
  batch.castShadow=first.castShadow;batch.receiveShadow=first.receiveShadow;
  items.forEach((o,i)=>{
   const {width,height,depth}=o.geometry.parameters;
   o.updateMatrix();batch.setMatrixAt(i,o.matrix.clone().scale(scale.set(width,height,depth)));
   parent.remove(o);o.geometry.dispose();
  });
  parent.add(batch);
 }
}

// A second octave of the local aggregate modulates both albedo and roughness.
// Existing normal maps stay in place. The other courts derive relief from grain.
export function courtFinish(material,small){
 if(!material.normalMap&&!small){material.bumpMap=material.map;material.bumpScale=.003;}
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec3 wear=texture2D(map,vMapUv*.237+vec2(.31,.18)).rgb;
   diffuseColor.rgb*=clamp(.91+.25*wear,.91,1.14);
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.17*(wear.g-.42),.40,.91);
  `);
 };
}
