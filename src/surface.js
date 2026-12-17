import * as THREE from "three";

// Armstrong et al. (Arctic Data Center 10.18739/A23R0PV5K).
// East, scene south (km), flow azimuth clockwise from north, degrees.
const stations=[
  [.012,.801,36.1535],[.064,.292,35.7262],[.288,.402,37.9082],
  [.456,.540,38.2627],[.893,-.501,49.0903],[1.284,-.791,49.7427],
  [1.471,-1.070,47.2129]
];

export function flowAngle(x,z){
  let sum=0, norm=0;
  for(const [a,b,az] of stations){
    const w=1/((a-x)**2+(b-z)**2+.026);
    sum+=az*w; norm+=w;
  }
  return sum/norm*Math.PI/180;
}

export async function surveyField(){
  try {
    const res=await fetch("./data/survey2019.deflate");
    if(!res.ok || !res.body || typeof DecompressionStream==="undefined") return null;
    const data=new Int8Array(await new Response(res.body.pipeThrough(
      new DecompressionStream("deflate"))).arrayBuffer());
    return data.length===401*441?data:null;
  } catch { return null; }
}

// Retain the original outer edges. Every fourth new vertex coincides with
// the original grid. A fine mesh is not a new measurement of the entire DEM.
export function refine(scene,field){
  const geo=scene.terrainGeo;
  const {position,uv,aBaseElev}=geo.attributes;
  const n=position.count, N=401*441;
  if(scene.G!==448) return;
  const xyz=new Float32Array((n+N)*3), tex=new Float32Array((n+N)*2);
  const elev=new Float32Array(n+N), angles=new Float32Array(n+N);
  xyz.set(position.array); tex.set(uv.array); elev.set(aBaseElev.array);
  const idx=new Uint32Array((447*447+100*110*15)*6);
  let ptr=0;
  function quad(i,stride){
    idx[ptr++]=i; idx[ptr++]=i+stride; idx[ptr++]=i+stride+1;
    idx[ptr++]=i; idx[ptr++]=i+stride+1; idx[ptr++]=i+1;
  }
  for(let z=0;z<447;z++)for(let x=0;x<447;x++){
    if(x<210||x>=310||z<153||z>=263) quad(z*448+x,448);
  }
  for(let r=0;r<=440;r++)for(let c=0;c<=400;c++){
    const k=r*401+c,i=n+k;
    const u=(210+c*.25)/447,v=(153+r*.25)/447;
    const h=scene._sampleDemNormalized(u,v)+(field?field[k]/32000:0);
    elev[i]=h; tex[2*i]=u;tex[2*i+1]=1-v;
    xyz[i*3]=(u-.5)*11;xyz[i*3+1]=h*scene.state.exag;xyz[i*3+2]=(v-.5)*11;
    if(c<400&&r<440)quad(i,401);
  }
  for(let i=0;i<angles.length;i++)angles[i]=flowAngle(xyz[i*3],xyz[i*3+2]);
  geo.setAttribute("position",new THREE.BufferAttribute(xyz,3));
  geo.setAttribute("uv",new THREE.BufferAttribute(tex,2));
  geo.setAttribute("aBaseElev",new THREE.BufferAttribute(elev,1));
  geo.setAttribute("aFlow",new THREE.BufferAttribute(angles,1));
  geo.setIndex(new THREE.BufferAttribute(idx,1));
  geo.deleteAttribute("normal"); // Reallocate normals for the enlarged position buffer.
  geo.computeVertexNormals();
  scene.fineStart=n;
  scene.survey=field;
}

// Angular changes are inferred between stations. Individual cracks are
// synthetic and deliberately excluded from analytical surface modes.
export function sculpt(scene,mask){
  if(!scene.fineStart) return;
  const geo=scene.terrainGeo, a=geo.attributes;
  const ctx=document.createElement("canvas");
  ctx.width=mask.image.width;ctx.height=mask.image.height;
  const g=ctx.getContext("2d",{willReadFrequently:true});
  g.drawImage(mask.image,0,0);
  const px=g.getImageData(0,0,ctx.width,ctx.height).data;
  const cut=new Float32Array(a.position.count-scene.fineStart);
  for(let i=scene.fineStart;i<a.position.count;i++){
    const x=a.position.getX(i),z=a.position.getZ(i);
    const j=4*(Math.floor((z/11+.5)*ctx.height)*ctx.width+Math.floor((x/11+.5)*ctx.width));
    if(px[j+1]<179 || px[j+2]>134) continue;
    const t=a.aFlow.getX(i),s=Math.sin(t),c=Math.cos(t);
    const along=x*s-z*c,across=x*c+z*s;
    const k=i-scene.fineStart,r=Math.floor(k/401),col=k%401;
    const edge=Math.min(1,r/8,(440-r)/8,col/8,(400-col)/8);
    const phase=along*53+2*Math.sin(6*across)+.66*Math.sin(39*across+along*6);
    const aperture=Math.exp(-55*Math.sin(phase)**2);
    const tensile=.5+.5*Math.sin(17*along+4*Math.cos(9*across));
    const ice=Math.max(0,Math.min(1,(200-px[j])/96));
    cut[k]=edge*aperture*(.15+2.3*tensile)*(.20+.8*ice)/1000;
  }
  scene.cuts=cut;
  updateRelief(scene);
}

export function updateRelief(scene){
  if(!scene.cuts)return;
  const geo=scene.terrainGeo, a=geo.attributes;
  for(let k=0;k<scene.cuts.length;k++){
    const i=scene.fineStart+k;
    a.position.setY(i,(a.aBaseElev.getX(i)-(scene.state.mode===0?scene.cuts[k]:0))*scene.state.exag);
  }
  a.position.needsUpdate=true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
}

export const dates={
  "2018-08-21_28":"20180905","2021-08-12_19":"20210812",
  "2023-06-11_18":"20230606","2023-08-17_24":"20230820",
  "2023-08-26_0902":"20230827","2024-07-22_29":"20240720"
};
export const displayDate=s=>s.slice(6)+"/"+s.slice(4,6)+"/"+s.slice(0,4);

export function surfaceManager(scene,rgb,mask,onChange){
  const fallback={rgb,mask,date:"20240905",legacy:true};
  const cache=new Map();
  const loader=new THREE.TextureLoader();
  let ticket=0;
  async function prepare(id){
    const date=dates[id];
    if(!date) return fallback;
    if(!cache.has(date))cache.set(date,Promise.all(["rgb","surface"].map(k=>
      loader.loadAsync("./data/episodes/"+date+"-"+k+".webp")
    )).then(([rgb,mask])=>{
      rgb.colorSpace=THREE.SRGBColorSpace;
      rgb.anisotropy=Math.min(8,scene.renderer.capabilities.getMaxAnisotropy());
      mask.colorSpace=THREE.NoColorSpace;
      return {rgb,mask,date,legacy:false};
    }).catch(()=>{cache.delete(date);return fallback}));
    return cache.get(date);
  }
  function apply(data){
    const mat=scene.terrainMesh.material;
    mat.map=data.rgb;
    scene.terrainUniforms.uMaskTex.value=data.mask;
    scene.terrainUniforms.uEpisode.value=data.legacy?0:1;
    sculpt(scene,data.mask);
    scene._initCameraPresets();
    if(scene.view==="field")scene.flyTo("field",true);
    onChange(data);
  }
  async function select(id){
    const req=++ticket;
    if(!cache.has(dates[id])&&scene.terrainMesh.material.map!==rgb)apply(fallback);
    const data=await prepare(id);
    if(req===ticket)apply(data);
  }
  return {prepare,select};
}
