import field from "./terrain2018.json" with {type:"json"};
const fmt=(v,d=3)=>v.toLocaleString("fr-CA",{minimumFractionDigits:d,maximumFractionDigits:d});
export function fieldPanel(root,ep,index,seek){
  const linked=ep.id==="2018-08-21_28";
  const data=field.days;
  const metrics={ta:"Air (°C)",rh:"HR (%)",u:"Vent (m/s)",sw:"SW↓ (W/m²)",lw:"LW↓ (W/m²)"};
  root.innerHTML=`<h3>Depuis la moraine · 21–28 août 2018</h3>
    <p>La photo a été prise vers 13 h selon l’horloge de la caméra. L’albédo correspond à la journée entière à la station sur la glace. Le fuseau du fichier photo reste à confirmer.</p>
    <div class="fieldView"><div class="fieldPhoto" role="img"></div>
      <div class="fieldStats"><span id="fieldDate"></span><b id="fieldAlpha"></b>Albédo journalier
        <p id="fieldNote"></p><button class="pill-btn" id="go2018">Voir ce jour en 3D</button></div>
    </div>
    <div class="fieldDays"></div>
    <p>Les barres partent de zéro et atteignent 0,30 au sommet de l’échelle. La couleur indique le jour choisi.</p>
    <details><summary>Concordance avec le fichier horaire de la station</summary>
      <p>192 heures et cinq variables, comparées heure pour heure aux fichiers traités de la station. L’écart moyen absolu et l’écart maximal sont exprimés dans l’unité de chaque variable.</p>
      <table><thead><tr><th>Variable</th><th>Moyen abs.</th><th>Max. abs.</th><th>Hors arrondi</th></tr></thead><tbody>
        ${Object.entries(field.metrics).map(([k,r])=>'<tr><td>'+metrics[k]+'</td><td>'+fmt(r.mae,4)+'</td><td>'+fmt(r.max_abs,4)+'</td><td>'+r.outside_rounding+' / '+r.n+'</td></tr>').join('')}
      </tbody></table>
      <p>La station a déjà servi à construire l’épisode. Cette comparaison vérifie la transcription des données. L’albédo total de la station ne mesure pas séparément l’effet des feux.</p>
    </details>
    <p class="credit">C. Aubry-Wake (2021) · <a href="${field.source}" target="_blank" rel="noopener">HydroShare</a> · CC BY. Photos réduites et série d’albédo traitée, complétée et arrondie.</p>`;
  const photo=root.querySelector(".fieldPhoto");
  photo.style.backgroundImage='url("./terrain2018.webp")';
  const buttons=data.map(({alpha,date},i)=>{
    const b=document.createElement("button");
    b.innerHTML='<span style="height:'+alpha/.30*90+'px">'+fmt(alpha)+'</span>'+date.slice(-2);
    b.setAttribute("aria-label",date+" · albédo "+fmt(alpha));
    b.onclick=()=>select(i);
    root.querySelector('.fieldDays').append(b);
    return b;
  });
  function select(i){
    const day=data[i];
    buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    photo.style.backgroundPosition=(100*(i%4)/3)+"% "+(100*Math.floor(i/4))+"%";
    photo.setAttribute("aria-label","Photographie du glacier Athabasca depuis la moraine, "+day.date);
    root.querySelector('#fieldDate').textContent=day.date.slice(-2)+" août 2018";
    root.querySelector('#fieldAlpha').textContent=fmt(day.alpha,4);
    root.querySelector('#fieldNote').textContent=linked?"La scène s’ouvrira à 13 h.":"Archive de 2018 · le bouton changera d’épisode.";
    root.querySelector('#go2018').onclick=()=>seek(i*24+13);
  }
  select(linked?Math.floor(index/24):0);
}