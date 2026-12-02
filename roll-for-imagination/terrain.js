"use strict";

// Coordinates are source-image UVs: x right, y down, with no reprojection.
const terrainClasses = ["unknown","water","plains","forest","desert","snow","mountain","hills","swamp"];
const terrainMaterials = [[108,96,76],[16,71,81],[150,144,99],[58,93,61],[194,155,98],[205,211,205],[125,111,100],[160,127,83],[75,100,87]];
const terrainAltitudes = [0,0,.011,.014,.012,.020,.068,.035,.008];

function tagTerrain(r,g,b) {
  // Conservative color families from the printed legend and sampled fills.
  // Text, scan seams and ambiguous colors need editorial review.
  if (b>128 && g>r+42 && b>g+18) return 1;
  if (b>r+15 && b>g+12 && g>r+6) return 8;
  if (r>125 && r>g*1.3 && g>b*.93 && g<b*1.28) return 6;
  if (r>211 && g>r*.73 && g<r*.93 && b>r*.69 && b<g*.96) return 5;
  if (r>175 && g>r*.78 && b<g*.87) return 4;
  if (r>141 && r>g*1.13 && g>b*1.18) return 7;
  if (g>r+9 && g>b+3 && r>41 && g<206) return 3;
  if (g>r-16 && r>131 && g>145) return 2;
  return 0;
}

function terrainRaster(image) {
  const panel=document.createElement("canvas");
  const width=panel.width=Math.min(1024,image.naturalWidth);
  const height=panel.height=Math.round(width*image.naturalHeight/image.naturalWidth);
  const context=panel.getContext("2d",{willReadFrequently:true});
  context.drawImage(image,0,0,width,height);
  const pixels=context.getImageData(0,0,width,height).data;
  const mask=new Uint8Array(width*height);
  const heights=new Float32Array(mask.length);
  for (let y=0;y<height;y++) {
    for (let x=0;x<width;x++) {
      const i=y*width+x;
      const isLegend=x/width>.015 && x/width<.112 && y/height>.835 && y/height<.958;
      mask[i]=isLegend?0:tagTerrain(pixels[i*4],pixels[i*4+1],pixels[i*4+2]);
    }
  }
  const weights=[1,3,5,3,1];
  for (let y=0;y<height;y++) for (let x=0;x<width;x++) {
    const i=y*width+x, kind=mask[i];
    if (kind<2) continue;
    let sum=0,total=0;
    for (let v=-2;v<=2;v++) for (let u=-2;u<=2;u++) {
      const ny=y+v*2,nx=x+u*2;
      if(nx<0||nx>=width||ny<0||ny>=height) continue;
      const value=mask[ny*width+nx];
      const weight=weights[u+2]*weights[v+2];
      total+=weight;
      sum+=terrainAltitudes[value]*weight;
    }
    const damped=(sum/total+terrainAltitudes[kind])*.5;
    heights[i]=kind===6||kind===7?damped:Math.min(damped,.022);
  }
  const colors=new Uint8Array(mask.length*4);
  const normal=new Uint8Array(mask.length*4);
  const boundaries=[];
  const h=(x,y)=>heights[Math.max(0,Math.min(height-1,y))*width+Math.max(0,Math.min(width-1,x))];
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    const i=y*width+x,k=mask[i], offset=i*4;
    colors.set(terrainMaterials[k],offset);
    colors[offset+3]=k===1?255:k===3?127:0;
    const dx=(h(x-1,y)-h(x+1,y))*width/4,dy=(h(x,y+1)-h(x,y-1))*width/4;
    const m=Math.hypot(dx,dy,1);
    normal.set([128+127*dx/m,128+127*dy/m,128+127/m,255],offset);
    // Keep an explicit traced boundary in the same UV grid as the masks and mesh.
    if(x+1<width && (k===1)!==(mask[i+1]===1)) boundaries.push((x+1)/width,y/height,(x+1)/width,(y+1)/height);
    if(y+1<height && (k===1)!==(mask[i+width]===1)) boundaries.push(x/width,(y+1)/height,(x+1)/width,(y+1)/height);
  }
  return {width,height,mask,heights,colors,normal,boundaries};
}

function terrainGeometry(raster) {
  const columns=208;
  const rows=Math.max(2,Math.round(columns*raster.height/raster.width));
  const vertices=new Float32Array((columns+1)*(rows+1)*3);
  const triangles=new Uint16Array(columns*rows*6);
  for(let y=0;y<=rows;y++) for(let x=0;x<=columns;x++) {
    const u=x/columns,v=y/rows;
    const i=Math.round(v*(raster.height-1))*raster.width+Math.round(u*(raster.width-1));
    vertices.set([u,v,raster.heights[i]],(y*(columns+1)+x)*3);
    if(x<columns&&y<rows){
      const a=y*(columns+1)+x,b=a+columns+1;
      triangles.set([a,b,a+1,a+1,b,b+1],(y*columns+x)*6);
    }
  }
  return {vertices,triangles};
}

function makeTerrainRenderer(canvas,image,raster) {
  const gl=canvas.getContext("webgl",{alpha:false,antialias:true,preserveDrawingBuffer:false});
  if(!gl) throw Error("WebGL non disponibile su questo dispositivo.");
  const shader=(type,source)=>{
    const value=gl.createShader(type);
    gl.shaderSource(value,source);
    gl.compileShader(value);
    if(!gl.getShaderParameter(value,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(value));
    return value;
  };
  const precision=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision?"highp":"mediump";
  const vertex=shader(gl.VERTEX_SHADER,`
    precision ${precision} float;
    attribute vec3 point;
    uniform vec2 fit,shift;
    uniform float tilt,heading,zoom,ratio;
    varying vec2 uv;
    varying float altitude;
    void main(){
      uv=point.xy; altitude=point.z;
      vec2 p=vec2(uv.x-.5,(.5-uv.y)*ratio)*2.;
      p=mat2(cos(heading),sin(heading),-sin(heading),cos(heading))*p;
      float z=point.z*2.;
      vec2 q=vec2(p.x,p.y*cos(tilt)+z*sin(tilt));
      gl_Position=vec4(q*fit*zoom+shift, (-p.y*sin(tilt)-z*cos(tilt))*.30,1.);
    }`);
  const fragment=shader(gl.FRAGMENT_SHADER,`
    precision ${precision} float;
    uniform sampler2D original,material,normals;
    uniform float blend,clock,tilt,divider,canvasWidth;
    varying vec2 uv;
    varying float altitude;
    void main(){
      vec4 mat=texture2D(material,uv);
      vec3 n=normalize(texture2D(normals,uv).rgb*2.-1.);
      float water=step(.9,mat.a);
      float woodland=step(.25,mat.a)*(1.-water);
      vec3 shade=n;
      shade.xy+=water*.12*vec2(sin(uv.x*145.+uv.y*60.+clock),cos(uv.y*330.-clock*.6));
      float key=.55+.47*max(0.,dot(normalize(shade),normalize(vec3(-.6,.55,.72))));
      float fleck=fract(sin(dot(floor(uv*vec2(935.,711.)),vec2(12.9898,4.1414)))*1037.);
      float paper=fract(sin(dot(floor(uv*vec2(1440.,1060.)),vec2(17.31,9.71)))*31741.31);
      float textureDetail=mix(.96,1.04,paper);
      float canopy=1.+woodland*((fleck-.5)*.36);
      vec3 base=mat.rgb*key*textureDetail*canopy;
      float ridge=clamp(altitude*7.,0.,.35)*smoothstep(.72,.93,n.z);
      base=mix(base,vec3(.76,.72,.64),ridge);
      base+=water*.075*pow(max(0.,sin(uv.y*88.+uv.x*51.-clock*.9)),8.);
      float fog=clamp((.55-uv.y)*tilt*.23,0.,.26);
      base=mix(base,vec3(.39,.46,.54),fog);
      float originalWeight = divider < 0.0 ? blend : step(gl_FragCoord.x / canvasWidth, divider);
      gl_FragColor=vec4(mix(base,texture2D(original,uv).rgb,originalWeight),1.);
    }`);
  const program=gl.createProgram();
  gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const {vertices,triangles}=terrainGeometry(raster);
  const geometry=gl.createBuffer(),indices=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,geometry);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,triangles,gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(program,"point");
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0);
  const uniforms=Object.fromEntries(["fit","shift","tilt","heading","zoom","ratio","blend","clock","divider","canvasWidth"].map(name=>[name,gl.getUniformLocation(program,name)]));
  const textures=[];
  function texture(index,name,content,sampling) {
    const tex=gl.createTexture(); textures.push(tex);
    gl.activeTexture(gl.TEXTURE0+index);gl.bindTexture(gl.TEXTURE_2D,tex);
    if(content instanceof HTMLImageElement) gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,content);
    else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,raster.width,raster.height,0,gl.RGBA,gl.UNSIGNED_BYTE,content);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,sampling);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,sampling);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program,name),index);
  }
  texture(0,"original",image,gl.LINEAR);texture(1,"material",raster.colors,gl.NEAREST);texture(2,"normals",raster.normal,gl.LINEAR);
  const ratio=image.naturalHeight/image.naturalWidth;
  gl.clearColor(.055,.058,.061,1);
  gl.enable(gl.DEPTH_TEST);
  return {
    count:triangles.length/3,
    draw(camera,blend,seconds,divider = -1) {
      const aspect=canvas.width/canvas.height,fit=Math.min(1,1/(ratio*aspect))*.95;
      gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(uniforms.fit,fit,fit*aspect);
      gl.uniform2f(uniforms.shift,camera.x,camera.y);
      gl.uniform1f(uniforms.tilt,camera.tilt);gl.uniform1f(uniforms.heading,camera.heading);
      gl.uniform1f(uniforms.zoom,camera.zoom);gl.uniform1f(uniforms.ratio,ratio);
      gl.uniform1f(uniforms.divider,divider);gl.uniform1f(uniforms.canvasWidth,canvas.width);
      gl.uniform1f(uniforms.blend,blend);gl.uniform1f(uniforms.clock,seconds);
      gl.drawElements(gl.TRIANGLES,triangles.length,gl.UNSIGNED_SHORT,0);
    },
    dispose(){
      textures.forEach(texture=>gl.deleteTexture(texture));
      gl.deleteBuffer(geometry);gl.deleteBuffer(indices);gl.deleteProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment);
    }
  };
}
