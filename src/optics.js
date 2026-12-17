import lut from "./biosnicar.json" with {type:"json"};

export function spectrum(zenith,radius,bc,sw) {
  const row=c=>lut.rows.find(v=>v[0]===zenith&&v[1]===radius&&v[2]===c);
  const a=row(0),b=row(bc);
  if(!a||!b||!Number.isFinite(sw)||sw<0)throw RangeError("Scénario optique hors table");
  return {clean:a[3],polluted:b[3],delta:b[3]-a[3],watts:(a[3]-b[3])*sw,
    nm:lut.nm, reference:a.slice(4), scenario:b.slice(4)};
}

export function opticalLab(root){
  const f=(v,d=3)=>v.toLocaleString('fr-CA',{minimumFractionDigits:d,maximumFractionDigits:d});
  function field(label,arr,key,value){
    return `<label>${label}<select id="${key}">${arr.map(x=>'<option '+(x===value?'selected':'')+'>'+x+'</option>').join('')}</select></label>`;
  }
  root.innerHTML=`<h3>Comment le carbone noir modifie-t-il l’albédo de la neige ?</h3>
    <p>Expérience BioSNICAR indépendante de la chronologie. La concentration dans les deux premiers centimètres est imposée. Aucune conversion directe du dépôt EC + OM en carbone noir.</p>
    <div class="optInputs">
      ${field('Rayon des grains (µm)',[100,250,500,1000],'radius',250)}
      ${field('Carbone noir (ng/g)',[0,10,50,100,500],'bc',100)}
      ${field('Angle zénithal (°)',[30,50,70],'zenith',50)}
      ${field('SW↓ imposé (W/m²)',[0,100,300,500,700,900],'light',500)}
    </div>
    <div class="optResults" aria-live="polite"></div>
    <div class="optPlot"></div>
    <p><strong style="color:#8ee1ef">━  Neige de référence</strong> &nbsp; <strong style="color:#ffbf6b">┅  Scénario choisi</strong><br>Albédo spectral de 0 à 1 selon la longueur d’onde en nm. Les traits relient douze bandes représentatives.</p>
    <details><summary>Hypothèses et valeurs spectrales</summary>
    <p>Neige sèche à grains sphériques, 350 kg/m³, couche de 2 cm sur 1 m de neige propre. Éclairement direct. L’albédo large bande vient du modèle complet à 480 bandes. La différence de flux vaut −Δα × SW↓ à spectre relatif fixé. Elle ne donne pas la fonte mesurée.</p>
    <table class="bandsTable"></table></details>`;
  const el=k=>root.querySelector('#'+k);
  function update(){
    const s=spectrum(+el('zenith').value,+el('radius').value,+el('bc').value,+el('light').value);
    const metric=(label,val)=>'<span>'+label+'<b>'+val+'</b></span>';
    root.querySelector('.optResults').innerHTML=metric('Référence',f(s.clean,4))+metric('Scénario',f(s.polluted,4))+
      metric('Δα',f(s.delta,4))+metric('SW absorbé en plus',f(s.watts,2)+' W/m²');
    const X=n=>40+(n-355)/1800*520,Y=x=>150-x*140;
    const line=(a,color,dash)=>`<polyline points="${a.map((v,i)=>X(s.nm[i])+','+Y(v)).join(' ')}" stroke="${color}" stroke-width="2.4" stroke-dasharray="${dash}" fill="none"/>`;
    root.querySelector('.optPlot').innerHTML=`<svg role="img" aria-label="Albédo spectral de la neige de référence et de la neige du scénario" viewBox="0 0 590 179" width="100%">
      <g fill="#bfd1dc" font-size="13">${[0,.25,.5,.75,1].map(v=>'<path d="M40 '+Y(v)+'h520" stroke="#294656"/><text y="'+(Y(v)+4)+'" x="1">'+f(v,2)+'</text>').join('')}
      ${[355,855,1255,1655,2155].map(n=>'<text x="'+X(n)+'" y="171" text-anchor="middle">'+n+'</text>').join('')}</g>
      ${line(s.reference,'#8ee1ef','none')}${line(s.scenario,'#ffbf6b','5 3')}</svg>`;
    root.querySelector('.bandsTable').innerHTML='<thead><tr><th>nm</th><th>Référence</th><th>Scénario</th></tr></thead><tbody>'+
      s.nm.map((n,i)=>'<tr><td>'+n+'</td><td>'+f(s.reference[i],4)+'</td><td>'+f(s.scenario[i],4)+'</td></tr>').join('')+'</tbody>';
  }
  root.onchange=update;
  update();
}
