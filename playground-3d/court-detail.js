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

const cache=new Map();
export function photo(name){
 if(!cache.has(name)){
  const tex=new T.TextureLoader().load('./courts/'+name+'.webp?v=40',()=>{invalidateShadows=true;});
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  if(name==='facade'||name==='asphalt')tex.wrapS=tex.wrapT=T.RepeatWrapping;
  cache.set(name,tex);
 }
 return cache.get(name);
}
let invalidateShadows=false;
export function refreshShadows(){
 const dirty=invalidateShadows;invalidateShadows=false;return dirty;
}

// Consolidate fixed architecture by material and block. Bake box-face UVs
// and local transforms once. Preserve the separate horizontal roof finish.
export function cityBlocks(parent){
 const sets=new Map(),vertex=new T.Vector3(),normal=new T.Vector3();
 for(const o of [...parent.children]){
  if(!Array.isArray(o.material)||o.geometry.type!=='BoxGeometry'||o.material.length!==6)continue;
  const g=o.geometry,idx=g.index.array,att=g.attributes;
  o.updateMatrix();
  for(const part of g.groups){
   const mat=o.material[part.materialIndex];
   const key=mat.uuid+':'+Math.floor(o.position.x/80)+':'+Math.floor(o.position.z/80);
   if(!sets.has(key))sets.set(key,{mat,p:[],n:[],uv:[]});
   const b=sets.get(key);
   for(let j=part.start;j<part.start+part.count;j++){
    const i=idx[j];vertex.fromBufferAttribute(att.position,i).applyMatrix4(o.matrix);
    normal.fromBufferAttribute(att.normal,i).transformDirection(o.matrix);
    b.p.push(vertex.x,vertex.y,vertex.z);b.n.push(normal.x,normal.y,normal.z);
    b.uv.push(att.uv.getX(i),att.uv.getY(i));
   }
  }
  parent.remove(o);g.dispose();
 }
 for(const b of sets.values()){
  const geo=new T.BufferGeometry();
  for(const [name,arr,size] of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,size));
  const mesh=new T.Mesh(geo,b.mat);mesh.name='City block';mesh.matrixAutoUpdate=false;parent.add(mesh);
 }
}

// Distant spectators only. Keep the playable volume, basket and benches 3D.
export function spectators(parent,locations,{asset='crowd',aspect=.5,name='Sideline',receiveShadow=true,rows=1}={}){
 const positions=[],uv=[],indices=[];
 for(const [x,z,id,h,angle=0,y=-.012] of locations){
  const w=h*aspect*.5,dx=Math.cos(angle)*w,dz=-Math.sin(angle)*w,i=positions.length/3;
  const a=(id%4)*.25+.003,b=a+.244, row=Math.floor(id/4);
  const top=1-(row+.002)/rows,bottom=1-(row+.988)/rows;
  positions.push(x-dx,y,z-dz,x+dx,y,z+dz,x+dx,y+h,z+dz,x-dx,y+h,z-dz);
  uv.push(a,bottom,b,bottom,b,top,a,top);indices.push(i,i+1,i+2,i,i+2,i+3);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
 const m=new T.MeshLambertMaterial({map:photo(asset),alphaTest:.46,side:T.DoubleSide});
 const people=new T.Mesh(g,m);people.name=name;people.castShadow=true;people.receiveShadow=receiveShadow;parent.add(people);
}

export function courtFinish(material,small){
 const aggregate=photo('asphalt');
 const anisotropy=small?4:8;
 for(const tex of [aggregate,material.map,material.normalMap]){
  if(!tex)continue;
  tex.minFilter=T.LinearMipmapLinearFilter;
  if(tex.anisotropy!==anisotropy){tex.anisotropy=anisotropy;if(tex.image)tex.needsUpdate=true;}
 }
 material.onBeforeCompile=shader=>{
  shader.uniforms.aggregate={value:aggregate};
  shader.fragmentShader=`uniform sampler2D aggregate;
   float courtFootprint(vec2 uv,vec2 dimensions){
    vec2 dx=dFdx(uv)*dimensions,dy=dFdy(uv)*dimensions;
    return sqrt(max(dot(dx,dx),dot(dy,dy)));
   }
  `+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 pavement=vMapUv/vec2(${material.userData.tileScale||'1.0'});
   // Retain broad wear marks and fade the fine aggregate to its average below pixel resolution.
   float footprint=courtFootprint(pavement,vec2(textureSize(aggregate,0)));
   float detail=1.-smoothstep(1.7,8.,footprint);
   vec3 grains=mix(vec3(.195,.195,.193),texture2D(aggregate,pavement).rgb,detail);
   vec3 wear=texture2D(aggregate,mat2(.76,.65,-.65,.76)*pavement*.39+.27).rgb;
   float relief=dot(grains,vec3(.30,.58,.12))-.155;
   diffuseColor.rgb*=clamp(.76+grains*1.28+(.85*wear-.105),.52,1.58);
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.58*relief+.29*(wear.g-.16),.32,.96);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   #ifdef USE_NORMALMAP_TANGENTSPACE
    float normalFootprint=courtFootprint(vNormalMapUv,vec2(textureSize(normalMap,0)));
    float normalDetail=1.-smoothstep(1.4,6.,normalFootprint);
    normal=normalize(mix(nonPerturbedNormal,normal,normalDetail));
    roughnessFactor=mix(roughnessFactor,min(1.,roughnessFactor+.11),1.-normalDetail);
   #endif
   vec2 slope=vec2(dFdx(relief),dFdy(relief));
   normal=normalize(normal+vec3(-slope,0.)*(.65*detail));
  `);
 };
 material.customProgramCacheKey=()=> 'acrylic-filtered-'+material.userData.tileScale;
}
