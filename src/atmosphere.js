// Atmosphere shared by sky, terrain and perimeter. Distances in kilometres.
import * as THREE from "three";

export function atmosphere() {
  let x=75431;
  const bytes=new Uint8Array(48**3);
  for(let i=0;i<bytes.length;i++) {
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    bytes[i]=x & 255;
  }
  const noise=new THREE.Data3DTexture(bytes,48,48,48);
  noise.format=THREE.RedFormat;
  noise.wrapS=noise.wrapT=noise.wrapR=THREE.RepeatWrapping;
  noise.minFilter=noise.magFilter=THREE.LinearFilter;
  noise.needsUpdate=true;
  return {
    uVolumeNoise:{value:noise}, uDeck:{value:new THREE.Vector4()},
    uCloudFlow:{value:new THREE.Vector2()}, uSkyScale:{value:1},
    uLayers:{value:8}, uAerial:{value:0}
  };
}

export function cloudState(uniforms,state,overview,enabled,quality,drift) {
  const low=enabled ? state.cloudLow : 0;
  const humid=Math.max(0,Math.min(1,((state.humidity??65)-66)/34));
  const storm=Math.min(1,state.precipMmH/2);
  // An inferred ceiling relative to the DEM origin, never a measured cloud base.
  const base=1.92-1.09*humid-.25*storm-.22*low;
  uniforms.uDeck.value.set(base,.50+.41*low+.21*storm,low,storm);
  uniforms.uCloudFlow.value.copy(drift).multiplyScalar(.24);
  uniforms.uSkyScale.value=state.exag;
  uniforms.uLayers.value=quality==="high"?14:quality==="economy"?5:9;
  uniforms.uAerial.value=overview;
}

export const deckGLSL = /* glsl */ `
  uniform highp sampler3D uVolumeNoise;
  uniform vec4 uDeck;
  uniform vec2 uCloudFlow;
  uniform float uSkyScale, uAerial;
  uniform int uLayers;

  float alpineDensity(vec3 p) {
    vec3 q=vec3(p.xz-uCloudFlow,p.y*1.6)/48.;
    float a=texture(uVolumeNoise,q*.79).r;
    float b=texture(uVolumeNoise,q*2.17+vec3(.21,.51,.09)).r;
    float c=texture(uVolumeNoise,q*5.7+vec3(.16,.24,.31)).r;
    float coverage=.57*a+.29*b+.14*c;
    float cutoff=.79-.49*uDeck.z;
    float h=(p.y-uDeck.x)/uDeck.y+.47*(a-.5)+.12*(b-.5);
    float gate=smoothstep(-.10,.22,h)*(1.-smoothstep(.62,1.12,h));
    return gate*smoothstep(cutoff-.11,cutoff+.11,coverage);
  }
  float deckShadow(vec3 world, vec3 sun) {
    if (uDeck.z<.015 || sun.y<=.02) return 1.;
    world.y/=uSkyScale;
    float dy=uDeck.x+uDeck.y*.46-world.y;
    if (dy<=0.) return 1.;
    vec3 p=world+sun*(dy/max(.15,sun.y));
    float column=alpineDensity(p)*.66+alpineDensity(p+.24*sun)*.34;
    return 1.-.47*column*uDeck.z*smoothstep(.0,.21,dy);
  }
  vec3 traverseDeck(vec3 rgb, vec3 delta, vec3 sun, float day, float dusk) {
    if (uDeck.z<.015) return rgb;
    vec3 eye=cameraPosition;
    delta.y/=uSkyScale; eye.y/=uSkyScale;
    float L=min(length(delta),26.);
    vec3 rd=delta/max(.0001,length(delta));
    float dy=abs(rd.y)<.0001 ? .0001 : rd.y;
    float a=(uDeck.x-.39*uDeck.y-eye.y)/dy;
    float b=(uDeck.x+1.43*uDeck.y-eye.y)/dy;
    float start=max(0.,min(a,b)), finish=min(L,max(a,b));
    if (finish<=start) return rgb;
    float stepLen=(finish-start)/float(uLayers);
    float integral=0.;
    vec3 scatter=vec3(0.);
    float rim=pow(max(dot(rd,sun),0.),6.);
    for(int i=0;i<14;i++){
      if(i>=uLayers || integral>3.6) break;
      vec3 p=eye+rd*(start+(float(i)+.5)*stepLen);
      float rho=alpineDensity(p);
      if(rho<.002) continue;
      float above=smoothstep(uDeck.x,uDeck.x+uDeck.y,p.y);
      float illumination=(.38+.62*above)*exp(-.82*alpineDensity(p+.36*sun));
      vec3 light=mix(vec3(.20,.245,.30),vec3(.91,.96,1.),illumination+.16*rim);
      light*=mix(vec3(1.),vec3(1.,.70,.51),dusk*.7);
      light*=1.-.28*uDeck.w;
      float extinction=rho*stepLen*(.54+1.20*uDeck.z);
      scatter+=exp(-integral)*(1.-exp(-extinction))*mix(vec3(.005,.010,.018),light,day);
      integral+=extinction;
    }
    float opacity=(1.-exp(-integral));
    // Keep a bounded contribution in scientific overviews, allow mountain
    // occlusion from low cameras. No contribution before a nearby foreground.
    float endpoint=eye.y+delta.y;
    float inCloud=smoothstep(uDeck.x-.38,uDeck.x+.30,endpoint);
    float overhead=smoothstep(.75,2.35,eye.y);
    float distant=smoothstep(13.,25.,length(delta));
    float panorama=max(uAerial,overhead);
    float nearBudget=mix(.095,.84,inCloud);
    float alpha=opacity*mix(nearBudget,.022,panorama)*smoothstep(0.,.68,L);
    // Keep the deck over the distant skyline, soften its edge beyond the block.
    alpha=mix(alpha,opacity*mix(.92,.035,panorama),distant);
    return mix(rgb,scatter/max(.0001,opacity),alpha);
  }
`;
