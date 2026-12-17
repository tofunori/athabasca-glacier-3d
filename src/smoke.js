// Visual reconstruction only. No write to the archive or deposition state.
const unit=x=>Math.min(1,Math.max(0,x));

export function resolveSmoke(s,hours,mode="photo",profile="auto",manual=false){
  const i=Math.floor(s.t), f=s.t-i;
  const current=hours?.[Math.round(s.t)]??null;
  const w=k=>(hours?.[k]?.[2]??0)/100;
  // Fade to zero through a gap. Never borrow a photo beyond 30 minutes.
  const evidence=hours?.[i] && hours?.[i+1] ?
    (1-f)*w(i)+f*w(i+1) :
    w(i)*Math.max(0,1-2*f)+w(i+1)*Math.max(0,2*f-1);
  const weight=mode==="photo" && !manual ? unit(evidence) : 0;
  const hasColumn=Number.isFinite(s.daod) && !manual;
  const original=hasColumn?Math.max(0,s.daod):unit(s.plume??0)*(manual ? .95 : .38);
  // Only limit the depicted veil when BOTH blue sky and sharp peaks are present.
  // The cap is an artistic control, never an estimate of observed AOD.
  const tau=original-weight*Math.max(0,original-.07);
  const pm=Math.max(0,s.pm25??0);
  const base=hasColumn ? .18+.58*pm/(pm+80*original+1):.56;
  const low=profile==="diffuse"?-1:profile==="high"?0:
    profile==="low"?1:base*(1-.85*(original>.07?weight:0));
  return {current,weight,original,tau,low,
    sky:1-Math.exp(-.74*tau)};
}
