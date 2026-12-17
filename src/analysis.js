import { fieldPanel } from "./observations.js";
import { opticalLab } from "./optics.js";
import { histories, altitudes, sourceType, isDemo, sun } from "./physics.js";
const fmt=(n,p=2)=>Number.isFinite(n)?n.toLocaleString("fr-CA",{maximumFractionDigits:p}):"—";
const series=[
 ["ta","Température · °C"],["sw","Solaire ↓ · W/m²"],["precip","Précipitations · mm/h"],
 ["pm25","PM₂,₅ · µg/m³"],["depRate","Apport · mg/m²/h"],["depCum","Cumul · mg/m²"],
 ["snowPackMm","Neige · mm éq."],["exposed","Exposé à 2 180 m · mg/m²"]
];
export function analyze(dialog,ep,t,seek,openDay){
  const {bands,bounds}=histories(ep);
  const demo=isDemo(ep);
  const rows=ep.hours.map((h,i)=>({...h,indice:h.plume*100,exposed:bands[1]?.[i].exposed}));
  const n=rows.length-1;
  let ix=Math.round(t);
  const charts=series.filter(([k])=>!ep.isLive||!['pm25','depRate','depCum','exposed'].includes(k))
    .map(item=>demo&&item[0]==='pm25'?['indice','Indice de fumée · /100']:item);
  dialog.innerHTML=`<header><strong>${sourceType(ep)}</strong><button class="pill-btn" id="done">Retour à la scène</button></header>
   <nav class="tabsScience" aria-label="Type d’analyse">
     <button class="pill-btn" data-report="hours">Série horaire</button>
     <button class="pill-btn" data-report="optics">Optique · BioSNICAR</button>
     <button class="pill-btn" data-report="field">Terrain · 2018</button>
   </nav>
   <div id="hours">
   <h2 id="readout"></h2>
   <p>Série originale · une heure par pas · heure de l’Alberta. Les réglages manuels ne modifient pas les données.</p>
   <div class="plots"></div><input type="range" aria-label="Heure de la série" step="1" max="${n}" value="${ix}">
   <section></section></div>
   <div id="optics" hidden></div><div id="field" hidden></div>`;
  let chosenDay=null;
  fieldPanel(dialog.querySelector('#field'),ep,ix,i=>{chosenDay=i;dialog.close()});
  opticalLab(dialog.querySelector('#optics'));
  for(const button of dialog.querySelectorAll('[data-report]')){
    button.onclick=()=>{
      dialog.querySelector("header strong").textContent={
        hours:sourceType(ep),optics:"Expérience · BioSNICAR",field:"Station · HydroShare"
      }[button.dataset.report];
      for(const option of dialog.querySelectorAll('[data-report]')){
        dialog.querySelector('#'+option.dataset.report).hidden=option!==button;
        option.setAttribute('aria-pressed',String(option===button));
      }
      dialog.scrollTop=0;
    };
  }
  dialog.querySelector('[data-report=hours]').click();
  const slider=dialog.querySelector('input'), plots=dialog.querySelector('.plots');
  const update=charts.map(([k,title])=>{
    const v=rows.map(h=>h[k]), values=v.filter(Number.isFinite);
    const lo=Math.min(0,...values), hi=Math.max(0,...values);
    const y=x=>28-26*(x-lo)/(hi-lo||1);
    const div=document.createElement('div');
    div.innerHTML=`<span>${title}<small>${fmt(lo)} à ${fmt(hi)}</small></span>
      <svg viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true">
      <path stroke="#466078" d="M0 ${y(0)}h600"/>
      <path stroke="#8de1ee" fill="none" stroke-width="1.6" d="${v.map((a,i)=>Number.isFinite(a)?((!i||!Number.isFinite(v[i-1]))?"M":"L")+600*i/n+" "+y(a):"").join(" ")}"/>
      <path stroke="#ffbb63" stroke-width="2"/></svg><b></b>`;
    plots.append(div);
    return i=>{
      div.querySelector("b").textContent=fmt(v[i]);
      div.querySelector('path:last-child').setAttribute("d","M"+600*i/n+" 0v30");
    };
  });
  function show(i){
    ix=i;
    slider.value=i;
    const h=rows[i], sol=sun(h.date,h.h,ep.offset);
    dialog.querySelector("h2").textContent=h.date+" · "+h.h+" h  /  Soleil "+fmt(sol.el,1)+"° · azimut "+fmt(sol.az,1)+"°";
    update.forEach(f=>f(i));
    if(ep.isLive)return;
    const b=bands[1][i];
    dialog.querySelector("section").innerHTML=`<h3>Où se trouvent les particules ?</h3>
    <p>Simulation exploratoire en mg/m². Même apport à chaque altitude. Le cumul d’archive inclut les particules enfouies et évacuées. L’arrondi horaire peut créer un écart avec la somme des apports.</p>
    <p>Apport sec ${fmt(h.dryRate)} · humide ${fmt(h.wetRate)} mg/m²/h. Somme des apports depuis le début ${fmt(b.total)} mg/m².</p>
    <table><thead><tr><th>Altitude</th><th>Exposé</th><th>Enfoui</th><th>Évacué</th><th>Neige¹</th></tr></thead><tbody>${bands.map((a,j)=>`<tr><td>${altitudes[j]} m</td>${['exposed','buried','exported','swe'].map(k=>'<td>'+fmt(a[i][k])+'</td>').join('')}</tr>`).join('')}</tbody></table>
    <p>¹ Stock simulé en mm équivalent eau. À 2 180 m, le stock exposé varie de ${fmt(bounds[1][i].exposed)} à ${fmt(bounds[0][i].exposed)} mg/m² quand le coefficient de lessivage passe de 0,5 à 0,1. Ce test de sensibilité ne donne pas un intervalle de confiance.</p>
    <details><summary>Cycle de l’eau et âge de la neige</summary>
    <p>Chaque ligne est un scénario depuis le début de l’épisode. Le stock liquide est limité à 5 % de l’équivalent en eau de la neige solide. L’excédent s’écoule. Tous les volumes sont en mm équivalent eau.</p>
    <table><thead><tr><th>Altitude</th><th>Âge (h)</th><th>Fonte¹</th><th>Liquide</th><th>Écoulé²</th></tr></thead>
    <tbody>${bands.map((a,j)=>'<tr><td>'+altitudes[j]+' m</td><td>'+(a[i].swe?fmt(a[i].ageHours,1):'—')+'</td><td>'+fmt(a[i].melt)+'</td><td>'+fmt(a[i].liquid)+'</td><td>'+fmt(a[i].runoff)+'</td></tr>').join('')}</tbody></table>
    <p>¹ Fonte pendant cette heure. ² Écoulement cumulé. À 2 180 m, les ${fmt(b.waterIn)} mm de précipitations se répartissent entre ${fmt(b.swe)} mm de neige, ${fmt(b.liquid)} mm d’eau retenue et ${fmt(b.runoff)} mm évacués. L’âge moyen est pondéré par la masse de neige.</p></details>
    <p>${demo?"Jasper · feu et dépôts fictifs. Diagnostic radiatif désactivé.":`Δα indicatif de l’archive ${fmt(h.deltaAlpha,5)} · −Δα × SW↓ = ${fmt(b.watts)} W/m² · intégrale ${fmt(b.energy,3)} MJ/m². Hypothèse de moyennes horaires. Calcul indépendant des stocks, sans attribution de fonte.`}</p>`;
  }
  plots.onclick=e=>{
    const svg=e.target.closest("svg");if(!svg)return;
    const r=svg.getBoundingClientRect();
    show(Math.round(n*Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))));
  };
  slider.oninput=()=>show(+slider.value);
  dialog.querySelector("button").onclick=()=>dialog.close();
  dialog.onclose=()=>chosenDay===null?seek(ix):openDay(chosenDay);
  show(ix);dialog.showModal();dialog.scrollTop=0;
}
