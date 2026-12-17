(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Zo=i=>Math.min(1,Math.max(0,i));function au(i,e,t="photo",n="auto",s=!1){const r=Math.floor(i.t),a=i.t-r,o=(e==null?void 0:e[Math.round(i.t)])??null,l=h=>{var w;return(((w=e==null?void 0:e[h])==null?void 0:w[2])??0)/100},c=e!=null&&e[r]&&(e!=null&&e[r+1])?(1-a)*l(r)+a*l(r+1):l(r)*Math.max(0,1-2*a)+l(r+1)*Math.max(0,2*a-1),u=t==="photo"&&!s?Zo(c):0,d=Number.isFinite(i.daod)&&!s,f=d?Math.max(0,i.daod):Zo(i.plume??0)*(s?.95:.38),m=f-u*Math.max(0,f-.07),g=Math.max(0,i.pm25??0),v=d?.18+.58*g/(g+80*f+1):.56,p=n==="diffuse"?-1:n==="high"?0:n==="low"?1:v*(1-.85*(f>.07?u:0));return{current:o,weight:u,original:f,tau:m,low:p,sky:1-Math.exp(-.74*m)}}const ou={"2023-08-17_24":[null,null,null,null,null,[0,0,0],[100,14,0],[100,13,0],[100,36,78],[100,44,100],[98,36,77],[100,31,61],[100,19,16],[53,13,0],[81,14,0],[65,10,0],[15,10,0],[96,10,0],[71,12,0],[60,9,0],[71,7,0],[100,8,0],[100,18,0],null,null,null,null,null,null,[0,11,0],[30,20,0],[97,8,0],[0,6,0],[0,17,0],[0,4,0],[0,29,0],[0,53,0],[0,12,0],[0,31,0],[0,5,0],[0,10,0],[0,36,0],[0,11,0],[100,14,0],[95,44,100],[100,39,0],[0,15,0],null,null,null,null,null,null,[0,20,0],[100,5,0],[100,7,0],[68,8,0],[47,44,0],[64,45,91],[53,39,63],[44,45,0],[64,38,0],[93,27,0],[92,24,0],[73,25,38],[93,27,43],[84,36,77],[93,40,93],[90,42,100],[100,38,0],[100,62,0],null,null,null,null,null,null,[0,14,0],[100,43,0],[100,36,0],[65,41,90],[65,38,81],[48,40,54],[0,23,0],[0,9,0],[0,8,0],[0,8,0],[0,7,0],[24,13,0],[62,18,9],[64,22,24],[65,16,2],[80,17,6],[100,15,0],[100,29,0],null,null,null,null,null,null,[0,0,0],[100,20,0],[100,13,0],[64,16,5],[64,15,0],[71,15,0],[93,15,1],[77,13,0],[61,11,0],[71,10,0],[60,10,0],[44,12,0],[47,11,0],[26,14,0],[0,13,0],[41,16,1],[100,17,0],[0,24,0],null,null,null,null,null,null,[0,0,0],[100,21,0],[100,14,0],[0,17,0],[0,18,0],[1,18,0],[25,17,1],[1,19,0],[0,17,0],[0,16,0],[10,21,0],[26,18,0],[23,18,1],[18,19,0],[86,20,18],[60,22,0],[100,25,0],[0,30,0],null,null,null,null,null,null,[0,0,0],[100,42,0],[100,19,0],[76,23,0],[100,32,0],[42,20,9],[95,21,24],[68,19,0],[92,24,0],[47,43,57],[0,30,0],[59,38,70],[82,38,87],[66,30,0],[100,17,9],[82,17,0],[100,25,0],[0,27,0],null,null,null,null,null,null,[0,0,0],[100,46,0],[100,29,0],[0,31,0],[94,35,0],[80,29,0],[89,32,0],[55,29,0],[15,23,0],[30,25,0],[98,33,0],[28,23,0],[42,17,0],[60,30,0],[78,32,0],[100,26,0],[100,25,0],[73,44,0],null],"2023-06-11_18":[null,null,null,null,null,[100,52,0],[95,36,0],[83,38,0],[69,44,0],[91,43,0],[42,36,38],[53,43,0],[67,48,0],[81,44,0],[19,35,1],[25,43,0],[61,44,0],[64,47,0],[60,40,0],[67,46,98],[100,47,100],[98,39,90],[100,41,0],null,null,null,null,null,null,[100,25,0],[99,22,0],[100,27,43],[100,29,50],[100,32,63],[100,33,66],[92,34,70],[100,38,85],[96,31,60],[97,28,49],[99,28,49],[100,35,73],[100,37,81],[100,39,89],[100,38,87],[100,39,89],[99,37,80],[100,28,0],null,null,null,null,null,null,[100,36,0],[94,28,0],[78,32,63],[67,32,62],[67,36,74],[28,36,16],[45,38,46],[63,34,64],[19,35,2],[43,25,19],[62,47,0],[17,43,0],[5,42,0],[29,42,21],[70,41,95],[51,28,32],[33,44,30],[100,42,0],null,null,null,null,null,null,[100,21,0],[100,27,0],[100,25,0],[100,24,0],[100,23,0],[93,19,0],[100,16,0],[100,43,0],[100,48,0],[99,36,0],[92,25,0],[97,23,0],[50,23,0],[100,23,0],[100,26,0],[97,29,0],[100,23,0],[100,22,0],null,null,null,null,null,null,[100,26,0],[100,17,0],[100,19,0],[45,23,0],[9,23,0],[0,25,0],[1,26,0],[0,21,0],[25,26,6],[3,25,0],[46,19,9],[6,25,0],[73,24,32],[46,29,28],[61,32,54],[88,28,48],[71,27,46],[100,25,0],null,null,null,null,null,null,[100,39,0],[99,28,0],[95,29,52],[40,34,0],[57,31,0],[62,35,0],[40,35,0],[23,27,0],[7,24,0],[13,19,0],[1,25,0],[27,36,0],[28,28,0],[52,36,0],[39,35,0],[77,38,0],[74,47,100],[100,42,0],null,null,null,null,null,null,[100,53,0],[100,22,0],[99,49,0],[100,61,0],[74,54,0],[46,55,0],[65,48,0],[39,46,0],[12,50,0],[14,50,0],[60,47,83],[5,39,0],[59,52,81],[97,39,88],[69,30,56],[89,54,100],[100,48,100],[100,42,0],null,null,null,null,null,null,[100,6,0],[100,3,0],[100,3,0],[100,3,0],[100,5,0],[100,3,0],[100,3,0],[100,3,0],[32,4,0],[95,10,0],[51,32,0],[93,27,0],[72,46,0],[74,52,0],[99,51,0],[98,50,0],[100,33,0],[100,31,0],null],"2023-08-26_0902":[null,null,null,null,null,[0,0,0],[100,28,0],[94,16,0],[100,23,29],[100,28,50],[100,28,48],[100,28,49],[98,23,29],[100,19,15],[100,15,1],[100,16,2],[100,16,5],[100,21,21],[100,22,27],[100,18,12],[100,18,12],[100,13,0],[0,20,0],null,null,null,null,null,null,[0,14,0],[100,30,0],[100,16,0],[100,20,17],[100,24,35],[100,27,45],[100,26,41],[100,24,34],[100,18,12],[100,17,8],[100,13,0],[100,19,13],[100,22,25],[100,25,38],[100,29,50],[100,22,26],[100,15,0],[0,22,0],null,null,null,null,null,null,[0,0,0],[100,35,0],[100,15,0],[100,26,40],[100,33,66],[100,32,62],[100,31,58],[100,28,49],[100,27,44],[100,18,12],[100,15,0],[100,17,6],[100,21,24],[100,26,40],[100,32,61],[100,21,22],[100,16,0],[0,20,0],null,null,null,null,null,null,[0,0,0],[100,29,0],[100,13,0],[100,19,14],[100,29,53],[100,28,49],[100,25,37],[100,21,24],[100,19,13],[100,17,6],[100,14,0],[100,16,3],[65,14,0],[28,17,2],[73,20,20],[87,14,0],[100,17,0],[0,20,0],null,null,null,null,null,null,[0,20,0],[100,24,0],[100,11,0],[56,12,0],[88,11,0],[72,9,0],[45,11,0],[3,14,0],[31,14,0],[65,13,0],[7,11,0],[40,12,0],[5,13,0],[2,12,0],[59,14,0],[46,8,0],[100,7,0],[0,0,0],null,null,null,null,null,null,[0,38,0],[0,30,0],[100,16,0],[90,16,0],[69,15,0],[20,21,1],[14,17,0],[27,27,0],[2,29,0],[28,21,0],[93,17,0],[1,14,0],[12,30,0],[91,26,0],[100,21,0],[100,11,0],[100,19,0],[0,20,0],null,null,null,null,null,null,[0,26,0],[100,36,0],[100,28,0],[96,32,0],[100,37,80],[100,41,97],[100,42,100],[100,35,73],[100,33,67],[100,23,29],[100,20,0],[100,24,33],[100,30,56],[100,39,89],[100,48,100],[100,22,27],[100,26,0],[0,20,0],null,null,null,null,null,null,[0,19,0],[100,36,0],[100,20,0],[100,19,0],[100,35,0],[100,26,0],[100,15,0],[100,15,0],[100,15,0],[99,15,0],[100,13,0],[100,13,0],[100,13,0],[100,19,14],[100,21,24],[100,12,0],[100,15,0],[0,0,0],null],"2021-08-12_19":[null,null,null,null,null,[0,56,0],[100,31,0],[100,42,0],[100,43,100],[100,49,100],[100,40,92],[100,40,92],[100,37,83],[100,37,82],[100,37,82],[100,37,82],[100,41,96],[100,43,100],[100,44,100],[100,44,100],[100,44,100],[100,30,0],[100,37,0],null,null,null,null,null,null,[0,47,0],[100,33,0],[100,47,0],[100,49,100],[100,54,100],[100,47,100],[100,51,100],[100,52,100],[100,51,100],[100,50,100],[100,52,100],[100,47,100],[100,39,89],[100,40,93],[100,38,86],[100,38,83],[90,25,0],[100,21,0],null,null,null,null,null,null,[0,0,0],[100,9,0],[100,6,0],[88,6,0],[0,5,0],[0,4,0],[0,5,0],[35,5,0],[0,5,0],[0,5,0],[0,5,0],[0,6,0],[0,6,0],[0,7,0],[0,7,0],[55,5,0],[100,7,0],[100,13,0],null,null,null,null,null,null,[0,7,0],[100,7,0],[1,6,0],[0,7,0],[0,6,0],[0,8,0],[0,6,0],[0,3,0],[0,3,0],[0,4,0],[0,3,0],[0,3,0],[0,4,0],[0,6,0],[0,6,0],[100,5,0],[100,12,0],[100,19,0],null,null,null,null,null,null,[0,0,0],[100,11,0],[99,17,0],[50,13,0],[31,17,0],[41,23,0],[11,20,0],[0,22,0],[45,25,20],[1,21,0],[23,20,2],[0,28,0],[0,30,0],[0,27,0],[0,29,0],[21,26,0],[100,24,0],[100,42,0],null,null,null,null,null,null,[0,0,0],[100,14,0],[100,14,0],[100,41,0],[59,10,0],[100,11,0],[90,10,0],[77,59,0],[94,49,0],[3,44,0],[19,46,0],[20,54,0],[49,50,0],[35,50,34],[55,49,74],[82,49,100],[100,31,0],[100,73,0],null,null,null,null,null,null,[0,20,0],[100,42,0],[100,43,0],[100,44,100],[88,43,100],[98,49,100],[100,47,100],[100,44,100],[100,39,89],[100,31,58],[98,33,65],[66,29,51],[93,30,55],[72,40,92],[53,45,71],[87,41,95],[100,43,0],[37,60,0],null,null,null,null,null,null,[0,0,0],[100,40,0],[100,4,0],[75,23,28],[74,44,100],[35,45,33],[35,45,0],[29,46,0],[6,46,0],[3,46,0],[72,39,89],[83,39,0],[4,44,0],[20,23,0],[0,29,0],[71,48,100],[100,50,0],[99,63,0],null],"2024-07-22_29":[null,null,null,null,null,[100,17,0],[35,13,0],[77,14,0],[2,14,0],[95,12,0],[70,13,0],[28,11,0],[0,15,0],[0,12,0],[0,7,0],[0,11,0],[0,11,0],[0,13,0],[0,7,0],[0,8,0],[23,18,1],[98,17,8],[100,15,0],null,null,null,null,null,null,[100,12,0],[100,11,0],[69,12,0],[100,24,35],[100,27,43],[100,24,34],[100,29,53],[100,29,50],[100,23,29],[100,18,10],[49,24,20],[71,27,44],[58,15,1],[0,8,0],[0,14,0],[0,11,0],[99,13,0],[100,7,0],null,null,null,null,null,null,[100,7,0],[100,4,0],[17,6,0],[0,5,0],[59,6,0],[68,6,0],[69,4,0],[74,4,0],[83,6,0],[0,10,0],[0,9,0],[2,11,0],[6,9,0],[0,9,0],[24,9,0],[27,7,0],[100,21,23],[100,30,0],null,null,null,null,null,null,[0,0,0],[0,16,0],[100,18,0],[0,4,0],[100,14,0],[38,30,0],[57,44,0],[54,45,0],[61,34,0],[81,46,0],[32,40,0],[49,44,61],[19,42,2],[22,39,0],[42,36,0],[100,29,0],[94,33,0],[100,47,0],null,null,null,null,null,null,[100,73,0],[100,38,0],[100,45,0],[83,47,0],[16,46,0],[56,50,0],[46,42,0],[28,36,0],[77,40,0],[94,40,0],[91,40,0],[72,30,0],[70,34,0],[67,43,0],[86,42,0],[99,43,100],[100,36,0],[100,47,0],null,null,null,null,null,null,[100,65,0],[100,33,0],[99,30,0],[100,36,0],[44,34,0],[91,35,0],[49,35,0],[51,33,0],[51,30,0],[3,26,0],[27,28,0],[66,28,0],[76,25,39],[55,26,30],[73,31,61],[91,33,68],[99,28,49],[100,25,0],null,null,null,null,null,null,[100,40,0],[100,21,0],[97,24,0],[100,29,51],[100,27,46],[73,29,51],[88,24,34],[54,19,10],[72,15,0],[74,26,40],[54,23,0],[74,15,0],[5,21,0],[76,23,28],[43,21,11],[64,23,27],[72,21,23],[100,29,0],null,null,null,null,null,null,[100,44,0],[89,19,0],[100,18,0],[90,20,19],[72,15,0],[74,18,13],[43,23,14],[41,12,0],[20,16,0],[11,23,0],[17,30,0],[48,28,0],[13,25,0],[41,26,0],[65,31,56],[65,25,37],[59,29,42],[100,36,0],null]};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const po="172",qi={ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lu=0,Ko=1,cu=2,fc=1,pc=2,Nn=3,Qn=0,Kt=1,pn=2,Kn=0,Yi=1,Ea=2,Jo=3,Qo=4,uu=5,hi=100,hu=101,du=102,fu=103,pu=104,mu=200,gu=201,vu=202,_u=203,wa=204,Ta=205,xu=206,Mu=207,Su=208,yu=209,bu=210,Eu=211,wu=212,Tu=213,Au=214,Aa=0,Ca=1,Ra=2,Zi=3,Pa=4,Da=5,La=6,Ua=7,mc=0,Cu=1,Ru=2,Jn=0,Pu=1,Du=2,Lu=3,gc=4,Uu=5,Iu=6,Nu=7,vc=300,Ki=301,Ji=302,Ia=303,Na=304,Er=306,xr=1e3,Ft=1001,Fa=1002,ln=1003,Fu=1004,Bs=1005,an=1006,Vr=1007,fi=1008,wn=1009,_c=1010,xc=1011,bs=1012,mo=1013,pi=1014,Fn=1015,As=1016,go=1017,vo=1018,Qi=1020,Mc=35902,Sc=1021,yc=1022,on=1023,bc=1024,Ec=1025,$i=1026,es=1027,_o=1028,xo=1029,wc=1030,Mo=1031,So=1033,fr=33776,pr=33777,mr=33778,gr=33779,Oa=35840,Ba=35841,ka=35842,za=35843,Ha=36196,Va=37492,Ga=37496,Wa=37808,Xa=37809,qa=37810,Ya=37811,$a=37812,ja=37813,Za=37814,Ka=37815,Ja=37816,Qa=37817,eo=37818,to=37819,no=37820,io=37821,vr=36492,so=36494,ro=36495,Tc=36283,ao=36284,oo=36285,lo=36286,Ou=3200,Bu=3201,Ac=0,ku=1,rn="",qt="srgb",ts="srgb-linear",Mr="linear",ft="srgb",Ei=7680,el=519,zu=512,Hu=513,Vu=514,Cc=515,Gu=516,Wu=517,Xu=518,qu=519,tl=35044,nl="300 es",On=2e3,Sr=2001;class vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let il=1234567;const Ms=Math.PI/180,Es=180/Math.PI;function is(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function yo(i,e){return(i%e+e)%e}function Yu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $u(i,e,t){return i!==e?(t-i)/(e-i):0}function Ss(i,e,t){return(1-t)*i+t*e}function ju(i,e,t,n){return Ss(i,e,1-Math.exp(-t*n))}function Zu(i,e=1){return e-Math.abs(yo(i,e*2)-e)}function Ku(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eh(i,e){return i+Math.random()*(e-i)}function th(i){return i*(.5-Math.random())}function nh(i){i!==void 0&&(il=i);let e=il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ih(i){return i*Ms}function sh(i){return i*Es}function rh(i){return(i&i-1)===0&&i!==0}function ah(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function oh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lh(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Rc={DEG2RAD:Ms,RAD2DEG:Es,generateUUID:is,clamp:$e,euclideanModulo:yo,mapLinear:Yu,inverseLerp:$u,lerp:Ss,damp:ju,pingpong:Zu,smoothstep:Ku,smootherstep:Ju,randInt:Qu,randFloat:eh,randFloatSpread:th,seededRandom:nh,degToRad:ih,radToDeg:sh,isPowerOfTwo:rh,ceilPowerOfTwo:ah,floorPowerOfTwo:oh,setQuaternionFromProperEuler:lh,normalize:$t,denormalize:zi};class De{constructor(e=0,t=0){De.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(e,t,n,s,r,a,o,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],g=n[8],v=s[0],p=s[3],h=s[6],w=s[1],E=s[4],S=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*v+o*w+l*C,r[3]=a*p+o*E+l*A,r[6]=a*h+o*S+l*R,r[1]=c*v+u*w+d*C,r[4]=c*p+u*E+d*A,r[7]=c*h+u*S+d*R,r[2]=f*v+m*w+g*C,r[5]=f*p+m*E+g*A,r[8]=f*h+m*S+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,m=c*r-a*l,g=t*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gr.makeScale(e,t)),this}rotate(e){return this.premultiply(Gr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gr=new He;function Pc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ch(){const i=ws("canvas");return i.style.display="block",i}const sl={};function Hi(i){i in sl||(sl[i]=!0,console.warn(i))}function uh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function hh(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const rl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fh(){const i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rn?Mr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:rl,fromXYZ:al,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:rl,fromXYZ:al,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}const at=fh();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wi;class ph{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=ws("canvas")),wi.width=e.width,wi.height=e.height;const n=wi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ws("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mh=0;class Dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wr(s[a].image)):r.push(Wr(s[a]))}else r=Wr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ph.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gh=0;class kt extends vi{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Ft,s=Ft,r=an,a=fi,o=on,l=wn,c=kt.DEFAULT_ANISOTROPY,u=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=is(),this.name="",this.source=new Dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case Ft:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case Ft:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=vc;kt.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,n=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],g=l[9],v=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,S=(m+1)/2,C=(h+1)/2,A=(u+f)/4,R=(d+v)/4,N=(g+p)/4;return E>S&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=R/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=N/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=N/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(d-v)/w,this.z=(f-u)/w,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vh extends vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Dc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends vh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lc extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uc extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==m||u!==g){let p=1-o;const h=l*f+c*m+u*g+d*v,w=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const C=Math.sqrt(E),A=Math.atan2(C,h*w);p=Math.sin(p*A)/C,o=Math.sin(o*A)/C}const S=o*w;if(l=l*p+f*S,c=c*p+m*S,u=u*p+g*S,d=d*p+v*S,p===1-o){const C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*m-c*f,e[t+1]=l*g+u*f+c*d-o*m,e[t+2]=c*g+u*m+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"YXZ":this._x=f*u*d+c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"ZXY":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d-f*m*g;break;case"ZYX":this._x=f*u*d-c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d+f*m*g;break;case"YZX":this._x=f*u*d+c*m*g,this._y=c*m*d+f*u*g,this._z=c*u*g-f*m*d,this._w=c*u*d-f*m*g;break;case"XZY":this._x=f*u*d-c*m*g,this._y=c*m*d-f*u*g,this._z=c*u*g+f*m*d,this._w=c*u*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xr.copy(this).projectOnVector(e),this.sub(Xr)}reflect(e){return this.sub(Xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xr=new U,ol=new gi;class Cs{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),zs.subVectors(this.max,ds),Ti.subVectors(e.a,ds),Ai.subVectors(e.b,ds),Ci.subVectors(e.c,ds),Gn.subVectors(Ai,Ti),Wn.subVectors(Ci,Ai),ii.subVectors(Ti,Ci);let t=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ii.z,ii.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ii.z,0,-ii.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ii.y,ii.x,0];return!qr(t,Ti,Ai,Ci,zs)||(t=[1,0,0,0,1,0,0,0,1],!qr(t,Ti,Ai,Ci,zs))?!1:(Hs.crossVectors(Gn,Wn),t=[Hs.x,Hs.y,Hs.z],qr(t,Ti,Ai,Ci,zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Rn=[new U,new U,new U,new U,new U,new U,new U,new U],_n=new U,ks=new Cs,Ti=new U,Ai=new U,Ci=new U,Gn=new U,Wn=new U,ii=new U,ds=new U,zs=new U,Hs=new U,si=new U;function qr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){si.fromArray(i,r);const o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=e.dot(si),c=t.dot(si),u=n.dot(si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const _h=new Cs,fs=new U,Yr=new U;class Rs{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):_h.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);const t=fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Yr)),this.expandByPoint(fs.copy(e.center).sub(Yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new U,$r=new U,Vs=new U,Xn=new U,jr=new U,Gs=new U,Zr=new U;class wr{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$r.copy(e).add(t).multiplyScalar(.5),Vs.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub($r);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Vs),o=Xn.dot(this.direction),l=-Xn.dot(Vs),c=Xn.lengthSq(),u=Math.abs(1-a*a);let d,f,m,g;if(u>0)if(d=a*l-o,f=a*o-l,g=r*u,d>=0)if(f>=-g)if(f<=g){const v=1/u;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($r).addScaledVector(Vs,f),m}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);const n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,s,r){jr.subVectors(t,e),Gs.subVectors(n,e),Zr.crossVectors(jr,Gs);let a=this.direction.dot(Zr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,e);const l=o*this.direction.dot(Gs.crossVectors(Xn,Gs));if(l<0)return null;const c=o*this.direction.dot(jr.cross(Xn));if(c<0||l+c>a)return null;const u=-o*Xn.dot(Zr);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,t,n,s,r,a,o,l,c,u,d,f,m,g,v,p){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,f,m,g,v,p)}set(e,t,n,s,r,a,o,l,c,u,d,f,m,g,v,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ri.setFromMatrixColumn(e,0).length(),r=1/Ri.setFromMatrixColumn(e,1).length(),a=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*u,m=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,g=c*u,v=c*d;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,g=c*u,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,m=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=a*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xh,e,Mh)}lookAt(e,t,n){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),qn.crossVectors(n,nn),qn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),qn.crossVectors(n,nn)),qn.normalize(),Ws.crossVectors(nn,qn),s[0]=qn.x,s[4]=Ws.x,s[8]=nn.x,s[1]=qn.y,s[5]=Ws.y,s[9]=nn.y,s[2]=qn.z,s[6]=Ws.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],h=n[14],w=n[3],E=n[7],S=n[11],C=n[15],A=s[0],R=s[4],N=s[8],y=s[12],M=s[1],P=s[5],X=s[9],B=s[13],Z=s[2],j=s[6],$=s[10],ee=s[14],W=s[3],oe=s[7],V=s[11],Ee=s[15];return r[0]=a*A+o*M+l*Z+c*W,r[4]=a*R+o*P+l*j+c*oe,r[8]=a*N+o*X+l*$+c*V,r[12]=a*y+o*B+l*ee+c*Ee,r[1]=u*A+d*M+f*Z+m*W,r[5]=u*R+d*P+f*j+m*oe,r[9]=u*N+d*X+f*$+m*V,r[13]=u*y+d*B+f*ee+m*Ee,r[2]=g*A+v*M+p*Z+h*W,r[6]=g*R+v*P+p*j+h*oe,r[10]=g*N+v*X+p*$+h*V,r[14]=g*y+v*B+p*ee+h*Ee,r[3]=w*A+E*M+S*Z+C*W,r[7]=w*R+E*P+S*j+C*oe,r[11]=w*N+E*X+S*$+C*V,r[15]=w*y+E*B+S*ee+C*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*m-n*l*m)+v*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*u-r*l*u)+p*(+t*c*d-t*o*m-r*a*d+n*a*m+r*o*u-n*c*u)+h*(-s*o*u-t*l*d+t*o*f+s*a*d-n*a*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],h=e[15],w=d*p*c-v*f*c+v*l*m-o*p*m-d*l*h+o*f*h,E=g*f*c-u*p*c-g*l*m+a*p*m+u*l*h-a*f*h,S=u*v*c-g*d*c+g*o*m-a*v*m-u*o*h+a*d*h,C=g*d*l-u*v*l-g*o*f+a*v*f+u*o*p-a*d*p,A=t*w+n*E+s*S+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=w*R,e[1]=(v*f*r-d*p*r-v*s*m+n*p*m+d*s*h-n*f*h)*R,e[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*h+n*l*h)*R,e[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*m-n*l*m)*R,e[4]=E*R,e[5]=(u*p*r-g*f*r+g*s*m-t*p*m-u*s*h+t*f*h)*R,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*h-t*l*h)*R,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*m+t*l*m)*R,e[8]=S*R,e[9]=(g*d*r-u*v*r-g*n*m+t*v*m+u*n*h-t*d*h)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*h+t*o*h)*R,e[11]=(u*o*r-a*d*r-u*n*c+t*d*c+a*n*m-t*o*m)*R,e[12]=C*R,e[13]=(u*v*s-g*d*s+g*n*f-t*v*f-u*n*p+t*d*p)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*p-t*o*p)*R,e[15]=(a*d*s-u*o*s+u*n*l-t*d*l-a*n*f+t*o*f)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,m=r*u,g=r*d,v=a*u,p=a*d,h=o*d,w=l*c,E=l*u,S=l*d,C=n.x,A=n.y,R=n.z;return s[0]=(1-(v+h))*C,s[1]=(m+S)*C,s[2]=(g-E)*C,s[3]=0,s[4]=(m-S)*A,s[5]=(1-(f+h))*A,s[6]=(p+w)*A,s[7]=0,s[8]=(g+E)*R,s[9]=(p-w)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ri.set(s[0],s[1],s[2]).length();const a=Ri.set(s[4],s[5],s[6]).length(),o=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);const c=1/r,u=1/a,d=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=On){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,g;if(o===On)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Sr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On){const l=this.elements,c=1/(t-e),u=1/(n-s),d=1/(a-r),f=(t+e)*c,m=(n+s)*u;let g,v;if(o===On)g=(a+r)*d,v=-2*d;else if(o===Sr)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ri=new U,xn=new xt,xh=new U(0,0,0),Mh=new U(1,1,1),qn=new U,Ws=new U,nn=new U,ll=new xt,cl=new gi;class Tn{constructor(e=0,t=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cl.setFromEuler(this),this.setFromQuaternion(cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sh=0;const ul=new U,Pi=new gi,Dn=new xt,Xs=new U,ps=new U,yh=new U,bh=new gi,hl=new U(1,0,0),dl=new U(0,1,0),fl=new U(0,0,1),pl={type:"added"},Eh={type:"removed"},Di={type:"childadded",child:null},Kr={type:"childremoved",child:null};class Rt extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new U,t=new Tn,n=new gi,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new He}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(dl,e)}rotateZ(e){return this.rotateOnAxis(fl,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(dl,e)}translateZ(e){return this.translateOnAxis(fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xs.copy(e):Xs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ps,Xs,this.up):Dn.lookAt(Xs,ps,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pl),Di.child=e,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eh),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pl),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,bh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new U(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new U,Ln=new U,Jr=new U,Un=new U,Li=new U,Ui=new U,ml=new U,Qr=new U,ea=new U,ta=new U,na=new St,ia=new St,sa=new St;class Sn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Ln.subVectors(n,t),Jr.subVectors(e,t);const a=Mn.dot(Mn),o=Mn.dot(Ln),l=Mn.dot(Jr),c=Ln.dot(Ln),u=Ln.dot(Jr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(na,r.x),a.addScaledVector(ia,r.y),a.addScaledVector(sa,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Ln.subVectors(e,t),Mn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),Mn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Li.subVectors(s,n),Ui.subVectors(r,n),Qr.subVectors(e,n);const l=Li.dot(Qr),c=Ui.dot(Qr);if(l<=0&&c<=0)return t.copy(n);ea.subVectors(e,s);const u=Li.dot(ea),d=Ui.dot(ea);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Li,a);ta.subVectors(e,r);const m=Li.dot(ta),g=Ui.dot(ta);if(g>=0&&m<=g)return t.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ui,o);const p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return ml.subVectors(r,s),o=(d-u)/(d-u+(m-g)),t.copy(s).addScaledVector(ml,o);const h=1/(p+v+f);return a=v*h,o=f*h,t.copy(n).addScaledVector(Li,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function ra(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=yo(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ra(a,r,e+1/3),this.g=ra(a,r,e),this.b=ra(a,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const n=Nc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return at.fromWorkingColorSpace(Xt.copy(this),e),Math.round($e(Xt.r*255,0,255))*65536+Math.round($e(Xt.g*255,0,255))*256+Math.round($e(Xt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Xt.copy(this),t);const n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=qt){at.fromWorkingColorSpace(Xt.copy(this),e);const t=Xt.r,n=Xt.g,s=Xt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(qs);const n=Ss(Yn.h,qs.h,t),s=Ss(Yn.s,qs.s,t),r=Ss(Yn.l,qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new Ne;Ne.NAMES=Nc;let wh=0;class _i extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Yi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ta,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fc extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new U,Ys=new De;class gt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tl&&(e.usage=this.usage),e}}class Oc extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bc extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class cn extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Th=0;const dn=new xt,aa=new Rt,Ii=new U,sn=new Cs,ms=new Cs,It=new U;class Bt extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pc(e)?Bc:Oc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(sn.min,ms.min),sn.expandByPoint(It),It.addVectors(sn.max,ms.max),sn.expandByPoint(It)):(sn.expandByPoint(ms.min),sn.expandByPoint(ms.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)It.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(e,c),It.add(Ii)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new U,l[N]=new U;const c=new U,u=new U,d=new U,f=new De,m=new De,g=new De,v=new U,p=new U;function h(N,y,M){c.fromBufferAttribute(n,N),u.fromBufferAttribute(n,y),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),u.sub(c),d.sub(c),m.sub(f),g.sub(f);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),o[N].add(v),o[y].add(v),o[M].add(v),l[N].add(p),l[y].add(p),l[M].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,y=w.length;N<y;++N){const M=w[N],P=M.start,X=M.count;for(let B=P,Z=P+X;B<Z;B+=3)h(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new U,S=new U,C=new U,A=new U;function R(N){C.fromBufferAttribute(s,N),A.copy(C);const y=o[N];E.copy(y),E.sub(C.multiplyScalar(C.dot(y))).normalize(),S.crossVectors(A,y);const P=S.dot(l[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,P)}for(let N=0,y=w.length;N<y;++N){const M=w[N],P=M.start,X=M.count;for(let B=P,Z=P+X;B<Z;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let h=0;h<u;h++)f[g++]=c[m++]}return new gt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gl=new xt,ri=new wr,$s=new Rs,vl=new U,js=new U,Zs=new U,Ks=new U,oa=new U,Js=new U,_l=new U,Qs=new U;class Ot extends Rt{constructor(e=new Bt,t=new Fc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(oa.fromBufferAttribute(d,e),a?Js.addScaledVector(oa,u):Js.addScaledVector(oa.sub(t),u))}t.add(Js)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!($s.containsPoint(ri.origin)===!1&&(ri.intersectSphere($s,vl)===null||ri.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(gl.copy(r).invert(),ri.copy(e.ray).applyMatrix4(gl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],h=a[p.materialIndex],w=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,C=E;S<C;S+=3){const A=o.getX(S),R=o.getX(S+1),N=o.getX(S+2);s=er(this,h,e,n,c,u,d,A,R,N),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const w=o.getX(p),E=o.getX(p+1),S=o.getX(p+2);s=er(this,a,e,n,c,u,d,w,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],h=a[p.materialIndex],w=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,C=E;S<C;S+=3){const A=S,R=S+1,N=S+2;s=er(this,h,e,n,c,u,d,A,R,N),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const w=p,E=p+1,S=p+2;s=er(this,a,e,n,c,u,d,w,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Ah(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Qn,o),l===null)return null;Qs.copy(o),Qs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Qs);return c<t.near||c>t.far?null:{distance:c,point:Qs.clone(),object:i}}function er(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,js),i.getVertexPosition(l,Zs),i.getVertexPosition(c,Ks);const u=Ah(i,e,t,n,js,Zs,Ks,_l);if(u){const d=new U;Sn.getBarycoord(_l,js,Zs,Ks,d),s&&(u.uv=Sn.getInterpolatedAttribute(s,o,l,c,d,new De)),r&&(u.uv1=Sn.getInterpolatedAttribute(r,o,l,c,d,new De)),a&&(u.normal=Sn.getInterpolatedAttribute(a,o,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};Sn.getNormal(js,Zs,Ks,f.normal),u.face=f,u.barycoord=d}return u}class Ps extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(d,2));function g(v,p,h,w,E,S,C,A,R,N,y){const M=S/R,P=C/N,X=S/2,B=C/2,Z=A/2,j=R+1,$=N+1;let ee=0,W=0;const oe=new U;for(let V=0;V<$;V++){const Ee=V*P-B;for(let ye=0;ye<j;ye++){const Re=ye*M-X;oe[v]=Re*w,oe[p]=Ee*E,oe[h]=Z,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[p]=0,oe[h]=A>0?1:-1,u.push(oe.x,oe.y,oe.z),d.push(ye/R),d.push(1-V/N),ee+=1}}for(let V=0;V<N;V++)for(let Ee=0;Ee<R;Ee++){const ye=f+Ee+j*V,Re=f+Ee+j*(V+1),q=f+(Ee+1)+j*(V+1),ie=f+(Ee+1)+j*V;l.push(ye,Re,ie),l.push(Re,q,ie),W+=6}o.addGroup(m,W,y),m+=W,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ns(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){const e={};for(let t=0;t<i.length;t++){const n=ns(i[t]);for(const s in n)e[s]=n[s]}return e}function Ch(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Rh={clone:ns,merge:jt};var Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=Ch(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zc extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new U,xl=new De,Ml=new De;class fn extends zc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,xl,Ml),t.subVectors(Ml,xl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ni=-90,Fi=1;class Lh extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(Ni,Fi,e,t);s.layers=this.layers,this.add(s);const r=new fn(Ni,Fi,e,t);r.layers=this.layers,this.add(r);const a=new fn(Ni,Fi,e,t);a.layers=this.layers,this.add(a);const o=new fn(Ni,Fi,e,t);o.layers=this.layers,this.add(o);const l=new fn(Ni,Fi,e,t);l.layers=this.layers,this.add(l);const c=new fn(Ni,Fi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hc extends kt{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Uh extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ps(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Kn});r.uniforms.tEquirect.value=t;const a=new Ot(s,r),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=an),new Lh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Ih extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Sl extends kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ln,u=ln,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const la=new U,Nh=new U,Fh=new He;class jn{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=la.subVectors(n,t).cross(Nh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(la),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Fh.getNormalMatrix(e),s=this.coplanarPoint(la).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Rs,nr=new U;class bo{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],m=s[8],g=s[9],v=s[10],p=s[11],h=s[12],w=s[13],E=s[14],S=s[15];if(n[0].setComponents(l-r,f-c,p-m,S-h).normalize(),n[1].setComponents(l+r,f+c,p+m,S+h).normalize(),n[2].setComponents(l+a,f+u,p+g,S+w).normalize(),n[3].setComponents(l-a,f-u,p-g,S-w).normalize(),n[4].setComponents(l-o,f-d,p-v,S-E).normalize(),t===On)n[5].setComponents(l+o,f+d,p+v,S+E).normalize();else if(t===Sr)n[5].setComponents(o,d,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(nr.x=s.normal.x>0?e.max.x:e.min.x,nr.y=s.normal.y>0?e.max.y:e.min.y,nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vc extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yr=new U,br=new U,yl=new xt,gs=new wr,ir=new Rs,ca=new U,bl=new U;class Oh extends Rt{constructor(e=new Bt,t=new Vc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)yr.fromBufferAttribute(t,s-1),br.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=yr.distanceTo(br);e.setAttribute("lineDistance",new cn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,e.ray.intersectsSphere(ir)===!1)return;yl.copy(s).invert(),gs.copy(e.ray).applyMatrix4(yl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=m,p=g-1;v<p;v+=c){const h=u.getX(v),w=u.getX(v+1),E=sr(this,e,gs,l,h,w);E&&t.push(E)}if(this.isLineLoop){const v=u.getX(g-1),p=u.getX(m),h=sr(this,e,gs,l,v,p);h&&t.push(h)}}else{const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=m,p=g-1;v<p;v+=c){const h=sr(this,e,gs,l,v,v+1);h&&t.push(h)}if(this.isLineLoop){const v=sr(this,e,gs,l,g-1,m);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sr(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(yr.fromBufferAttribute(a,s),br.fromBufferAttribute(a,r),t.distanceSqToSegment(yr,br,ca,bl)>n)return;ca.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ca);if(!(l<e.near||l>e.far))return{distance:l,point:bl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Bh extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const El=new xt,co=new wr,rr=new Rs,ar=new U;class kh extends Rt{constructor(e=new Bt,t=new Bh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=r,e.ray.intersectsSphere(rr)===!1)return;El.copy(s).invert(),co.copy(e.ray).applyMatrix4(El);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,v=m;g<v;g++){const p=c.getX(g);ar.fromBufferAttribute(d,p),wl(ar,p,l,s,e,t,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,v=m;g<v;g++)ar.fromBufferAttribute(d,g),wl(ar,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wl(i,e,t,n,s,r,a){const o=co.distanceSqToPoint(i);if(o<t){const l=new U;co.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class _s extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class zh extends kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gc extends kt{constructor(e,t,n,s,r,a,o,l,c,u=$i){if(u!==$i&&u!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$i&&(n=pi),n===void 0&&u===es&&(n=Qi),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zn extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,m=[],g=[],v=[],p=[];for(let h=0;h<u;h++){const w=h*f-a;for(let E=0;E<c;E++){const S=E*d-r;g.push(S,-w,0),v.push(0,0,1),p.push(E/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<o;w++){const E=w+c*h,S=w+c*(h+1),C=w+1+c*(h+1),A=w+1+c*h;m.push(E,S,A),m.push(S,C,A)}this.setIndex(m),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(v,3)),this.setAttribute("uv",new cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Eo extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new U,f=new U,m=[],g=[],v=[],p=[];for(let h=0;h<=n;h++){const w=[],E=h/n;let S=0;h===0&&a===0?S=.5/t:h===n&&l===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){const A=C/t;d.x=-e*Math.cos(s+A*r)*Math.sin(a+E*o),d.y=e*Math.cos(a+E*o),d.z=e*Math.sin(s+A*r)*Math.sin(a+E*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(A+S,1-E),w.push(c++)}u.push(w)}for(let h=0;h<n;h++)for(let w=0;w<t;w++){const E=u[h][w+1],S=u[h][w],C=u[h+1][w],A=u[h+1][w+1];(h!==0||a>0)&&m.push(E,S,A),(h!==n-1||l<Math.PI)&&m.push(S,C,A)}this.setIndex(m),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(v,3)),this.setAttribute("uv",new cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ua extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hh extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vh extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gh extends Vc{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Tl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Wh{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}}const Xh=new Wh;class wo{constructor(e){this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}wo.DEFAULT_MATERIAL_NAME="__DEFAULT";class qh extends wo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Tl.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=ws("img");function l(){u(),Tl.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Wc extends wo{constructor(e){super(e)}load(e,t,n,s){const r=new kt,a=new qh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Xc extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Yh extends Xc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ha=new xt,Al=new U,Cl=new U;class $h{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Al.setFromMatrixPosition(e.matrixWorld),t.position.copy(Al),Cl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cl),t.updateMatrixWorld(),ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class To extends zc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jh extends $h{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rl extends Xc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new jh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Pl extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Zh extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Dl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kh extends vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Ll(i,e,t,n){const s=Jh(n);switch(t){case Sc:return i*e;case bc:return i*e;case Ec:return i*e*2;case _o:return i*e/s.components*s.byteLength;case xo:return i*e/s.components*s.byteLength;case wc:return i*e*2/s.components*s.byteLength;case Mo:return i*e*2/s.components*s.byteLength;case yc:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case So:return i*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:case za:return Math.max(i,16)*Math.max(e,8)/4;case Oa:case ka:return Math.max(i,8)*Math.max(e,8)/2;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vr:case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oo:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jh(i){switch(i){case wn:case _c:return{byteLength:1,components:1};case bs:case xc:case As:return{byteLength:2,components:1};case go:case vo:return{byteLength:2,components:4};case pi:case mo:case Fn:return{byteLength:4,components:1};case Mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:po}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=po);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qh(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const v=d[m];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$d=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ef=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,uf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Af=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$f=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,op=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_p=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ep=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ap=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:ed,alphahash_pars_fragment:td,alphamap_fragment:nd,alphamap_pars_fragment:id,alphatest_fragment:sd,alphatest_pars_fragment:rd,aomap_fragment:ad,aomap_pars_fragment:od,batching_pars_vertex:ld,batching_vertex:cd,begin_vertex:ud,beginnormal_vertex:hd,bsdfs:dd,iridescence_fragment:fd,bumpmap_pars_fragment:pd,clipping_planes_fragment:md,clipping_planes_pars_fragment:gd,clipping_planes_pars_vertex:vd,clipping_planes_vertex:_d,color_fragment:xd,color_pars_fragment:Md,color_pars_vertex:Sd,color_vertex:yd,common:bd,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:wd,displacementmap_pars_vertex:Td,displacementmap_vertex:Ad,emissivemap_fragment:Cd,emissivemap_pars_fragment:Rd,colorspace_fragment:Pd,colorspace_pars_fragment:Dd,envmap_fragment:Ld,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Id,envmap_pars_vertex:Nd,envmap_physical_pars_fragment:qd,envmap_vertex:Fd,fog_vertex:Od,fog_pars_vertex:Bd,fog_fragment:kd,fog_pars_fragment:zd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:Vd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Wd,lights_pars_begin:Xd,lights_toon_fragment:Yd,lights_toon_pars_fragment:$d,lights_phong_fragment:jd,lights_phong_pars_fragment:Zd,lights_physical_fragment:Kd,lights_physical_pars_fragment:Jd,lights_fragment_begin:Qd,lights_fragment_maps:ef,lights_fragment_end:tf,logdepthbuf_fragment:nf,logdepthbuf_pars_fragment:sf,logdepthbuf_pars_vertex:rf,logdepthbuf_vertex:af,map_fragment:of,map_pars_fragment:lf,map_particle_fragment:cf,map_particle_pars_fragment:uf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:df,morphinstance_vertex:ff,morphcolor_vertex:pf,morphnormal_vertex:mf,morphtarget_pars_vertex:gf,morphtarget_vertex:vf,normal_fragment_begin:_f,normal_fragment_maps:xf,normal_pars_fragment:Mf,normal_pars_vertex:Sf,normal_vertex:yf,normalmap_pars_fragment:bf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:wf,clearcoat_pars_fragment:Tf,iridescence_pars_fragment:Af,opaque_fragment:Cf,packing:Rf,premultiplied_alpha_fragment:Pf,project_vertex:Df,dithering_fragment:Lf,dithering_pars_fragment:Uf,roughnessmap_fragment:If,roughnessmap_pars_fragment:Nf,shadowmap_pars_fragment:Ff,shadowmap_pars_vertex:Of,shadowmap_vertex:Bf,shadowmask_pars_fragment:kf,skinbase_vertex:zf,skinning_pars_vertex:Hf,skinning_vertex:Vf,skinnormal_vertex:Gf,specularmap_fragment:Wf,specularmap_pars_fragment:Xf,tonemapping_fragment:qf,tonemapping_pars_fragment:Yf,transmission_fragment:$f,transmission_pars_fragment:jf,uv_pars_fragment:Zf,uv_pars_vertex:Kf,uv_vertex:Jf,worldpos_vertex:Qf,background_vert:ep,background_frag:tp,backgroundCube_vert:np,backgroundCube_frag:ip,cube_vert:sp,cube_frag:rp,depth_vert:ap,depth_frag:op,distanceRGBA_vert:lp,distanceRGBA_frag:cp,equirect_vert:up,equirect_frag:hp,linedashed_vert:dp,linedashed_frag:fp,meshbasic_vert:pp,meshbasic_frag:mp,meshlambert_vert:gp,meshlambert_frag:vp,meshmatcap_vert:_p,meshmatcap_frag:xp,meshnormal_vert:Mp,meshnormal_frag:Sp,meshphong_vert:yp,meshphong_frag:bp,meshphysical_vert:Ep,meshphysical_frag:wp,meshtoon_vert:Tp,meshtoon_frag:Ap,points_vert:Cp,points_frag:Rp,shadow_vert:Pp,shadow_frag:Dp,sprite_vert:Lp,sprite_frag:Up},ce={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},En={basic:{uniforms:jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ne(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:jt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:jt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ne(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:jt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:jt([ce.points,ce.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:jt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:jt([ce.common,ce.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:jt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:jt([ce.sprite,ce.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:jt([ce.common,ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:jt([ce.lights,ce.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};En.physical={uniforms:jt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const or={r:0,b:0,g:0},oi=new Tn,Ip=new xt;function Np(i,e,t,n,s,r,a){const o=new Ne(0);let l=r===!0?0:1,c,u,d=null,f=0,m=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function v(E){let S=!1;const C=g(E);C===null?h(o,l):C&&C.isColor&&(h(C,1),S=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(E,S){const C=g(S);C&&(C.isCubeTexture||C.mapping===Er)?(u===void 0&&(u=new Ot(new Ps(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:ns(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),oi.copy(S.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(oi)),u.material.toneMapped=at.getTransfer(C.colorSpace)!==ft,(d!==C||f!==C.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=C,f=C.version,m=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ot(new Zn(2,2),new en({name:"BackgroundMaterial",uniforms:ns(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=at.getTransfer(C.colorSpace)!==ft,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||f!==C.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=C,f=C.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,S){E.getRGB(or,kc(i)),n.buffers.color.setClear(or.r,or.g,or.b,S,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,h(o,l)},render:v,addToRenderList:p,dispose:w}}function Fp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(M,P,X,B,Z){let j=!1;const $=d(B,X,P);r!==$&&(r=$,c(r.object)),j=m(M,B,X,Z),j&&g(M,B,X,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(M,P,X,B),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,P,X){const B=X.wireframe===!0;let Z=n[M.id];Z===void 0&&(Z={},n[M.id]=Z);let j=Z[P.id];j===void 0&&(j={},Z[P.id]=j);let $=j[B];return $===void 0&&($=f(l()),j[B]=$),$}function f(M){const P=[],X=[],B=[];for(let Z=0;Z<t;Z++)P[Z]=0,X[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:X,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,P,X,B){const Z=r.attributes,j=P.attributes;let $=0;const ee=X.getAttributes();for(const W in ee)if(ee[W].location>=0){const V=Z[W];let Ee=j[W];if(Ee===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),V===void 0||V.attribute!==Ee||Ee&&V.data!==Ee.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function g(M,P,X,B){const Z={},j=P.attributes;let $=0;const ee=X.getAttributes();for(const W in ee)if(ee[W].location>=0){let V=j[W];V===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));const Ee={};Ee.attribute=V,V&&V.data&&(Ee.data=V.data),Z[W]=Ee,$++}r.attributes=Z,r.attributesNum=$,r.index=B}function v(){const M=r.newAttributes;for(let P=0,X=M.length;P<X;P++)M[P]=0}function p(M){h(M,0)}function h(M,P){const X=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;X[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),Z[M]!==P&&(i.vertexAttribDivisor(M,P),Z[M]=P)}function w(){const M=r.newAttributes,P=r.enabledAttributes;for(let X=0,B=P.length;X<B;X++)P[X]!==M[X]&&(i.disableVertexAttribArray(X),P[X]=0)}function E(M,P,X,B,Z,j,$){$===!0?i.vertexAttribIPointer(M,P,X,Z,j):i.vertexAttribPointer(M,P,X,B,Z,j)}function S(M,P,X,B){v();const Z=B.attributes,j=X.getAttributes(),$=P.defaultAttributeValues;for(const ee in j){const W=j[ee];if(W.location>=0){let oe=Z[ee];if(oe===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){const V=oe.normalized,Ee=oe.itemSize,ye=e.get(oe);if(ye===void 0)continue;const Re=ye.buffer,q=ye.type,ie=ye.bytesPerElement,ge=q===i.INT||q===i.UNSIGNED_INT||oe.gpuType===mo;if(oe.isInterleavedBufferAttribute){const re=oe.data,xe=re.stride,Le=oe.offset;if(re.isInstancedInterleavedBuffer){for(let ze=0;ze<W.locationSize;ze++)h(W.location+ze,re.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ze=0;ze<W.locationSize;ze++)p(W.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let ze=0;ze<W.locationSize;ze++)E(W.location+ze,Ee/W.locationSize,q,V,xe*ie,(Le+Ee/W.locationSize*ze)*ie,ge)}else{if(oe.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)h(W.location+re,oe.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let re=0;re<W.locationSize;re++)p(W.location+re);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let re=0;re<W.locationSize;re++)E(W.location+re,Ee/W.locationSize,q,V,Ee*ie,Ee/W.locationSize*re*ie,ge)}}else if($!==void 0){const V=$[ee];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(W.location,V);break;case 3:i.vertexAttrib3fv(W.location,V);break;case 4:i.vertexAttrib4fv(W.location,V);break;default:i.vertexAttrib1fv(W.location,V)}}}}w()}function C(){N();for(const M in n){const P=n[M];for(const X in P){const B=P[X];for(const Z in B)u(B[Z].object),delete B[Z];delete P[X]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const X in P){const B=P[X];for(const Z in B)u(B[Z].object),delete B[Z];delete P[X]}delete n[M.id]}function R(M){for(const P in n){const X=n[P];if(X[M.id]===void 0)continue;const B=X[M.id];for(const Z in B)u(B[Z].object),delete B[Z];delete X[M.id]}}function N(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function Op(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,n,1)}function l(c,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==on&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const N=R===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fn&&!N)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:C,maxSamples:A}}function kp(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new jn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const w=r?0:n,E=w*4;let S=h.clippingState||null;l.value=S,S=u(g,f,E,m);for(let C=0;C!==E;++C)S[C]=t[C];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const h=m+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<h)&&(p=new Float32Array(h));for(let E=0,S=m;E!==v;++E,S+=4)a.copy(d[E]).applyMatrix4(w,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function zp(i){let e=new WeakMap;function t(a,o){return o===Ia?a.mapping=Ki:o===Na&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ia||o===Na)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Uh(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Gi=4,Ul=[.125,.215,.35,.446,.526,.582],di=20,da=new To,Il=new Ne;let fa=null,pa=0,ma=0,ga=!1;const ui=(1+Math.sqrt(5))/2,Oi=1/ui,Nl=[new U(-ui,Oi,0),new U(ui,Oi,0),new U(-Oi,0,ui),new U(Oi,0,ui),new U(0,ui,-Oi),new U(0,ui,Oi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Fl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fa,pa,ma),this._renderer.xr.enabled=ga,e.scissorTest=!1,lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:As,format:on,colorSpace:ts,depthBuffer:!1},s=Ol(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hp(r)),this._blurMaterial=Vp(r,e,t)}return s}_compileMaterial(e){const t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,da)}_sceneToCubeUV(e,t,n,s){const o=new fn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Il),u.toneMapping=Jn,u.autoClear=!1;const m=new Fc({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new Ot(new Ps,m);let v=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(Il),v=!0);for(let h=0;h<6;h++){const w=h%3;w===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):w===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const E=this._cubeSize;lr(s,w*E,h>2?E:0,E,E),u.setRenderTarget(s),v&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ki||e.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;lr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,da)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nl[(s-r-1)%Nl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ot(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*di-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):di;p>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${di}`);const h=[];let w=0;for(let R=0;R<di;++R){const N=R/v,y=Math.exp(-N*N/2);h.push(y),R===0?w+=y:R<p&&(w+=2*y)}for(let R=0;R<h.length;R++)h[R]=h[R]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const S=this._sizeLods[s],C=3*S*(s>E-Gi?s-E+Gi:0),A=4*(this._cubeSize-S);lr(t,C,A,3*S,2*S),l.setRenderTarget(t),l.render(d,da)}}function Hp(i){const e=[],t=[],n=[];let s=i;const r=i-Gi+1+Ul.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Gi?l=Ul[a-i+Gi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,v=3,p=2,h=1,w=new Float32Array(v*g*m),E=new Float32Array(p*g*m),S=new Float32Array(h*g*m);for(let A=0;A<m;A++){const R=A%3*2/3-1,N=A>2?0:-1,y=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];w.set(y,v*g*A),E.set(f,p*g*A);const M=[A,A,A,A,A,A];S.set(M,h*g*A)}const C=new Bt;C.setAttribute("position",new gt(w,v)),C.setAttribute("uv",new gt(E,p)),C.setAttribute("faceIndex",new gt(S,h)),e.push(C),s>Gi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ol(i,e,t){const n=new mi(i,e,t);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vp(i,e,t){const n=new Float32Array(di),s=new U(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Bl(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function kl(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Ao(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ia||l===Na,u=l===Ki||l===Ji;if(c||u){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Fl(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Fl(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Wp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xp(i,e,t,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)e.update(f[m],i.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const w=m.array;v=m.version;for(let E=0,S=w.length;E<S;E+=3){const C=w[E+0],A=w[E+1],R=w[E+2];f.push(C,A,A,R,R,C)}}else if(g!==void 0){const w=g.array;v=g.version;for(let E=0,S=w.length/3-1;E<S;E+=3){const C=E+0,A=E+1,R=E+2;f.push(C,A,A,R,R,C)}}else return;const p=new(Pc(f)?Bc:Oc)(f,1);p.version=v;const h=r.get(d);h&&e.remove(h),r.set(d,p)}function u(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function qp(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,n,1)}function d(f,m,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/a,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,v,0,g);let h=0;for(let w=0;w<g;w++)h+=m[w]*v[w];t.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Yp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,e,t){const n=new WeakMap,s=new St;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let M=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),p===!0&&(S=3);let C=o.attributes.position.count*S,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const R=new Float32Array(C*A*4*d),N=new Lc(R,C,A,d);N.type=Fn,N.needsUpdate=!0;const y=S*4;for(let P=0;P<d;P++){const X=h[P],B=w[P],Z=E[P],j=C*A*4*P;for(let $=0;$<X.count;$++){const ee=$*y;g===!0&&(s.fromBufferAttribute(X,$),R[j+ee+0]=s.x,R[j+ee+1]=s.y,R[j+ee+2]=s.z,R[j+ee+3]=0),v===!0&&(s.fromBufferAttribute(B,$),R[j+ee+4]=s.x,R[j+ee+5]=s.y,R[j+ee+6]=s.z,R[j+ee+7]=0),p===!0&&(s.fromBufferAttribute(Z,$),R[j+ee+8]=s.x,R[j+ee+9]=s.y,R[j+ee+10]=s.z,R[j+ee+11]=Z.itemSize===4?s.w:1)}}f={count:d,texture:N,size:new De(C,A)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function jp(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Yc=new kt,zl=new Gc(1,1),$c=new Lc,jc=new Uc,Zc=new Hc,Hl=[],Vl=[],Gl=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function ss(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Hl[s];if(r===void 0&&(r=new Float32Array(s),Hl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tr(i,e){let t=Vl[e];t===void 0&&(t=new Int32Array(e),Vl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function e0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;Xl.set(n),i.uniformMatrix2fv(this.addr,!1,Xl),Dt(t,n)}}function t0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;Wl.set(n),i.uniformMatrix3fv(this.addr,!1,Wl),Dt(t,n)}}function n0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;Gl.set(n),i.uniformMatrix4fv(this.addr,!1,Gl),Dt(t,n)}}function i0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function r0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function a0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function o0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function c0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function u0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function h0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zl.compareFunction=Cc,r=zl):r=Yc,t.setTexture2D(e||r,s)}function d0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jc,s)}function f0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zc,s)}function p0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$c,s)}function m0(i){switch(i){case 5126:return Zp;case 35664:return Kp;case 35665:return Jp;case 35666:return Qp;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(i,e){i.uniform1fv(this.addr,e)}function v0(i,e){const t=ss(e,this.size,2);i.uniform2fv(this.addr,t)}function _0(i,e){const t=ss(e,this.size,3);i.uniform3fv(this.addr,t)}function x0(i,e){const t=ss(e,this.size,4);i.uniform4fv(this.addr,t)}function M0(i,e){const t=ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S0(i,e){const t=ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function y0(i,e){const t=ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b0(i,e){i.uniform1iv(this.addr,e)}function E0(i,e){i.uniform2iv(this.addr,e)}function w0(i,e){i.uniform3iv(this.addr,e)}function T0(i,e){i.uniform4iv(this.addr,e)}function A0(i,e){i.uniform1uiv(this.addr,e)}function C0(i,e){i.uniform2uiv(this.addr,e)}function R0(i,e){i.uniform3uiv(this.addr,e)}function P0(i,e){i.uniform4uiv(this.addr,e)}function D0(i,e,t){const n=this.cache,s=e.length,r=Tr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Yc,r[a])}function L0(i,e,t){const n=this.cache,s=e.length,r=Tr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jc,r[a])}function U0(i,e,t){const n=this.cache,s=e.length,r=Tr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Zc,r[a])}function I0(i,e,t){const n=this.cache,s=e.length,r=Tr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$c,r[a])}function N0(i){switch(i){case 5126:return g0;case 35664:return v0;case 35665:return _0;case 35666:return x0;case 35674:return M0;case 35675:return S0;case 35676:return y0;case 5124:case 35670:return b0;case 35667:case 35671:return E0;case 35668:case 35672:return w0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return I0}}class F0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m0(t.type)}}class O0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N0(t.type)}}class B0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function ql(i,e){i.seq.push(e),i.map[e.id]=e}function k0(i,e,t){const n=i.name,s=n.length;for(va.lastIndex=0;;){const r=va.exec(n),a=va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ql(t,c===void 0?new F0(o,i,e):new O0(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new B0(o),ql(t,d)),t=d}}}class _r{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);k0(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Yl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const z0=37297;let H0=0;function V0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const $l=new He;function G0(i){at._getMatrix($l,at.workingColorSpace,i);const e=`mat3( ${$l.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+V0(i.getShaderSource(e),a)}else return s}function W0(i,e){const t=G0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function X0(i,e){let t;switch(e){case Pu:t="Linear";break;case Du:t="Reinhard";break;case Lu:t="Cineon";break;case gc:t="ACESFilmic";break;case Iu:t="AgX";break;case Nu:t="Neutral";break;case Uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cr=new U;function q0(){at.getLuminanceCoefficients(cr);const i=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function $0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function j0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xs(i){return i!==""}function Zl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function uo(i){return i.replace(Z0,J0)}const K0=new Map;function J0(i,e){let t=We[e];if(t===void 0){const n=K0.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return uo(t)}const Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(i){return i.replace(Q0,em)}function em(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ql(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function nm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case Ji:e="ENVMAP_TYPE_CUBE";break;case Er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function im(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:e="ENVMAP_MODE_REFRACTION";break}return e}function sm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mc:e="ENVMAP_BLENDING_MULTIPLY";break;case Cu:e="ENVMAP_BLENDING_MIX";break;case Ru:e="ENVMAP_BLENDING_ADD";break}return e}function rm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function am(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=tm(t),c=nm(t),u=im(t),d=sm(t),f=rm(t),m=Y0(t),g=$0(r),v=s.createProgram();let p,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xs).join(`
`),h.length>0&&(h+=`
`)):(p=[Ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),h=[Ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?We.tonemapping_pars_fragment:"",t.toneMapping!==Jn?X0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,W0("linearToOutputTexel",t.outputColorSpace),q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),a=uo(a),a=Zl(a,t),a=Kl(a,t),o=uo(o),o=Zl(o,t),o=Kl(o,t),a=Jl(a),o=Jl(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=w+p+a,S=w+h+o,C=Yl(s,s.VERTEX_SHADER,E),A=Yl(s,s.FRAGMENT_SHADER,S);s.attachShader(v,C),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(P){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(C).trim(),Z=s.getShaderInfoLog(A).trim();let j=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,A);else{const ee=jl(s,C,"vertex"),W=jl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+ee+`
`+W)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(B===""||Z==="")&&($=!1);$&&(P.diagnostics={runnable:j,programLog:X,vertexShader:{log:B,prefix:p},fragmentShader:{log:Z,prefix:h}})}s.deleteShader(C),s.deleteShader(A),N=new _r(s,v),y=j0(s,v)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,z0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}let om=0;class lm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new cm(e),t.set(e,n)),n}}class cm{constructor(e){this.id=om++,this.code=e,this.usedTimes=0}}function um(i,e,t,n,s,r,a){const o=new Ic,l=new lm,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,P,X,B){const Z=X.fog,j=B.geometry,$=y.isMeshStandardMaterial?X.environment:null,ee=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),W=ee&&ee.mapping===Er?ee.image.height:null,oe=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const V=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ee=V!==void 0?V.length:0;let ye=0;j.morphAttributes.position!==void 0&&(ye=1),j.morphAttributes.normal!==void 0&&(ye=2),j.morphAttributes.color!==void 0&&(ye=3);let Re,q,ie,ge;if(oe){const it=En[oe];Re=it.vertexShader,q=it.fragmentShader}else Re=y.vertexShader,q=y.fragmentShader,l.update(y),ie=l.getVertexShaderID(y),ge=l.getFragmentShaderID(y);const re=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,ze=B.isBatchedMesh===!0,ot=!!y.map,Ie=!!y.matcap,lt=!!ee,D=!!y.aoMap,zt=!!y.lightMap,Xe=!!y.bumpMap,qe=!!y.normalMap,we=!!y.displacementMap,ut=!!y.emissiveMap,Me=!!y.metalnessMap,T=!!y.roughnessMap,_=y.anisotropy>0,F=y.clearcoat>0,K=y.dispersion>0,Q=y.iridescence>0,Y=y.sheen>0,Te=y.transmission>0,de=_&&!!y.anisotropyMap,ve=F&&!!y.clearcoatMap,Ke=F&&!!y.clearcoatNormalMap,ne=F&&!!y.clearcoatRoughnessMap,_e=Q&&!!y.iridescenceMap,be=Q&&!!y.iridescenceThicknessMap,Fe=Y&&!!y.sheenColorMap,pe=Y&&!!y.sheenRoughnessMap,je=!!y.specularMap,Oe=!!y.specularColorMap,ht=!!y.specularIntensityMap,L=Te&&!!y.transmissionMap,ue=Te&&!!y.thicknessMap,G=!!y.gradientMap,J=!!y.alphaMap,he=y.alphaTest>0,le=!!y.alphaHash,Be=!!y.extensions;let _t=Jn;y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(_t=i.toneMapping);const Lt={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:Re,fragmentShader:q,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:ge,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:ze,batchingColor:ze&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ts,alphaToCoverage:!!y.alphaToCoverage,map:ot,matcap:Ie,envMap:lt,envMapMode:lt&&ee.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:zt,bumpMap:Xe,normalMap:qe,displacementMap:f&&we,emissiveMap:ut,normalMapObjectSpace:qe&&y.normalMapType===ku,normalMapTangentSpace:qe&&y.normalMapType===Ac,metalnessMap:Me,roughnessMap:T,anisotropy:_,anisotropyMap:de,clearcoat:F,clearcoatMap:ve,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ne,dispersion:K,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:be,sheen:Y,sheenColorMap:Fe,sheenRoughnessMap:pe,specularMap:je,specularColorMap:Oe,specularIntensityMap:ht,transmission:Te,transmissionMap:L,thicknessMap:ue,gradientMap:G,opaque:y.transparent===!1&&y.blending===Yi&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:he,alphaHash:le,combine:y.combine,mapUv:ot&&v(y.map.channel),aoMapUv:D&&v(y.aoMap.channel),lightMapUv:zt&&v(y.lightMap.channel),bumpMapUv:Xe&&v(y.bumpMap.channel),normalMapUv:qe&&v(y.normalMap.channel),displacementMapUv:we&&v(y.displacementMap.channel),emissiveMapUv:ut&&v(y.emissiveMap.channel),metalnessMapUv:Me&&v(y.metalnessMap.channel),roughnessMapUv:T&&v(y.roughnessMap.channel),anisotropyMapUv:de&&v(y.anisotropyMap.channel),clearcoatMapUv:ve&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:pe&&v(y.sheenRoughnessMap.channel),specularMapUv:je&&v(y.specularMap.channel),specularColorMapUv:Oe&&v(y.specularColorMap.channel),specularIntensityMapUv:ht&&v(y.specularIntensityMap.channel),transmissionMapUv:L&&v(y.transmissionMap.channel),thicknessMapUv:ue&&v(y.thicknessMap.channel),alphaMapUv:J&&v(y.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(qe||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(ot||J),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:xe,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:ye,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:ot&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===ft,decodeVideoTextureEmissive:ut&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pn,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Be&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&y.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function h(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(w(M,y),E(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function E(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const M=g[y.type];let P;if(M){const X=En[M];P=Rh.clone(X.uniforms)}else P=y.uniforms;return P}function C(y,M){let P;for(let X=0,B=u.length;X<B;X++){const Z=u[X];if(Z.cacheKey===M){P=Z,++P.usedTimes;break}}return P===void 0&&(P=new am(i,M,y,r),u.push(P)),P}function A(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function R(y){l.remove(y)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:N}}function hm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ec(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,m,g,v,p){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=p),e++,h}function o(d,f,m,g,v,p){const h=a(d,f,m,g,v,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):t.push(h)}function l(d,f,m,g,v,p){const h=a(d,f,m,g,v,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||dm),n.length>1&&n.sort(f||ec),s.length>1&&s.sort(f||ec)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function fm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new tc,i.set(n,[a])):s>=r.length?(a=new tc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function pm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ne};break;case"SpotLight":t={position:new U,direction:new U,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function mm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let gm=0;function vm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _m(i){const e=new pm,t=mm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new xt,a=new xt;function o(c){let u=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,v=0,p=0,h=0,w=0,E=0,S=0,C=0,A=0,R=0;c.sort(vm);for(let y=0,M=c.length;y<M;y++){const P=c[y],X=P.color,B=P.intensity,Z=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=X.r*B,d+=X.g*B,f+=X.b*B;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],B);R++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=$,m++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(X).multiplyScalar(B),$.distance=Z,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[v]=$;const ee=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,ee.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=ee.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=j,S++}v++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(X).multiplyScalar(B),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=$,p++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const ee=P.shadow,W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=$,g++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(B),$.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[h]=$,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const N=n.hash;(N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==p||N.hemiLength!==h||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==S||N.numSpotMaps!==C||N.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=p,N.hemiLength=h,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=S,N.numSpotMaps=C,N.numLightProbes=R,n.version=gm++)}function l(c,u){let d=0,f=0,m=0,g=0,v=0;const p=u.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){const E=c[h];if(E.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(E.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function nc(i){const e=new _m(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function xm(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new nc(i),e.set(s,[o])):r>=a.length?(o=new nc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ym(i,e,t){let n=new bo;const s=new De,r=new De,a=new St,o=new Hh({depthPacking:Bu}),l=new Vh,c={},u=t.maxTextureSize,d={[Qn]:Kt,[Kt]:Qn,[pn]:pn},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Mm,fragmentShader:Sm}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ot(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let h=this.type;this.render=function(A,R,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Kn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const B=h!==Nn&&this.type===Nn,Z=h===Nn&&this.type!==Nn;for(let j=0,$=A.length;j<$;j++){const ee=A[j],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const oe=W.getFrameExtents();if(s.multiply(oe),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,W.mapSize.y=r.y)),W.map===null||B===!0||Z===!0){const Ee=this.type!==Nn?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new mi(s.x,s.y,Ee),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const V=W.getViewportCount();for(let Ee=0;Ee<V;Ee++){const ye=W.getViewport(Ee);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),X.viewport(a),W.updateMatrices(ee,Ee),n=W.getFrustum(),S(R,N,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Nn&&w(W,N),W.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(y,M,P)};function w(A,R){const N=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,N,f,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,N,m,v,null)}function E(A,R,N,y){let M=null;const P=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=N.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const X=M.uuid,B=R.uuid;let Z=c[X];Z===void 0&&(Z={},c[X]=Z);let j=Z[B];j===void 0&&(j=M.clone(),Z[B]=j,R.addEventListener("dispose",C)),M=j}if(M.visible=R.visible,M.wireframe=R.wireframe,y===Nn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=i.properties.get(M);X.light=N}return M}function S(A,R,N,y,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Nn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);const B=e.update(A),Z=A.material;if(Array.isArray(Z)){const j=B.groups;for(let $=0,ee=j.length;$<ee;$++){const W=j[$],oe=Z[W.materialIndex];if(oe&&oe.visible){const V=E(A,oe,y,M);A.onBeforeShadow(i,A,R,N,B,V,W),i.renderBufferDirect(N,null,B,V,A,W),A.onAfterShadow(i,A,R,N,B,V,W)}}}else if(Z.visible){const j=E(A,Z,y,M);A.onBeforeShadow(i,A,R,N,B,j,null),i.renderBufferDirect(N,null,B,j,A,null),A.onAfterShadow(i,A,R,N,B,j,null)}}const X=A.children;for(let B=0,Z=X.length;B<Z;B++)S(X[B],R,N,y,M)}function C(A){A.target.removeEventListener("dispose",C);for(const N in c){const y=c[N],M=A.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const bm={[Aa]:Ca,[Ra]:La,[Pa]:Ua,[Zi]:Da,[Ca]:Aa,[La]:Ra,[Ua]:Pa,[Da]:Zi};function Em(i,e){function t(){let L=!1;const ue=new St;let G=null;const J=new St(0,0,0,0);return{setMask:function(he){G!==he&&!L&&(i.colorMask(he,he,he,he),G=he)},setLocked:function(he){L=he},setClear:function(he,le,Be,_t,Lt){Lt===!0&&(he*=_t,le*=_t,Be*=_t),ue.set(he,le,Be,_t),J.equals(ue)===!1&&(i.clearColor(he,le,Be,_t),J.copy(ue))},reset:function(){L=!1,G=null,J.set(-1,0,0,0)}}}function n(){let L=!1,ue=!1,G=null,J=null,he=null;return{setReversed:function(le){if(ue!==le){const Be=e.get("EXT_clip_control");ue?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const _t=he;he=null,this.setClear(_t)}ue=le},getReversed:function(){return ue},setTest:function(le){le?re(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(le){G!==le&&!L&&(i.depthMask(le),G=le)},setFunc:function(le){if(ue&&(le=bm[le]),J!==le){switch(le){case Aa:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=le}},setLocked:function(le){L=le},setClear:function(le){he!==le&&(ue&&(le=1-le),i.clearDepth(le),he=le)},reset:function(){L=!1,G=null,J=null,he=null,ue=!1}}}function s(){let L=!1,ue=null,G=null,J=null,he=null,le=null,Be=null,_t=null,Lt=null;return{setTest:function(it){L||(it?re(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(it){ue!==it&&!L&&(i.stencilMask(it),ue=it)},setFunc:function(it,Jt,tn){(G!==it||J!==Jt||he!==tn)&&(i.stencilFunc(it,Jt,tn),G=it,J=Jt,he=tn)},setOp:function(it,Jt,tn){(le!==it||Be!==Jt||_t!==tn)&&(i.stencilOp(it,Jt,tn),le=it,Be=Jt,_t=tn)},setLocked:function(it){L=it},setClear:function(it){Lt!==it&&(i.clearStencil(it),Lt=it)},reset:function(){L=!1,ue=null,G=null,J=null,he=null,le=null,Be=null,_t=null,Lt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,w=null,E=null,S=null,C=null,A=null,R=new Ne(0,0,0),N=0,y=!1,M=null,P=null,X=null,B=null,Z=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ee=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=ee>=2);let oe=null,V={};const Ee=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Re=new St().fromArray(Ee),q=new St().fromArray(ye);function ie(L,ue,G,J){const he=new Uint8Array(4),le=i.createTexture();i.bindTexture(L,le),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<G;Be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ue+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return le}const ge={};ge[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Zi),Xe(!1),qe(Ko),re(i.CULL_FACE),D(Kn);function re(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function xe(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Le(L,ue){return d[L]!==ue?(i.bindFramebuffer(L,ue),d[L]=ue,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ze(L,ue){let G=m,J=!1;if(L){G=f.get(ue),G===void 0&&(G=[],f.set(ue,G));const he=L.textures;if(G.length!==he.length||G[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Be=he.length;le<Be;le++)G[le]=i.COLOR_ATTACHMENT0+le;G.length=he.length,J=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,J=!0);J&&i.drawBuffers(G)}function ot(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const Ie={[hi]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};Ie[fu]=i.MIN,Ie[pu]=i.MAX;const lt={[mu]:i.ZERO,[gu]:i.ONE,[vu]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[xu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[Ta]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Eu]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function D(L,ue,G,J,he,le,Be,_t,Lt,it){if(L===Kn){v===!0&&(xe(i.BLEND),v=!1);return}if(v===!1&&(re(i.BLEND),v=!0),L!==uu){if(L!==p||it!==y){if((h!==hi||S!==hi)&&(i.blendEquation(i.FUNC_ADD),h=hi,S=hi),it)switch(L){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.ONE,i.ONE);break;case Jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,E=null,C=null,A=null,R.set(0,0,0),N=0,p=L,y=it}return}he=he||ue,le=le||G,Be=Be||J,(ue!==h||he!==S)&&(i.blendEquationSeparate(Ie[ue],Ie[he]),h=ue,S=he),(G!==w||J!==E||le!==C||Be!==A)&&(i.blendFuncSeparate(lt[G],lt[J],lt[le],lt[Be]),w=G,E=J,C=le,A=Be),(_t.equals(R)===!1||Lt!==N)&&(i.blendColor(_t.r,_t.g,_t.b,Lt),R.copy(_t),N=Lt),p=L,y=!1}function zt(L,ue){L.side===pn?xe(i.CULL_FACE):re(i.CULL_FACE);let G=L.side===Kt;ue&&(G=!G),Xe(G),L.blending===Yi&&L.transparent===!1?D(Kn):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ut(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function qe(L){L!==lu?(re(i.CULL_FACE),L!==P&&(L===Ko?i.cullFace(i.BACK):L===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),P=L}function we(L){L!==X&&($&&i.lineWidth(L),X=L)}function ut(L,ue,G){L?(re(i.POLYGON_OFFSET_FILL),(B!==ue||Z!==G)&&(i.polygonOffset(ue,G),B=ue,Z=G)):xe(i.POLYGON_OFFSET_FILL)}function Me(L){L?re(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function T(L){L===void 0&&(L=i.TEXTURE0+j-1),oe!==L&&(i.activeTexture(L),oe=L)}function _(L,ue,G){G===void 0&&(oe===null?G=i.TEXTURE0+j-1:G=oe);let J=V[G];J===void 0&&(J={type:void 0,texture:void 0},V[G]=J),(J.type!==L||J.texture!==ue)&&(oe!==G&&(i.activeTexture(G),oe=G),i.bindTexture(L,ue||ge[L]),J.type=L,J.texture=ue)}function F(){const L=V[oe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Fe(L){Re.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Re.copy(L))}function pe(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function je(L,ue){let G=c.get(ue);G===void 0&&(G=new WeakMap,c.set(ue,G));let J=G.get(L);J===void 0&&(J=i.getUniformBlockIndex(ue,L.name),G.set(L,J))}function Oe(L,ue){const J=c.get(ue).get(L);l.get(ue)!==J&&(i.uniformBlockBinding(ue,J,L.__bindingPointIndex),l.set(ue,J))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},oe=null,V={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,w=null,E=null,S=null,C=null,A=null,R=new Ne(0,0,0),N=0,y=!1,M=null,P=null,X=null,B=null,Z=null,Re.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:xe,bindFramebuffer:Le,drawBuffers:ze,useProgram:ot,setBlending:D,setMaterial:zt,setFlipSided:Xe,setCullFace:qe,setLineWidth:we,setPolygonOffset:ut,setScissorTest:Me,activeTexture:T,bindTexture:_,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:_e,texImage3D:be,updateUBOMapping:je,uniformBlockBinding:Oe,texStorage2D:Ke,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:Te,compressedTexSubImage2D:de,compressedTexSubImage3D:ve,scissor:Fe,viewport:pe,reset:ht}}function wm(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return m?new OffscreenCanvas(T,_):ws("canvas")}function v(T,_,F){let K=1;const Q=Me(T);if((Q.width>F||Q.height>F)&&(K=F/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(K*Q.width),Te=Math.floor(K*Q.height);d===void 0&&(d=g(Y,Te));const de=_?g(Y,Te):d;return de.width=Y,de.height=Te,de.getContext("2d").drawImage(T,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Te+")."),de}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function p(T){return T.generateMipmaps}function h(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,_,F,K,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=_;if(_===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),_===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),_===i.RGBA){const Te=Q?Mr:at.getTransfer(K);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=Te===ft?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(T,_){let F;return T?_===null||_===pi||_===Qi?F=i.DEPTH24_STENCIL8:_===Fn?F=i.DEPTH32F_STENCIL8:_===bs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===pi||_===Qi?F=i.DEPTH_COMPONENT24:_===Fn?F=i.DEPTH_COMPONENT32F:_===bs&&(F=i.DEPTH_COMPONENT16),F}function C(T,_){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==ln&&T.minFilter!==an?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function A(T){const _=T.target;_.removeEventListener("dispose",A),N(_),_.isVideoTexture&&u.delete(_)}function R(T){const _=T.target;_.removeEventListener("dispose",R),M(_)}function N(T){const _=n.get(T);if(_.__webglInit===void 0)return;const F=T.source,K=f.get(F);if(K){const Q=K[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(T),Object.keys(K).length===0&&f.delete(F)}n.remove(T)}function y(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const F=T.source,K=f.get(F);delete K[_.__cacheKey],a.memory.textures--}function M(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let Q=0;Q<_.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=T.textures;for(let K=0,Q=F.length;K<Q;K++){const Y=n.get(F[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[K])}n.remove(T)}let P=0;function X(){P=0}function B(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function Z(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function j(T,_){const F=n.get(T);if(T.isVideoTexture&&we(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,T,_);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function $(T,_){const F=n.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function ee(T,_){const F=n.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function W(T,_){const F=n.get(T);if(T.version>0&&F.__version!==T.version){ie(F,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}const oe={[xr]:i.REPEAT,[Ft]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},V={[ln]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Ee={[zu]:i.NEVER,[qu]:i.ALWAYS,[Hu]:i.LESS,[Cc]:i.LEQUAL,[Vu]:i.EQUAL,[Xu]:i.GEQUAL,[Gu]:i.GREATER,[Wu]:i.NOTEQUAL};function ye(T,_){if(_.type===Fn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===an||_.magFilter===Vr||_.magFilter===Bs||_.magFilter===fi||_.minFilter===an||_.minFilter===Vr||_.minFilter===Bs||_.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,oe[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,oe[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,V[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,V[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==Bs&&_.minFilter!==fi||_.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Re(T,_){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",A));const K=_.source;let Q=f.get(K);Q===void 0&&(Q={},f.set(K,Q));const Y=Z(_);if(Y!==T.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[Y].usedTimes++;const Te=Q[T.__cacheKey];Te!==void 0&&(Q[T.__cacheKey].usedTimes--,Te.usedTimes===0&&y(_)),T.__cacheKey=Y,T.__webglTexture=Q[Y].texture}return F}function q(T,_,F){let K=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=i.TEXTURE_3D);const Q=Re(T,_),Y=_.source;t.bindTexture(K,T.__webglTexture,i.TEXTURE0+F);const Te=n.get(Y);if(Y.version!==Te.__version||Q===!0){t.activeTexture(i.TEXTURE0+F);const de=at.getPrimaries(at.workingColorSpace),ve=_.colorSpace===rn?null:at.getPrimaries(_.colorSpace),Ke=_.colorSpace===rn||de===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ne=v(_.image,!1,s.maxTextureSize);ne=ut(_,ne);const _e=r.convert(_.format,_.colorSpace),be=r.convert(_.type);let Fe=E(_.internalFormat,_e,be,_.colorSpace,_.isVideoTexture);ye(K,_);let pe;const je=_.mipmaps,Oe=_.isVideoTexture!==!0,ht=Te.__version===void 0||Q===!0,L=Y.dataReady,ue=C(_,ne);if(_.isDepthTexture)Fe=S(_.format===es,_.type),ht&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Fe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Fe,ne.width,ne.height,0,_e,be,null));else if(_.isDataTexture)if(je.length>0){Oe&&ht&&t.texStorage2D(i.TEXTURE_2D,ue,Fe,je[0].width,je[0].height);for(let G=0,J=je.length;G<J;G++)pe=je[G],Oe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,pe.width,pe.height,_e,be,pe.data):t.texImage2D(i.TEXTURE_2D,G,Fe,pe.width,pe.height,0,_e,be,pe.data);_.generateMipmaps=!1}else Oe?(ht&&t.texStorage2D(i.TEXTURE_2D,ue,Fe,ne.width,ne.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,be,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,ne.width,ne.height,0,_e,be,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Oe&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Fe,je[0].width,je[0].height,ne.depth);for(let G=0,J=je.length;G<J;G++)if(pe=je[G],_.format!==on)if(_e!==null)if(Oe){if(L)if(_.layerUpdates.size>0){const he=Ll(pe.width,pe.height,_.format,_.type);for(const le of _.layerUpdates){const Be=pe.data.subarray(le*he/pe.data.BYTES_PER_ELEMENT,(le+1)*he/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,le,pe.width,pe.height,1,_e,Be)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,pe.width,pe.height,ne.depth,_e,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Fe,pe.width,pe.height,ne.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,pe.width,pe.height,ne.depth,_e,be,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,Fe,pe.width,pe.height,ne.depth,0,_e,be,pe.data)}else{Oe&&ht&&t.texStorage2D(i.TEXTURE_2D,ue,Fe,je[0].width,je[0].height);for(let G=0,J=je.length;G<J;G++)pe=je[G],_.format!==on?_e!==null?Oe?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,pe.width,pe.height,_e,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,G,Fe,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,pe.width,pe.height,_e,be,pe.data):t.texImage2D(i.TEXTURE_2D,G,Fe,pe.width,pe.height,0,_e,be,pe.data)}else if(_.isDataArrayTexture)if(Oe){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Fe,ne.width,ne.height,ne.depth),L)if(_.layerUpdates.size>0){const G=Ll(ne.width,ne.height,_.format,_.type);for(const J of _.layerUpdates){const he=ne.data.subarray(J*G/ne.data.BYTES_PER_ELEMENT,(J+1)*G/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,_e,be,he)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,be,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,ne.width,ne.height,ne.depth,0,_e,be,ne.data);else if(_.isData3DTexture)Oe?(ht&&t.texStorage3D(i.TEXTURE_3D,ue,Fe,ne.width,ne.height,ne.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,be,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,ne.width,ne.height,ne.depth,0,_e,be,ne.data);else if(_.isFramebufferTexture){if(ht)if(Oe)t.texStorage2D(i.TEXTURE_2D,ue,Fe,ne.width,ne.height);else{let G=ne.width,J=ne.height;for(let he=0;he<ue;he++)t.texImage2D(i.TEXTURE_2D,he,Fe,G,J,0,_e,be,null),G>>=1,J>>=1}}else if(je.length>0){if(Oe&&ht){const G=Me(je[0]);t.texStorage2D(i.TEXTURE_2D,ue,Fe,G.width,G.height)}for(let G=0,J=je.length;G<J;G++)pe=je[G],Oe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,_e,be,pe):t.texImage2D(i.TEXTURE_2D,G,Fe,_e,be,pe);_.generateMipmaps=!1}else if(Oe){if(ht){const G=Me(ne);t.texStorage2D(i.TEXTURE_2D,ue,Fe,G.width,G.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,be,ne)}else t.texImage2D(i.TEXTURE_2D,0,Fe,_e,be,ne);p(_)&&h(K),Te.__version=Y.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ie(T,_,F){if(_.image.length!==6)return;const K=Re(T,_),Q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);const Y=n.get(Q);if(Q.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+F);const Te=at.getPrimaries(at.workingColorSpace),de=_.colorSpace===rn?null:at.getPrimaries(_.colorSpace),ve=_.colorSpace===rn||Te===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ke=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,_e=[];for(let J=0;J<6;J++)!Ke&&!ne?_e[J]=v(_.image[J],!0,s.maxCubemapSize):_e[J]=ne?_.image[J].image:_.image[J],_e[J]=ut(_,_e[J]);const be=_e[0],Fe=r.convert(_.format,_.colorSpace),pe=r.convert(_.type),je=E(_.internalFormat,Fe,pe,_.colorSpace),Oe=_.isVideoTexture!==!0,ht=Y.__version===void 0||K===!0,L=Q.dataReady;let ue=C(_,be);ye(i.TEXTURE_CUBE_MAP,_);let G;if(Ke){Oe&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,je,be.width,be.height);for(let J=0;J<6;J++){G=_e[J].mipmaps;for(let he=0;he<G.length;he++){const le=G[he];_.format!==on?Fe!==null?Oe?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,le.width,le.height,Fe,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,je,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,le.width,le.height,Fe,pe,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,je,le.width,le.height,0,Fe,pe,le.data)}}}else{if(G=_.mipmaps,Oe&&ht){G.length>0&&ue++;const J=Me(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,je,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Oe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_e[J].width,_e[J].height,Fe,pe,_e[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,_e[J].width,_e[J].height,0,Fe,pe,_e[J].data);for(let he=0;he<G.length;he++){const Be=G[he].image[J].image;Oe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Be.width,Be.height,Fe,pe,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,je,Be.width,Be.height,0,Fe,pe,Be.data)}}else{Oe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Fe,pe,_e[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,Fe,pe,_e[J]);for(let he=0;he<G.length;he++){const le=G[he];Oe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Fe,pe,le.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,je,Fe,pe,le.image[J])}}}p(_)&&h(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ge(T,_,F,K,Q,Y){const Te=r.convert(F.format,F.colorSpace),de=r.convert(F.type),ve=E(F.internalFormat,Te,de,F.colorSpace),Ke=n.get(_),ne=n.get(F);if(ne.__renderTarget=_,!Ke.__hasExternalTextures){const _e=Math.max(1,_.width>>Y),be=Math.max(1,_.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,ve,_e,be,_.depth,0,Te,de,null):t.texImage2D(Q,Y,ve,_e,be,0,Te,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),qe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,ne.__webglTexture,0,Xe(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(T,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const K=_.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=S(_.stencilBuffer,Q),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Xe(_);qe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Y,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,T)}else{const K=_.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],Te=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),ve=E(Y.internalFormat,Te,de,Y.colorSpace),Ke=Xe(_);F&&qe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,ve,_.width,_.height):qe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,ve,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ve,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);const Q=K.__webglTexture,Y=Xe(_);if(_.depthTexture.format===$i)qe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===es)qe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Le(T){const _=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=K}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");xe(_.__webglFramebuffer,T)}else if(F){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=i.createRenderbuffer(),re(_.__webglDepthbuffer[K],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),re(_.__webglDepthbuffer,T,!1);else{const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(T,_,F){const K=n.get(T);_!==void 0&&ge(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Le(T)}function ot(T){const _=T.texture,F=n.get(T),K=n.get(_);T.addEventListener("dispose",R);const Q=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=_.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[de]=[];for(let ve=0;ve<_.mipmaps.length;ve++)F.__webglFramebuffer[de][ve]=i.createFramebuffer()}else F.__webglFramebuffer[de]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)F.__webglFramebuffer[de]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Te)for(let de=0,ve=Q.length;de<ve;de++){const Ke=n.get(Q[de]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&qe(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){const ve=Q[de];F.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[de]);const Ke=r.convert(ve.format,ve.colorSpace),ne=r.convert(ve.type),_e=E(ve.internalFormat,Ke,ne,ve.colorSpace,T.isXRRenderTarget===!0),be=Xe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,_e,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,F.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),re(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ye(i.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)ge(F.__webglFramebuffer[de][ve],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ve);else ge(F.__webglFramebuffer[de],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(_)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let de=0,ve=Q.length;de<ve;de++){const Ke=Q[de],ne=n.get(Ke);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),ye(i.TEXTURE_2D,Ke),ge(F.__webglFramebuffer,T,Ke,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),p(Ke)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(de=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),ye(de,_),_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)ge(F.__webglFramebuffer[ve],T,_,i.COLOR_ATTACHMENT0,de,ve);else ge(F.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,de,0);p(_)&&h(de),t.unbindTexture()}T.depthBuffer&&Le(T)}function Ie(T){const _=T.textures;for(let F=0,K=_.length;F<K;F++){const Q=_[F];if(p(Q)){const Y=w(T),Te=n.get(Q).__webglTexture;t.bindTexture(Y,Te),h(Y),t.unbindTexture()}}}const lt=[],D=[];function zt(T){if(T.samples>0){if(qe(T)===!1){const _=T.textures,F=T.width,K=T.height;let Q=i.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(T),de=_.length>1;if(de)for(let ve=0;ve<_.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<_.length;ve++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Ke=n.get(_[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,Q,i.NEAREST),l===!0&&(lt.length=0,D.length=0,lt.push(i.COLOR_ATTACHMENT0+ve),T.depthBuffer&&T.resolveDepthBuffer===!1&&(lt.push(Y),D.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ve=0;ve<_.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Ke=n.get(_[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Xe(T){return Math.min(s.maxSamples,T.samples)}function qe(T){const _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function we(T){const _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function ut(T,_){const F=T.colorSpace,K=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==ts&&F!==rn&&(at.getTransfer(F)===ft?(K!==on||Q!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=X,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=ze,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=qe}function Tm(i,e){function t(n,s=rn){let r;const a=at.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.BYTE;if(n===xc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===mo)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===yc)return i.RGB;if(n===on)return i.RGBA;if(n===bc)return i.LUMINANCE;if(n===Ec)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===_o)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===wc)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===So)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===ka||n===za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Va||n===Ga)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Va)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===ja||n===Za||n===Ka||n===Ja||n===Qa||n===eo||n===to||n===no||n===io)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===to)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===so||n===ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vr)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===ao||n===oo||n===lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Am={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),h=this._getHandJoint(c,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Cm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Pm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new en({vertexShader:Cm,fragmentShader:Rm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dm extends vi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,g=null;const v=new Pm,p=t.getContextAttributes();let h=null,w=null;const E=[],S=[],C=new De;let A=null;const R=new fn;R.viewport=new St;const N=new fn;N.viewport=new St;const y=[R,N],M=new Zh;let P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=E[q];return ie===void 0&&(ie=new _a,E[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=E[q];return ie===void 0&&(ie=new _a,E[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=E[q];return ie===void 0&&(ie=new _a,E[q]=ie),ie.getHandSpace()};function B(q){const ie=S.indexOf(q.inputSource);if(ie===-1)return;const ge=E[ie];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function Z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",j);for(let q=0;q<E.length;q++){const ie=S[q];ie!==null&&(S[q]=null,E[q].disconnect(ie))}P=null,X=null,v.reset(),e.setRenderTarget(h),m=null,f=null,d=null,s=null,w=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ge=null,re=null,xe=null;p.depth&&(xe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=p.stencil?es:$i,re=p.stencil?Qi:pi);const Le={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new mi(f.textureWidth,f.textureHeight,{format:on,type:wn,depthTexture:new Gc(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const ge={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new mi(m.framebufferWidth,m.framebufferHeight,{format:on,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(q){for(let ie=0;ie<q.removed.length;ie++){const ge=q.removed[ie],re=S.indexOf(ge);re>=0&&(S[re]=null,E[re].disconnect(ge))}for(let ie=0;ie<q.added.length;ie++){const ge=q.added[ie];let re=S.indexOf(ge);if(re===-1){for(let Le=0;Le<E.length;Le++)if(Le>=S.length){S.push(ge),re=Le;break}else if(S[Le]===null){S[Le]=ge,re=Le;break}if(re===-1)break}const xe=E[re];xe&&xe.connect(ge)}}const $=new U,ee=new U;function W(q,ie,ge){$.setFromMatrixPosition(ie.matrixWorld),ee.setFromMatrixPosition(ge.matrixWorld);const re=$.distanceTo(ee),xe=ie.projectionMatrix.elements,Le=ge.projectionMatrix.elements,ze=xe[14]/(xe[10]-1),ot=xe[14]/(xe[10]+1),Ie=(xe[9]+1)/xe[5],lt=(xe[9]-1)/xe[5],D=(xe[8]-1)/xe[0],zt=(Le[8]+1)/Le[0],Xe=ze*D,qe=ze*zt,we=re/(-D+zt),ut=we*-D;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ut),q.translateZ(we),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xe[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Me=ze+we,T=ot+we,_=Xe-ut,F=qe+(re-ut),K=Ie*ot/T*Me,Q=lt*ot/T*Me;q.projectionMatrix.makePerspective(_,F,K,Q,Me,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function oe(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ie=q.near,ge=q.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),M.near=N.near=R.near=ie,M.far=N.far=R.far=ge,(P!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,X=M.far),R.layers.mask=q.layers.mask|2,N.layers.mask=q.layers.mask|4,M.layers.mask=R.layers.mask|N.layers.mask;const re=q.parent,xe=M.cameras;oe(M,re);for(let Le=0;Le<xe.length;Le++)oe(xe[Le],re);xe.length===2?W(M,R,N):M.projectionMatrix.copy(R.projectionMatrix),V(q,M,re)};function V(q,ie,ge){ge===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Es*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Ee=null;function ye(q,ie){if(u=ie.getViewerPose(c||a),g=ie,u!==null){const ge=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let re=!1;ge.length!==M.cameras.length&&(M.cameras.length=0,re=!0);for(let Le=0;Le<ge.length;Le++){const ze=ge[Le];let ot=null;if(m!==null)ot=m.getViewport(ze);else{const lt=d.getViewSubImage(f,ze);ot=lt.viewport,Le===0&&(e.setRenderTargetTextures(w,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(w))}let Ie=y[Le];Ie===void 0&&(Ie=new fn,Ie.layers.enable(Le),Ie.viewport=new St,y[Le]=Ie),Ie.matrix.fromArray(ze.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ze.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ot.x,ot.y,ot.width,ot.height),Le===0&&(M.matrix.copy(Ie.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),re===!0&&M.cameras.push(Ie)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")){const Le=d.getDepthInformation(ge[0]);Le&&Le.isValid&&Le.texture&&v.init(e,Le,s.renderState)}}for(let ge=0;ge<E.length;ge++){const re=S[ge],xe=E[ge];re!==null&&xe!==void 0&&xe.update(re,ie,c||a)}Ee&&Ee(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Re=new qc;Re.setAnimationLoop(ye),this.setAnimationLoop=function(q){Ee=q},this.dispose=function(){}}}const li=new Tn,Lm=new xt;function Um(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,kc(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,w,E,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),v(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,w,E):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Kt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Kt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const w=e.get(h),E=w.envMap,S=w.envMapRotation;E&&(p.envMap.value=E,li.copy(S),li.x*=-1,li.y*=-1,li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),p.envMapRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(li)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,w,E){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*w,p.scale.value=E*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,w){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Kt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){const w=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Im(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){const S=E.program;n.uniformBlockBinding(w,S)}function c(w,E){let S=s[w.id];S===void 0&&(g(w),S=u(w),s[w.id]=S,w.addEventListener("dispose",p));const C=E.program;n.updateUBOMapping(w,C);const A=e.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function u(w){const E=d();w.__bindingPointIndex=E;const S=i.createBuffer(),C=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const E=s[w.id],S=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,R=S.length;A<R;A++){const N=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,M=N.length;y<M;y++){const P=N[y];if(m(P,A,y,C)===!0){const X=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let Z=0;for(let j=0;j<B.length;j++){const $=B[j],ee=v($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,X+Z,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,Z),Z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,E,S,C){const A=w.value,R=E+"_"+S;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{const N=C[R];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return C[R]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(w){const E=w.uniforms;let S=0;const C=16;for(let R=0,N=E.length;R<N;R++){const y=Array.isArray(E[R])?E[R]:[E[R]];for(let M=0,P=y.length;M<P;M++){const X=y[M],B=Array.isArray(X.value)?X.value:[X.value];for(let Z=0,j=B.length;Z<j;Z++){const $=B[Z],ee=v($),W=S%C,oe=W%ee.boundary,V=W+oe;S+=oe,V!==0&&C-V<ee.storage&&(S+=C-V),X.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=S,S+=ee.storage}}}const A=S%C;return A>0&&(S+=C-A),w.__size=S,w.__cache={},this}function v(w){const E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function p(w){const E=w.target;E.removeEventListener("dispose",p);const S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function h(){for(const w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class Nm{constructor(e={}){const{canvas:t=ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,h=null;const w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=Jn,this.toneMappingExposure=1;const S=this;let C=!1,A=0,R=0,N=null,y=-1,M=null;const P=new St,X=new St;let B=null;const Z=new Ne(0);let j=0,$=t.width,ee=t.height,W=1,oe=null,V=null;const Ee=new St(0,0,$,ee),ye=new St(0,0,$,ee);let Re=!1;const q=new bo;let ie=!1,ge=!1;this.transmissionResolutionScale=1;const re=new xt,xe=new xt,Le=new U,ze=new St,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function lt(){return N===null?W:1}let D=n;function zt(x,I){return t.getContext(x,I)}try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${po}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),D===null){const I="webgl2";if(D=zt(I,x),D===null)throw zt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Xe,qe,we,ut,Me,T,_,F,K,Q,Y,Te,de,ve,Ke,ne,_e,be,Fe,pe,je,Oe,ht,L;function ue(){Xe=new Wp(D),Xe.init(),Oe=new Tm(D,Xe),qe=new Bp(D,Xe,e,Oe),we=new Em(D,Xe),qe.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),ut=new Yp(D),Me=new hm,T=new wm(D,Xe,we,Me,qe,Oe,ut),_=new zp(S),F=new Gp(S),K=new Qh(D),ht=new Fp(D,K),Q=new Xp(D,K,ut,ht),Y=new jp(D,Q,K,ut),Fe=new $p(D,qe,T),ne=new kp(Me),Te=new um(S,_,F,Xe,qe,ht,ne),de=new Um(S,Me),ve=new fm,Ke=new xm(Xe),be=new Np(S,_,F,we,Y,m,l),_e=new ym(S,Y,qe),L=new Im(D,ut,qe,we),pe=new Op(D,Xe,ut),je=new qp(D,Xe,ut),ut.programs=Te.programs,S.capabilities=qe,S.extensions=Xe,S.properties=Me,S.renderLists=ve,S.shadowMap=_e,S.state=we,S.info=ut}ue();const G=new Dm(S,D);this.xr=G,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const x=Xe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Xe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(x){x!==void 0&&(W=x,this.setSize($,ee,!1))},this.getSize=function(x){return x.set($,ee)},this.setSize=function(x,I,k=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=x,ee=I,t.width=Math.floor(x*W),t.height=Math.floor(I*W),k===!0&&(t.style.width=x+"px",t.style.height=I+"px"),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set($*W,ee*W).floor()},this.setDrawingBufferSize=function(x,I,k){$=x,ee=I,W=k,t.width=Math.floor(x*k),t.height=Math.floor(I*k),this.setViewport(0,0,x,I)},this.getCurrentViewport=function(x){return x.copy(P)},this.getViewport=function(x){return x.copy(Ee)},this.setViewport=function(x,I,k,H){x.isVector4?Ee.set(x.x,x.y,x.z,x.w):Ee.set(x,I,k,H),we.viewport(P.copy(Ee).multiplyScalar(W).round())},this.getScissor=function(x){return x.copy(ye)},this.setScissor=function(x,I,k,H){x.isVector4?ye.set(x.x,x.y,x.z,x.w):ye.set(x,I,k,H),we.scissor(X.copy(ye).multiplyScalar(W).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(x){we.setScissorTest(Re=x)},this.setOpaqueSort=function(x){oe=x},this.setTransparentSort=function(x){V=x},this.getClearColor=function(x){return x.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(x=!0,I=!0,k=!0){let H=0;if(x){let O=!1;if(N!==null){const te=N.texture.format;O=te===So||te===Mo||te===xo}if(O){const te=N.texture.type,ae=te===wn||te===pi||te===bs||te===Qi||te===go||te===vo,fe=be.getClearColor(),me=be.getClearAlpha(),Pe=fe.r,Ue=fe.g,Se=fe.b;ae?(g[0]=Pe,g[1]=Ue,g[2]=Se,g[3]=me,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Pe,v[1]=Ue,v[2]=Se,v[3]=me,D.clearBufferiv(D.COLOR,0,v))}else H|=D.COLOR_BUFFER_BIT}I&&(H|=D.DEPTH_BUFFER_BIT),k&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),be.dispose(),ve.dispose(),Ke.dispose(),Me.dispose(),_.dispose(),F.dispose(),Y.dispose(),ht.dispose(),L.dispose(),Te.dispose(),G.dispose(),G.removeEventListener("sessionstart",st),G.removeEventListener("sessionend",xi),An.stop()};function J(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const x=ut.autoReset,I=_e.enabled,k=_e.autoUpdate,H=_e.needsUpdate,O=_e.type;ue(),ut.autoReset=x,_e.enabled=I,_e.autoUpdate=k,_e.needsUpdate=H,_e.type=O}function le(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Be(x){const I=x.target;I.removeEventListener("dispose",Be),_t(I)}function _t(x){Lt(x),Me.remove(x)}function Lt(x){const I=Me.get(x).programs;I!==void 0&&(I.forEach(function(k){Te.releaseProgram(k)}),x.isShaderMaterial&&Te.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,k,H,O,te){I===null&&(I=ot);const ae=O.isMesh&&O.matrixWorld.determinant()<0,fe=Cr(x,I,k,H,O);we.setMaterial(H,ae);let me=k.index,Pe=1;if(H.wireframe===!0){if(me=Q.getWireframeAttribute(k),me===void 0)return;Pe=2}const Ue=k.drawRange,Se=k.attributes.position;let ke=Ue.start*Pe,et=(Ue.start+Ue.count)*Pe;te!==null&&(ke=Math.max(ke,te.start*Pe),et=Math.min(et,(te.start+te.count)*Pe)),me!==null?(ke=Math.max(ke,0),et=Math.min(et,me.count)):Se!=null&&(ke=Math.max(ke,0),et=Math.min(et,Se.count));const Mt=et-ke;if(Mt<0||Mt===1/0)return;ht.setup(O,H,fe,k,me);let vt,Ze=pe;if(me!==null&&(vt=K.get(me),Ze=je,Ze.setIndex(vt)),O.isMesh)H.wireframe===!0?(we.setLineWidth(H.wireframeLinewidth*lt()),Ze.setMode(D.LINES)):Ze.setMode(D.TRIANGLES);else if(O.isLine){let Ae=H.linewidth;Ae===void 0&&(Ae=1),we.setLineWidth(Ae*lt()),O.isLineSegments?Ze.setMode(D.LINES):O.isLineLoop?Ze.setMode(D.LINE_LOOP):Ze.setMode(D.LINE_STRIP)}else O.isPoints?Ze.setMode(D.POINTS):O.isSprite&&Ze.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ze.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Ze.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ae=O._multiDrawStarts,ct=O._multiDrawCounts,tt=O._multiDrawCount,Ht=me?K.get(me).bytesPerElement:1,gn=Me.get(H).currentProgram.getUniforms();for(let Nt=0;Nt<tt;Nt++)gn.setValue(D,"_gl_DrawID",Nt),Ze.render(Ae[Nt]/Ht,ct[Nt])}else if(O.isInstancedMesh)Ze.renderInstances(ke,Mt,O.count);else if(k.isInstancedBufferGeometry){const Ae=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ct=Math.min(k.instanceCount,Ae);Ze.renderInstances(ke,Mt,ct)}else Ze.render(ke,Mt)};function it(x,I,k){x.transparent===!0&&x.side===pn&&x.forceSinglePass===!1?(x.side=Kt,x.needsUpdate=!0,mn(x,I,k),x.side=Qn,x.needsUpdate=!0,mn(x,I,k),x.side=pn):mn(x,I,k)}this.compile=function(x,I,k=null){k===null&&(k=x),h=Ke.get(k),h.init(I),E.push(h),k.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),x!==k&&x.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),h.setupLights();const H=new Set;return x.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const te=O.material;if(te)if(Array.isArray(te))for(let ae=0;ae<te.length;ae++){const fe=te[ae];it(fe,k,O),H.add(fe)}else it(te,k,O),H.add(te)}),E.pop(),h=null,H},this.compileAsync=function(x,I,k=null){const H=this.compile(x,I,k);return new Promise(O=>{function te(){if(H.forEach(function(ae){Me.get(ae).currentProgram.isReady()&&H.delete(ae)}),H.size===0){O(x);return}setTimeout(te,10)}Xe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Jt=null;function tn(x){Jt&&Jt(x)}function st(){An.stop()}function xi(){An.start()}const An=new qc;An.setAnimationLoop(tn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(x){Jt=x,G.setAnimationLoop(x),x===null?An.stop():An.start()},G.addEventListener("sessionstart",st),G.addEventListener("sessionend",xi),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(I),I=G.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,I,N),h=Ke.get(x,E.length),h.init(I),E.push(h),xe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),q.setFromProjectionMatrix(xe),ge=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,ge),p=ve.get(x,w.length),p.init(),w.push(p),G.enabled===!0&&G.isPresenting===!0){const te=S.xr.getDepthSensingMesh();te!==null&&rs(te,I,-1/0,S.sortObjects)}rs(x,I,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(oe,V),Ie=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ie&&be.addToRenderList(p,x),this.info.render.frame++,ie===!0&&ne.beginShadows();const k=h.state.shadowsArray;_e.render(k,x,I),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,O=p.transmissive;if(h.setupLights(),I.isArrayCamera){const te=I.cameras;if(O.length>0)for(let ae=0,fe=te.length;ae<fe;ae++){const me=te[ae];Ls(H,O,x,me)}Ie&&be.render(x);for(let ae=0,fe=te.length;ae<fe;ae++){const me=te[ae];Ds(p,x,me,me.viewport)}}else O.length>0&&Ls(H,O,x,I),Ie&&be.render(x),Ds(p,x,I);N!==null&&R===0&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),x.isScene===!0&&x.onAfterRender(S,x,I),ht.resetDefaultState(),y=-1,M=null,E.pop(),E.length>0?(h=E[E.length-1],ie===!0&&ne.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function rs(x,I,k,H){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)k=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)h.pushLight(x),x.castShadow&&h.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||q.intersectsSprite(x)){H&&ze.setFromMatrixPosition(x.matrixWorld).applyMatrix4(xe);const ae=Y.update(x),fe=x.material;fe.visible&&p.push(x,ae,fe,k,ze.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||q.intersectsObject(x))){const ae=Y.update(x),fe=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ze.copy(x.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),ze.copy(ae.boundingSphere.center)),ze.applyMatrix4(x.matrixWorld).applyMatrix4(xe)),Array.isArray(fe)){const me=ae.groups;for(let Pe=0,Ue=me.length;Pe<Ue;Pe++){const Se=me[Pe],ke=fe[Se.materialIndex];ke&&ke.visible&&p.push(x,ae,ke,k,ze.z,Se)}}else fe.visible&&p.push(x,ae,fe,k,ze.z,null)}}const te=x.children;for(let ae=0,fe=te.length;ae<fe;ae++)rs(te[ae],I,k,H)}function Ds(x,I,k,H){const O=x.opaque,te=x.transmissive,ae=x.transparent;h.setupLightsView(k),ie===!0&&ne.setGlobalState(S.clippingPlanes,k),H&&we.viewport(P.copy(H)),O.length>0&&yn(O,I,k),te.length>0&&yn(te,I,k),ae.length>0&&yn(ae,I,k),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Ls(x,I,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new mi(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?As:wn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const te=h.state.transmissionRenderTarget[H.id],ae=H.viewport||P;te.setSize(ae.z*S.transmissionResolutionScale,ae.w*S.transmissionResolutionScale);const fe=S.getRenderTarget();S.setRenderTarget(te),S.getClearColor(Z),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),Ie&&be.render(k);const me=S.toneMapping;S.toneMapping=Jn;const Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),ie===!0&&ne.setGlobalState(S.clippingPlanes,H),yn(x,k,H),T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Se=0,ke=I.length;Se<ke;Se++){const et=I[Se],Mt=et.object,vt=et.geometry,Ze=et.material,Ae=et.group;if(Ze.side===pn&&Mt.layers.test(H.layers)){const ct=Ze.side;Ze.side=Kt,Ze.needsUpdate=!0,un(Mt,k,H,vt,Ze,Ae),Ze.side=ct,Ze.needsUpdate=!0,Ue=!0}}Ue===!0&&(T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te))}S.setRenderTarget(fe),S.setClearColor(Z,j),Pe!==void 0&&(H.viewport=Pe),S.toneMapping=me}function yn(x,I,k){const H=I.isScene===!0?I.overrideMaterial:null;for(let O=0,te=x.length;O<te;O++){const ae=x[O],fe=ae.object,me=ae.geometry,Pe=H===null?ae.material:H,Ue=ae.group;fe.layers.test(k.layers)&&un(fe,I,k,me,Pe,Ue)}}function un(x,I,k,H,O,te){x.onBeforeRender(S,I,k,H,O,te),x.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),O.onBeforeRender(S,I,k,H,x,te),O.transparent===!0&&O.side===pn&&O.forceSinglePass===!1?(O.side=Kt,O.needsUpdate=!0,S.renderBufferDirect(k,I,H,O,x,te),O.side=Qn,O.needsUpdate=!0,S.renderBufferDirect(k,I,H,O,x,te),O.side=pn):S.renderBufferDirect(k,I,H,O,x,te),x.onAfterRender(S,I,k,H,O,te)}function mn(x,I,k){I.isScene!==!0&&(I=ot);const H=Me.get(x),O=h.state.lights,te=h.state.shadowsArray,ae=O.state.version,fe=Te.getParameters(x,O.state,te,I,k),me=Te.getProgramCacheKey(fe);let Pe=H.programs;H.environment=x.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(x.isMeshStandardMaterial?F:_).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,Pe===void 0&&(x.addEventListener("dispose",Be),Pe=new Map,H.programs=Pe);let Ue=Pe.get(me);if(Ue!==void 0){if(H.currentProgram===Ue&&H.lightsStateVersion===ae)return kn(x,fe),Ue}else fe.uniforms=Te.getUniforms(x),x.onBeforeCompile(fe,S),Ue=Te.acquireProgram(fe,me),Pe.set(me,Ue),H.uniforms=fe.uniforms;const Se=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Se.clippingPlanes=ne.uniform),kn(x,fe),H.needsLights=Pr(x),H.lightsStateVersion=ae,H.needsLights&&(Se.ambientLightColor.value=O.state.ambient,Se.lightProbe.value=O.state.probe,Se.directionalLights.value=O.state.directional,Se.directionalLightShadows.value=O.state.directionalShadow,Se.spotLights.value=O.state.spot,Se.spotLightShadows.value=O.state.spotShadow,Se.rectAreaLights.value=O.state.rectArea,Se.ltc_1.value=O.state.rectAreaLTC1,Se.ltc_2.value=O.state.rectAreaLTC2,Se.pointLights.value=O.state.point,Se.pointLightShadows.value=O.state.pointShadow,Se.hemisphereLights.value=O.state.hemi,Se.directionalShadowMap.value=O.state.directionalShadowMap,Se.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Se.spotShadowMap.value=O.state.spotShadowMap,Se.spotLightMatrix.value=O.state.spotLightMatrix,Se.spotLightMap.value=O.state.spotLightMap,Se.pointShadowMap.value=O.state.pointShadowMap,Se.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Ue,H.uniformsList=null,Ue}function Mi(x){if(x.uniformsList===null){const I=x.currentProgram.getUniforms();x.uniformsList=_r.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function kn(x,I){const k=Me.get(x);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function Cr(x,I,k,H,O){I.isScene!==!0&&(I=ot),T.resetTextureUnits();const te=I.fog,ae=H.isMeshStandardMaterial?I.environment:null,fe=N===null?S.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ts,me=(H.isMeshStandardMaterial?F:_).get(H.envMap||ae),Pe=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ue=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!k.morphAttributes.position,ke=!!k.morphAttributes.normal,et=!!k.morphAttributes.color;let Mt=Jn;H.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Mt=S.toneMapping);const vt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ze=vt!==void 0?vt.length:0,Ae=Me.get(H),ct=h.state.lights;if(ie===!0&&(ge===!0||x!==M)){const At=x===M&&H.id===y;ne.setState(H,x,At)}let tt=!1;H.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==ct.state.version||Ae.outputColorSpace!==fe||O.isBatchedMesh&&Ae.batching===!1||!O.isBatchedMesh&&Ae.batching===!0||O.isBatchedMesh&&Ae.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ae.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ae.instancing===!1||!O.isInstancedMesh&&Ae.instancing===!0||O.isSkinnedMesh&&Ae.skinning===!1||!O.isSkinnedMesh&&Ae.skinning===!0||O.isInstancedMesh&&Ae.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ae.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ae.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ae.instancingMorph===!1&&O.morphTexture!==null||Ae.envMap!==me||H.fog===!0&&Ae.fog!==te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ne.numPlanes||Ae.numIntersection!==ne.numIntersection)||Ae.vertexAlphas!==Pe||Ae.vertexTangents!==Ue||Ae.morphTargets!==Se||Ae.morphNormals!==ke||Ae.morphColors!==et||Ae.toneMapping!==Mt||Ae.morphTargetsCount!==Ze)&&(tt=!0):(tt=!0,Ae.__version=H.version);let Ht=Ae.currentProgram;tt===!0&&(Ht=mn(H,I,O));let gn=!1,Nt=!1,Hn=!1;const rt=Ht.getUniforms(),Vt=Ae.uniforms;if(we.useProgram(Ht.program)&&(gn=!0,Nt=!0,Hn=!0),H.id!==y&&(y=H.id,Nt=!0),gn||M!==x){we.buffers.depth.getReversed()?(re.copy(x.projectionMatrix),hh(re),dh(re),rt.setValue(D,"projectionMatrix",re)):rt.setValue(D,"projectionMatrix",x.projectionMatrix),rt.setValue(D,"viewMatrix",x.matrixWorldInverse);const Ut=rt.map.cameraPosition;Ut!==void 0&&Ut.setValue(D,Le.setFromMatrixPosition(x.matrixWorld)),qe.logarithmicDepthBuffer&&rt.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&rt.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,Nt=!0,Hn=!0)}if(O.isSkinnedMesh){rt.setOptional(D,O,"bindMatrix"),rt.setOptional(D,O,"bindMatrixInverse");const At=O.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),rt.setValue(D,"boneTexture",At.boneTexture,T))}O.isBatchedMesh&&(rt.setOptional(D,O,"batchingTexture"),rt.setValue(D,"batchingTexture",O._matricesTexture,T),rt.setOptional(D,O,"batchingIdTexture"),rt.setValue(D,"batchingIdTexture",O._indirectTexture,T),rt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&rt.setValue(D,"batchingColorTexture",O._colorsTexture,T));const Gt=k.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&Fe.update(O,k,Ht),(Nt||Ae.receiveShadow!==O.receiveShadow)&&(Ae.receiveShadow=O.receiveShadow,rt.setValue(D,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Vt.envMap.value=me,Vt.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(Vt.envMapIntensity.value=I.environmentIntensity),Nt&&(rt.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ae.needsLights&&Rr(Vt,Hn),te&&H.fog===!0&&de.refreshFogUniforms(Vt,te),de.refreshMaterialUniforms(Vt,H,W,ee,h.state.transmissionRenderTarget[x.id]),_r.upload(D,Mi(Ae),Vt,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(_r.upload(D,Mi(Ae),Vt,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&rt.setValue(D,"center",O.center),rt.setValue(D,"modelViewMatrix",O.modelViewMatrix),rt.setValue(D,"normalMatrix",O.normalMatrix),rt.setValue(D,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const At=H.uniformsGroups;for(let Ut=0,ei=At.length;Ut<ei;Ut++){const vn=At[Ut];L.update(vn,Ht),L.bind(vn,Ht)}}return Ht}function Rr(x,I){x.ambientLightColor.needsUpdate=I,x.lightProbe.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function Pr(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(x,I,k){Me.get(x.texture).__webglTexture=I,Me.get(x.depthTexture).__webglTexture=k;const H=Me.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,I){const k=Me.get(x);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0};const Dr=D.createFramebuffer();this.setRenderTarget=function(x,I=0,k=0){N=x,A=I,R=k;let H=!0,O=null,te=!1,ae=!1;if(x){const me=Me.get(x);if(me.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(me.__webglFramebuffer===void 0)T.setupRenderTarget(x);else if(me.__hasExternalTextures)T.rebindTextures(x,Me.get(x.texture).__webglTexture,Me.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Se=x.depthTexture;if(me.__boundDepthTexture!==Se){if(Se!==null&&Me.has(Se)&&(x.width!==Se.image.width||x.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(x)}}const Pe=x.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ae=!0);const Ue=Me.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ue[I])?O=Ue[I][k]:O=Ue[I],te=!0):x.samples>0&&T.useMultisampledRTT(x)===!1?O=Me.get(x).__webglMultisampledFramebuffer:Array.isArray(Ue)?O=Ue[k]:O=Ue,P.copy(x.viewport),X.copy(x.scissor),B=x.scissorTest}else P.copy(Ee).multiplyScalar(W).floor(),X.copy(ye).multiplyScalar(W).floor(),B=Re;if(k!==0&&(O=Dr),we.bindFramebuffer(D.FRAMEBUFFER,O)&&H&&we.drawBuffers(x,O),we.viewport(P),we.scissor(X),we.setScissorTest(B),te){const me=Me.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,me.__webglTexture,k)}else if(ae){const me=Me.get(x.texture),Pe=I;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.__webglTexture,k,Pe)}else if(x!==null&&k!==0){const me=Me.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,me.__webglTexture,k)}y=-1},this.readRenderTargetPixels=function(x,I,k,H,O,te,ae){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ae!==void 0&&(fe=fe[ae]),fe){we.bindFramebuffer(D.FRAMEBUFFER,fe);try{const me=x.texture,Pe=me.format,Ue=me.type;if(!qe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-H&&k>=0&&k<=x.height-O&&D.readPixels(I,k,H,O,Oe.convert(Pe),Oe.convert(Ue),te)}finally{const me=N!==null?Me.get(N).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(x,I,k,H,O,te,ae){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ae!==void 0&&(fe=fe[ae]),fe){const me=x.texture,Pe=me.format,Ue=me.type;if(!qe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=x.width-H&&k>=0&&k<=x.height-O){we.bindFramebuffer(D.FRAMEBUFFER,fe);const Se=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Se),D.bufferData(D.PIXEL_PACK_BUFFER,te.byteLength,D.STREAM_READ),D.readPixels(I,k,H,O,Oe.convert(Pe),Oe.convert(Ue),0);const ke=N!==null?Me.get(N).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,ke);const et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await uh(D,et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Se),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,te),D.deleteBuffer(Se),D.deleteSync(et),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,I=null,k=0){x.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,x=arguments[1]);const H=Math.pow(2,-k),O=Math.floor(x.image.width*H),te=Math.floor(x.image.height*H),ae=I!==null?I.x:0,fe=I!==null?I.y:0;T.setTexture2D(x,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,ae,fe,O,te),we.unbindTexture()};const as=D.createFramebuffer(),zn=D.createFramebuffer();this.copyTextureToTexture=function(x,I,k=null,H=null,O=0,te=null){x.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],I=arguments[2],te=arguments[3]||0,k=null),te===null&&(O!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=O,O=0):te=0);let ae,fe,me,Pe,Ue,Se,ke,et,Mt;const vt=x.isCompressedTexture?x.mipmaps[te]:x.image;if(k!==null)ae=k.max.x-k.min.x,fe=k.max.y-k.min.y,me=k.isBox3?k.max.z-k.min.z:1,Pe=k.min.x,Ue=k.min.y,Se=k.isBox3?k.min.z:0;else{const Gt=Math.pow(2,-O);ae=Math.floor(vt.width*Gt),fe=Math.floor(vt.height*Gt),x.isDataArrayTexture?me=vt.depth:x.isData3DTexture?me=Math.floor(vt.depth*Gt):me=1,Pe=0,Ue=0,Se=0}H!==null?(ke=H.x,et=H.y,Mt=H.z):(ke=0,et=0,Mt=0);const Ze=Oe.convert(I.format),Ae=Oe.convert(I.type);let ct;I.isData3DTexture?(T.setTexture3D(I,0),ct=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(T.setTexture2DArray(I,0),ct=D.TEXTURE_2D_ARRAY):(T.setTexture2D(I,0),ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const tt=D.getParameter(D.UNPACK_ROW_LENGTH),Ht=D.getParameter(D.UNPACK_IMAGE_HEIGHT),gn=D.getParameter(D.UNPACK_SKIP_PIXELS),Nt=D.getParameter(D.UNPACK_SKIP_ROWS),Hn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ue),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Se);const rt=x.isDataArrayTexture||x.isData3DTexture,Vt=I.isDataArrayTexture||I.isData3DTexture;if(x.isDepthTexture){const Gt=Me.get(x),At=Me.get(I),Ut=Me.get(Gt.__renderTarget),ei=Me.get(At.__renderTarget);we.bindFramebuffer(D.READ_FRAMEBUFFER,Ut.__webglFramebuffer),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let vn=0;vn<me;vn++)rt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.get(x).__webglTexture,O,Se+vn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.get(I).__webglTexture,te,Mt+vn)),D.blitFramebuffer(Pe,Ue,ae,fe,ke,et,ae,fe,D.DEPTH_BUFFER_BIT,D.NEAREST);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||x.isRenderTargetTexture||Me.has(x)){const Gt=Me.get(x),At=Me.get(I);we.bindFramebuffer(D.READ_FRAMEBUFFER,as),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,zn);for(let Ut=0;Ut<me;Ut++)rt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gt.__webglTexture,O,Se+Ut):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Gt.__webglTexture,O),Vt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.__webglTexture,te,Mt+Ut):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,te),O!==0?D.blitFramebuffer(Pe,Ue,ae,fe,ke,et,ae,fe,D.COLOR_BUFFER_BIT,D.NEAREST):Vt?D.copyTexSubImage3D(ct,te,ke,et,Mt+Ut,Pe,Ue,ae,fe):D.copyTexSubImage2D(ct,te,ke,et,Pe,Ue,ae,fe);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Vt?x.isDataTexture||x.isData3DTexture?D.texSubImage3D(ct,te,ke,et,Mt,ae,fe,me,Ze,Ae,vt.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(ct,te,ke,et,Mt,ae,fe,me,Ze,vt.data):D.texSubImage3D(ct,te,ke,et,Mt,ae,fe,me,Ze,Ae,vt):x.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,te,ke,et,ae,fe,Ze,Ae,vt.data):x.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,te,ke,et,vt.width,vt.height,Ze,vt.data):D.texSubImage2D(D.TEXTURE_2D,te,ke,et,ae,fe,Ze,Ae,vt);D.pixelStorei(D.UNPACK_ROW_LENGTH,tt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ht),D.pixelStorei(D.UNPACK_SKIP_PIXELS,gn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Hn),te===0&&I.generateMipmaps&&D.generateMipmap(ct),we.unbindTexture()},this.copyTextureToTexture3D=function(x,I,k=null,H=null,O=0){return x.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,x=arguments[2],I=arguments[3],O=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,I,k,H,O)},this.initRenderTarget=function(x){Me.get(x).__webglFramebuffer===void 0&&T.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?T.setTextureCube(x,0):x.isData3DTexture?T.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?T.setTexture2DArray(x,0):T.setTexture2D(x,0),we.unbindTexture()},this.resetState=function(){A=0,R=0,N=null,we.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const Fm=[[.012,.801,36.1535],[.064,.292,35.7262],[.288,.402,37.9082],[.456,.54,38.2627],[.893,-.501,49.0903],[1.284,-.791,49.7427],[1.471,-1.07,47.2129]];function Om(i,e){let t=0,n=0;for(const[s,r,a]of Fm){const o=1/((s-i)**2+(r-e)**2+.026);t+=a*o,n+=o}return t/n*Math.PI/180}async function Bm(){try{const i=await fetch("./data/survey2019.deflate");if(!i.ok||!i.body||typeof DecompressionStream>"u")return null;const e=new Int8Array(await new Response(i.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());return e.length===401*441?e:null}catch{return null}}function km(i,e){const t=i.terrainGeo,{position:n,uv:s,aBaseElev:r}=t.attributes,a=n.count,o=401*441;if(i.G!==448)return;const l=new Float32Array((a+o)*3),c=new Float32Array((a+o)*2),u=new Float32Array(a+o),d=new Float32Array(a+o);l.set(n.array),c.set(s.array),u.set(r.array);const f=new Uint32Array((447*447+11e3*15)*6);let m=0;function g(v,p){f[m++]=v,f[m++]=v+p,f[m++]=v+p+1,f[m++]=v,f[m++]=v+p+1,f[m++]=v+1}for(let v=0;v<447;v++)for(let p=0;p<447;p++)(p<210||p>=310||v<153||v>=263)&&g(v*448+p,448);for(let v=0;v<=440;v++)for(let p=0;p<=400;p++){const h=v*401+p,w=a+h,E=(210+p*.25)/447,S=(153+v*.25)/447,C=i._sampleDemNormalized(E,S)+(e?e[h]/32e3:0);u[w]=C,c[2*w]=E,c[2*w+1]=1-S,l[w*3]=(E-.5)*11,l[w*3+1]=C*i.state.exag,l[w*3+2]=(S-.5)*11,p<400&&v<440&&g(w,401)}for(let v=0;v<d.length;v++)d[v]=Om(l[v*3],l[v*3+2]);t.setAttribute("position",new gt(l,3)),t.setAttribute("uv",new gt(c,2)),t.setAttribute("aBaseElev",new gt(u,1)),t.setAttribute("aFlow",new gt(d,1)),t.setIndex(new gt(f,1)),t.deleteAttribute("normal"),t.computeVertexNormals(),i.fineStart=a,i.survey=e}function zm(i,e){if(!i.fineStart)return;const t=i.terrainGeo,n=t.attributes,s=document.createElement("canvas");s.width=e.image.width,s.height=e.image.height;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(e.image,0,0);const a=r.getImageData(0,0,s.width,s.height).data,o=new Float32Array(n.position.count-i.fineStart);for(let l=i.fineStart;l<n.position.count;l++){const c=n.position.getX(l),u=n.position.getZ(l),d=4*(Math.floor((u/11+.5)*s.height)*s.width+Math.floor((c/11+.5)*s.width));if(a[d+1]<179||a[d+2]>134)continue;const f=n.aFlow.getX(l),m=Math.sin(f),g=Math.cos(f),v=c*m-u*g,p=c*g+u*m,h=l-i.fineStart,w=Math.floor(h/401),E=h%401,S=Math.min(1,w/8,(440-w)/8,E/8,(400-E)/8),C=v*53+2*Math.sin(6*p)+.66*Math.sin(39*p+v*6),A=Math.exp(-55*Math.sin(C)**2),R=.5+.5*Math.sin(17*v+4*Math.cos(9*p)),N=Math.max(0,Math.min(1,(200-a[d])/96));o[h]=S*A*(.15+2.3*R)*(.2+.8*N)/1e3}i.cuts=o,ho(i)}function ho(i){if(!i.cuts)return;const e=i.terrainGeo,t=e.attributes;for(let n=0;n<i.cuts.length;n++){const s=i.fineStart+n;t.position.setY(s,(t.aBaseElev.getX(s)-(i.state.mode===0?i.cuts[n]:0))*i.state.exag)}t.position.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingSphere()}const ic={"2018-08-21_28":"20180905","2021-08-12_19":"20210812","2023-06-11_18":"20230606","2023-08-17_24":"20230820","2023-08-26_0902":"20230827","2024-07-22_29":"20240720"},Hm=i=>i.slice(6)+"/"+i.slice(4,6)+"/"+i.slice(0,4);function Vm(i,e,t,n){const s={rgb:e,mask:t,date:"20240905",legacy:!0},r=new Map,a=new Wc;let o=0;async function l(d){const f=ic[d];return f?(r.has(f)||r.set(f,Promise.all(["rgb","surface"].map(m=>a.loadAsync("./data/episodes/"+f+"-"+m+".webp"))).then(([m,g])=>(m.colorSpace=qt,m.anisotropy=Math.min(8,i.renderer.capabilities.getMaxAnisotropy()),g.colorSpace=rn,{rgb:m,mask:g,date:f,legacy:!1})).catch(()=>(r.delete(f),s))),r.get(f)):s}function c(d){const f=i.terrainMesh.material;f.map=d.rgb,i.terrainUniforms.uMaskTex.value=d.mask,i.terrainUniforms.uEpisode.value=d.legacy?0:1,zm(i,d.mask),i._initCameraPresets(),i.view==="field"&&i.flyTo("field",!0),n(d)}async function u(d){const f=++o;!r.has(ic[d])&&i.terrainMesh.material.map!==e&&c(s);const m=await l(d);f===o&&c(m)}return{prepare:l,select:u}}const Gm="https://www.hydroshare.org/resource/5ef34291cdcd44a4ac2dcdddbaa0e310/",Wm=[{date:"2018-08-21",alpha:.238995},{date:"2018-08-22",alpha:.21357},{date:"2018-08-23",alpha:.178956},{date:"2018-08-24",alpha:.234828},{date:"2018-08-25",alpha:.201889},{date:"2018-08-26",alpha:.21774},{date:"2018-08-27",alpha:.264057},{date:"2018-08-28",alpha:.227461}],Xm={ta:{n:192,mae:.02538,bias:-67e-5,max_abs:.0495,outside_rounding:0},rh:{n:192,mae:.02384,bias:25e-5,max_abs:.05,outside_rounding:0},u:{n:192,mae:.02447,bias:.0019,max_abs:.05,outside_rounding:0},sw:{n:192,mae:.15786,bias:-.01414,max_abs:.4975,outside_rounding:0},lw:{n:192,mae:.24602,bias:-.01292,max_abs:.5,outside_rounding:0}},xa={source:Gm,days:Wm,metrics:Xm},vs=(i,e=3)=>i.toLocaleString("fr-CA",{minimumFractionDigits:e,maximumFractionDigits:e});function qm(i,e,t,n){const s=e.id==="2018-08-21_28",r=xa.days,a={ta:"Air (°C)",rh:"HR (%)",u:"Vent (m/s)",sw:"SW↓ (W/m²)",lw:"LW↓ (W/m²)"};i.innerHTML=`<h3>Depuis la moraine · 21–28 août 2018</h3>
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
        ${Object.entries(xa.metrics).map(([u,d])=>"<tr><td>"+a[u]+"</td><td>"+vs(d.mae,4)+"</td><td>"+vs(d.max_abs,4)+"</td><td>"+d.outside_rounding+" / "+d.n+"</td></tr>").join("")}
      </tbody></table>
      <p>La station a déjà servi à construire l’épisode. Cette comparaison vérifie la transcription des données. L’albédo total de la station ne mesure pas séparément l’effet des feux.</p>
    </details>
    <p class="credit">C. Aubry-Wake (2021) · <a href="${xa.source}" target="_blank" rel="noopener">HydroShare</a> · CC BY. Photos réduites et série d’albédo traitée, complétée et arrondie.</p>`;const o=i.querySelector(".fieldPhoto");o.style.backgroundImage='url("./terrain2018.webp")';const l=r.map(({alpha:u,date:d},f)=>{const m=document.createElement("button");return m.innerHTML='<span style="height:'+u/.3*90+'px">'+vs(u)+"</span>"+d.slice(-2),m.setAttribute("aria-label",d+" · albédo "+vs(u)),m.onclick=()=>c(f),i.querySelector(".fieldDays").append(m),m});function c(u){const d=r[u];l.forEach((f,m)=>f.setAttribute("aria-pressed",String(u===m))),o.style.backgroundPosition=100*(u%4)/3+"% "+100*Math.floor(u/4)+"%",o.setAttribute("aria-label","Photographie du glacier Athabasca depuis la moraine, "+d.date),i.querySelector("#fieldDate").textContent=d.date.slice(-2)+" août 2018",i.querySelector("#fieldAlpha").textContent=vs(d.alpha,4),i.querySelector("#fieldNote").textContent=s?"La scène s’ouvrira à 13 h.":"Archive de 2018 · le bouton changera d’épisode.",i.querySelector("#go2018").onclick=()=>n(u*24+13)}c(s?Math.floor(t/24):0)}const Ym=[[30,100,0,.8040668,.98875,.98957,.98065,.96025,.92572,.88091,.69401,.43717,.0531,.06811,.12323,.04934],[30,100,10,.8027983,.98618,.98719,.97869,.95878,.92474,.88029,.69385,.43714,.0531,.06811,.12323,.04934],[30,100,50,.7978851,.97633,.97804,.97107,.95306,.92088,.87783,.69323,.437,.0531,.06811,.12322,.04934],[30,100,100,.7920773,.9649,.96735,.96206,.9462,.9162,.87482,.69246,.43683,.0531,.06811,.12321,.04934],[30,100,500,.7551839,.89707,.90257,.90527,.9007,.88333,.85267,.68638,.43546,.05309,.06808,.12314,.04933],[30,250,0,.7606261,.98222,.98356,.96956,.93825,.88561,.81935,.56216,.27458,.01673,.02261,.04633,.01548],[30,250,10,.7592994,.97963,.98117,.96754,.93668,.88449,.81859,.56196,.27454,.01673,.02261,.04633,.01548],[30,250,50,.7540781,.96948,.97179,.95959,.93045,.88002,.81556,.56118,.27441,.01673,.0226,.04633,.01548],[30,250,100,.7477364,.95726,.96047,.94995,.92285,.87454,.81183,.5602,.27425,.01673,.0226,.04632,.01548],[30,250,500,.7032649,.87484,.88294,.88251,.86838,.83421,.78371,.55254,.27297,.01674,.0226,.04629,.01548],[30,500,0,.7231539,.97441,.97615,.95734,.91408,.84286,.75588,.44697,.16833,.00692,.00936,.01978,.00642],[30,500,10,.7218518,.9719,.97385,.95537,.91252,.84171,.75509,.44677,.16831,.00692,.00936,.01978,.00642],[30,500,50,.716698,.962,.96472,.94759,.90633,.83717,.75194,.44595,.16821,.00692,.00936,.01978,.00642],[30,500,100,.7103758,.94991,.95357,.93804,.89871,.83157,.74803,.44493,.16809,.00692,.00936,.01978,.00642],[30,500,500,.6641393,.86371,.87322,.86829,.84225,.78936,.71823,.43695,.1671,.00694,.00937,.01977,.00643],[30,1e3,0,.6807833,.9616,.96343,.93952,.88068,.7859,.67515,.32851,.09064,.00352,.00433,.00824,.00322],[30,1e3,10,.6795777,.95927,.9613,.93769,.87922,.78483,.67441,.32833,.09062,.00352,.00433,.00824,.00322],[30,1e3,50,.6747913,.95005,.95284,.93044,.87345,.78059,.67147,.32761,.09056,.00352,.00433,.00824,.00322],[30,1e3,100,.6688882,.93873,.94243,.92151,.86632,.77535,.66783,.32672,.09049,.00352,.00433,.00824,.00323],[30,1e3,500,.6246497,.85528,.86516,.85455,.81238,.73528,.63975,.31973,.0899,.00355,.00435,.00825,.00323],[50,100,0,.8183823,.99038,.99108,.98345,.96594,.93619,.89734,.73208,.49421,.08316,.10267,.16998,.07788],[50,100,10,.817292,.98816,.98903,.98175,.96467,.93534,.8968,.73194,.49418,.08316,.10267,.16998,.07788],[50,100,50,.813067,.97967,.98113,.97517,.95972,.93199,.89465,.73138,.49405,.08316,.10267,.16997,.07788],[50,100,100,.8080685,.9698,.97191,.96739,.95379,.92792,.89202,.73069,.49389,.08316,.10267,.16996,.07788],[50,100,500,.7762022,.91108,.91584,.91821,.91432,.89933,.87266,.72522,.49258,.08314,.10263,.16987,.07786],[50,250,0,.7769437,.98479,.98593,.97393,.947,.90142,.84349,.6118,.33363,.03022,.03921,.07381,.02791],[50,250,10,.7757843,.98252,.98384,.97216,.94562,.90042,.84281,.61162,.3336,.03022,.03921,.07381,.02791],[50,250,50,.7712197,.97364,.97564,.9652,.94015,.89648,.84012,.61089,.33347,.03022,.03921,.0738,.02791],[50,250,100,.7656726,.96295,.96572,.95674,.93346,.89164,.83679,.60999,.3333,.03022,.03921,.0738,.02791],[50,250,500,.7266673,.89063,.89768,.89749,.88548,.85595,.81173,.60287,.33199,.03023,.0392,.07375,.0279],[50,500,0,.7413431,.9781,.97959,.96344,.92612,.8641,.78734,.50332,.22097,.01342,.01753,.03483,.01236],[50,500,10,.7401742,.97585,.97752,.96167,.92471,.86306,.78661,.50313,.22094,.01343,.01753,.03483,.01236],[50,500,50,.7355466,.96697,.96934,.95467,.91912,.85893,.78371,.50233,.22083,.01343,.01753,.03483,.01236],[50,500,100,.7298681,.95613,.95933,.94608,.91224,.85383,.78013,.50135,.2207,.01343,.01753,.03483,.01237],[50,500,500,.6882681,.87874,.88712,.88328,.86118,.8154,.75273,.49363,.2196,.01345,.01754,.03482,.01237],[50,1e3,0,.7010397,.96711,.96869,.9481,.89715,.81403,.71505,.38732,.13075,.00703,.00851,.01559,.00642],[50,1e3,10,.6999033,.96493,.96669,.94638,.89577,.81301,.71433,.38713,.13073,.00703,.00851,.0156,.00642],[50,1e3,50,.6953913,.95629,.95874,.93955,.8903,.80895,.71147,.38638,.13065,.00704,.00851,.0156,.00642],[50,1e3,100,.6898264,.94567,.94896,.93112,.88353,.80391,.70792,.38545,.13056,.00704,.00852,.0156,.00642],[50,1e3,500,.6481191,.86744,.87639,.86802,.83234,.76547,.6806,.37818,.12984,.00709,.00855,.01562,.00644],[70,100,0,.8375376,.99258,.99312,.98722,.97366,.95048,.91997,.78667,.58181,.14045,.16742,.25319,.13259],[70,100,10,.8367053,.99085,.99152,.9859,.97267,.94981,.91954,.78655,.58178,.14045,.16742,.25319,.13259],[70,100,50,.8334769,.98422,.98536,.98076,.96879,.94718,.91784,.78609,.58166,.14044,.16741,.25318,.13259],[70,100,100,.8296519,.97651,.97815,.97468,.96414,.94398,.91576,.78551,.58151,.14044,.16741,.25317,.13258],[70,100,500,.8051088,.93049,.93422,.93612,.93314,.92143,.90039,.78099,.58033,.14041,.16736,.25306,.13256],[70,250,0,.7982972,.98826,.98915,.97986,.95893,.92318,.87717,.68535,.42997,.05757,.07241,.12669,.05311],[70,250,10,.7973917,.98646,.98749,.97845,.95782,.92238,.87662,.68519,.42993,.05757,.07241,.12668,.05311],[70,250,50,.7938248,.97941,.98096,.97291,.95345,.91921,.87443,.68456,.4298,.05757,.07241,.12668,.05311],[70,250,100,.7894857,.97091,.97308,.96617,.94811,.91531,.87173,.68378,.42963,.05757,.07241,.12667,.05311],[70,250,500,.7588294,.91324,.91881,.91885,.90965,.88653,.85132,.67763,.42832,.05757,.07239,.12661,.05311],[70,500,0,.7651029,.98309,.98424,.97172,.9426,.89361,.83185,.58974,.31178,.02694,.03443,.06508,.02468],[70,500,10,.7641585,.98125,.98255,.97027,.94143,.89274,.83123,.58956,.31175,.02694,.03443,.06508,.02468],[70,500,50,.7604181,.97399,.97585,.96451,.93682,.8893,.82878,.58884,.31163,.02694,.03443,.06508,.02468],[70,500,100,.7558251,.96512,.96764,.95746,.93113,.88504,.82575,.58794,.31147,.02695,.03443,.06508,.02468],[70,500,500,.7220626,.90162,.90834,.90575,.88887,.85293,.80255,.58089,.31025,.02699,.03445,.06506,.02469],[70,1e3,0,.7276109,.97459,.97582,.9598,.91983,.85351,.77242,.48129,.20428,.01439,.01722,.0308,.0131],[70,1e3,10,.726632,.9727,.97408,.95829,.91862,.85259,.77177,.4811,.20426,.01439,.01722,.0308,.01311],[70,1e3,50,.7227449,.9652,.96717,.95232,.91379,.84896,.76916,.48035,.20417,.0144,.01723,.03081,.01311],[70,1e3,100,.7179498,.95599,.95866,.94496,.90783,.84445,.76593,.47942,.20405,.01442,.01723,.03081,.01311],[70,1e3,500,.6819704,.88813,.89555,.88984,.86271,.81007,.74101,.47211,.20312,.01451,.0173,.03084,.01315]],$m=[355,455,555,655,755,855,1055,1255,1455,1655,1855,2155],sc={rows:Ym,nm:$m};function jm(i,e,t,n){const s=o=>sc.rows.find(l=>l[0]===i&&l[1]===e&&l[2]===o),r=s(0),a=s(t);if(!r||!a||!Number.isFinite(n)||n<0)throw RangeError("Scénario optique hors table");return{clean:r[3],polluted:a[3],delta:a[3]-r[3],watts:(r[3]-a[3])*n,nm:sc.nm,reference:r.slice(4),scenario:a.slice(4)}}function Zm(i){const e=(r,a=3)=>r.toLocaleString("fr-CA",{minimumFractionDigits:a,maximumFractionDigits:a});function t(r,a,o,l){return`<label>${r}<select id="${o}">${a.map(c=>"<option "+(c===l?"selected":"")+">"+c+"</option>").join("")}</select></label>`}i.innerHTML=`<h3>Comment le carbone noir modifie-t-il l’albédo de la neige ?</h3>
    <p>Expérience BioSNICAR indépendante de la chronologie. La concentration dans les deux premiers centimètres est imposée. Aucune conversion directe du dépôt EC + OM en carbone noir.</p>
    <div class="optInputs">
      ${t("Rayon des grains (µm)",[100,250,500,1e3],"radius",250)}
      ${t("Carbone noir (ng/g)",[0,10,50,100,500],"bc",100)}
      ${t("Angle zénithal (°)",[30,50,70],"zenith",50)}
      ${t("SW↓ imposé (W/m²)",[0,100,300,500,700,900],"light",500)}
    </div>
    <div class="optResults" aria-live="polite"></div>
    <div class="optPlot"></div>
    <p><strong style="color:#8ee1ef">━  Neige de référence</strong> &nbsp; <strong style="color:#ffbf6b">┅  Scénario choisi</strong><br>Albédo spectral de 0 à 1 selon la longueur d’onde en nm. Les traits relient douze bandes représentatives.</p>
    <details><summary>Hypothèses et valeurs spectrales</summary>
    <p>Neige sèche à grains sphériques, 350 kg/m³, couche de 2 cm sur 1 m de neige propre. Éclairement direct. L’albédo large bande vient du modèle complet à 480 bandes. La différence de flux vaut −Δα × SW↓ à spectre relatif fixé. Elle ne donne pas la fonte mesurée.</p>
    <table class="bandsTable"></table></details>`;const n=r=>i.querySelector("#"+r);function s(){const r=jm(+n("zenith").value,+n("radius").value,+n("bc").value,+n("light").value),a=(u,d)=>"<span>"+u+"<b>"+d+"</b></span>";i.querySelector(".optResults").innerHTML=a("Référence",e(r.clean,4))+a("Scénario",e(r.polluted,4))+a("Δα",e(r.delta,4))+a("SW absorbé en plus",e(r.watts,2)+" W/m²");const o=u=>40+(u-355)/1800*520,l=u=>150-u*140,c=(u,d,f)=>`<polyline points="${u.map((m,g)=>o(r.nm[g])+","+l(m)).join(" ")}" stroke="${d}" stroke-width="2.4" stroke-dasharray="${f}" fill="none"/>`;i.querySelector(".optPlot").innerHTML=`<svg role="img" aria-label="Albédo spectral de la neige de référence et de la neige du scénario" viewBox="0 0 590 179" width="100%">
      <g fill="#bfd1dc" font-size="13">${[0,.25,.5,.75,1].map(u=>'<path d="M40 '+l(u)+'h520" stroke="#294656"/><text y="'+(l(u)+4)+'" x="1">'+e(u,2)+"</text>").join("")}
      ${[355,855,1255,1655,2155].map(u=>'<text x="'+o(u)+'" y="171" text-anchor="middle">'+u+"</text>").join("")}</g>
      ${c(r.reference,"#8ee1ef","none")}${c(r.scenario,"#ffbf6b","5 3")}</svg>`,i.querySelector(".bandsTable").innerHTML="<thead><tr><th>nm</th><th>Référence</th><th>Scénario</th></tr></thead><tbody>"+r.nm.map((u,d)=>"<tr><td>"+u+"</td><td>"+e(r.reference[d],4)+"</td><td>"+e(r.scenario[d],4)+"</td></tr>").join("")+"</tbody>"}i.onchange=s,s()}const Wi=Math.PI/180,Zt=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));function Ts(i,e,t=-6){const n=Number(i.slice(0,4)),s=Date.UTC(n,0,1),r=(Date.parse(i)-s)/864e5,a=(Date.UTC(n+1,0,1)-s)/864e5,o=2*Math.PI/a*(r+(e-12)/24),{cos:l,sin:c}=Math,u=229.18*(75e-6+.001868*l(o)-.032077*c(o)-.014615*l(2*o)-.040849*c(2*o)),d=.006918-.399912*l(o)+.070257*c(o)-.006758*l(2*o)+907e-6*c(2*o)-.002697*l(3*o)+.00148*c(3*o),f=((e-t)*15+u/4-117.2555-180)*Wi,m=52.1955*Wi,g=-l(d)*c(f),v=c(m)*c(d)+l(m)*l(d)*l(f),p=c(m)*l(d)*l(f)-l(m)*c(d);return{x:g,y:v,z:p,el:Math.asin(Zt(v,-1,1))/Wi,az:(Math.atan2(g,-p)/Wi+360)%360}}const fo=[2050,2180,2450,2650,2850,3100,3400],bn=i=>i.id==="2024-07-22_29",Xi=i=>i.isLive?"Prévision · dépôt indisponible":bn(i)?"Feu illustratif · ERA5":"Dépôt modélisé · RAQDPS";function rc(i,e=2180,t=.25){let n=0,s=0,r=0,a=0,o=0,l=0,c=0,u=0,d=0,f=0;return i.hours.map((g,v)=>{if(i.isLive||g.depRate==null||!Number.isFinite(g.depRate)||g.depRate<0)throw new Error("Le bilan demande des apports horaires non négatifs.");const p=g.ta-.0065*(e-2180),h=g.precip*Zt((e-g.rainSnowM+100)/200),w=g.precip-h,E=1-Math.exp(-h/2.6),S=g.depRate;o+=S;const C=(n+.5*Math.min(S,g.wetRate||0))*E;s+=C,n+=S-C,c=a+h>0?(c+1)*a/(a+h):0,a+=h,d+=g.precip;const A=Math.min(a,Math.max(0,.14*(p-1)+.0018*Math.max(0,g.sw-220))),R=a>0?s*A/a:0;s-=R,n+=R,a-=A,a<1e-9&&(c=0);const N=u+w+A;u=Math.min(N,.05*a);const y=N-u;f+=y;const M=d-a-u-f,P=a>0?Zt(u/(.05*a)):Zt(y/2),X=a>0?1-Math.exp(-c/48):0,B=n*(1-Math.exp(-t*(w+A)/10));r+=B,n-=B;const Z=o-n-s-r,j=Number.isFinite(g.deltaAlpha)&&Number.isFinite(g.sw)&&!bn(i)?-g.deltaAlpha*g.sw:null;return j!==null&&(l+=j*.0036),{total:o,exposed:n,buried:s,exported:r,swe:a,residual:Z,watts:j,ageHours:c,maturity:X,liquid:u,wetness:P,runoff:f,drainage:y,waterIn:d,waterResidual:M,snow:h,rain:w,melt:A,energy:j===null?null:l}})}const Ma=new WeakMap;function Ar(i){if(!Ma.has(i)){let e=0,t=0;const n=i.hours.map((s,r)=>{const a=i.hours[Math.max(0,r-1)];return r&&(e-=Math.sin(a.wdir*Wi)*a.u,t+=Math.cos(a.wdir*Wi)*a.u),[e,t]});Ma.set(i,{drift:n,bands:i.isLive?[]:fo.map(s=>rc(i,s)),bounds:i.isLive?[]:[.1,.5].map(s=>rc(i,2180,s))})}return Ma.get(i)}function Km(i,e){const{drift:t}=Ar(i),n=Math.floor(e),s=t[Math.min(n+1,t.length-1)];return t[n].map((r,a)=>(r+(s[a]-r)*(e-n))*.036)}function Jm(i,e){const{bands:t}=Ar(i),n=Math.floor(e);return[0,3,6].map(s=>{var o,l,c,u;const r=((l=(o=t[s])==null?void 0:o[n])==null?void 0:l.exposed)??0,a=((u=(c=t[s])==null?void 0:c[n+1])==null?void 0:u.exposed)??r;return 1-Math.exp(-(r+(a-r)*(e-n))/100)})}function Qm(i,e){const{bands:t}=Ar(i);if(!t.length)return Array.from({length:3},()=>[0,0,0]);const n=Math.floor(e);return[0,3,6].map(s=>{const r=t[s][n],a=t[s][n+1]??r;return["maturity","wetness","swe"].map(o=>r[o]+(a[o]-r[o])*(e-n))})}function eg(i){const e=[[0,11],[5,11.5],[5.001,23],[10,24],[17,30],[23,31],[31,37],[36,40],[41,57],[46,61],[50,62]],t=Zt(i,0,50),n=e.findIndex(l=>l[0]>=t);if(!n)return e[0][1];const[s,r]=e[n-1],[a,o]=e[n];return r+(t-s)*(o-r)/(a-s)}function tg(i){return i<=5?"01   Athabasca · Rocheuses canadiennes":i<10?"01   Le panache rejoint la vallée":i<23?"02   Les précipitations déposent des particules":i<36?"03   Les nuages bas masquent la vallée":"04   La neige fond, le cumul persiste"}function ng(i){if(!Array.isArray(i.hours)||i.hours.length!==192)throw Error("Durée inattendue · "+i.id);let e=0;const t=Date.parse(i.hours[0].date);for(const[n,s]of i.hours.entries()){if(s.t!==n||!Number.isFinite(t)||Date.parse(s.date)+s.h*36e5!==t+n*36e5||!["ta","precip","u","wdir","sw","rainSnowM","depRate","depCum","dryRate","wetRate"].every(r=>Number.isFinite(s[r]))||Math.abs(s.depCum-e-s.depRate)>.01001||Math.abs(s.wetRate+s.dryRate-s.depRate)>.01001)throw Error("Archive incohérente · "+i.id+" · heure "+n);e=s.depCum}}function ig(i=10873){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}const yt=(i,e=2)=>Number.isFinite(i)?i.toLocaleString("fr-CA",{maximumFractionDigits:e}):"—",sg=[["ta","Température · °C"],["sw","Solaire ↓ · W/m²"],["precip","Précipitations · mm/h"],["pm25","PM₂,₅ · µg/m³"],["depRate","Apport · mg/m²/h"],["depCum","Cumul · mg/m²"],["snowPackMm","Neige · mm éq."],["exposed","Exposé à 2 180 m · mg/m²"]];function rg(i,e,t,n,s){const{bands:r,bounds:a}=Ar(e),o=bn(e),l=e.hours.map((h,w)=>{var E;return{...h,indice:h.plume*100,exposed:(E=r[1])==null?void 0:E[w].exposed}}),c=l.length-1;let u=Math.round(t);const d=sg.filter(([h])=>!e.isLive||!["pm25","depRate","depCum","exposed"].includes(h)).map(h=>o&&h[0]==="pm25"?["indice","Indice de fumée · /100"]:h);i.innerHTML=`<header><strong>${Xi(e)}</strong><button class="pill-btn" id="done">Retour à la scène</button></header>
   <nav class="tabsScience" aria-label="Type d’analyse">
     <button class="pill-btn" data-report="hours">Série horaire</button>
     <button class="pill-btn" data-report="optics">Optique · BioSNICAR</button>
     <button class="pill-btn" data-report="field">Terrain · 2018</button>
   </nav>
   <div id="hours">
   <h2 id="readout"></h2>
   <p>Série originale · une heure par pas · heure de l’Alberta. Les réglages manuels ne modifient pas les données.</p>
   <div class="plots"></div><input type="range" aria-label="Heure de la série" step="1" max="${c}" value="${u}">
   <section></section></div>
   <div id="optics" hidden></div><div id="field" hidden></div>`;let f=null;qm(i.querySelector("#field"),e,u,h=>{f=h,i.close()}),Zm(i.querySelector("#optics"));for(const h of i.querySelectorAll("[data-report]"))h.onclick=()=>{i.querySelector("header strong").textContent={hours:Xi(e),optics:"Expérience · BioSNICAR",field:"Station · HydroShare"}[h.dataset.report];for(const w of i.querySelectorAll("[data-report]"))i.querySelector("#"+w.dataset.report).hidden=w!==h,w.setAttribute("aria-pressed",String(w===h));i.scrollTop=0};i.querySelector("[data-report=hours]").click();const m=i.querySelector("input"),g=i.querySelector(".plots"),v=d.map(([h,w])=>{const E=l.map(y=>y[h]),S=E.filter(Number.isFinite),C=Math.min(0,...S),A=Math.max(0,...S),R=y=>28-26*(y-C)/(A-C||1),N=document.createElement("div");return N.innerHTML=`<span>${w}<small>${yt(C)} à ${yt(A)}</small></span>
      <svg viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true">
      <path stroke="#466078" d="M0 ${R(0)}h600"/>
      <path stroke="#8de1ee" fill="none" stroke-width="1.6" d="${E.map((y,M)=>Number.isFinite(y)?(!M||!Number.isFinite(E[M-1])?"M":"L")+600*M/c+" "+R(y):"").join(" ")}"/>
      <path stroke="#ffbb63" stroke-width="2"/></svg><b></b>`,g.append(N),y=>{N.querySelector("b").textContent=yt(E[y]),N.querySelector("path:last-child").setAttribute("d","M"+600*y/c+" 0v30")}});function p(h){u=h,m.value=h;const w=l[h],E=Ts(w.date,w.h,e.offset);if(i.querySelector("h2").textContent=w.date+" · "+w.h+" h  /  Soleil "+yt(E.el,1)+"° · azimut "+yt(E.az,1)+"°",v.forEach(C=>C(h)),e.isLive)return;const S=r[1][h];i.querySelector("section").innerHTML=`<h3>Où se trouvent les particules ?</h3>
    <p>Simulation exploratoire en mg/m². Même apport à chaque altitude. Le cumul d’archive inclut les particules enfouies et évacuées. L’arrondi horaire peut créer un écart avec la somme des apports.</p>
    <p>Apport sec ${yt(w.dryRate)} · humide ${yt(w.wetRate)} mg/m²/h. Somme des apports depuis le début ${yt(S.total)} mg/m².</p>
    <table><thead><tr><th>Altitude</th><th>Exposé</th><th>Enfoui</th><th>Évacué</th><th>Neige¹</th></tr></thead><tbody>${r.map((C,A)=>`<tr><td>${fo[A]} m</td>${["exposed","buried","exported","swe"].map(R=>"<td>"+yt(C[h][R])+"</td>").join("")}</tr>`).join("")}</tbody></table>
    <p>¹ Stock simulé en mm équivalent eau. À 2 180 m, le stock exposé varie de ${yt(a[1][h].exposed)} à ${yt(a[0][h].exposed)} mg/m² quand le coefficient de lessivage passe de 0,5 à 0,1. Ce test de sensibilité ne donne pas un intervalle de confiance.</p>
    <details><summary>Cycle de l’eau et âge de la neige</summary>
    <p>Chaque ligne est un scénario depuis le début de l’épisode. Le stock liquide est limité à 5 % de l’équivalent en eau de la neige solide. L’excédent s’écoule. Tous les volumes sont en mm équivalent eau.</p>
    <table><thead><tr><th>Altitude</th><th>Âge (h)</th><th>Fonte¹</th><th>Liquide</th><th>Écoulé²</th></tr></thead>
    <tbody>${r.map((C,A)=>"<tr><td>"+fo[A]+" m</td><td>"+(C[h].swe?yt(C[h].ageHours,1):"—")+"</td><td>"+yt(C[h].melt)+"</td><td>"+yt(C[h].liquid)+"</td><td>"+yt(C[h].runoff)+"</td></tr>").join("")}</tbody></table>
    <p>¹ Fonte pendant cette heure. ² Écoulement cumulé. À 2 180 m, les ${yt(S.waterIn)} mm de précipitations se répartissent entre ${yt(S.swe)} mm de neige, ${yt(S.liquid)} mm d’eau retenue et ${yt(S.runoff)} mm évacués. L’âge moyen est pondéré par la masse de neige.</p></details>
    <p>${o?"Jasper · feu et dépôts fictifs. Diagnostic radiatif désactivé.":`Δα indicatif de l’archive ${yt(w.deltaAlpha,5)} · −Δα × SW↓ = ${yt(S.watts)} W/m² · intégrale ${yt(S.energy,3)} MJ/m². Hypothèse de moyennes horaires. Calcul indépendant des stocks, sans attribution de fonte.`}</p>`}g.onclick=h=>{const w=h.target.closest("svg");if(!w)return;const E=w.getBoundingClientRect();p(Math.round(c*Math.min(1,Math.max(0,(h.clientX-E.left)/E.width))))},m.oninput=()=>p(+m.value),i.querySelector("button").onclick=()=>i.close(),i.onclose=()=>f===null?n(u):s(f),p(u),i.showModal(),i.scrollTop=0}function ag(){let i=75431;const e=new Uint8Array(48**3);for(let n=0;n<e.length;n++)i^=i<<13,i^=i>>>17,i^=i<<5,e[n]=i&255;const t=new Uc(e,48,48,48);return t.format=_o,t.wrapS=t.wrapT=t.wrapR=xr,t.minFilter=t.magFilter=an,t.needsUpdate=!0,{uVolumeNoise:{value:t},uDeck:{value:new St},uCloudFlow:{value:new De},uSkyScale:{value:1},uLayers:{value:8},uAerial:{value:0}}}function og(i,e,t,n,s,r){const a=n?e.cloudLow:0,o=Math.max(0,Math.min(1,((e.humidity??65)-66)/34)),l=Math.min(1,e.precipMmH/2),c=1.92-1.09*o-.25*l-.22*a;i.uDeck.value.set(c,.5+.41*a+.21*l,a,l),i.uCloudFlow.value.copy(r).multiplyScalar(.24),i.uSkyScale.value=e.exag,i.uLayers.value=s==="high"?14:s==="economy"?5:9,i.uAerial.value=t}const Sa=`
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
`,ac={type:"change"},Co={type:"start"},Kc={type:"end"},ur=new wr,oc=new jn,lg=Math.cos(70*Rc.DEG2RAD),Ct=new U,Qt=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ya=1e-6;class cg extends Kh{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new gi,this._lastTargetPosition=new U,this._quat=new gi().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dl,this._sphericalDelta=new Dl,this._scale=1,this._panOffset=new U,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new U,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hg.bind(this),this._onPointerDown=ug.bind(this),this._onPointerUp=dg.bind(this),this._onContextMenu=xg.bind(this),this._onMouseWheel=mg.bind(this),this._onKeyDown=gg.bind(this),this._onTouchStart=vg.bind(this),this._onTouchMove=_g.bind(this),this._onMouseDown=fg.bind(this),this._onMouseMove=pg.bind(this),this._interceptControlDown=Mg.bind(this),this._interceptControlUp=Sg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ac),this.update(),this.state=pt.NONE}update(e=null){const t=this.object.position;Ct.copy(t).sub(this.target),Ct.applyQuaternion(this._quat),this._spherical.setFromVector3(Ct),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qt:n>Math.PI&&(n-=Qt),s<-Math.PI?s+=Qt:s>Math.PI&&(s-=Qt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ct.setFromSpherical(this._spherical),Ct.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ct),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ct.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ct.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ur.origin.copy(this.object.position),ur.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ur.direction))<lg?this.object.lookAt(this.target):(oc.setFromNormalAndCoplanarPoint(this.object.up,this.target),ur.intersectPlane(oc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ya||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ya||this._lastTargetPosition.distanceToSquared(this.target)>ya?(this.dispatchEvent(ac),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Qt/60*this.autoRotateSpeed*e:Qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ct.setFromMatrixColumn(t,0),Ct.multiplyScalar(-e),this._panOffset.add(Ct)}_panUp(e,t){this.screenSpacePanning===!0?Ct.setFromMatrixColumn(t,1):(Ct.setFromMatrixColumn(t,0),Ct.crossVectors(this.object.up,Ct)),Ct.multiplyScalar(e),this._panOffset.add(Ct)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ct.copy(s).sub(this.target);let r=Ct.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function ug(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function hg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function dg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kc),this.state=pt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pt.DOLLY;break;case qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}break;case qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Co)}function pg(i){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function mg(i){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(i.preventDefault(),this.dispatchEvent(Co),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kc))}function gg(i){this.enabled!==!1&&this._handleKeyDown(i)}function vg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=pt.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pt.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Co)}function _g(i){switch(this._trackPointer(i),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pt.NONE}}function xg(i){this.enabled!==!1&&i.preventDefault()}function Mg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Sg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const lc=`
  uniform float uTau;
  float aerosolProfile(vec3 p){
    float z=max(0.,p.y/uExag-groundLevel(p.xz));
    if(uProfile<0.) return z<3. ? 1./3. : 0.;
    float lower=exp(-z/.85)/.85;
    float upper=exp(-.5*pow(abs(z-1.85)/.48,2.));
    return mix(upper/1.2031,lower,uProfile);
  }
  vec3 integrateSmoke(vec3 rgb,vec3 target,vec3 sunDir){
    if(uTau<.0001 || isOrthographic) return rgb;
    vec3 ray=target-cameraPosition;
    float lengthKm=length(vec3(ray.x,ray.y/uExag,ray.z));
    if(lengthKm<.001) return rgb;
    // Clip empty space above the highest terrain + the aerosol layers.
    float start=0.;
    if(cameraPosition.y>5.5*uExag){
      if(target.y>=5.5*uExag) return rgb;
      start=clamp((cameraPosition.y-5.5*uExag)/(cameraPosition.y-target.y),0.,1.);
    }
    float depth=0.;
    float ds=(1.-start)/12.;
    for(int i=0;i<12;i++){
      vec3 p=cameraPosition+ray*(start+(float(i)+.5)*ds);
      depth+=aerosolProfile(p);
    }
    float transmission=exp(-uTau*depth*lengthKm*ds);
    float forwardGlow=pow(max(0.,dot(normalize(ray),sunDir)),5.);
    vec3 scatter=mix(vec3(.39,.445,.51),vec3(.69,.63,.52),.18+.60*forwardGlow);
    scatter=mix(scatter,vec3(.68,.40,.23),uTwilight*.55);
    scatter=mix(vec3(.005,.010,.017),scatter*(1.-.32*uCloudShadowAmt),uDaylight);
    return mix(scatter,rgb,transmission);
  }
`,cc=`
  uniform float uOverview;
  vec3 valley(vec3 rgb, vec3 endPt) {
    if (uMist < .001) return rgb;
    // Orthographic rays are parallel in map view.
    vec3 eye = isOrthographic ? vec3(endPt.x, cameraPosition.y, endPt.z) : cameraPosition;
    vec3 ray = endPt - eye;
    vec3 km = vec3(ray.x, ray.y / uExag, ray.z);
    float column = 0.;
    for (int j=0; j<8; ++j) {
      vec3 p = eye + ray * ((float(j)+.5) / 8.);
      float h = p.y / uExag;
      float agl = max(0., h - groundLevel(p.xz));
      float cells = vnoise(p.xz*.73 - uDrift*.31 + vec2(h*.25));
      // Keep the moist layer close to the relief. Elevated clouds have
      // their own pass, so do not increase fog with absolute altitude.
      column += exp(-agl / .48) * (.24 + .64*cells);
    }
    float tau = column * length(km) * uMist / 8.;
    // A distant diorama needs a gentler falloff than an immersed camera.
    // Smoothly limit only this inferred mist, never the wildfire plume.
    float limit = mix(.76, .055, uOverview);
    float tr = exp(-tau / (1. + tau / limit));
    vec3 light = mix(vec3(.008,.014,.025), vec3(.42,.49,.58), uDaylight);
    return mix(light, rgb, tr);
  }
`;class yg{constructor(e,t,n,s,r,a=null,o=null,l=null,c=null){this.random=ig(),this.drift=new De,this.bands=new U,this.profile=.5,this.opticalDepth=0,this.split=null,this.clock=0,this.view="block",this.canvas=e,this.meta=t,this.G=t.grid,this.sizeX=t.sizeX,this.sizeY=t.sizeY,this.zRangeKm=(t.zMaxM-t.zMinM)/1e3,this.skirtDepth=.78,this.demZ=new Float32Array(this.G*this.G);const u=new Uint8Array(this.G*this.G*4);for(let f=0;f<this.demZ.length;f++){const m=n[f]/65535;this.demZ[f]=m*this.zRangeKm;const g=Math.max(0,Math.min(255,Math.round(m*255)));u[f*4+0]=g,u[f*4+1]=g,u[f*4+2]=g,u[f*4+3]=255}this.demTex=new Sl(u,this.G,this.G,on,wn),this.demTex.minFilter=an,this.demTex.magFilter=an,this.demTex.wrapS=Ft,this.demTex.wrapT=Ft,this.demTex.flipY=!1,this.demTex.needsUpdate=!0;const d=()=>{const f=new Sl(new Uint8Array([235,128,128,255]),1,1,on);return f.colorSpace=rn,f.needsUpdate=!0,f};this.aoTex=a||d(),this.aoTex.colorSpace=rn,this.aoTex.wrapS=Ft,this.aoTex.wrapT=Ft,this.ringAoTex=l||d(),this.ringAoTex.colorSpace=rn,this.ringAoTex.wrapS=Ft,this.ringAoTex.wrapT=Ft,this.state={exag:1,mode:0,contours:!1,showSmoke:!0,showClouds:!0,showPrecip:!0,showIsotherm:!1,showSunArc:!1,showHorizon:!1,shadows:!0,spin:!1,boost:1,hour:13,depProgress:0,plumeDensity:.4,cloudCover:.4,cloudLow:.3,cloudMid:.3,cloudHigh:.25,sunTrans:.85,precipMmH:0,rainSnowM:2600,snowLineM:3480,snowPackMm:0,windSpeed:5,windBearingDeg:245,swIn:350,lwIn:315,wetFrac:0,totalDepMgM2:36.8},this._sunDir=new U(.3,.7,.6).normalize(),this.volume=ag(),this._initRenderer(),this._initSkyDomeAndLighting(),this._buildSolarOrbAndArc(),this._buildTerrain(s,r),km(this,c),this._buildSurroundingRockies(o),this._buildPrecipVolume(),this._buildRealisticNearRain(),this._buildRealisticSnow(),this._initCameraPresets(),this.resize()}_sampleDemNormalized(e,t){const n=this.G,s=Zt(e)*(n-1),r=Zt(t)*(n-1),a=Math.min(n-2,Math.floor(s)),o=Math.min(n-2,Math.floor(r)),l=a+o*n,c=s-a,u=r-o,d=this.demZ;return(1-u)*((1-c)*d[l]+c*d[l+1])+u*((1-c)*d[l+n]+c*d[l+n+1])}_sampleDemXZ(e,t){const n=Math.max(0,Math.min(1,e/this.sizeX+.5)),s=Math.max(0,Math.min(1,t/this.sizeY+.5));if(this.fineStart){const r=(n*447-210)*4,a=(s*447-153)*4;if(r>=0&&a>=0&&r<400&&a<440){const o=Math.floor(r),l=Math.floor(a),c=r-o,u=a-l,d=this.fineStart+o+l*401,f=this.terrainGeo.attributes.position;return(f.getY(d)*(1-Math.max(c,u))+f.getY(d+402)*Math.min(c,u)+f.getY(d+(c>u?1:401))*Math.abs(c-u))/this.state.exag}}return this._sampleDemNormalized(n,s)}_initRenderer(){this.renderer=new Nm({canvas:this.canvas,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pc,this.renderer.toneMapping=gc,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=qt,this.scene=new Ih,this.scene.fog=null,this.camera=new fn(38,16/9,.001,260),this.mapCamera=new To(-6,6,6,-6,.01,70),this.mapCamera.position.set(0,19,0),this.mapCamera.up.set(0,0,-1),this.mapCamera.lookAt(0,0,0),this.mapCamera.updateMatrixWorld(),this.camera.position.set(9.4,8.5,-10.3),this.controls=new cg(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.minDistance=.45,this.controls.maxDistance=30,this.controls.maxPolarAngle=Math.PI*.84,this.controls.addEventListener("start",()=>{this._camAnim=null,this.view="free"}),this.controls.target.set(0,.55,.15),this.controls.update(),this._camAnim=null}_initSkyDomeAndLighting(){this.skyUniforms={...this.volume,uSunDir:{value:this._sunDir.clone()},uTime:{value:0},uWindDir:{value:new De(.85,-.52)},uDaylight:{value:.8},uTwilight:{value:0},uSmoke:{value:.3},uCloud:{value:.3},uCloudMid:{value:.3},uCloudHigh:{value:.25},uShowClouds:{value:1},uSwNorm:{value:.6}};const e=new Eo(145,56,36),t=new en({side:Kt,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        uniform vec3 uSunDir;
        uniform float uTime;
        uniform vec2 uWindDir;
        uniform float uDaylight;
        uniform float uTwilight;
        uniform float uSmoke;
        uniform float uCloud;
        uniform float uCloudMid;
        uniform float uCloudHigh;
        uniform float uShowClouds;
        uniform float uSwNorm;
        varying vec3 vDir;

        float hash31(vec3 p) {
          p = fract(p * vec3(443.897, 441.423, 437.195));
          p += dot(p, p.yzx + 19.19);
          return fract((p.x + p.y) * p.z);
        }
        float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float snoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float sfbm(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 4; i++) { v += a * snoise(p); p = p * 2.04 + vec2(5.2, 1.3); a *= 0.5; }
          return v;
        }

        ${Sa}
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -0.25, 1.0);
          float horiz = pow(1.0 - max(h, 0.0), 3.4);
          float lowBand = pow(1.0 - max(h, 0.0), 7.5);
          vec3 sDir = normalize(uSunDir);
          float sunDot = max(dot(d, sDir), 0.0);

          // Linear-space alpine midnight sky (rich deep cobalt, never flat black)
          vec3 nightZen = vec3(0.0014, 0.0032, 0.0110);
          vec3 nightHor = vec3(0.0065, 0.0135, 0.0320);
          vec3 skyNight = mix(nightZen, nightHor, horiz);

          // Linear-space high-altitude Rocky Mountain Rayleigh sky (deep cobalt zenith -> crisp luminous azure horizon!)
          vec3 clearZen = vec3(0.022, 0.135, 0.500);
          vec3 clearHor = vec3(0.320, 0.530, 0.800);
          vec3 skyClear = mix(clearZen, clearHor, horiz);

          // Bright daylight overcast storm sky (linear space)
          vec3 stormZen = vec3(0.115, 0.155, 0.215);
          vec3 stormHor = vec3(0.300, 0.360, 0.440);
          vec3 skyStorm = mix(stormZen, stormHor, horiz);

          // Wildfire smoke linear sky + Henyey-Greenstein Mie forward sun-glow
          float g = 0.62;
          float hg = (1.0 - g * g) / pow(max(0.22, 1.0 + g * g - 2.0 * g * dot(d, sDir)), 1.5);
          float mieGlow = clamp((hg - 0.32) * 0.22, 0.0, 0.72);
          float heavyS = uSmoke * uSmoke * (.18 + .82*uTwilight);
          vec3 smokeZen = mix(vec3(0.26, 0.29, 0.33), vec3(0.48, 0.44, 0.37), heavyS);
          vec3 smokeHorBase = mix(vec3(0.50, 0.51, 0.51), vec3(0.59, 0.575, 0.55), clamp(0.28 + 0.50 * mieGlow + 0.45 * uSmoke, 0.0, 1.0));
          vec3 smokeHor = mix(smokeHorBase, vec3(0.72, 0.40, 0.16), heavyS * 0.80);
          vec3 skySmoke = mix(smokeZen, smokeHor, pow(1.0 - max(h, 0.0), 1.9));

          vec3 daySky = mix(skyClear, skyStorm, clamp(uCloud * 0.78, 0.0, 1.0));
          daySky = mix(daySky, skySmoke, clamp(uSmoke * 0.82, 0.0, 1.0));
          // Dense trapped alpine horizon smoke veil matching the 35 km Rockies outer rim identically!
          vec3 veilCol = mix(vec3(0.48, 0.50, 0.51), vec3(0.57, 0.56, 0.54), clamp(0.24 + 0.52 * mieGlow + 0.40 * uSmoke, 0.0, 1.0));
          veilCol = mix(veilCol, vec3(0.66, 0.38, 0.16), heavyS * 0.75);
          daySky = mix(daySky, veilCol, lowBand * clamp(uSmoke * 0.92, 0.0, 0.90));

          // Golden / alpenglow rose sunrise & sunset horizon band
          vec3 twilightBand = mix(vec3(0.95, 0.22, 0.05), vec3(1.15, 0.62, 0.14), pow(sunDot, 2.0));
          daySky = mix(daySky, twilightBand, uTwilight * horiz * (0.48 + 0.52 * pow(sunDot, 1.5)) * (1.0 - uCloud * 0.42));

          vec3 col = mix(skyNight, daySky, uDaylight);

          // Real projected hemispherical HIGH CIRRUS (uCloudHigh) & mid ALTOSTRATUS (uCloudMid) across the sky dome!
          if (uShowClouds > 0.5 && h > 0.02 && (uCloudHigh > 0.05 || uCloudMid > 0.05)) {
            vec2 skyPlane = d.xz / (h + 0.13);
            float horizonFade = smoothstep(0.02, 0.22, h);
            vec2 wPerp = vec2(-uWindDir.y, uWindDir.x);

            if (uCloudHigh > 0.05) {
              vec2 cUv = vec2(dot(skyPlane, uWindDir) * 0.36 - uTime * 0.011, dot(skyPlane, wPerp) * 1.18);
              float w1 = sfbm(cUv * 1.45 + vec2(2.3, 7.1));
              float cirrus = smoothstep(0.68 - uCloudHigh * 0.36, 0.88, sfbm(cUv + 0.68 * w1));
              float cAlpha = cirrus * horizonFade * clamp(uCloudHigh * 0.78, 0.0, 0.68);
              vec3 cDay = mix(vec3(0.76, 0.83, 0.94), vec3(1.15, 0.48, 0.20), uTwilight * 0.78);
              cDay = mix(cDay, vec3(0.62, 0.44, 0.28), uSmoke * 0.42);
              vec3 cNight = vec3(0.012, 0.020, 0.042);
              vec3 cCol = mix(cNight, cDay, uDaylight) + vec3(0.42, 0.32, 0.18) * pow(sunDot, 10.0) * uDaylight;
              col = mix(col, cCol, cAlpha);
            }

            if (uCloudMid > 0.06) {
              vec2 mUv = skyPlane * 0.46 - uWindDir * uTime * 0.016 + vec2(4.7, 9.2);
              float warp = sfbm(mUv * 1.2 + vec2(1.4, 3.8));
              float midN = sfbm(mUv + 0.55 * warp);
              float midMask = smoothstep(0.66 - uCloudMid * 0.44, 0.86, midN);
              float mAlpha = midMask * horizonFade * clamp(uCloudMid * 0.84, 0.0, 0.80);
              vec3 mDark = mix(vec3(0.09, 0.12, 0.18), vec3(0.05, 0.07, 0.11), uCloud * 0.6);
              vec3 mLit = mix(vec3(0.70, 0.78, 0.88), vec3(1.05, 0.46, 0.16), uTwilight * 0.68);
              vec3 mDay = mix(mDark, mLit, clamp(0.22 + 0.56 * (1.0 - midMask) + 0.38 * pow(sunDot, 3.0), 0.0, 1.0));
              vec3 mCol = mix(vec3(0.008, 0.014, 0.028), mDay, uDaylight);
              col = mix(col, mCol, mAlpha);
            }
          }

          // Smooth below-horizon reflection (harmonizes with Bloc 3D diorama & 35 km rim)
          if (h < 0.0) {
            vec3 belowCol = mix(vec3(0.003, 0.006, 0.016), mix(vec3(0.09, 0.15, 0.24), vec3(0.24, 0.21, 0.17), uSmoke * 0.7), uDaylight);
            col = mix(col, belowCol, clamp(-h * 4.2, 0.0, 0.88));
          }

          // HDR Golden Solar Disc + Realistic Mie Aureole (ACESFilmic blooms incandescent core cleanly!)
          if (uDaylight > 0.04 && uSunDir.y > -0.02) {
            float maskKeep = clamp(uSwNorm, 0.04, 1.0);
            float disc = smoothstep(0.9978, 0.9994, sunDot);
            float innerHalo = pow(sunDot, 55.0) * 1.15;
            float wideHalo = pow(sunDot, 9.0) * 0.32;
            vec3 clearCol = vec3(1.65, 1.28, 0.32);
            vec3 smokeOrb = vec3(1.75, 0.32, 0.04);
            vec3 cloudVeil = vec3(1.05, 0.96, 0.72);
            vec3 sunTint = mix(clearCol, cloudVeil, clamp(uCloud * 0.70, 0.0, 1.0));
            sunTint = mix(sunTint, smokeOrb, clamp(uSmoke * 0.88 + uTwilight * 0.45, 0.0, 1.0));
            float discPower = disc * (3.6 * pow(maskKeep, 0.80) * (1.0 - uCloud * 0.68) + 0.55 * uSmoke * (1.0 - uCloud * 0.60));
            float haloPower = (innerHalo * (0.25 + 0.95 * maskKeep) + wideHalo * (0.30 + 0.65 * maskKeep));
            col += sunTint * (discPower + haloPower) * uDaylight;
          }

          // Crisp alpine starry night + subtle Milky Way glow
          float nightClear = (1.0 - uDaylight) * (1.0 - uCloud * 0.85) * (1.0 - uSmoke * 0.7) * smoothstep(0.06, 0.34, h);
          if (nightClear > 0.05) {
            vec3 cell = floor(d * 260.0);
            float rnd = hash31(cell);
            float star = smoothstep(0.9962, 0.9998, rnd);
            float twinkle = 0.75 + 0.25 * sin(uTime * 2.5 + rnd * 60.0);
            vec3 starTint = mix(vec3(0.75, 0.88, 1.0), vec3(1.0, 0.92, 0.76), fract(rnd * 37.0));
            col += starTint * star * twinkle * nightClear * 1.35;
            float mwBand = exp(-pow(dot(d, normalize(vec3(0.55, 0.42, -0.72))) * 3.8, 2.0));
            float mwCloud = sfbm(d.xz * 3.5 + vec2(1.4, 2.7));
            col += vec3(0.014, 0.022, 0.045) * mwBand * mwCloud * nightClear;
          }

          col=traverseDeck(col,d*34.,sDir,uDaylight,uTwilight);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});this.skyDome=new Ot(e,t),this.scene.add(this.skyDome),this.hemiLight=new Yh(8963327,2760987,.72),this.scene.add(this.hemiLight);const s=(this.renderer.capabilities.maxTextureSize||2048)>=4096?4096:2048;this.sunLight=new Rl(16773596,2.3),this.sunLight.position.set(8,12,10),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=s,this.sunLight.shadow.mapSize.height=s,this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=42;const r=7.6;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-35e-5,this.sunLight.shadow.normalBias=.018,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new Rl(7055078,.42),this.rimLight.position.set(-10,6,-12),this.scene.add(this.rimLight);const a=new Zn(this.sizeX*1.04,this.sizeY*1.04);a.rotateX(-Math.PI/2);const o=new ua({color:725532,roughness:.96,metalness:0,transparent:!0,opacity:.55});this.floorMesh=new Ot(a,o),this.floorMesh.position.y=-this.skirtDepth-.02,this.floorMesh.receiveShadow=!0,this.scene.add(this.floorMesh)}_buildSolarOrbAndArc(){this.sunGroup=new _s;const e=[];for(const r of this._dayArc("2023-08-18",-6))e.push(r);const t=new Bt().setFromPoints(e);this.sunArcMat=new Gh({color:16638023,transparent:!0,opacity:.26,dashSize:.22,gapSize:.2,depthWrite:!1}),this.sunArcLine=new Oh(t,this.sunArcMat),this.sunArcLine.computeLineDistances(),this.sunGroup.add(this.sunArcLine),this.sunOrbUniforms={uSunTrans:{value:.9},uSmoke:{value:.2},uCloud:{value:.2},uDaylight:{value:1},uTwilight:{value:0},uArcVis:{value:1}};const n=new Zn(2.1,2.1),s=new en({transparent:!0,depthWrite:!1,blending:Ea,uniforms:this.sunOrbUniforms,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          // Camera-facing billboard for the 3D sun orb
          vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          mvCenter.xy += position.xy;
          gl_Position = projectionMatrix * mvCenter;
        }
      `,fragmentShader:`
        precision mediump float;
        uniform float uSunTrans;
        uniform float uSmoke;
        uniform float uCloud;
        uniform float uDaylight;
        uniform float uTwilight;
        uniform float uArcVis;
        varying vec2 vUv;
        void main() {
          if (uDaylight < 0.03 || uArcVis < 0.02) discard;
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 1.0) discard;

          float trans = clamp(uSunTrans, 0.05, 1.0);
          // Crisp bright solar core shrinks/softens as clouds mask it; turns glowing ember red-orange in wildfire smoke!
          float coreSharp = mix(0.26, 0.14, uCloud * 0.8);
          float core = (1.0 - smoothstep(coreSharp * 0.35, coreSharp + 0.10, r)) * (0.28 + 0.95 * trans);
          float corona = exp(-r * mix(3.4, 5.2, uCloud)) * (0.20 + 0.75 * trans);
          float veilRing = (1.0 - smoothstep(0.18, 0.55, abs(r - 0.24))) * (uCloud * 0.25 + uSmoke * 0.22);

          vec3 clearSun = vec3(1.00, 0.84, 0.16);
          vec3 clearCore = vec3(1.00, 0.94, 0.48);
          vec3 smokeSun = vec3(1.00, 0.34, 0.06);
          vec3 cloudSun = vec3(0.90, 0.84, 0.62);
          vec3 baseCol = mix(clearSun, clearCore, clamp(core, 0.0, 1.0));
          vec3 col = mix(baseCol, cloudSun, clamp(uCloud * 0.72, 0.0, 1.0));
          col = mix(col, smokeSun, clamp(uSmoke * 0.88 + uTwilight * 0.40, 0.0, 1.0));

          float alpha = clamp((core + corona + veilRing) * uDaylight * uArcVis, 0.0, 1.0);
          if (alpha < 0.005) discard;
          gl_FragColor = vec4(col * (0.65 + 0.95 * trans), alpha);
        }
      `});this.sunOrb=new Ot(n,s),this.sunGroup.add(this.sunOrb),this.scene.add(this.sunGroup)}_buildTerrain(e,t){const n=this.G,s=this.sizeX,r=this.sizeY;e.colorSpace=qt,e.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),e.wrapS=Ft,e.wrapT=Ft,t.colorSpace=rn,t.wrapS=Ft,t.wrapT=Ft;const a=n*n,o=new Float32Array(a*3),l=new Float32Array(a*2),c=new Float32Array(a);for(let g=0;g<n;g++){const v=g/(n-1),p=(v-.5)*r,h=1-v;for(let w=0;w<n;w++){const E=w/(n-1),S=(E-.5)*s,C=g*n+w,A=this.demZ[C];c[C]=A,o[C*3+0]=S,o[C*3+1]=A*this.state.exag,o[C*3+2]=p,l[C*2+0]=E,l[C*2+1]=h}}const u=new Uint32Array((n-1)*(n-1)*6);let d=0;for(let g=0;g<n-1;g++)for(let v=0;v<n-1;v++){const p=g*n+v,h=p+1,w=p+n,E=w+1;u[d++]=p,u[d++]=w,u[d++]=E,u[d++]=p,u[d++]=E,u[d++]=h}const f=new Bt;f.setAttribute("position",new gt(o,3)),f.setAttribute("uv",new gt(l,2)),f.setAttribute("aBaseElev",new gt(c,1)),f.setIndex(new gt(u,1)),f.computeVertexNormals(),this.terrainGeo=f,this.terrainUniforms={...this.volume,uDrift:{value:this.drift},uMist:{value:0},uOverview:{value:0},uProfile:{value:.5},uTau:{value:0},uLocalDem:{value:this.demTex},uLocalRange:{value:this.zRangeKm},uStock:{value:new U},uSnowBands:{value:[new U,new U,new U]},uSnowEnabled:{value:1},uMaskTex:{value:t},uEpisode:{value:0},uAoTex:{value:this.aoTex},uMode:{value:0},uContours:{value:0},uShowIsotherm:{value:0},uDepCumFrac:{value:0},uDepBoost:{value:this.state.boost},uRainSnowM:{value:this.state.rainSnowM},uSnowLineM:{value:this.state.snowLineM},uSnowPackMm:{value:0},uRainIntensity:{value:0},uSmokeHaze:{value:0},uDaylight:{value:.9},uTwilight:{value:0},uTime:{value:0},uSunDir:{value:this._sunDir.clone()},uCloudShadowAmt:{value:.3},uExag:{value:this.state.exag},uZMinM:{value:this.meta.zMinM},uZRangeKm:{value:this.zRangeKm},uWindDir:{value:new De(.85,-.52)}};const m=new ua({map:e,roughness:.78,metalness:.02});m.onBeforeCompile=g=>{Object.assign(g.uniforms,this.terrainUniforms),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
          attribute float aBaseElev;
          attribute float aFlow;
          varying float vFlow;
          varying float vBaseElev;
          varying vec3 vObjPos;
          varying vec2 vTerrainUv;
          varying float vSlopeUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vFlow = aFlow;
          vBaseElev = aBaseElev;
          vObjPos = position;
          vTerrainUv = uv;
          vSlopeUp = clamp(normal.y, 0.0, 1.0);`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
          uniform sampler2D uMaskTex;
          varying float vFlow;
          uniform float uEpisode;
          uniform sampler2D uAoTex;
          uniform float uMode;
          uniform float uContours;
          uniform float uShowIsotherm;
          uniform float uDepCumFrac;
          uniform float uDepBoost;
          uniform float uRainSnowM;
          uniform float uSnowLineM;
          uniform float uSnowPackMm;
          uniform float uRainIntensity;
          uniform float uSmokeHaze;
          uniform float uDaylight;
          uniform float uTwilight;
          uniform float uTime;
          uniform vec3 uSunDir;
          uniform float uCloudShadowAmt;
          uniform float uExag;
          uniform float uZMinM;
          uniform float uZRangeKm;
          uniform vec2 uWindDir;
          varying float vBaseElev;
          varying vec3 vObjPos;
          varying vec2 vTerrainUv;
          varying float vSlopeUp;

          float hash21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
          }
          float vnoise(vec2 p) {
            vec2 i = floor(p); vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
              mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          float fbm(vec2 p) {
            float v = 0.0, a = 0.5;
            for (int i = 0; i < 4; i++) {
              v += a * vnoise(p);
              p = p * 2.07 + vec2(13.1, 7.7);
              a *= 0.5;
            }
            return v;
          }
          float fbm2(vec2 p) {
            return 0.65 * vnoise(p) + 0.35 * vnoise(p * 2.13 + vec2(5.7, 9.2));
          }
          uniform vec2 uDrift;
          uniform float uMist, uProfile, uLocalRange;
          uniform sampler2D uLocalDem;
          float groundLevel(vec2 p){
            float border=1.-smoothstep(5.15,5.5,max(abs(p.x),abs(p.y)));
            return texture2D(uLocalDem,clamp(.5+p/11.,0.,1.)).r*uLocalRange*border;
          }
          ${lc}
          ${Sa}
          ${cc}
          uniform vec3 uStock;
          uniform vec3 uSnowBands[3];
          uniform float uSnowEnabled;
          vec3 depHeatmap(float t) {
            vec3 c0 = vec3(0.012, 0.022, 0.055);
            vec3 c1 = vec3(0.070, 0.045, 0.190);
            vec3 c2 = vec3(0.480, 0.085, 0.030);
            vec3 c3 = vec3(0.880, 0.360, 0.020);
            vec3 c4 = vec3(0.980, 0.800, 0.260);
            if (t < 0.25) return mix(c0, c1, t / 0.25);
            if (t < 0.55) return mix(c1, c2, (t - 0.25) / 0.30);
            if (t < 0.82) return mix(c2, c3, (t - 0.55) / 0.27);
            return mix(c3, c4, clamp((t - 0.82) / 0.18, 0.0, 1.0));
          }
          // High-definition procedural surface micro-height for analytical world-space bump normals (sharp limestone ledges, talus, glacier crevasses/ogives, wind sastrugi, lake waves)
          float terrainMicroHeight(vec2 xz, float elevM, float isCryo, float isSnow, float isIce, float freshSnow, float isLake) {
            vec2 wa = vec2(xz.x+.25*xz.y,xz.y-.25*xz.x);
            float strata = sin(elevM * 0.14 + fbm2(xz * 3.0) * 4.2) * 0.55;
            float crags = (fbm2(xz * 14.0) - 0.5) * 1.15 + (vnoise(xz * 48.0) - 0.5) * 0.55;
            float rockH = strata + crags;
            vec2 along=vec2(sin(vFlow),-cos(vFlow));
            vec2 field=vec2(dot(xz,along),dot(xz,vec2(-along.y,along.x)));
            float crev=smoothstep(.15,.45,abs(fbm2(field*vec2(21.,8.)+vnoise(xz*2.1))-.42));
            float iceH = (crev - 0.5) * 0.85 + (vnoise(xz * 36.0) - 0.5) * 0.65;
            float snowDrift = (fbm2(vec2(wa.x * 6.5, wa.y * 19.0)) - 0.5) * 0.80 + (vnoise(xz * 44.0) - 0.5) * 0.25;
            float h = mix(rockH, mix(iceH, snowDrift * 0.55, isSnow), isCryo);
            h = mix(h, snowDrift * 0.48, freshSnow * 0.88);
            if (isLake > 0.05) {
              vec2 p1 = xz * 26.0 - uWindDir * uTime * 1.15;
              vec2 p2 = xz * 46.0 + vec2(uWindDir.y, -uWindDir.x) * uTime * 0.85;
              vec2 p3 = xz * 74.0 - uWindDir * uTime * 1.65;
              float wH = (vnoise(p1) - 0.5) * 0.50 + (vnoise(p2) - 0.5) * 0.32 + (vnoise(p3) - 0.5) * 0.18;
              h = mix(h, wH * 0.55, isLake);
            }
            return h;
          }`).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 msk = texture2D(uMaskTex, vTerrainUv).rgb;
          vec3 aoMap = texture2D(uAoTex, vTerrainUv).rgb;
          float svfAo = aoMap.r;        // 16-azimuth Horizon Sky-View Factor [0.40..0.96]
          float topoCurv = aoMap.g;     // Multi-scale curvature: <0.5 gully/hollow, >0.5 ridge/arete
          float warmAspect = aoMap.b;   // Solar aspect: >0.5 sun-exposed South/SW, <0.5 shaded North

          float visAlb = msk.r;
          float ndsi = msk.g * 2.0 - 1.0;
          float water = mix(msk.b,smoothstep(.42,.86,msk.b),uEpisode);
          float elevT = clamp(vBaseElev / max(uZRangeKm, 0.001), 0.0, 1.0);
          float elevM = uZMinM + vBaseElev * 1000.0;

          float isCryo = smoothstep(0.30, 0.46, ndsi);
          float isSnow = isCryo * smoothstep(0.38, 0.58, visAlb);
          float isIce = isCryo * (1.0 - smoothstep(0.38, 0.58, visAlb));
          float isLake = smoothstep(0.22, 0.62, water);

          vec2 windAligned = vec2(vObjPos.x + .25*vObjPos.z,vObjPos.z-.25*vObjPos.x);
          float sastrugi = fbm(vec2(windAligned.x * 4.5, windAligned.y * 12.0));
          float grain = fbm(vObjPos.xz * 18.0);
          float microShade = mix(1.0, 0.85 + 0.22 * sastrugi, isSnow) * (0.91 + 0.15 * grain);

          // Visual response of the illustrative exposed stock, stable under a wind change.
          float localDepNorm = elevM < 2650.0
            ? mix(uStock.x,uStock.y,smoothstep(2050.,2650.,elevM))
            : mix(uStock.y,uStock.z,smoothstep(2650.,3400.,elevM));

          // Age and wetness are sensitivity scenarios. The archived cover retains its own extent.
          vec3 packState = elevM<2650.
            ? mix(uSnowBands[0],uSnowBands[1],smoothstep(2050.,2650.,elevM))
            : mix(uSnowBands[1],uSnowBands[2],smoothstep(2650.,3400.,elevM));
          float snowAge=packState.x*uSnowEnabled;
          float waterFilm=packState.y*uSnowEnabled;
          
          // Fresh snow holds longer in concave couloirs (topoCurv < 0.5) & cool north slopes (warmAspect < 0.5),
          // while melting off sun-exposed south rocky ridges first!
          float activeSnow = uSnowEnabled * clamp(uRainIntensity * 0.55, 0.0, 0.65) * smoothstep(uRainSnowM - 100.0, uRainSnowM + 100.0, elevM);
          float packCover = 1.0 - exp(-max(uSnowPackMm, 0.0) / 2.6);
          float snowDepthNorm = clamp(max(packCover, activeSnow * 0.80), 0.0, 1.0);

          float aspectBiasM = (warmAspect - 0.5) * 185.0 * (1.0 - activeSnow * 0.6);
          float gullyBiasM = (topoCurv - 0.5) * 145.0;
          float snowLineEff = min(uSnowLineM, mix(3520.0, uRainSnowM - 60.0, smoothstep(0.04, 0.25, activeSnow)));
          float patchNoise = fbm(vObjPos.xz * 2.4 + vec2(3.1, 7.4));
          float elevMask = smoothstep(snowLineEff - 120.0, snowLineEff + 150.0, elevM - aspectBiasM - gullyBiasM + (patchNoise - 0.5) * 115.0);

          float ledgeTex = fbm(vObjPos.xz * 9.5);
          float slopeHold = smoothstep(0.26, 0.70, vSlopeUp + 0.22 * ledgeTex + 0.16 * (0.5 - topoCurv) + 0.14 * snowDepthNorm);
          float notLake = 1.0 - isLake;
          float rockCrevice = smoothstep(0.55 - 0.65 * snowDepthNorm, 0.88 - 0.45 * snowDepthNorm, patchNoise * 0.55 + ledgeTex * 0.28 + (0.65 - topoCurv) * 0.35 + snowDepthNorm * 0.52);
          float terrainHold = mix(rockCrevice, 1.0, isCryo * 0.55 + snowDepthNorm * 0.45);

          float freshSnow = uSnowEnabled * clamp(snowDepthNorm * elevMask * slopeHold * terrainHold * notLake * 1.14, 0.0, 0.96);

          float belowRainLine = 1.0 - smoothstep(uRainSnowM - 90.0, uRainSnowM + 110.0, elevM);
          float wetSurface = clamp(uRainIntensity * 0.62, 0.0, 0.78) * belowRainLine * (1.0 - freshSnow * 0.85);

          float iceFilm=waterFilm*isIce*(1.-freshSnow);
          wetSurface=max(wetSurface,.64*iceFilm);
          // Projected moving 3D cloud shadows gliding across the glacier & cliffs along the true sun vector!
          float cloudShadow = 1.0;
            cloudShadow=deckShadow(vObjPos,uSunDir);

          if (uMode < 0.5) {
            // Photorealistic Canadian Rockies detail synthesis:
            // - Crisp slate-charcoal sedimentary limestone strata, scree micro-contrast & fracture cracks on bare rock (eliminates smooth clay/brown satellite blur!)
            // - Transverse ogives & cyan-gray crevasse fissures on bare glacier ice
            float rockMask = (1.0 - isCryo) * notLake;
            float highRock = smoothstep(2020.0, 2320.0, elevM + (ledgeTex - 0.5) * 160.0);
            float screeDetail = fbm2(vObjPos.xz * 34.0);
            float fineSpeckle = vnoise(vObjPos.xz * 95.0);
            float strataBand = sin(elevM * 0.13 + fbm2(vObjPos.xz * 3.0) * 4.2);
            float rockDetailMod = 1.0 + (screeDetail - 0.5) * 0.30 + (fineSpeckle - 0.5) * 0.18 + strataBand * 0.14 * (1.0 - vSlopeUp);
            float rockLuma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
            // Shift high alpine limestone rock away from muddy warm brown toward authentic cool Rockies slate-gray limestone!
            vec3 slateRock = vec3(rockLuma * 0.90, rockLuma * 0.95, rockLuma * 1.05);
            diffuseColor.rgb = mix(diffuseColor.rgb, slateRock, rockMask * highRock * 0.48);
            float plants=uEpisode*rockMask*smoothstep(.035,.26,msk.b)*(1.-highRock);
            vec3 moraine=vec3(1.09,1.02,.91)*rockLuma;
            diffuseColor.rgb=mix(diffuseColor.rgb,moraine,rockMask*(1.-highRock)*.24);
            diffuseColor.rgb=mix(diffuseColor.rgb,rockLuma*vec3(.70,1.06,.53),plants*.68);
            // Darken sharp rock gullies/fractures and brighten limestone ridges subtly
            float ridgeAccent = mix(0.84, 1.14, clamp(topoCurv, 0.0, 1.0));
            diffuseColor.rgb = max(vec3(0.008), diffuseColor.rgb * mix(microShade, rockDetailMod * ridgeAccent, rockMask));

            // Crisp glacial ice crevasses & ogive bands + snow texture balance
            vec2 axis=vec2(sin(vFlow),-cos(vFlow));
            vec2 flowUV=vec2(dot(vObjPos.xz,axis),dot(vObjPos.xz,vec2(-axis.y,axis.x)));
            float iceCrev=smoothstep(.018,.081,abs(fbm2(flowUV*vec2(19.,5.)+vnoise(flowUV*3.))-.44));
            vec3 weights=pow(abs(normalize(cross(dFdx(vObjPos),dFdy(vObjPos)))),vec3(4.));
            weights/=max(.0001,dot(weights,vec3(1.)));
            vec3 crag=vec3(fbm2(vObjPos.zy*vec2(16.,68.)),screeDetail,fbm2(vObjPos.xy*vec2(14.,75.)));
            float nearWeight=(1.-smoothstep(.8,5.,distance(vObjPos,cameraPosition)))*
              (1.-smoothstep(.006,.030,length(fwidth(flowUV))));
            diffuseColor.rgb*=1.+nearWeight*rockMask*.54*(dot(crag,weights)-.5);
            diffuseColor.rgb*=1.+nearWeight*isIce*(vnoise(flowUV*vec2(80.,29.))-.5)*.18;
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.88, 0.93, 0.99), isSnow * 0.36);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(0.68, 0.84, 0.98), vec3(0.96, 1.01, 1.06), iceCrev), isIce * (.16+.30*nearWeight));

            // Depth shading inside synthetic fractures. Suppress subpixel detail at distance.
            float fissure=(1.-iceCrev)*nearWeight*isIce*(1.-freshSnow);
            float debris=smoothstep(.46,.68,1.-visAlb)*isIce*(1.-freshSnow);
            float seam=smoothstep(.56,.82,fbm2(flowUV*vec2(1.6,21.))+.18*(grain-.5));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.102,.083),debris*seam*.40);
            diffuseColor.rgb*=1.-iceFilm*.13;
            float shadowDepth=clamp(fissure*(.5+.5*ledgeTex),0.,1.);
            vec3 transmission=exp(-vec3(1.9,.68,.35)*shadowDepth);
            diffuseColor.rgb*=transmission;
            float rivulet=1.-smoothstep(.008,.052+fwidth(flowUV.x),abs(fbm2(flowUV*vec2(4.,39.))-.45));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.23,.29),rivulet*iceFilm*nearWeight*.36);
            float depVis = pow(clamp(localDepNorm, 0.0, 1.25), 0.78);
            float sootCover = clamp(depVis * 0.22 * uDepBoost * (0.20 + 0.80 * isCryo), 0.0, 0.72);
            float impurityEnrich = mix(0.85, 1.35, isIce) * (0.80 + 0.40 * fbm(vObjPos.xz * 3.2));
            sootCover = clamp(sootCover * impurityEnrich, 0.0, 0.74);
            sootCover *= (1.0 - freshSnow * 0.90);

            vec3 sootTint = mix(vec3(0.18, 0.17, 0.16), vec3(0.07, 0.07, 0.08), isIce);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.46 + sootTint * 0.54, sootCover * isCryo);
            diffuseColor.rgb *= (1.0 - sootCover * 0.08 * (1.0 - isCryo));

            // Rain wets rock & moraines darker
            diffuseColor.rgb *= (1.0 - wetSurface * 0.30 * (1.0 - isSnow));

            // Crisp fresh alpine snow blanket across moraines, gullies, rock ledges & glacier
            vec3 freshSnowCol = vec3(0.82, 0.88, 0.95) * (0.88 + 0.15 * sastrugi + 0.07 * grain);
            freshSnowCol*=mix(vec3(1.),vec3(.88,.92,.96),snowAge);
            freshSnowCol*=1.-.075*waterFilm;
            diffuseColor.rgb = mix(diffuseColor.rgb, freshSnowCol, freshSnow * 0.94);

            // Proglacial Lac Sunwapta glacial rock-flour turquoise base + pale silt shoreline
            if (isLake > 0.01) {
              float shore = smoothstep(0.22, 0.42, water) * (1.0 - smoothstep(0.45, 0.70, water));
              vec3 flourBase = mix(vec3(0.014, 0.042, 0.072), vec3(0.032, 0.195, 0.215), uDaylight);
              flourBase = mix(flourBase, vec3(0.14, 0.26, 0.27), shore * 0.45 * uDaylight);
              diffuseColor.rgb = mix(diffuseColor.rgb, flourBase, isLake);
            }

            // Apply moving cloud shadows across terrain
            diffuseColor.rgb *= cloudShadow;
          } else if (uMode < 1.5) {
            // Regional scalar only. No reconstruction at satellite resolution.
            diffuseColor.rgb = vec3(0.15);
          } else if (uMode < 2.5) {
            // Mode 2: Glacier / Snow / Lake classification (NDSI + albedo)
            vec3 rockCol = mix(vec3(0.030, 0.036, 0.040), vec3(0.160, 0.125, 0.095), clamp(visAlb * 3.0, 0.0, 1.0));
            vec3 iceCol = mix(vec3(0.028, 0.165, 0.440), vec3(0.145, 0.440, 0.760), clamp(visAlb * 1.7, 0.0, 1.0));
            vec3 snowCol = vec3(0.60, 0.67, 0.76) * microShade;
            vec3 col = mix(rockCol, mix(iceCol, snowCol, smoothstep(0.38, 0.58, visAlb)), isCryo);
            col = mix(col, vec3(0.015, 0.38, 0.42), smoothstep(0.25, 0.65, water));
            diffuseColor.rgb = col;
          } else {
            // Mode 3: Sculpted geomorphological relief model
            diffuseColor.rgb = mix(vec3(0.26, 0.29, 0.34), vec3(0.58, 0.63, 0.70), elevT) * microShade * cloudShadow;
          }

          if (uContours > 0.5) {
            float c100 = abs(fract(elevM / 100.0 + 0.5) - 0.5);
            float c500 = abs(fract(elevM / 500.0 + 0.5) - 0.5);
            float fw100 = fwidth(elevM / 100.0) * 1.2;
            float fw500 = fwidth(elevM / 500.0) * 1.7;
            float l100 = 1.0 - smoothstep(0.0, max(fw100, 0.014), c100);
            float l500 = 1.0 - smoothstep(0.0, max(fw500, 0.010), c500);
            vec3 lc = uMode > 2.5 ? vec3(0.14, 0.20, 0.28) : vec3(0.05, 0.09, 0.14);
            diffuseColor.rgb = mix(diffuseColor.rgb, lc, clamp(l100 * 0.34 + l500 * 0.50, 0.0, 0.75));
          }

          if (uShowIsotherm > 0.5 && uRainSnowM > 1880.0 && uRainSnowM < 3480.0) {
            float dIso = abs(elevM - uRainSnowM);
            float isoW = max(fwidth(elevM) * 2.2, 16.0);
            float isoLine = 1.0 - smoothstep(0.0, isoW, dIso);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.75, 1.0), isoLine * 0.85);
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float rVal = 0.88;
          rVal = mix(rVal, 0.62, isSnow);
            rVal = mix(rVal, 0.39-.24*iceFilm, isIce);
          rVal = mix(rVal, 0.70-.16*snowAge-.18*waterFilm, freshSnow * 0.75);
          rVal = mix(rVal, 0.06, isLake);
          rVal = mix(rVal, 0.85, clamp(localDepNorm * 0.32 * isCryo, 0.0, 0.5));
          rVal = mix(rVal, 0.16, wetSurface * 0.75);
          roughnessFactor = rVal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          // Real-time analytical world-space micro-normal bump mapping (limestone ledges, glacier ogives, wind sastrugi & animated lake waves!)
          if (uMode < 0.5 || uMode > 2.5) {
            float camD = length(vObjPos - cameraPosition);
            float bumpDistFade = 1.0 - smoothstep(7.0, 24.0, camD);
            float eps = mix(.002,.015,smoothstep(.2,4.,camD));
            float h0 = terrainMicroHeight(vObjPos.xz, elevM, isCryo, isSnow, isIce, freshSnow, isLake);
            float hX = terrainMicroHeight(vObjPos.xz + vec2(eps, 0.0), elevM, isCryo, isSnow, isIce, freshSnow, isLake);
            float hZ = terrainMicroHeight(vObjPos.xz + vec2(0.0, eps), elevM, isCryo, isSnow, isIce, freshSnow, isLake);
            float bumpStrength = mix(0.46, 0.24, isCryo) * (0.40 + 0.60 * bumpDistFade);
            bumpStrength = mix(bumpStrength, 0.32, isLake);
            vec3 gWorld = vec3((hX - h0) / eps, 0.0, (hZ - h0) / eps) * bumpStrength * 0.014;
            gWorld = clamp(gWorld, vec3(-0.65), vec3(0.65));
            vec3 gView = (viewMatrix * vec4(gWorld, 0.0)).xyz;
            normal = normalize(normal - gView);
          }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
          // 16-Azimuth Horizon Sky-View Ambient Occlusion + crisp alpine blue indirect sky bounce in shadow!
          float aoWeight = mix(0.46, 1.08, pow(clamp(svfAo, 0.0, 1.0), 1.15));
          vec3 alpineShadowBounce = mix(vec3(0.76, 0.88, 1.12), vec3(1.0), clamp(svfAo, 0.0, 1.0));
          reflectedLight.indirectDiffuse *= aoWeight * mix(vec3(1.0), alpineShadowBounce, uDaylight * 0.65);
          reflectedLight.indirectSpecular *= aoWeight;

          if (uMode < 0.5) {
            vec3 viewW = normalize(cameraPosition - vObjPos);
            vec3 sDirW = normalize(uSunDir);
            // Translucent glacial-ice & snow-crest subsurface scattering (SSS)
            float wrapNdl = clamp(dot(vec3(0.0, 1.0, 0.0), sDirW) * 0.5 + 0.5, 0.0, 1.0);
            float backLit = pow(max(dot(-viewW, sDirW), 0.0), 3.0) * 0.55 + 0.45 * wrapNdl;
            float ridgeCrest = smoothstep(0.50, 0.82, topoCurv);
            vec3 iceSSS = vec3(0.05, 0.24, 0.36) * isIce * (1.0 - freshSnow * 0.8) * backLit * uDaylight * cloudShadow * 0.55;
            vec3 snowSSS = vec3(0.16, 0.26, 0.36) * max(isSnow, freshSnow) * ridgeCrest * backLit * uDaylight * cloudShadow * 0.30;
            reflectedLight.directDiffuse += (iceSSS + snowSSS);

            // Crisp micro-sparkle on sunlit fresh alpine snow crystals (close/mid camera view)
            if (freshSnow > 0.20 && uDaylight > 0.25) {
              float spCell = hash21(floor(vObjPos.xz * 260.0 + viewW.xz * 12.0));
              float sparkle = smoothstep(0.986, 0.999, spCell) * freshSnow * uDaylight * cloudShadow * (1.0 - smoothstep(2.5, 11.0, length(vObjPos - cameraPosition)));
              reflectedLight.directSpecular += vec3(1.4, 1.35, 1.25) * sparkle * 0.65;
            }

            // Live sky + smoke Fresnel mirror reflection & solar shimmer on proglacial Lac Sunwapta!
            if (isLake > 0.02) {
              vec2 w1 = vObjPos.xz * 24.0 - uWindDir * uTime * 1.1;
              vec2 w2 = vObjPos.xz * 44.0 + vec2(uWindDir.y, -uWindDir.x) * uTime * 0.8;
              float rx = (vnoise(w1) - 0.5) * 0.26 + (vnoise(w2) - 0.5) * 0.16;
              float rz = (vnoise(w1 + 9.1) - 0.5) * 0.26 + (vnoise(w2 + 4.3) - 0.5) * 0.16;
              vec3 nW = normalize(vec3(rx, 1.0, rz));
              float fres = pow(1.0 - max(dot(viewW, nW), 0.0), 3.6);
              vec3 reflSkyDay = mix(vec3(0.24, 0.44, 0.72), vec3(0.46, 0.39, 0.30), clamp(uSmokeHaze * 0.75, 0.0, 1.0));
              reflSkyDay = mix(reflSkyDay, vec3(0.90, 0.42, 0.16), uTwilight * 0.55);
              vec3 reflCol = mix(vec3(0.008, 0.016, 0.036), reflSkyDay, uDaylight);
              vec3 hVec = normalize(viewW + sDirW);
              float glint = pow(max(dot(nW, hVec), 0.0), 140.0) * uDaylight * cloudShadow * 2.2;
              vec3 sunGlintCol = mix(vec3(1.2, 1.02, 0.62), vec3(1.3, 0.52, 0.15), clamp(uSmokeHaze * 0.7 + uTwilight * 0.6, 0.0, 1.0));
              reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflCol * (0.22 + 0.78 * fres), isLake);
              reflectedLight.directSpecular += sunGlintCol * glint * isLake;
            }
          }`).replace("#include <tonemapping_fragment>",`// Unified Linear-Space Physical Rayleigh Aerial Perspective + 12-Step True 3D Volumetric Ray-Marched Wildfire Smoke!

          if (uMode < 0.5) {
            vec3 rayVec = vObjPos - cameraPosition;
            float rayLen = length(rayVec);
            vec3 rayDir = rayVec / max(rayLen, 0.001);
            vec3 sDir = normalize(uSunDir);

            // 1. Subtle crisp clear-air alpine Rayleigh aerial perspective (depth cue even on pure blue-sky days!)
            float rayleighT = clamp((1.0 - exp(-rayLen * 0.015)) * 0.48, 0.0, 0.48);
            vec3 rayleighDay = mix(vec3(0.26, 0.45, 0.74), vec3(0.28, 0.34, 0.42), uCloudShadowAmt * 0.70);
            rayleighDay = mix(rayleighDay, vec3(0.68, 0.36, 0.16), uTwilight * 0.42);
            vec3 rayleighCol = mix(vec3(0.006, 0.012, 0.028), rayleighDay, uDaylight);
            gl_FragColor.rgb = mix(gl_FragColor.rgb, rayleighCol, rayleighT);


            gl_FragColor.rgb=integrateSmoke(gl_FragColor.rgb,vObjPos,sDir);
            gl_FragColor.rgb=valley(gl_FragColor.rgb,vObjPos);
            gl_FragColor.rgb=traverseDeck(gl_FragColor.rgb,rayVec,sDir,uDaylight,uTwilight);
          }
          #include <tonemapping_fragment>
          if (uMode > .5 && uMode < 1.5){
            vec3 base = vec3(.030,.054,.075) * (.6 + .4*vSlopeUp);
            gl_FragColor.rgb = mix(base, depHeatmap(uDepCumFrac), smoothstep(.3,.46,ndsi)*(1.-isLake));
          }
          if(uMode>1.5 && uMode<2.5)gl_FragColor.rgb=diffuseColor.rgb;`)},this.terrainMesh=new Ot(f,m),this.terrainMesh.castShadow=!0,this.terrainMesh.receiveShadow=!0,this.scene.add(this.terrainMesh),this._buildCutawaySkirt()}_buildCutawaySkirt(){const e=this.G,t=this.sizeX,n=this.sizeY,s=-this.skirtDepth,r=[],a=[],o=[],l=[];let c=0;const u=(p,h,w,E)=>{const S=c;for(let C=0;C<e;C++){const A=p(C);r.push(A.x,A.y0*this.state.exag,A.z),a.push(h,w,E),o.push(A.y0),r.push(A.x,s,A.z),a.push(h,w,E),o.push(-1),c+=2}for(let C=0;C<e-1;C++){const A=S+C*2,R=A+1,N=A+2,y=A+3;l.push(A,R,y,A,y,N)}};u(p=>({x:(p/(e-1)-.5)*t,z:-n*.5,y0:this.demZ[p]}),0,0,-1),u(p=>({x:t*.5,z:(p/(e-1)-.5)*n,y0:this.demZ[p*e+(e-1)]}),1,0,0),u(p=>{const h=e-1-p;return{x:(h/(e-1)-.5)*t,z:n*.5,y0:this.demZ[(e-1)*e+h]}},0,0,1),u(p=>{const h=e-1-p;return{x:-t*.5,z:(h/(e-1)-.5)*n,y0:this.demZ[h*e]}},-1,0,0);const d=c,f=t*.5,m=n*.5;r.push(-f,s,-m,f,s,-m,f,s,m,-f,s,m);for(let p=0;p<4;p++)a.push(0,-1,0),o.push(-1);l.push(d,d+1,d+2,d,d+2,d+3);const g=new Bt;g.setAttribute("position",new cn(r,3)),g.setAttribute("normal",new cn(a,3)),g.setIndex(l),this.skirtGeo=g,this.skirtBaseRim=new Float32Array(o);const v=new ua({color:3557208,emissive:1318442,roughness:.96,metalness:0,side:pn});this.skirtMesh=new Ot(g,v),this.skirtMesh.castShadow=!0,this.skirtMesh.receiveShadow=!0,this.scene.add(this.skirtMesh)}_buildSurroundingRockies(e){if(this.ringMesh=null,this.ringGeo=null,!e||!this.meta.ring)return;const t=this.meta.ring.grid,n=this.meta.ring.sizeKm,s=this.meta.ring.zMinM,r=this.meta.ring.zMaxM,a=Math.max(r-s,1),o=this.meta.zMinM,l=t*t,c=new Float32Array(l*3),u=new Float32Array(l*2),d=new Float32Array(l);for(let p=0;p<t;p++){const h=p/(t-1),w=(h-.5)*n,E=1-h;for(let S=0;S<t;S++){const C=S/(t-1),A=(C-.5)*n,R=p*t+S,y=(s+e[R]/65535*a-o)/1e3;d[R]=y,c[R*3+0]=A,c[R*3+1]=y*this.state.exag,c[R*3+2]=w,u[R*2+0]=C,u[R*2+1]=E}}const f=this.sizeX*.5-.08,m=[];for(let p=0;p<t-1;p++){const h=(p/(t-1)-.5)*n,w=((p+1)/(t-1)-.5)*n;for(let E=0;E<t-1;E++){const S=(E/(t-1)-.5)*n,C=((E+1)/(t-1)-.5)*n;if(Math.abs(S)<f&&Math.abs(C)<f&&Math.abs(h)<f&&Math.abs(w)<f)continue;const A=p*t+E,R=A+1,N=A+t,y=N+1;m.push(A,N,y,A,y,R)}}const g=new Bt;g.setAttribute("position",new gt(c,3)),g.setAttribute("uv",new gt(u,2)),g.setAttribute("aBaseElev",new gt(d,1)),g.setIndex(m),g.computeVertexNormals(),this.ringGeo=g,this.ringUniforms={...this.volume,uDrift:{value:this.drift},uMist:{value:0},uOverview:{value:0},uProfile:{value:.5},uTau:{value:0},uLocalDem:{value:this.demTex},uLocalRange:{value:this.zRangeKm},uRingAoTex:{value:this.ringAoTex},uSunDir:{value:this._sunDir.clone()},uTime:{value:0},uWindDir:{value:new De(.85,-.52)},uCloudShadowAmt:{value:.3},uSmokeHaze:{value:0},uDaylight:{value:.9},uTwilight:{value:0},uSnowPackMm:{value:0},uSnowLineM:{value:3480},uZMinM:{value:this.meta.zMinM},uExag:{value:this.state.exag},uHalfInner:{value:this.sizeX*.5-.025},uHalfOuter:{value:n*.5},uRingAlpha:{value:0}};const v=new en({transparent:!0,depthWrite:!0,uniforms:this.ringUniforms,vertexShader:`
        attribute float aBaseElev;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying vec2 vRingUv;
        varying float vElevM;
        uniform float uZMinM;
        void main() {
          vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
          vNormal = normalize(normal);
          vRingUv = uv;
          vElevM = uZMinM + aBaseElev * 1000.0;
          gl_Position = projectionMatrix * viewMatrix * vec4(vWorldPos, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        uniform sampler2D uRingAoTex;
        uniform vec3 uSunDir;
        uniform float uTime;
        uniform vec2 uWindDir;
        uniform float uCloudShadowAmt;
        uniform float uSmokeHaze;
        uniform float uDaylight;
        uniform float uTwilight;
        uniform float uSnowPackMm;
        uniform float uSnowLineM;
        uniform float uExag;
        uniform float uHalfInner;
        uniform float uHalfOuter;
        uniform float uRingAlpha;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying vec2 vRingUv;
        varying float vElevM;

        float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float vnoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.05 + vec2(7.3, 11.1); a *= 0.5; }
          return v;
        }
        float fbm2(vec2 p) {
          return 0.65 * vnoise(p) + 0.35 * vnoise(p * 2.13 + vec2(5.7, 9.2));
        }

          uniform vec2 uDrift;
          uniform float uMist, uProfile, uLocalRange;
          uniform sampler2D uLocalDem;
          float groundLevel(vec2 p){
            float border=1.-smoothstep(5.15,5.5,max(abs(p.x),abs(p.y)));
            return texture2D(uLocalDem,clamp(.5+p/11.,0.,1.)).r*uLocalRange*border;
          }
          ${lc}
          ${Sa}
          ${cc}
        void main() {
          if (uRingAlpha < 0.02) discard;
          float inBox = max(abs(vWorldPos.x), abs(vWorldPos.z));
          if (inBox < uHalfInner) discard;
          float outerFade = 1.0 - smoothstep(uHalfOuter * 0.70, uHalfOuter * 0.99, length(vWorldPos.xz));
          if (outerFade < 0.01) discard;

          vec3 aoMap = texture2D(uRingAoTex, vRingUv).rgb;
          float svfAo = aoMap.r;
          float topoCurv = aoMap.g;
          float warmAspect = aoMap.b;

          vec3 N = normalize(vNormal);
          float slopeUp = clamp(N.y, 0.0, 1.0);
          float n = fbm(vWorldPos.xz * 0.85);
          float strata = sin(vElevM * 0.09 + n * 4.2) * 0.14 * (1.0 - slopeUp);

          // Linear-space Rockies slate-limestone palette matching the central Sentinel-2 block identically
          vec3 forest = mix(vec3(0.016, 0.036, 0.020), vec3(0.032, 0.056, 0.030), n);
          float cragF = fbm2(vWorldPos.xz * 6.5);
          vec3 rock = mix(vec3(0.048, 0.052, 0.058), vec3(0.155, 0.160, 0.168), clamp(n * 0.65 + cragF * 0.35 + strata, 0.0, 1.0));
          vec3 alpineSnow = vec3(0.60, 0.68, 0.78);

          float treeLine = smoothstep(1920.0, 2220.0, vElevM + (n - 0.5) * 180.0 - (warmAspect - 0.5) * 120.0);
          vec3 baseCol = mix(forest, rock, treeLine);
          float aspectBias = (warmAspect - 0.5) * 180.0;
          float gullyBias = (topoCurv - 0.5) * 140.0;
          float permSnow = smoothstep(2580.0, 2920.0, vElevM - aspectBias - gullyBias + (n - 0.5) * 200.0) * smoothstep(0.34, 0.72, slopeUp + (0.5 - topoCurv) * 0.20);
          baseCol = mix(baseCol, alpineSnow, permSnow * 0.88);

          // Synchronized aspect-aware fresh snow whitening!
          float packCover = 1.0 - exp(-max(uSnowPackMm, 0.0) / 2.6);
          float freshMask = packCover * smoothstep(uSnowLineM - 120.0, uSnowLineM + 160.0, vElevM - aspectBias - gullyBias + (n - 0.5) * 130.0) * smoothstep(0.28, 0.68, slopeUp + 0.16 * n);
          baseCol = mix(baseCol, vec3(0.66, 0.74, 0.84), clamp(freshMask * 0.92, 0.0, 0.92));

          // Direct sun + 16-azimuth SVF AO + alpine blue shadow bounce + moving cloud shadows!
          vec3 sDir = normalize(uSunDir);
          float ndl = max(dot(N, sDir), 0.0);
          float cloudSh = 1.0;
          cloudSh=deckShadow(vWorldPos,sDir);
          float aoWeight = mix(0.45, 1.06, pow(clamp(svfAo, 0.0, 1.0), 1.15));
          vec3 sunTint = mix(vec3(0.14, 0.24, 0.48), mix(vec3(1.06, 0.96, 0.78), vec3(1.18, 0.54, 0.20), uTwilight * 0.65), uDaylight);
          vec3 ambCol = mix(vec3(0.015, 0.028, 0.065), vec3(0.26, 0.38, 0.54), uDaylight) * aoWeight;
          vec3 col = baseCol * (ambCol + sunTint * ndl * (0.20 + 0.94 * uDaylight) * cloudSh);

          // Exact same Rayleigh aerial perspective + 12-step 3D volumetric ray-marched smoke as terrainMesh!
          vec3 rayVec = vWorldPos - cameraPosition;
          float rayLen = length(rayVec);
          vec3 rayDir = rayVec / max(rayLen, 0.001);

          float rayleighT = clamp((1.0 - exp(-rayLen * 0.024)) * 0.68, 0.0, 0.72);
          vec3 rayleighDay = mix(vec3(0.28, 0.48, 0.76), vec3(0.29, 0.35, 0.43), uCloudShadowAmt * 0.72);
          rayleighDay = mix(rayleighDay, vec3(0.74, 0.38, 0.16), uTwilight * 0.45);
          col = mix(col, mix(vec3(0.006, 0.012, 0.028), rayleighDay, uDaylight), rayleighT);

          col=integrateSmoke(col,vWorldPos,sDir);
          vec3 fogged=valley(col,vWorldPos);
          gl_FragColor=vec4(traverseDeck(fogged,rayVec,sDir,uDaylight,uTwilight),outerFade*uRingAlpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});this.ringMesh=new Ot(g,v),this.ringMesh.frustumCulled=!1,this.ringMesh.visible=!1,this.scene.add(this.ringMesh)}_buildPrecipVolume(){const t=new Zn(1,1,1,1),n=new Pl;n.index=t.index,n.attributes.position=t.attributes.position,n.attributes.uv=t.attributes.uv;const s=new Float32Array(96),r=new Float32Array(128);for(let o=0;o<32;o++){const l=Math.sqrt((o+.5)/32),c=o*2.3999632+(this.random()-.5)*.35;s[o*3+0]=Math.cos(c)*l*this.sizeX*.44,s[o*3+1]=0,s[o*3+2]=Math.sin(c)*l*this.sizeY*.44,r[o*4+0]=2.6+this.random()*2.2,r[o*4+1]=this.random()*19.3,r[o*4+2]=.75+this.random()*.55,r[o*4+3]=this.random()}n.setAttribute("aOffset",new tr(s,3)),n.setAttribute("aParam",new tr(r,4)),n.instanceCount=32,this.virgaUniforms={uTime:{value:0},uIntensity:{value:0},uSunPower:{value:.5},uWindDir:{value:new De(.85,-.52)},uWindSpeed:{value:5},uRainSnowM:{value:this.state.rainSnowM},uZMinM:{value:this.meta.zMinM},uZRangeKm:{value:this.zRangeKm},uExag:{value:this.state.exag},uSizeXZ:{value:new De(this.sizeX,this.sizeY)},uDemTex:{value:this.demTex},uCloudTopY:{value:3.4}};const a=new en({transparent:!0,depthWrite:!1,side:pn,uniforms:this.virgaUniforms,vertexShader:`
        attribute vec3 aOffset;
        attribute vec4 aParam;
        uniform float uTime;
        uniform vec2 uWindDir;
        uniform float uWindSpeed;
        uniform float uExag;
        uniform float uZRangeKm;
        uniform vec2 uSizeXZ;
        uniform sampler2D uDemTex;
        uniform float uCloudTopY;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying float vGroundY;
        varying float vSeed;
        varying float vWindScreenX;

        void main() {
          vUv = uv;
          vSeed = aParam.y;
          // Drift each storm shaft slowly with the wind inside the 11x11 km domain
          vec2 drift = uWindDir * uTime * (0.08 + 0.025 * uWindSpeed) * aParam.z;
          vec2 cxz = mod(aOffset.xz + drift + uSizeXZ * 0.5, uSizeXZ) - uSizeXZ * 0.5;

          vec2 demUv = clamp(cxz / uSizeXZ + 0.5, 0.002, 0.998);
          float groundY = texture2D(uDemTex, demUv).r * uZRangeKm * uExag;
          float topY = max(groundY + 0.55, uCloudTopY);
          float h = topY - groundY;
          float centerY = groundY + h * 0.5;

          // Cylindrical billboard around Y axis so shafts NEVER show a flat edge when orbiting
          vec3 toCam = vec3(cameraPosition.x - cxz.x, 0.0, cameraPosition.z - cxz.y);
          vec3 fwd = length(toCam) > 0.001 ? normalize(toCam) : vec3(0.0, 0.0, 1.0);
          vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));

          // Project horizontal wind onto billboard right axis so streaks visibly slant downwind!
          vWindScreenX = dot(vec3(uWindDir.x, 0.0, uWindDir.y), right) * clamp(uWindSpeed / 8.0, 0.15, 1.4);

          vec3 worldPos = vec3(cxz.x, centerY, cxz.y)
            + right * (position.x * aParam.x)
            + vec3(0.0, position.y * h, 0.0);

          // Sample exact terrain under this vertex for clean ground contact
          vec2 vDemUv = clamp(worldPos.xz / uSizeXZ + 0.5, 0.002, 0.998);
          vGroundY = texture2D(uDemTex, vDemUv).r * uZRangeKm * uExag;
          vWorldPos = worldPos;
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        uniform float uTime;
        uniform float uIntensity;
        uniform float uSunPower;
        uniform float uRainSnowM;
        uniform float uZMinM;
        uniform float uExag;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying float vGroundY;
        varying float vSeed;
        varying float vWindScreenX;

        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.05 + vec2(3.7, 9.1); a *= 0.5; }
          return v;
        }

        void main() {
          if (uIntensity < 0.03) discard;
          // Stop cleanly right at the glacier / mountain terrain surface
          float aboveGround = vWorldPos.y - vGroundY;
          if (aboveGround < -0.02) discard;
          float groundSoft = smoothstep(-0.02, 0.14, aboveGround);

          // Fade close to camera so first-person immersion uses crisp near-field streaks & flakes
          float camDist = length(vWorldPos - cameraPosition);
          float nearFade = smoothstep(0.95, 2.8, camDist);

          // Soft radial horizontal and vertical envelope (zero rectangular edges)
          float envX = pow(sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265), 1.75);
          float envY = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));

          float worldElevM = uZMinM + (vWorldPos.y / max(uExag, 0.1)) * 1000.0;
          float isSnowZone = smoothstep(uRainSnowM - 120.0, uRainSnowM + 140.0, worldElevM);

          // Fine slanted rain virga filaments (fast downward motion)
          float slant = vWindScreenX * 0.34;
          vec2 rainP = vec2((vUv.x - vUv.y * slant) * 16.0 + vSeed, vUv.y * 2.0 + uTime * 2.4);
          float rainFilaments = fbm(rainP) * 0.65 + noise(rainP * vec2(2.6, 1.3) + vec2(4.2, uTime * 3.8)) * 0.35;
          float rainMask = smoothstep(0.30, 0.80, rainFilaments);

          // Soft turbulent billowing snow squall curtain above Jennings snowline (slower, cloudier, airy)
          vec2 snowP = vec2((vUv.x - vUv.y * slant * 1.4) * 5.5 + vSeed * 1.3 - uTime * vWindScreenX * 0.35, vUv.y * 3.2 + uTime * 0.65);
          float snowVeil = fbm(snowP + 0.45 * vec2(noise(snowP * 1.7), noise(snowP * 1.7 + 5.2)));
          float snowMask = smoothstep(0.24, 0.78, snowVeil);

          float pattern = mix(rainMask, snowMask, isSnowZone);
          float baseOp = mix(0.16, 0.26, isSnowZone) * clamp(uIntensity * 0.85, 0.0, 1.0);
          float alpha = pattern * envX * envY * groundSoft * nearFade * baseOp * .64;
          if (alpha < 0.003) discard;

          // Rain virga = cool translucent slate-blue veil; snow squall = bright frosty alpine whiteout
          vec3 rainCol = mix(vec3(0.32, 0.40, 0.50), vec3(0.62, 0.70, 0.79), 0.25 + 0.55 * uSunPower);
          vec3 snowCol = mix(vec3(0.58, 0.65, 0.74), vec3(0.90, 0.94, 0.98), 0.30 + 0.65 * uSunPower);
          vec3 col = mix(rainCol, snowCol, isSnowZone);
          gl_FragColor = vec4(col, alpha);
        }
      `});this.virgaMesh=new Ot(n,a),this.virgaMesh.frustumCulled=!1,this.scene.add(this.virgaMesh)}_dayArc(e,t){const n=[];for(let s=0;s<=144;s++){const r=Ts(e,s/6,t);r.y>0&&n.push(new U(r.x*7.4,.55+r.y*7.4,r.z*7.4))}return n}setQuality(e){var r;this.quality=e;const t=e==="economy"?1:e==="high"?2:1.5;this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,t));const n=e==="high"?4096:e==="economy"?1024:2048,s=this.sunLight.shadow;s.mapSize.width!==n&&((r=s.map)==null||r.dispose(),s.map=null,s.mapSize.setScalar(Math.min(n,this.renderer.capabilities.maxTextureSize))),this.resize()}setSplit(e,t=.5){this.split=e?{kind:e,fraction:Zt(t)}:null}_paint(){const e=this.renderer,t=this.view==="top"?this.mapCamera:this.camera,n=()=>e.render(this.scene,t);if(!this.split||this.state.mode!==0){n();return}const{kind:s,fraction:r}=this.split,a=Math.round(this.width*r);e.setScissorTest(!0);try{this.omit=s,this._syncSurfaceUniforms(),s==="smoke"&&this._updateSolarAndAtmosphere(),e.setScissor(0,0,a,this.height),n()}finally{this.omit=null,this._syncSurfaceUniforms(),s==="smoke"&&this._updateSolarAndAtmosphere(),e.setScissorTest(!1)}e.setScissorTest(!0);try{e.setScissor(a,0,this.width-a,this.height),n()}finally{e.setScissorTest(!1)}}_buildRealisticNearRain(){const t=new Zn(1,1,1,1),n=new Pl;n.index=t.index,n.attributes.position=t.attributes.position,n.attributes.uv=t.attributes.uv;const s=new Float32Array(2600*3),r=new Float32Array(2600*4);for(let o=0;o<2600;o++)s[o*3+0]=(this.random()-.5)*3.4,s[o*3+1]=this.random(),s[o*3+2]=(this.random()-.5)*3.4,r[o*4+0]=this.random(),r[o*4+1]=.78+this.random()*.62,r[o*4+2]=.65+this.random()*.9,r[o*4+3]=.65+this.random()*.75;n.setAttribute("aBoxPos",new tr(s,3)),n.setAttribute("aSeed",new tr(r,4)),n.instanceCount=2600,this.rainUniforms={uTime:{value:0},uIntensity:{value:0},uImmersion:{value:0},uExag:{value:this.state.exag},uWindDir:{value:new De(.85,-.52)},uWindSpeed:{value:5},uRainSnowM:{value:this.state.rainSnowM},uZMinM:{value:this.meta.zMinM},uZRangeKm:{value:this.zRangeKm},uSizeXZ:{value:new De(this.sizeX,this.sizeY)},uDemTex:{value:this.demTex},uCamFocus:{value:new U(0,1,0)},uSunPower:{value:.5}};const a=new en({transparent:!0,depthWrite:!1,side:pn,uniforms:this.rainUniforms,vertexShader:`
        attribute vec3 aBoxPos;
        attribute vec4 aSeed;
        uniform float uTime;
        uniform float uIntensity;
        uniform float uImmersion;
        uniform float uExag;
        uniform vec2 uWindDir;
        uniform float uWindSpeed;
        uniform float uRainSnowM;
        uniform float uZMinM;
        uniform float uZRangeKm;
        uniform vec2 uSizeXZ;
        uniform sampler2D uDemTex;
        uniform vec3 uCamFocus;
        varying vec2 vUv;
        varying float vAlpha;

        void main() {
          vUv = uv;
          float isAct = step(aSeed.x, clamp(uIntensity * 0.95, 0.0, 1.0));
          if (isAct < 0.5 || uImmersion < 0.01 || uIntensity < 0.02) {
            vAlpha = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }

          // Swift realistic terminal velocity of alpine rain streaks!
          // Box is 48 m across. Visual streak length follows a 1/48 second exposure.
          float boxW = 0.048;
          float boxH = 0.038;
          float velocity = 0.006 * aSeed.y;
          float t = fract(aBoxPos.y + uTime * velocity/boxH);
          vec2 drift = uWindDir * uTime * 0.001 * uWindSpeed;
          float wx = mod(aBoxPos.x + drift.x - uCamFocus.x + boxW * 0.5, boxW) - boxW * 0.5 + uCamFocus.x;
          float wz = mod(aBoxPos.z + drift.y - uCamFocus.z + boxW * 0.5, boxW) - boxW * 0.5 + uCamFocus.z;
          float wy = uCamFocus.y + (0.62 - t) * boxH;
          vec3 center = vec3(wx, wy, wz);

          // Sample exact terrain height -> rain stops strictly at the glacier surface!
          vec2 demUv = clamp(center.xz / uSizeXZ + 0.5, 0.002, 0.998);
          float groundY = texture2D(uDemTex, demUv).r * uZRangeKm * uExag;
          float aboveGround = smoothstep(0.,.001,center.y-groundY);

          // Rain strictly below Jennings rain-snow elevation
          float ptElevM = uZMinM + (center.y / max(uExag, 0.1)) * 1000.0;
          float rainZone = 1.0 - smoothstep(uRainSnowM - 70.0, uRainSnowM + 110.0, ptElevM);

          float camDist = length(center - cameraPosition);
          float distFade = smoothstep(.002,.006,camDist)*(1.-smoothstep(.017,.035,camDist));
          float fadeV = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.92, 1.0, t));

          // Velocity-aligned rain streak billboarded smoothly toward camera
          vec3 velDir = normalize(vec3(uWindDir.x * (0.16 * uWindSpeed), -1.0, uWindDir.y * (0.16 * uWindSpeed)));
          vec3 viewVec = normalize(cameraPosition - center);
          vec3 side = normalize(cross(velDir, viewVec));

          float streakLen = min(velocity/48.0, .022*camDist);
          float streakW = max(0.000012 * aSeed.w, camDist * .00085);

          vec3 worldPos = center + side * (position.x * streakW) - velDir * (position.y * streakLen);

          // Grazing backlight shimmer
          vAlpha = isAct * aboveGround * rainZone * distFade * fadeV * uImmersion * clamp(uIntensity * 0.48, 0.0, 0.44);
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }
      `,fragmentShader:`
        precision mediump float;
        uniform float uSunPower;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha < 0.005) discard;
          // Smooth Gaussian cross-section across streak width + crisp droplet head tapering softly up the tail!
          float across = exp(-pow(abs(vUv.x - 0.5) * 3.4, 2.0));
          float along = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.08, 1.0, vUv.y));
          float headGlint = (1.0 - smoothstep(0.06, 0.35, vUv.y)) * 0.45;
          float a = across * (along + headGlint) * vAlpha * (.26+.6*uSunPower);
          if (a < 0.004) discard;
          vec3 col = mix(vec3(0.64, 0.76, 0.88), vec3(0.92, 0.96, 1.0), 0.30 + 0.65 * uSunPower);
          gl_FragColor = vec4(col, a);
        }
      `});this.rainLines=new Ot(n,a),this.rainLines.frustumCulled=!1,this.scene.add(this.rainLines)}_makeSnowflakeAtlas(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=(r,a,o)=>{t.save(),t.translate(r+32,a+32),o(),t.restore()};n(0,0,()=>{[[0,0,14,.85],[-6,-4,11,.55],[7,-2,10,.52],[-2,7,10,.5],[5,6,9,.45]].forEach(([a,o,l,c])=>{const u=t.createRadialGradient(a,o,.5,a,o,l);u.addColorStop(0,`rgba(255,255,255,${c})`),u.addColorStop(.55,`rgba(232,242,255,${c*.45})`),u.addColorStop(1,"rgba(220,236,255,0)"),t.fillStyle=u,t.beginPath(),t.arc(a,o,l,0,Math.PI*2),t.fill()})}),n(64,0,()=>{const r=t.createRadialGradient(0,0,.5,0,0,14);r.addColorStop(0,"rgba(255,255,255,0.95)"),r.addColorStop(.35,"rgba(240,248,255,0.65)"),r.addColorStop(.75,"rgba(220,235,250,0.14)"),r.addColorStop(1,"rgba(210,230,250,0)"),t.fillStyle=r,t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill()}),n(0,64,()=>{const r=t.createRadialGradient(0,0,1,0,0,22);r.addColorStop(0,"rgba(255,255,255,0.85)"),r.addColorStop(.45,"rgba(235,244,255,0.36)"),r.addColorStop(1,"rgba(220,235,250,0)"),t.fillStyle=r,t.beginPath(),t.arc(0,0,22,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.42)",t.lineWidth=2,t.lineCap="round";for(let a=0;a<3;a++)t.beginPath(),t.moveTo(-14,0),t.lineTo(14,0),t.stroke(),t.rotate(Math.PI/3)}),n(64,64,()=>{const r=t.createRadialGradient(0,0,2,0,0,26);r.addColorStop(0,"rgba(250,253,255,0.48)"),r.addColorStop(.5,"rgba(235,244,255,0.28)"),r.addColorStop(.82,"rgba(225,238,252,0.08)"),r.addColorStop(1,"rgba(220,236,250,0)"),t.fillStyle=r,t.beginPath(),t.arc(0,0,26,0,Math.PI*2),t.fill()});const s=new zh(e);return s.colorSpace=qt,s}_buildRealisticSnow(){const s=new Float32Array(31500),r=new Float32Array(10500*4),a=new Float32Array(10500);for(let u=0;u<10500;u++){const d=u<7e3?1:0;s[u*3+0]=d?(this.random()-.5)*4:(this.random()-.5)*this.sizeX*.9,s[u*3+1]=this.random(),s[u*3+2]=d?(this.random()-.5)*4:(this.random()-.5)*this.sizeY*.9,r[u*4+0]=this.random(),r[u*4+1]=.45+this.random()*.85,r[u*4+2]=.45+Math.pow(this.random(),2.2)*1.45,r[u*4+3]=d,a[u]=Math.floor(this.random()*4)+this.random()*.99}const o=new Bt;o.setAttribute("position",new gt(s,3)),o.setAttribute("aSeed",new gt(r,4)),o.setAttribute("aVariant",new gt(a,1));const l=this._makeSnowflakeAtlas();this.snowUniforms={uTime:{value:0},uIntensity:{value:0},uImmersion:{value:0},uMidVisible:{value:0},uExag:{value:this.state.exag},uWindDir:{value:new De(.85,-.52)},uWindSpeed:{value:5},uRainSnowM:{value:this.state.rainSnowM},uZMinM:{value:this.meta.zMinM},uZRangeKm:{value:this.zRangeKm},uSizeXZ:{value:new De(this.sizeX,this.sizeY)},uDemTex:{value:this.demTex},uCamFocus:{value:new U(0,1.2,0)},uSunPower:{value:.5},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFlakeTex:{value:l}};const c=new en({transparent:!0,depthWrite:!1,uniforms:this.snowUniforms,vertexShader:`
        attribute vec4 aSeed;
        attribute float aVariant;
        uniform float uTime;
        uniform float uIntensity;
        uniform float uImmersion;
        uniform float uMidVisible;
        uniform float uExag;
        uniform vec2 uWindDir;
        uniform float uWindSpeed;
        uniform float uRainSnowM;
        uniform float uZMinM;
        uniform float uZRangeKm;
        uniform vec2 uSizeXZ;
        uniform sampler2D uDemTex;
        uniform vec3 uCamFocus;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vVariant;
        varying float vRot;

        void main() {
          float isAct = step(aSeed.x, clamp(uIntensity * 0.96, 0.0, 1.0));
          float isNear = aSeed.w;
          float scaleGate = isNear > 0.5 ? uImmersion : uMidVisible;
          if (isAct < 0.5 || scaleGate < 0.01 || uIntensity < 0.02) {
            vAlpha = 0.0;
            gl_PointSize = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }

          float t = fract(position.y + uTime * (isNear > 0.5 ? 0.22 : 0.14) * aSeed.y);

          // Multi-frequency turbulent 3D curl flutter (organic swirling snow!)
          float ph1 = aSeed.x * 61.7;
          float ph2 = aSeed.y * 37.3;
          vec2 flutter = vec2(
            sin(uTime * 1.65 + ph1 + t * 7.2) + 0.55 * cos(uTime * 2.9 + ph2),
            cos(uTime * 1.45 + ph2 + t * 6.8) + 0.55 * sin(uTime * 2.6 + ph1)
          ) * (isNear > 0.5 ? 0.095 : 0.18);

          vec3 p;
          if (isNear > 0.5) {
            float boxW = 4.0;
            float boxH = 2.4;
            vec2 drift = uWindDir * uTime * (0.20 + 0.08 * uWindSpeed);
            float wx = mod(position.x + drift.x - uCamFocus.x + boxW * 0.5, boxW) - boxW * 0.5 + uCamFocus.x + flutter.x;
            float wz = mod(position.z + drift.y - uCamFocus.z + boxW * 0.5, boxW) - boxW * 0.5 + uCamFocus.z + flutter.y;
            float wy = uCamFocus.y + (0.58 - t) * boxH;
            p = vec3(wx, wy, wz);
          } else {
            float topY = 3.25 + max(0.0, (uExag - 1.3) * 1.3);
            float wy = mix(topY, 0.35, t);
            vec2 drift = uWindDir * t * (0.55 + 0.16 * uWindSpeed);
            float wx = mod(position.x + drift.x + flutter.x + 5.5, 11.0) - 5.5;
            float wz = mod(position.z + drift.y + flutter.y + 5.5, 11.0) - 5.5;
            p = vec3(wx, wy, wz);
          }

          // Stop snowflakes cleanly at the glacier / mountain terrain surface!
          vec2 demUv = clamp(p.xz / uSizeXZ + 0.5, 0.002, 0.998);
          float groundY = texture2D(uDemTex, demUv).r * uZRangeKm * uExag;
          float aboveGround = smoothstep(0.0, 0.07, p.y - groundY);

          // Snow ONLY exists above the live Jennings rain-snow elevation!
          float ptElevM = uZMinM + (p.y / max(uExag, 0.1)) * 1000.0;
          float snowZone = smoothstep(uRainSnowM - 95.0, uRainSnowM + 100.0, ptElevM);
          float inBlock = step(abs(p.x), 5.6) * step(abs(p.z), 5.6);

          float camDist = length(p - cameraPosition);
          float distFade = isNear > 0.5
            ? smoothstep(0.16, 0.55, camDist) * (1.0 - smoothstep(2.2, 3.4, camDist))
            : smoothstep(1.4, 3.2, camDist) * (1.0 - smoothstep(8.5, 12.0, camDist));

          float fadeV = smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.88, 1.0, t));
          float opacity = isNear > 0.5 ? 0.78 : 0.42;
          vAlpha = (1.-smoothstep(1.0,5.0,camDist)*.90)* isAct * scaleGate * aboveGround * inBlock * snowZone * distFade * fadeV * clamp(uIntensity * 0.95, 0.0, 1.0) * opacity;
          vVariant = floor(aVariant);
          vRot = uTime * (0.7 + fract(aVariant) * 1.4) + ph1;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;


          float rawSz = isNear > 0.5
            ? (3.2 * aSeed.z * uPixelRatio) * (2.2 / max(-mv.z, 0.45))
            : (2.2 * aSeed.z * uPixelRatio) * (5.5 / max(-mv.z, 1.8));
          float maxPx = isNear > 0.5 ? (10.5 * uPixelRatio) : (3.6 * uPixelRatio);
          gl_PointSize = clamp(rawSz, .76 * uPixelRatio, maxPx) * step(0.008, vAlpha);
        }
      `,fragmentShader:`
        precision mediump float;
        uniform sampler2D uFlakeTex;
        uniform float uSunPower;
        varying float vAlpha;
        varying float vVariant;
        varying float vRot;
        void main() {
          if (vAlpha < 0.008) discard;
          // Rotate sprite gently for organic fluttering look
          vec2 p = gl_PointCoord - 0.5;
          float c = cos(vRot), s = sin(vRot);
          vec2 rp = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + 0.5;
          if (rp.x < 0.0 || rp.x > 1.0 || rp.y < 0.0 || rp.y > 1.0) discard;

          float colIdx = mod(vVariant, 2.0);
          float rowIdx = floor(vVariant * 0.5);
          vec2 atlasUv = (rp + vec2(colIdx, rowIdx)) * 0.5;
          vec4 tex = texture2D(uFlakeTex, atlasUv);
          if (tex.a < 0.02) discard;

          vec3 col = mix(vec3(0.68, 0.76, 0.86), vec3(0.95, 0.97, 1.0), 0.30 + 0.65 * uSunPower);
          gl_FragColor = vec4(col, tex.a * vAlpha);
        }
      `});this.snowPoints=new kh(o,c),this.snowPoints.frustumCulled=!1,this.scene.add(this.snowPoints)}_webFov(){return Rc.radToDeg(2*Math.atan(Math.min(277,700/this.camera.aspect)/(2*398.998)))}_initCameraPresets(){const e=this._sampleDemXZ(1.35,-1),t=-6.65446*Math.PI/180,n=10.1522*Math.PI/180,s=new U(2.64945,.127881*this.state.exag,-3.16012),r=s.clone().add(new U(4*Math.sin(t),4*Math.tan(n),4*Math.cos(t)));this.presets={block:{pos:new U(9.4,8.5,-10.3),target:new U(0,.55,.15),fov:38},webcam:{pos:s,target:r,fov:this._webFov()},onglacier:{pos:new U(1.35,e*this.state.exag+.035,-1),target:new U(-1.35,e*this.state.exag+.53,1.25),fov:50},field:{pos:new U(1.35,e*this.state.exag+.0017,-1),target:new U(-.35,e*this.state.exag+.32,.3),fov:61},flyover:{pos:new U(3.55,2.6,-5.4),target:new U(-.6,.31,.8),fov:44},plateau:{pos:new U(-8.2,7.6,8.8),target:new U(-.6,1.05,.2),fov:38},top:{pos:new U(.05,17.5,-.8),target:new U(0,.4,0),fov:38}}}setExaggeration(e){this.state.exag=e;const t=this.terrainGeo.attributes.position,n=this.terrainGeo.attributes.aBaseElev;for(let r=0;r<t.count;r++)t.setY(r,n.getX(r)*e);t.needsUpdate=!0,this.terrainGeo.computeVertexNormals();const s=this.skirtGeo.attributes.position;for(let r=0;r<s.count;r++){const a=this.skirtBaseRim[r];a>=0&&s.setY(r,a*e)}if(s.needsUpdate=!0,this.terrainUniforms.uExag.value=e,this.virgaUniforms.uExag.value=e,this.rainUniforms.uExag.value=e,this.snowUniforms.uExag.value=e,this.ringGeo){const r=this.ringGeo.attributes.position,a=this.ringGeo.attributes.aBaseElev;for(let o=0;o<r.count;o++)r.setY(o,a.getX(o)*e);r.needsUpdate=!0,this.ringGeo.computeVertexNormals(),this.ringUniforms.uExag.value=e}ho(this),this._syncCloudCeiling(),this._initCameraPresets(),["field","webcam","onglacier"].includes(this.view)&&this.flyTo(this.view,!0)}_syncCloudCeiling(){const e=Math.min(1,this.state.precipMmH/2.2),t=Math.max(0,(this.state.exag-1.3)*1.35);this.virgaUniforms.uCloudTopY.value=3.55-e*.72+t}setMode(e){this.state.mode=e,this.terrainUniforms.uMode.value=e,ho(this)}setContours(e){this.state.contours=e,this.terrainUniforms.uContours.value=e?1:0}setShowSmoke(e){this.state.showSmoke=e,this._updateSolarAndAtmosphere()}setShowClouds(e){this.state.showClouds=e,this.skyUniforms.uShowClouds.value=e?1:0,this._updateSolarAndAtmosphere()}setShowSunArc(e){this.state.showSunArc=e,this.sunGroup.visible=e}setShowHorizon(e){this.state.showHorizon=e}setShowPrecip(e){this.state.showPrecip=e,this.virgaMesh.visible=e,this.rainLines.visible=e,this.snowPoints.visible=e}setShowIsotherm(e){this.state.showIsotherm=e,this.terrainUniforms.uShowIsotherm.value=e?1:0}setShadows(e){this.state.shadows=e,this.sunLight.castShadow=e,this.renderer.shadowMap.enabled=e}setBoost(e){this.state.boost=e,this.terrainUniforms.uDepBoost.value=e}setMeteorology({hour:e,date:t,offset:n,t:s,drift:r,stocks:a,snowState:o,humidity:l,depCumFrac:c,plumeDensity:u,cloudCover:d,cloudLow:f,cloudMid:m,cloudHigh:g,sunTrans:v,precipMmH:p,rainSnowM:h,snowLineM:w,snowPackMm:E,windSpeed:S,windBearingDeg:C,swIn:A,lwIn:R,wetFrac:N,totalDepMgM2:y}){Object.assign(this.state,{date:t,offset:n,humidity:l}),this.clock=s,this.drift.fromArray(r),this.bands.fromArray(a),this.terrainUniforms.uSnowBands.value.forEach((Z,j)=>Z.fromArray((o==null?void 0:o[j])??[0,0,0])),this.state.hour=e,this.state.depProgress=c,this.state.plumeDensity=u,this.state.cloudCover=d,this.state.cloudLow=f??d,this.state.cloudMid=m??d*.85,this.state.cloudHigh=g??d*.6,this.state.sunTrans=v??.85,this.state.precipMmH=p,this.state.rainSnowM=h,this.state.snowLineM=w??h,this.state.snowPackMm=E,this.state.windSpeed=S,this.state.windBearingDeg=C,this.state.swIn=A,this.state.lwIn=R,this.state.wetFrac=N,this.state.totalDepMgM2=y;const M=(C+180)*Math.PI/180,P=Math.sin(M),X=-Math.cos(M);this.terrainUniforms.uWindDir.value.set(P,X),this.skyUniforms.uWindDir.value.set(P,X),this.virgaUniforms.uWindDir.value.set(P,X),this.rainUniforms.uWindDir.value.set(P,X),this.snowUniforms.uWindDir.value.set(P,X);const B=Math.min(1.5,p/2);this.virgaUniforms.uIntensity.value=B,this.virgaUniforms.uWindSpeed.value=S,this.virgaUniforms.uRainSnowM.value=h,this.rainUniforms.uIntensity.value=B,this.rainUniforms.uWindSpeed.value=S,this.rainUniforms.uRainSnowM.value=h,this.snowUniforms.uIntensity.value=B,this.snowUniforms.uWindSpeed.value=S,this.snowUniforms.uRainSnowM.value=h,this._syncCloudCeiling(),this._syncSurfaceUniforms(),this._updateSolarAndAtmosphere()}_syncSurfaceUniforms(){const e=this.omit==="deposit",t=this.omit==="snow",n=this.terrainUniforms;n.uDepCumFrac.value=e?0:this.state.depProgress,n.uStock.value.copy(this.bands),e&&n.uStock.value.setScalar(0),n.uSnowEnabled.value=t?0:1,n.uRainSnowM.value=this.state.rainSnowM,n.uSnowLineM.value=t?3600:this.state.snowLineM,n.uSnowPackMm.value=t?0:this.state.snowPackMm,this.terrainUniforms.uRainIntensity.value=Math.min(1.5,this.state.precipMmH/2),this.ringUniforms&&(this.ringUniforms.uSnowLineM.value=this.terrainUniforms.uSnowLineM.value,this.ringUniforms.uSnowPackMm.value=this.terrainUniforms.uSnowPackMm.value)}_updateSolarAndAtmosphere(){const{date:e="2023-08-18",hour:t,offset:n=-6}=this.state,{x:s,y:r,z:a,el:o}=Ts(e,t,n);this._sunDir.set(s,r,a),this.sunLight.position.copy(this._sunDir).multiplyScalar(22),this.arcDate!==e+n&&(this.arcDate=e+n,this.sunArcLine.geometry.dispose(),this.sunArcLine.geometry=new Bt().setFromPoints(this._dayArc(e,n)),this.sunArcLine.computeLineDistances()),this.skyUniforms.uSunDir.value.copy(this._sunDir);const l=Math.max(0,Math.min(1,this.state.swIn/760)),c=Math.max(.05,Math.min(1,this.state.sunTrans??l)),u=Math.max(0,Math.min(1,(o+5)/14)),d=Math.max(0,1-Math.abs(o-3)/10)*u,f=this.state.showSmoke&&this.omit!=="smoke"?this.state.plumeDensity:0,m=this.state.showClouds?this.state.cloudCover:0;this.skyUniforms.uDaylight.value=u,this.skyUniforms.uTwilight.value=d,this.skyUniforms.uSmoke.value=f,this.skyUniforms.uCloud.value=m,this.skyUniforms.uCloudMid.value=this.state.showClouds?this.state.cloudMid:0,this.skyUniforms.uCloudHigh.value=this.state.showClouds?this.state.cloudHigh:0,this.skyUniforms.uSwNorm.value=c,this.sunOrb.position.copy(this._sunDir).multiplyScalar(7.4),this.sunOrb.position.y+=.55,this.sunOrb.visible=o>0,this.sunOrbUniforms.uSunTrans.value=c,this.sunOrbUniforms.uSmoke.value=f,this.sunOrbUniforms.uCloud.value=m,this.sunOrbUniforms.uDaylight.value=u,this.sunOrbUniforms.uTwilight.value=d,this.sunArcMat.opacity=.08+.18*u*c;const g=this.state.showClouds?Math.max(this.state.cloudLow,this.state.cloudMid):0,v=f,p=this.state.showSmoke&&this.omit!=="smoke"?this.opticalDepth:0;this.terrainUniforms.uTau.value=p,this.ringUniforms&&(this.ringUniforms.uTau.value=p),this.terrainUniforms.uSmokeHaze.value=v,this.terrainUniforms.uDaylight.value=u,this.terrainUniforms.uTwilight.value=d,this.terrainUniforms.uSunDir.value.copy(this._sunDir),this.terrainUniforms.uCloudShadowAmt.value=g,this.ringUniforms&&(this.ringUniforms.uSmokeHaze.value=v,this.ringUniforms.uDaylight.value=u,this.ringUniforms.uTwilight.value=d,this.ringUniforms.uSunDir.value.copy(this._sunDir),this.ringUniforms.uCloudShadowAmt.value=g,this.ringUniforms.uWindDir.value.copy(this.terrainUniforms.uWindDir.value));const h=new Ne(16774364),w=new Ne(16748598),E=new Ne(16754258),S=new Ne(15133940),C=new Ne(5406404),A=Math.max(0,Math.min(1,(v-.4)/.55)),R=h.clone().lerp(S,m*.52).lerp(w,d*.76).lerp(E,A*.62).lerp(C,1-u);this.sunLight.color.copy(R);const N=1.48+2.22*Math.pow(Math.max(l,u*.24),.65);this.sunLight.intensity=o>0?N*u*(.12+.88*c)*(1-.74*m):0;const y=new Ne(10409215),M=new Ne(13161698),P=new Ne(14264432),X=new Ne(1847898),B=y.clone().lerp(M,m*.58).lerp(P,v*.46);this.hemiLight.color.copy(X.clone().lerp(B,u));const Z=new Ne(7034946).lerp(new Ne(4936542),m*.5),j=new Ne(659742);this.hemiLight.groundColor.copy(j.clone().lerp(Z,u)),this.hemiLight.intensity=.16+(.68+.36*Math.sqrt(Math.max(l,.15))+.16*m)*u,this.rimLight.intensity=.1+.36*u*(1-m*.35),this.renderer.toneMappingExposure=.86+.3*u,this.floorMesh.material.color.copy(new Ne(396052).lerp(new Ne(2569802),u));const $=u*(.38+.62*l);this.virgaUniforms.uSunPower.value=Math.max(.12,$),this.rainUniforms.uSunPower.value=Math.max(.14,$),this.snowUniforms.uSunPower.value=Math.max(.18,$)}flyTo(e,t=!1){const n=this.presets[e];if(n){if(this.view=e,this.controls.enabled=e!=="top",this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=!0,t||e==="top"||matchMedia("(prefers-reduced-motion: reduce)").matches){this._camAnim=null,this.camera.position.copy(n.pos),this.controls.target.copy(n.target),this.camera.fov=n.fov,this.camera.updateProjectionMatrix(),this.controls.update();return}this._camAnim={t:0,dur:.85,fromPos:this.camera.position.clone(),toPos:n.pos.clone(),fromTarget:this.controls.target.clone(),toTarget:n.target.clone(),fromFov:this.camera.fov,toFov:n.fov||38}}}getNorthAngleDeg(){if(this.view==="top")return 0;const e=new U;return this.camera.getWorldDirection(e),Math.atan2(e.x,-e.z)*180/Math.PI}projectLandmark(e){const t=new U(e.x,e.y0*this.state.exag+.05,e.z),n=this.view==="top"?this.mapCamera:this.camera;if(this.view!=="top"){const s=n.position,r=Math.ceil(s.distanceTo(t)*14);for(let a=1;a<r;a++){const o=a/r,l=s.x+(t.x-s.x)*o,c=s.z+(t.z-s.z)*o;if(Math.abs(l)<5.5&&Math.abs(c)<5.5&&this._sampleDemXZ(l,c)*this.state.exag>s.y+(t.y-s.y)*o)return null}}return t.project(n),t.z>1||t.z<-1||t.x<-1.08||t.x>1.08||t.y<-1.08||t.y>1.08?null:{x:(t.x*.5+.5)*this.width,y:(-t.y*.5+.5)*this.height,depth:t.z}}resize(){this.width=window.innerWidth,this.height=window.innerHeight,this.camera.aspect=this.width/Math.max(this.height,1),this.presets.webcam.fov=this._webFov(),this.view==="webcam"&&(this._camAnim?this._camAnim.toFov=this.presets.webcam.fov:this.camera.fov=this.presets.webcam.fov);const e=5.75*Math.max(1,1/this.camera.aspect);Object.assign(this.mapCamera,{left:-e*this.camera.aspect,right:e*this.camera.aspect,top:e,bottom:-e}),this.mapCamera.updateProjectionMatrix(),this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height,!1),this.snowUniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)}capturePNG(){return this._paint(),this.canvas.toDataURL("image/png")}update(e){if(this._camAnim){this._camAnim.t+=e/this._camAnim.dur;const p=Math.min(1,this._camAnim.t),h=1-Math.pow(1-p,3);this.camera.position.lerpVectors(this._camAnim.fromPos,this._camAnim.toPos,h),this.controls.target.lerpVectors(this._camAnim.fromTarget,this._camAnim.toTarget,h),this.camera.fov=this._camAnim.fromFov+(this._camAnim.toFov-this._camAnim.fromFov)*h,this.camera.updateProjectionMatrix(),p>=1&&(this._camAnim=null)}else if(this.state.spin){const p=this.camera.position.clone().sub(this.controls.target);p.applyAxisAngle(new U(0,1,0),e*.15),this.camera.position.copy(this.controls.target).add(p)}this.controls.update();const t=this.camera.position;if(Math.max(Math.abs(t.x),Math.abs(t.z))<5.5){const p=this._sampleDemXZ(t.x,t.z)*this.state.exag+.0017;t.y<p&&(t.y=p,this.camera.lookAt(this.controls.target))}this.skyDome.position.copy(this.camera.position);const n=new U;this.camera.getWorldDirection(n);const s=this._sampleDemXZ(this.camera.position.x,this.camera.position.z)*this.state.exag,r=Math.max(0,this.camera.position.y-s),a=this.camera.position.distanceTo(this.controls.target),o=(p,h,w)=>{const E=Math.max(0,Math.min(1,(w-p)/(h-p)));return E*E*(3-2*E)},l=o(5.4,1.8,r)*o(8.2,3.6,a),c=o(10.5,5.2,a);this.rainUniforms.uImmersion.value=l,this.snowUniforms.uImmersion.value=l,this.snowUniforms.uMidVisible.value=c,this.sunOrbUniforms.uArcVis.value=1-o(.35,.85,l),this.sunArcLine.visible=this.state.showSunArc&&l<.72;const u=this.camera.position.clone().addScaledVector(n,Math.min(1.45,a*.45));if(this.rainUniforms.uCamFocus.value.copy(this.camera.position).addScaledVector(n,.012),this.snowUniforms.uCamFocus.value.copy(u),this.ringMesh){const p=o(10.2,6.8,a),h=this.state.showHorizon?1:p;this.ringUniforms.uRingAlpha.value=h,this.ringMesh.visible=h>.02,this.skirtMesh.visible=h<.72,this.floorMesh.visible=h<.55}const d=this.state.mode===1||this.state.mode===2,f=this.state.showClouds&&!d&&this.view!=="top"?Zt(((this.state.humidity??65)-83)/17)*this.state.cloudLow*(.12+.52*Zt(this.state.precipMmH/.8)):0,m=this.view==="top"?1:Math.max(o(5,12,a),o(.35,2.55,r/this.state.exag)),g=this.view==="top";og(this.volume,this.state,m,this.state.showClouds&&!d&&!g,this.quality,this.drift),this.skyDome.visible=!g,this.scene.background=g?this.mapColor??(this.mapColor=new Ne(1516854)):null;const v=!d&&!g&&this.state.showPrecip&&this.state.precipMmH>.02;this.rainLines.visible=v&&l>.01,this.snowPoints.visible=v&&c>.01,this.virgaMesh.visible=v,this.sunGroup.visible=!d&&this.view!=="top"&&this.state.showSunArc,d&&this.ringMesh&&(this.ringMesh.visible=!1);for(const p of[this.skyUniforms,this.terrainUniforms,this.ringUniforms,this.virgaUniforms,this.rainUniforms,this.snowUniforms])p&&(p.uTime.value=this.clock*1.33,p.uMist&&(p.uMist.value=f),p.uOverview&&(p.uOverview.value=m),p.uProfile&&(p.uProfile.value=this.profile));this._paint()}}const nt=i=>document.getElementById(i),In=new URLSearchParams(location.search).has("studio"),ci="prod_hd_20261125",ba=document.getElementById("loader"),ys=document.getElementById("loaderSub"),Bi=document.getElementById("sceneCanvas"),uc=document.getElementById("labelsLayer"),bg=document.getElementById("compassSvg"),hc=document.getElementById("compassN"),hr=document.getElementById("legendBody");async function Eg(){var v,p;ys.textContent="Chargement du MNT HD 448×448 + couronne Rocheuses 35 km (GLO-30)…";const i=await fetch(`./data/meta.json?v=${ci}`,{cache:"no-store"});if(!i.ok)throw new Error("Impossible de charger les métadonnées du glacier.");const e=await i.json();Object.values(e.episodes).forEach(ng);const t=e.demFile||"dem_448.bin",n=((v=e.ring)==null?void 0:v.file)||"dem_ring_320.bin",s=e.aoFile||"terrain_ao_512.png",r=((p=e.ring)==null?void 0:p.aoFile)||"ring_ao_320.png",a=new Wc;ys.textContent="Chargement Sentinel-2 L2A (10 m) & cartes d'occlusion topographique…";const[o,l,c,u,d,f]=await Promise.all([fetch(`./data/${t}?v=${ci}`),fetch(`./data/${n}?v=${ci}`).catch(()=>null),a.loadAsync(`./data/s2_rgb_1536.jpg?v=${ci}`),a.loadAsync(`./data/s2_mask_768.png?v=${ci}`),a.loadAsync(`./data/${s}?v=${ci}`).catch(()=>null),a.loadAsync(`./data/${r}?v=${ci}`).catch(()=>null)]);if(!o.ok)throw new Error("Impossible de charger le relief du glacier.");const m=new Uint16Array(await o.arrayBuffer()),g=l&&l.ok?new Uint16Array(await l.arrayBuffer()):null;return{meta:e,demU16:m,ringU16:g,rgbTex:c,maskTex:u,aoTex:d,ringAoTex:f}}function bt(i,e,t){return i+(e-i)*t}function wg(i,e,t){let n=(e-i+540)%360-180;return(i+n*t+360)%360}function Jc(i,e,t=2180,n=6.5){const r=2.6-.019*Math.max(20,Math.min(100,e));return t+(i-r)/n*1e3}function Tg(i,e,t){const n=i+273.15,r=6.1094*Math.exp(17.625*i/(i+243.04))*(e/100),a=1.24*Math.pow(Math.max(r,.5)/n,1/7);return Math.min(.99,a*(1+.22*t*t))*5670374e-14*Math.pow(n,4)}const Ag={1:"janv.",2:"févr.",3:"mars",4:"avr.",5:"mai",6:"juin",7:"juil.",8:"août",9:"sept.",10:"oct.",11:"nov.",12:"déc."};function Cg(i){return i===0?"Ciel dégagé":i===1?"Peu nuageux":i===2?"Partiellement nuageux":i===3?"Ciel couvert":i===45||i===48?"Brouillard / nuages bas":i>=51&&i<=57?"Bruine fine":i>=61&&i<=67?"Pluie en vallée":i>=71&&i<=77?"Chutes de neige":i>=80&&i<=82?"Averses de pluie":i===85||i===86?"Averses de neige":i>=95?"Orage alpin":""}async function Rg(){var S;const e=await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.1955&longitude=-117.2555&elevation=2180&past_days=1&forecast_days=2&hourly=temperature_2m,relative_humidity_2m,precipitation,rain,snowfall,shortwave_radiation,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,weather_code,wind_speed_10m,wind_direction_10m&wind_speed_unit=ms&timezone=America%2FEdmonton",{cache:"no-store"});if(!e.ok)throw new Error(`API Open-Meteo (${e.status})`);const t=await e.json(),n=t.hourly,s=n.time,r=["temperature_2m","relative_humidity_2m","wind_speed_10m","wind_direction_10m","shortwave_radiation","cloud_cover","cloud_cover_low","cloud_cover_mid","cloud_cover_high","weather_code","precipitation","snowfall"];if(!(s!=null&&s.length)||r.some(C=>{var A;return((A=n[C])==null?void 0:A.length)!==s.length||n[C].some(R=>!Number.isFinite(R))}))throw Error("Prévision horaire incomplète");const a=[...new Set(s.map(C=>C.slice(0,10)))],o=a.map(C=>`${Number(C.slice(8,10))} ${Ag[Number(C.slice(5,7))]||C.slice(5,7)}`),l=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Edmonton",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hour12:!1}).formatToParts(new Date),c=Object.fromEntries(l.map(C=>[C.type,C.value])),u=`${c.year}-${c.month}-${c.day}T${c.hour}:00`;let d=s.indexOf(u);d<0&&(d=Math.min(s.length-1,24));const f=Number(s[0].slice(5,7))||8,m=n.temperature_2m.reduce((C,A)=>C+Number(A??0),0)/Math.max(1,n.temperature_2m.length),g=(f>=11||f<=4)&&m<0;let v=g?14:0,p=g?1840:3480,h=0;const w=s.map((C,A)=>{const R=C.slice(0,10),N=a.indexOf(R),y=Number(C.slice(11,13)),M=Number(n.temperature_2m[A]??0),P=Number(n.relative_humidity_2m[A]??70),X=Number(n.wind_speed_10m[A]??3),B=Math.round(Number(n.wind_direction_10m[A]??245))%360,Z=Number(n.shortwave_radiation[A]??0),j=Math.max(0,Math.min(1,Number(n.cloud_cover[A]??30)/100)),$=Math.max(0,Math.min(1,Number(n.cloud_cover_low[A]??0)/100)),ee=Math.max(0,Math.min(1,Number(n.cloud_cover_mid[A]??0)/100)),W=Math.max(0,Math.min(1,Number(n.cloud_cover_high[A]??0)/100)),oe=Number(n.weather_code[A]??0),V=Number(n.precipitation[A]??0),Ee=Number(n.snowfall[A]??0),ye=Tg(M,P,j),Re=Jc(M,P,2180,6.5),q=Math.max(0,Math.min(1,(3456-Re)/1491)),ie=Math.max(V*q,Ee*1.4);h+=Math.max(0,V-ie);const ge=Math.max(0,(M-1)*.14+Math.max(0,Z-220)*.0018);if(v=Math.max(0,Math.min(30,v+ie-ge)),ie>=.08){const re=Math.max(1840,Math.min(3450,Re-60));p=v>=.35?Math.min(p,re):.55*p+.45*re}else v<=.05?p=3480:ge>.05&&(p=Math.min(3480,p+ge*75));return{t:A,dayIdx:N,date:R,dayLabel:o[N],h:y,ta:Number(M.toFixed(1)),rh:Number(P.toFixed(0)),u:Number(X.toFixed(1)),wdir:B,sw:Math.round(Z),lw:Math.round(ye),cloud:Number(j.toFixed(2)),clLow:Number($.toFixed(2)),clMid:Number(ee.toFixed(2)),clHigh:Number(W.toFixed(2)),wmo:oe,plume:0,pm25:null,daod:null,precip:Number(V.toFixed(2)),snMm:Number((Ee*1.4).toFixed(2)),rainSnowM:Math.round(Re),snowLineM:Math.round(p),snowFrac:Number(q.toFixed(2)),snowPackMm:Number(v.toFixed(1)),rainCumMm:Number(h.toFixed(1)),dryRate:null,wetRate:null,depRate:null,depCum:null,wetFrac:0,deltaAlpha:null}}),E={id:"live-now",label:"Météo · Athabasca",tag:"Prévision",isLive:!0,offset:t.utc_offset_seconds/3600,exactNas:!1,nDays:a.length,dayLabels:o,subtitle:"Prévision en direct (Open-Meteo, 2 180 m, heure locale d'Alberta) : nuages bas/moyens/hauts, pluie/neige, vent et solaire.",windBearingDeg:((S=w[d])==null?void 0:S.wdir)??245,totalDepMgM2:0,provenance:"Météo horaire en temps réel Open-Meteo pour le glacier Athabasca (52,1955° N, 117,2555° O, 2 180 m, America/Edmonton).",hours:w};return{nowIdx:d,episode:E}}function ki(i,e){const t=i.hours.length-1,n=Math.max(0,Math.min(t,e)),s=Math.floor(n),r=Math.min(t,s+1),a=n-s,o=i.hours[s],l=i.hours[r],c=o.h+a,u=bt(o.depCum??0,l.depCum??0,a),d=Zt(u/200);return{t:n,dayIdx:o.dayIdx??0,dayLabel:o.dayLabel||o.date||"",date:o.date||"",hour:c>=24?c-24:c,depCum:u,depRate:bt(o.depRate??0,l.depRate??0,a),dryRate:bt(o.dryRate??0,l.dryRate??0,a),wetRate:bt(o.wetRate??0,l.wetRate??0,a),depCumFrac:d,deltaAlpha:bt(o.deltaAlpha??0,l.deltaAlpha??0,a),pm25:o.pm25==null||l.pm25==null?null:bt(o.pm25,l.pm25,a),daod:o.daod==null||l.daod==null?null:bt(o.daod,l.daod,a),sw:bt(o.sw??0,l.sw??0,a),lw:bt(o.lw??300,l.lw??300,a),cloud:bt(o.cloud??.2,l.cloud??.2,a),clLow:bt(o.clLow??o.cloud??.2,l.clLow??l.cloud??.2,a),clMid:bt(o.clMid??(o.cloud??.2)*.85,l.clMid??(l.cloud??.2)*.85,a),clHigh:bt(o.clHigh??(o.cloud??.2)*.6,l.clHigh??(l.cloud??.2)*.6,a),wmo:o.wmo??0,ta:bt(o.ta??4,l.ta??4,a),rh:bt(o.rh??70,l.rh??70,a),u:bt(o.u??4,l.u??4,a),wdir:wg(o.wdir??i.windBearingDeg??250,l.wdir??i.windBearingDeg??250,a),plume:bt(o.plume??.3,l.plume??.3,a),precip:bt(o.precip??0,l.precip??0,a),rainSnowM:bt(o.rainSnowM??2600,l.rainSnowM??2600,a),snowLineM:bt(o.snowLineM??o.rainSnowM??2600,l.snowLineM??l.rainSnowM??2600,a),snowPackMm:bt(o.snowPackMm??o.snowCumMm??0,l.snowPackMm??l.snowCumMm??0,a),wetFrac:bt(o.wetFrac??0,l.wetFrac??0,a)}}function Pg(i,e,t){if(t)return"Laboratoire météo manuel";const n=Cg(e.wmo);return i==="live-now"?`${n||"Météo en direct"} · Nuages ${Math.round(e.cloud*100)} %`:Ts(e.date,e.hour).el<=0?e.wetRate>=2?"Lessivage nocturne intense":e.precip>=.4?e.rainSnowM<2350?"Neige nocturne":"Pluie nocturne · neige en altitude":e.pm25!==null&&e.pm25>=50?`PM₂,₅ modélisées (${Math.round(e.pm25)} µg/m³)`:e.cloud>.65?"Nuit alpine couverte":"Nuit alpine étoilée":e.precip>=.45?e.wetRate>=1.5?"Lessivage humide (EC+OM)":e.rainSnowM<=2280?"Neige jusqu'au bas du glacier":`Pluie · Neige > ${Math.round(e.rainSnowM)} m`:i==="2024-07-22_29"&&e.plume>.72?"Panache illustratif Jasper":e.pm25!==null&&e.pm25<2&&(e.daod??0)<.02?e.snowPackMm>=2.5?`${n||"Signal faible"} · neige fraîche`:`${n||"Faible signal de feux"}`:e.pm25!==null&&e.pm25>=80?`PM₂,₅ modélisées · ${Math.round(e.pm25)} µg/m³`:e.plume>.55?"Fumée modélisée":e.pm25!==null&&e.pm25>=8?`Fumée modélisée · ${n||"temps sec"}`:e.snowPackMm>=3&&e.ta>4?"Fonte de la neige fraîche":n||"Évolution météo"}function dr(i){const e=Math.floor(i)%24,t=Math.floor((i-Math.floor(i))*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function dt(i,e=1){return i.toFixed(e).replace(".",",")}const Dg={"2023-08-17_24":36.5,"2023-06-11_18":33,"2023-08-26_0902":132,"2021-08-12_19":59.5,"2024-07-22_29":80.5,"2018-08-21_28":83.5},dc={"2023-08-17_24":{dot:"amber",title:"Août 2023 · 17–24",sub:"198,6 mg m⁻² · NAS + Webcam"},"2023-06-11_18":{dot:"hot",title:"Juin 2023 · 11–18",sub:"PM2,5 375 + Blizzard · NAS"},"2023-08-26_0902":{dot:"amber",title:"Fin août 2023 · 26–2",sub:"85,4 mg m⁻² · NAS + Webcam"},"2021-08-12_19":{dot:"amber",title:"Août 2021 · 12–19",sub:"Record sec · ΔAOD 1,33"},"2024-07-22_29":{dot:"hot",title:"Juil. 2024 · Jasper",sub:"ERA5 réel + 144 webcams"},"2018-08-21_28":{dot:"",title:"Août 2018 · 21–28",sub:"AWS réelle + NAS (143,9 mg)"},"live-now":{dot:"live",title:"Météo · Athabasca",sub:"Open-Meteo temps réel"}};async function Lg(){try{let Xe=function(b){D.setAttribute("aria-expanded",String(b)),zt.classList.toggle("opened",b)},tn=function(b){V.setShowHorizon(b),Jt.checked=b,it.classList.toggle("active-cam",b),it.setAttribute("aria-pressed",b?"true":"false")},H=function(b,se="small"){if(!b)return"";const z=b.lastIndexOf("/");return z<0?"":`${Dr}/${b.slice(0,z)}/${se}/${b.slice(z+1)}`},O=function(b){return b?`https://www.skaping.com/columbiaicefield?archives=${btoa(String(b)).replace(/=+$/,"")}`:"https://www.skaping.com/columbiaicefield"},te=function(b){if(!b||k.has(b))return;k.size>48&&k.delete(k.keys().next().value);const se=new Image;se.src=b,k.set(b,se)},ae=function(b,se){if(!as)return;const z=Math.max(0,Math.min(b.hours.length-1,Math.round(se))),Ce=`${b.id}:${z}`;if(Ce===zn){b.hours[z].camTs&&!b.isLive&&b.hasWebcam&&(mn.textContent=bi(b.hours[z]));return}zn=Ce;const Ve=b.hours[z];if(x="",yn.removeAttribute("src"),b.isLive){mn.textContent="En direct",yn.classList.add("dimmed"),un.textContent="Aucune archive associée à cette prévision.",un.classList.remove("hidden"),Mi.href="https://www.skaping.com/columbiaicefield",x="";return}if(!b.hasWebcam){mn.textContent=Ve.dayLabel,yn.removeAttribute("src"),un.textContent="En 2018, voir Analyse → Terrain pour les photos de la moraine.",un.classList.remove("hidden"),Mi.href="https://www.skaping.com/columbiaicefield",x="";return}if(Ve.cam){const Ge=H(Ve.cam,"small");x=H(Ve.cam,"large"),I=O(Ve.camTs),mn.textContent=bi(Ve),Mi.href=I,yn.classList.remove("dimmed"),un.classList.add("hidden");const Ye=new Image;Ye.onload=()=>{zn===Ce&&(yn.src=Ge)},Ye.onerror=()=>{zn===Ce&&(un.textContent="Image indisponible",un.classList.remove("hidden"))},Ye.src=Ge;for(let mt=1;mt<=2;mt++){const wt=b.hours[z+mt];wt&&wt.cam&&te(H(wt.cam,"small"))}}else mn.textContent=Ve.dayLabel,un.textContent="Aucune image pour cette heure.",un.classList.remove("hidden")},fe=function(b){as=b,st.classList.toggle("hidden",!b),xi.classList.toggle("active-cam",b),xi.setAttribute("aria-pressed",b?"true":"false"),b&&(zn="",ae(B.episodes[ye],Re))},me=function(){x&&(Cr.src=x,Rr.textContent=`Webcam Columbia Icefield — ${mn.textContent} MDT`,Pr.href=I,kn.classList.remove("hidden"))},et=function(){if(!st.style.left&&!st.style.top)return;const b=st.getBoundingClientRect(),se=Math.max(8,window.innerWidth-b.width-8),z=Math.max(8,window.innerHeight-b.height-8);st.style.left=`${Math.max(8,Math.min(se,parseFloat(st.style.left)||b.left))}px`,st.style.top=`${Math.max(8,Math.min(z,parseFloat(st.style.top)||b.top))}px`},Nt=function(){ct&&ct.state!=="inactive"&&ct.stop(),Ht&&(clearInterval(Ht),Ht=null),Ze.classList.remove("recording"),Ae.textContent="Clip"},Hn=function(){if(ct&&ct.state==="recording"){Nt();return}if(!Bi.captureStream||typeof MediaRecorder>"u"){alert("L'enregistrement vidéo direct n'est pas pris en charge par ce navigateur.");return}const se=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(Ce=>MediaRecorder.isTypeSupported(Ce))||"",z=Bi.captureStream(30);tt=[],ct=new MediaRecorder(z,se?{mimeType:se,videoBitsPerSecond:6e6}:{videoBitsPerSecond:6e6}),ct.ondataavailable=Ce=>{Ce.data&&Ce.data.size>0&&tt.push(Ce.data)},ct.onstop=()=>{const Ce=se.includes("mp4")?"mp4":"webm",Ve=new Blob(tt,{type:se||"video/webm"}),Ge=URL.createObjectURL(Ve),Ye=document.createElement("a"),mt=B.episodes[ye],wt=ki(mt,Re);Ye.download=`athabasca_3d_${wt.date}_${dr(wt.hour).replace(":","h")}.${Ce}`,Ye.href=Ge,Ye.click(),setTimeout(()=>URL.revokeObjectURL(Ge),5e3)},ct.start(),q||hn(!0),gn=0,Ze.classList.add("recording"),Ae.textContent="0s",Ht=setInterval(()=>{gn++,Ae.textContent=`${gn}s`,gn>=50&&Nt()},1e3)},rt=function(b){b?Cn(!1):(xe!==null&&(nt("storyData").hidden=!0,V.setSplit(null),document.body.classList.remove("story-end"),V.flyTo(V.view,!0)),Le=null,xe=null,V.controls.enabled=V.view!=="top"),T=b,document.body.classList.toggle("present-mode",b),Ke.classList.toggle("hidden",!b),b&&(le.classList.add("hidden"),Nr.classList.add("hidden"))},Lr=function(){const b=B.episodes[ye];K.max=String(b.hours.length-1);const se=dc[ye]||{dot:"amber",title:b.label,sub:b.tag||""};Be.className=`ep-dot ${se.dot}`,_t.textContent=se.title,Lt.textContent=Xi(b),pe.closest("div").querySelector(".kpi-label").textContent=b.isLive?"Couverture":bn(b)?"Indice de fumée":"PM₂,₅ · ΔAOD",b.isLive&&["depRate","pm25"].includes(Me)&&(Me="precip");for(const Je of document.querySelectorAll(".ctab"))Je.disabled=b.isLive&&["depRate","pm25"].includes(Je.dataset.metric),Je.classList.toggle("active",Je.dataset.metric===Me),Je.dataset.metric==="pm25"&&(Je.textContent=bn(b)?"Indice":"PM₂,₅");document.querySelector('[data-mode="1"]').disabled=!!b.isLive,b.isLive&&V.state.mode===1&&cs(0),Y.innerHTML="";const z=b.dayLabels||[];z.length>1?(Y.style.display="grid",Y.style.gridTemplateColumns=`repeat(${z.length}, 1fr)`,Is=z.map((Je,Qe)=>{const Yt=document.createElement("button");return Yt.className="day-pill",Yt.textContent=Je,Yt.addEventListener("click",()=>{hn(!1),Re=Math.min(b.hours.length-1,Qe*24+12),Et()}),Y.appendChild(Yt),Yt})):(Y.style.display="none",Is=[]);const Ce=bn(b)&&Me==="pm25",Ve=b.hours.map(Je=>Ce?Je.plume*100:Je[Me]),Ge=Math.min(0,...Ve),Ye=Math.max(0,...Ve),mt=Ye-Ge||1,wt=Ce?"indice /100":{pm25:"µg/m³",ta:"°C",precip:"mm/h",sw:"W/m²",depRate:"mg/m²/h"}[Me];nt("scale").textContent="Pas horaire · "+dt(Ge,1)+" à "+dt(Ye,2)+" "+wt,Q.replaceChildren(),Q.style.setProperty("--zero",-Ge/mt*100+"%"),Us=Ve.map(Je=>{const Qe=document.createElement("div");return Qe.className="hist-bar "+Me,Qe.style.height=Math.abs(Je)/mt*100+"%",Qe.style.bottom=(Math.min(Je,0)-Ge)/mt*100+"%",Q.append(Qe),Qe}),ue.textContent=Xi(b)+" · "+(bn(b)?"Série illustrative pour le feu.":b.isLive?"Open-Meteo · prévision horaire.":"RAQDPS · différence entre simulations avec et sans feux.")},Ur=function(){const b=V.state.mode,se=B.episodes[ye];nt("legendCard").classList.toggle("analytical",b!==0),b===0?hr.replaceChildren():b===1?hr.innerHTML='<div class="legend-title">Cumul EC + OM · mg/m²'+(bn(se)?" · fictif":"")+'</div><div class="legend-bar" style="background:linear-gradient(90deg,#1d293f,#4b3c79 25%,#b85230 55%,#f2a22b 82%,#fde78b)"></div><div class="legend-scale"><span>0</span><span>100</span><span>≥ 200</span></div>Valeur unique sur le masque neige/glace':b===2?hr.innerHTML=`
          <div class="legend-title">Surface glaciaire (NDSI + albédo)</div>
          <div class="legend-grid">
            <span class="legend-chip"><i style="background:#d6e3f2"></i>Neige / névé</span>
            <span class="legend-chip"><i style="background:#4f9ad8"></i>Glace vive</span>
            <span class="legend-chip"><i style="background:#1fadad"></i>Lac Sunwapta</span>
            <span class="legend-chip"><i style="background:#665c50"></i>Roche / moraine</span>
          </div>
        `:hr.innerHTML=`
          <div class="legend-title">Maquette géomorphologique</div>
          <div>Relief HD Copernicus GLO-30 (448×448, 1 867 – 3 494 m) + Rocheuses 35 km.</div>
        `},No=function(b){Vt.value=String(Math.round(b.plume*100)),Ro.textContent=`${Math.round(b.plume*100)} %`,Gt.value=String(Math.round(b.sw)),Po.textContent=`${Math.round(b.sw)} W m⁻²`,At.value=String(Math.round(b.cloud*100)),Do.textContent=`${Math.round(b.cloud*100)} %`,Ut.value=b.precip.toFixed(1),Lo.textContent=`${dt(b.precip,1)} mm/h`,ei.value=Math.max(-6,Math.min(18,b.ta)).toFixed(1),Uo.textContent=`${dt(b.ta,1)} °C`,vn.value=Math.max(.5,Math.min(16,b.u)).toFixed(1),Io.textContent=`${dt(b.u,1)} m/s`},Fo=function(b,se,z){const Ce=ti.value==="photo",Ve=!V.state.showSmoke,Ye=bn(b)?"Illustration":"RAQDPS",mt=Ce&&z.weight>0&&z.original>.07,wt=Ve?"Masquée":_?"Manuelle":b.isLive?"Sans données":mt?"Avec webcam":Ce?"Auto · "+Ye:Ye;Vn.disabled=Ve||_||!!b.isLive,Vn.textContent="Fumée · "+wt+(Vn.disabled?"":" ⇄"),Vn.setAttribute("aria-pressed",String(Ce)),ti.disabled=Vn.disabled,Si.disabled=Ve||!!b.isLive&&!_;const Je=b.hours[Math.round(se.t)],Qe=Ve?"Fumée masquée":_?"Densité manuelle":b.isLive?"Fumée indisponible":Ce?z.current?z.weight===0?Ye+" · photo non concluante":mt?Ye+" · voile atténué par la webcam":Ye+" · voile déjà faible":Ye+" · sans photo exploitable":Ye+" · aucune correction photo",Yt=z.current&&!b.isLive?bi(Je)+" · pixels bleus dans la bande de ciel "+z.current[0]+" % · contraste "+dt(z.current[1]/100,2):"";nt("airStatus").textContent=Qe,nt("airMetrics").textContent=Yt,nt("airProfile").textContent=Si.disabled?"":(z.low<0?"Répartition uniforme sur 3 km":"Part simulée en vallée · "+Math.round(z.low*100)+" %")+" · τ visuel "+dt(z.tau,2),Vn.title=Qe+" · "+(Ce?"Passer au modèle seul":"Activer la correction webcam"),Vn.dataset.source=mt&&!Ve?"photo":wt},Et=function(){ie=!0;const b=B.episodes[ye],se=ki(b,Re),z={...se};if(_){if(z.plume=F.smoke,z.sw=F.sw,z.cloud=F.cloud,z.clLow=F.cloud,z.clMid=F.cloud*.9,z.clHigh=F.cloud*.65,z.precip=F.precip,z.ta=F.ta,z.u=F.wind,z.rh=z.precip>.2?Math.max(90,se.rh):se.rh,z.rainSnowM=Jc(z.ta,z.rh,B.awsElevM||2180,B.lapseCPerKm||6.5),z.precip>.15&&(z.cloud=Math.max(z.cloud,.72),z.clLow=Math.max(z.clLow,.72),z.clMid=Math.max(z.clMid,.78)),z.lw=275+z.cloud*55,z.wetFrac=z.precip>.2?.78:0,z.precip>.1){const Qe=Math.max(0,Math.min(1,(3456-z.rainSnowM)/1491));z.snowPackMm=Math.max(se.snowPackMm,z.precip*5.5*Qe),z.snowLineM=Math.max(1840,Math.min(z.snowLineM,z.rainSnowM-50))}}else No(z);const Ce=Ts(z.date,z.hour,b.offset),Ve=1090*Math.max(0,Ce.y)**1.15,Ge=Ce.el>0,Ye=Ge?Zt(z.sw/Math.max(Ve,1)):0,mt=Ge?Math.max(0,Math.min(99,Math.round((1-Ye)*100))):100,wt=au(z,ou[ye],ti.value,Si.value,_);if(V.profile=wt.low,V.opticalDepth=wt.tau,Fo(b,z,wt),V.setMeteorology({t:z.t,date:z.date,offset:b.offset??-6,humidity:z.rh,drift:Km(b,z.t),stocks:Jm(b,z.t),snowState:_?null:Qm(b,z.t),hour:z.hour,depCumFrac:z.depCumFrac,plumeDensity:wt.sky,cloudCover:z.cloud,cloudLow:z.clLow,cloudMid:z.clMid,cloudHigh:z.clHigh,sunTrans:Ye,precipMmH:z.precip,rainSnowM:z.rainSnowM,snowLineM:z.snowLineM,snowPackMm:z.snowPackMm,windSpeed:z.u,windBearingDeg:z.wdir,swIn:z.sw,lwIn:z.lw,wetFrac:z.wetFrac,totalDepMgM2:b.totalDepMgM2??0}),K.value=z.t.toFixed(2),Te.textContent=z.dayLabel,de.textContent=dr(z.hour),ve.textContent=Pg(ye,z,_),ne.textContent=z.dayLabel+" "+z.date.slice(0,4)+" · "+dr(z.hour)+" "+(b.offset===-7?"MST":"MDT"),_e.textContent=xe!==null?tg(xe):Xi(b)+" · "+dt(z.ta,1)+" °C",ot.hidden||Ns(),K.setAttribute("aria-valuetext",ne.textContent),!Ge)Fe.textContent=`Nuit · LW ${Math.round(z.lw)}`,be.style.backgroundColor="#475569",be.style.boxShadow="none",be.style.opacity="0.65";else{const Qe=mt<=10?"Clair":`−${mt} %`;Fe.textContent=`${Math.round(z.sw)} W/m² · ${Qe}`,wt.sky>.28&&z.cloud<.65?(be.style.backgroundColor="#f97316",be.style.boxShadow=`0 0 ${Math.round(4+6*Ye)}px rgba(249,115,22,0.85)`):mt>=45?(be.style.backgroundColor="#94a3b8",be.style.boxShadow="0 0 4px rgba(148,163,184,0.45)"):(be.style.backgroundColor="#fde047",be.style.boxShadow=`0 0 ${Math.round(5+7*Ye)}px rgba(253,224,71,0.9)`),be.style.opacity=String(Math.max(.35,.35+.65*Ye))}if(_)pe.textContent=`Manuel · ${Math.round(z.plume*100)} %`;else if(b.isLive)pe.textContent=`Nuages ${Math.round(z.cloud*100)} %`;else if(z.pm25===null)pe.textContent=`Illust. · ${Math.round(z.plume*100)} %`;else if(z.pm25<1.5&&(z.daod??0)<.02)pe.textContent=`Signal faible · ${dt(z.pm25,1)}`;else{const Qe=z.daod&&z.daod>=.03?` · ${dt(z.daod,2)}`:"";pe.textContent=`${dt(z.pm25,z.pm25>=10?0:1)} µg/m³${Qe}`}je.textContent=`${dt(z.ta,1)} °C · ${Math.round(z.rainSnowM)} m`,z.precip<.05?Oe.textContent="Sec · 0,0 mm/h":z.rainSnowM<=2120?Oe.textContent=`Neige · ${dt(z.precip,1)} mm/h`:z.rainSnowM>=3460?Oe.textContent=`Pluie · ${dt(z.precip,1)} mm/h`:Oe.textContent=`Mixte · ${dt(z.precip,1)} mm/h`,ht.textContent=dt(z.snowPackMm,1)+" mm éq.",L.textContent=b.isLive?"Indisponible":dt(z.depCum,2)+" mg/m²"+(bn(b)?" · fictif":_?" · archive":"");const Je=Math.floor(z.t/Qc);for(let Qe=0;Qe<Us.length;Qe++)Us[Qe].classList.toggle("past",Qe<Je),Us[Qe].classList.toggle("current",Qe===Je);for(let Qe=0;Qe<Is.length;Qe++)Is[Qe].classList.toggle("active",Qe===z.dayIdx);ae(b,Re)},hn=function(b){q=b,tu.style.display=q?"none":"block",nu.style.display=q?"block":"none"},yi=function(b,se=null){Cn(!1),ze++,ye=b,re=ge.select(b),_=!1,os.classList.add("hidden"),le.classList.add("hidden"),he.setAttribute("aria-expanded","false"),document.querySelectorAll(".ep-item").forEach(z=>{const Ce=z.dataset.episode===ye;z.classList.toggle("active",Ce),z.setAttribute("aria-selected",Ce?"true":"false")}),Re=se??Dg[ye]??12,zn="",Lr(),Ur(),Et(),hn(!1)},ni=function(){if(!_){const b=ki(B.episodes[ye],Re);F.smoke=b.plume,F.sw=b.sw,F.cloud=b.cloud,F.precip=b.precip,F.ta=b.ta,F.wind=b.u,_=!0,os.classList.remove("hidden")}},bi=function(b){if(!b.camTs)return"Heure inconnue";const se=new Date(b.camTs*1e3),z=B.episodes[ye],Ce=Re-Math.round(Re),Ve=Date.parse(b.date)+36e5*(b.h+Ce-(z.offset??-6)),Ge=Math.round((+se-Ve)/6e4);return b.dayLabel+" · "+se.toLocaleTimeString("fr-CA",{hour:"2-digit",minute:"2-digit",timeZone:"America/Edmonton"})+" ("+(Ge>0?"+":"")+Ge+" min)"},Ns=function(){const b=lt.value,se=+nt("portion").value/100;ot.style.setProperty("--split",se*100+"%");const z=B.episodes[ye],Ce=z.hours[Math.round(Re)];V.setSplit(b==="photo"?null:b,se);const Ve=nt("splitNote");if(b!=="photo"){Ie.hidden=!0,Ie.removeAttribute("src");const Ye=ki(z,Re),mt=b==="deposit"?Ye.depCum===0:b==="smoke"?!V.state.showSmoke||(_?F.smoke:Ye.plume)===0:!_&&Ye.snowPackMm===0&&Ye.precip===0;Ve.textContent=mt?"Effet absent à cette heure · déplacer le curseur temporel":"Gauche · effet retiré  /  Droite · réglages actuels · "+Xi(z);return}const Ge=Ce.cam?H(Ce.cam,"large"):"";Ge?Ie.getAttribute("src")!==Ge?(Ie.hidden=!0,Ve.textContent="Chargement de la photo…",Ie.onload=()=>{Ie.getAttribute("src")===Ge&&(Ie.hidden=!1,Ve.textContent=bi(Ce)+" · horizon ajusté, premier plan approximatif")},Ie.onerror=()=>{Ie.hidden=!0,Ve.textContent="Photo indisponible"},Ie.src=Ge):Ie.hidden||(Ve.textContent=bi(Ce)+" · horizon ajusté, premier plan approximatif"):(Ie.hidden=!0,Ie.removeAttribute("src"),Ve.textContent="Photo indisponible à cette heure")},Cn=function(b){if(ot.hidden=!b,document.body.classList.toggle("comparing",b),Bo.setAttribute("aria-pressed",String(b)),!b){V.setSplit(null),Ie.hidden=!0,Ie.removeAttribute("src");return}hn(!1),cs(0),fe(!1);const se=B.episodes[ye];lt.options[0].disabled=!!se.isLive,lt.options[2].disabled=!!se.isLive&&!_,lt.options[3].disabled=!se.hasWebcam,lt.selectedOptions[0].disabled&&(lt.value="snow"),lt.onchange()},Fs=function(b){xe=Zt(b,0,50),Re=eg(xe);const se=B.episodes[ye],z=ki(se,Re),Ce=nt("storyData");Ce.hidden=!1;const Ve=xe>=46;if(document.body.classList.toggle("story-end",Ve),V.setSplit(Ve?"snow":null,.5),xe<=5)Ce.textContent="ATHABASCA   /   SIMULATION   /   17–19 AOÛT 2023";else if(xe<23){if(!Ce.querySelector("svg")){Ce.innerHTML="<b>Du panache aux précipitations</b>";for(const[Yt,iu]of[["pm25","PM₂,₅ · µg/m³"],["depRate","Dépôt · mg/m²/h"],["precip","Pluie et neige · mm/h"]]){const $o=se.hours.slice(23,32).map(Hr=>Hr[Yt]),su=Math.max(...$o),ru=$o.map((Hr,jo)=>(jo?"L":"M")+jo*15+" "+(24-21*Hr/su)).join(" ");Ce.insertAdjacentHTML("beforeend",`<div>${iu}<strong id="story-${Yt}"></strong></div><svg viewBox="0 0 121 26" preserveAspectRatio="none"><path d="${ru}" fill="none" stroke="#85d5f8" stroke-width="1.3"/><path stroke="#ffcc79"/></svg>`)}}for(const Yt of["pm25","depRate","precip"])nt("story-"+Yt).textContent=dt(z[Yt],2);Ce.querySelectorAll("path:last-child").forEach(Yt=>Yt.setAttribute("d","M"+(z.t-23)*15+" 0v26"))}else xe<36?Ce.textContent="PM₂,₅  "+dt(z.pm25,1)+" µg/m³   ·   Nuages bas  "+Math.round(z.clLow*100)+" %":xe<41?Ce.textContent="Transition vers le 19 août · neige récente":Ce.textContent=(Ve?"Sans neige récente  |  Scène complète    ·    ":"")+"Neige  "+dt(z.snowPackMm,1)+" mm éq.   ·   Cumul  "+dt(z.depCum,2)+" mg/m²";const Ge=b<10?"flyover":b<23?"onglacier":b<36?"webcam":"flyover";V.view!==Ge&&V.flyTo(Ge,!0);const Ye=V.presets[Ge],mt=b<10?0:b<23?10:b<36?23:36;V.camera.position.copy(Ye.pos);const wt=b<10?10:b<23||b<36?13:14,Je=Zt((b-mt)/wt),Qe=Je*Je*(3-2*Je);Ge==="flyover"&&(V.camera.position.lerp(Ye.target,.1*Qe),V.camera.position.x+=.16*(Qe-.5)),V.camera.fov=Ye.fov-(Ge==="webcam"?0:2.7*Qe),V.camera.updateProjectionMatrix(),V.controls.target.copy(Ye.target),V.controls.enabled=!1,Et()},Ir=function(){nt("btnReset").click();for(const b of["Clouds","Smoke","Precip","Shadows","SunArc","Isotherm","Contours"]){const se=nt("chk"+b);se.checked=["Clouds","Smoke","Precip","Shadows"].includes(b),se.dispatchEvent(new Event("change"))}Si.value="auto",yi("2023-08-17_24",23),rt(!0),Le=In?null:performance.now(),Fs(0)},cs=function(b){b!==0&&Cn(!1),zo.forEach(se=>se.classList.toggle("active",Number(se.dataset.mode)===b)),V.setMode(b),Ur()},zr=function(b){requestAnimationFrame(zr);const se=document.hidden?0:Math.max(0,(b-Br)/1e3),z=Math.min(se,.1);if(Br=b,document.hidden||V.renderer.getContext().isContextLost()||!q&&!V._camAnim&&!V.state.spin&&Le===null&&!kr&&!ie&&(ct==null?void 0:ct.state)!=="recording")return;if(kr=!1,ie=!1,Le!==null)Fs(Math.min(50,(b-Le)/1e3)),xe>=50&&(Le=null);else if(q){const Ge=B.episodes[ye];Re+=se*1.5*qe[we],Re>Ge.hours.length-1&&(Re=0),Et()}V.update(z);const Ce=V.getNorthAngleDeg();bg.style.transform=`rotate(${Ce.toFixed(1)}deg)`;const Ve=Ce*Math.PI/180;if(hc.style.left=`${(18+12*Math.sin(Ve)-4).toFixed(1)}px`,hc.style.top=`${(18-12*Math.cos(Ve)-6).toFixed(1)}px`,ut&&!T&&ot.hidden){const Ge=[];for(let Ye=0;Ye<Ee.length;Ye++){const{el:mt,lm:wt}=Ee[Ye],Je=V.projectLandmark(wt);!Je||Je.y<155||Je.y>innerHeight-200||Je.x<80||Je.x>innerWidth-80||Ge.length>=3||Ge.some(Qe=>Math.abs(Qe.x-Je.x)<160&&Math.abs(Qe.y-Je.y)<88)?mt.style.opacity="0":(Ge.push(Je),mt.style.opacity="1",mt.style.left=`${Je.x.toFixed(1)}px`,mt.style.top=`${Je.y.toFixed(1)}px`,mt.style.zIndex=String(Math.floor((1-Je.depth)*1e3)))}}};var i=Xe,e=tn,t=H,n=O,s=te,r=ae,a=fe,o=me,l=et,c=Nt,u=Hn,d=rt,f=Lr,m=Ur,g=No,v=Fo,p=Et,h=hn,w=yi,E=ni,S=bi,C=Ns,A=Cn,R=Fs,N=Ir,y=cs,M=zr;const[P,X]=await Promise.all([Eg(),Bm()]),{meta:B,demU16:Z,ringU16:j,rgbTex:$,maskTex:ee,aoTex:W,ringAoTex:oe}=P;ys.textContent="Initialisation de la scène 3D HD…";const V=new yg(Bi,B,Z,$,ee,W,j,oe,X),Ee=B.landmarks.map(b=>{const se=document.createElement("div");return se.className="pin-label hud-el",se.innerHTML=`
        <div class="pin-card">
          <span class="pin-name">${b.name}</span>
          <span class="pin-elev">${b.elevM.toLocaleString("fr-CA")} m</span>
        </div>
        <div class="pin-stem"></div>
        <div class="pin-dot ${b.kind}"></div>
      `,uc.appendChild(se),{el:se,lm:b}});let ye="2021-08-12_19",Re=14,q=!1,ie=!0;const ge=Vm(V,$,ee,b=>{nt("surfaceDate").textContent="Sentinel-2 · "+Hm(b.date)+(b.legacy?" · repli":""),nt("surfaceDate").dataset.date=b.date,nt("reliefSource").textContent=X?"Relief local · profils 2019 et GLO-30":"Relief · GLO-30",ie=!0});let re=Promise.resolve();In&&await ge.prepare("2023-08-17_24");let xe=null,Le=null,ze=0;const ot=nt("splitView"),Ie=nt("splitPhoto"),lt=nt("effect"),D=nt("tools"),zt=document.querySelector(".hud-top-right");D.onclick=()=>Xe(!zt.classList.contains("opened")),zt.addEventListener("click",b=>{b.target.closest("button")&&Xe(!1)}),nt("quality").onchange=()=>V.setQuality(nt("quality").value);const qe=[.5,1,2,4];let we=0,ut=!0,Me="precip",T=!1,_=!1;const F={smoke:.35,sw:350,cloud:.4,precip:0,ta:3.5,wind:5},K=document.getElementById("timeSlider"),Q=document.getElementById("histBars"),Y=document.getElementById("dayPills"),Te=document.getElementById("clockDate"),de=document.getElementById("clockTime"),ve=document.getElementById("clockPhase"),Ke=document.getElementById("presentBar"),ne=document.getElementById("presentClock"),_e=document.getElementById("presentMeta"),be=document.getElementById("sunDot"),Fe=document.getElementById("kpiSwLw"),pe=document.getElementById("kpiSmoke"),je=document.getElementById("kpiTempIso"),Oe=document.getElementById("kpiPrecip"),ht=document.getElementById("kpiSnowPack"),L=document.getElementById("kpiDep"),ue=document.getElementById("modalProvenance"),G=document.getElementById("liveTag"),J=document.getElementById("epDropdown"),he=document.getElementById("epTrigger"),le=document.getElementById("epMenu"),Be=document.getElementById("epTriggerDot"),_t=document.getElementById("epTriggerTitle"),Lt=document.getElementById("epTriggerSub");he.addEventListener("click",b=>{b.stopPropagation();const se=le.classList.toggle("hidden");he.setAttribute("aria-expanded",se?"false":"true")}),window.addEventListener("click",b=>{J.contains(b.target)||(le.classList.add("hidden"),he.setAttribute("aria-expanded","false"))});const it=document.getElementById("btnHorizonToggle"),Jt=document.getElementById("chkHorizon");it.addEventListener("click",()=>tn(!V.state.showHorizon)),Jt.addEventListener("change",b=>tn(b.target.checked));const st=document.getElementById("webcamCard"),xi=document.getElementById("btnWebcamToggle"),An=document.getElementById("btnWebcamClose"),rs=document.getElementById("btnWebcamZoom"),Ds=document.getElementById("btnMatchCam"),Ls=document.getElementById("webcamMedia"),yn=document.getElementById("webcamImg"),un=document.getElementById("webcamOverlay"),mn=document.getElementById("webcamStamp"),Mi=document.getElementById("webcamLink"),kn=document.getElementById("webcamModal"),Cr=document.getElementById("webcamModalImg"),Rr=document.getElementById("webcamModalTitle"),Pr=document.getElementById("webcamModalLink"),Dr=B.skapingBase||"https://skaping.s3.gra.io.cloud.ovh.net/pursuit/columbia_icefield";let as=!0,zn="",x="",I="https://www.skaping.com/columbiaicefield";const k=new Map;xi.addEventListener("click",()=>fe(!as)),An.addEventListener("click",()=>fe(!1)),Ds.addEventListener("click",()=>{document.querySelectorAll(".preset-group .pill-btn").forEach(b=>b.classList.toggle("active",b.dataset.preset==="webcam")),V.flyTo("webcam")}),rs.addEventListener("click",me),Ls.addEventListener("click",me),document.getElementById("btnCloseWebcamModal").addEventListener("click",()=>kn.classList.add("hidden")),kn.addEventListener("click",b=>{b.target===kn&&kn.classList.add("hidden")});const Pe=document.getElementById("webcamDragHandle"),Ue=document.getElementById("webcamResizeHandle");let Se=null,ke=null;Pe.addEventListener("pointerdown",b=>{if(b.target.closest("button, a"))return;b.preventDefault(),b.stopPropagation();const se=st.getBoundingClientRect();st.style.left=`${se.left}px`,st.style.top=`${se.top}px`,st.style.right="auto",st.style.bottom="auto",st.classList.add("dragging"),Se={id:b.pointerId,dx:b.clientX-se.left,dy:b.clientY-se.top},Pe.setPointerCapture(b.pointerId)}),Pe.addEventListener("pointermove",b=>{if(!Se||b.pointerId!==Se.id)return;const se=st.getBoundingClientRect();st.style.left=`${Math.max(8,Math.min(window.innerWidth-se.width-8,b.clientX-Se.dx))}px`,st.style.top=`${Math.max(8,Math.min(window.innerHeight-se.height-8,b.clientY-Se.dy))}px`});const Mt=b=>{if(!(!Se||b.pointerId!==Se.id)){Se=null,st.classList.remove("dragging");try{Pe.releasePointerCapture(b.pointerId)}catch{}}};Pe.addEventListener("pointerup",Mt),Pe.addEventListener("pointercancel",Mt),Pe.addEventListener("dblclick",b=>{b.target.closest("button, a")||(st.style.left="",st.style.top="",st.style.right="",st.style.bottom="",st.style.width="")}),Ue.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation();const se=st.getBoundingClientRect();st.style.left=`${se.left}px`,st.style.top=`${se.top}px`,st.style.right="auto",st.style.bottom="auto",ke={id:b.pointerId,startX:b.clientX,startW:se.width},Ue.setPointerCapture(b.pointerId)}),Ue.addEventListener("pointermove",b=>{if(!ke||b.pointerId!==ke.id)return;const se=Math.min(720,window.innerWidth-(parseFloat(st.style.left)||16)-12);st.style.width=`${Math.round(Math.max(240,Math.min(se,ke.startW+(b.clientX-ke.startX))))}px`,et()});const vt=b=>{if(!(!ke||b.pointerId!==ke.id)){ke=null;try{Ue.releasePointerCapture(b.pointerId)}catch{}}};Ue.addEventListener("pointerup",vt),Ue.addEventListener("pointercancel",vt),window.addEventListener("resize",et);const Ze=document.getElementById("btnRecTop"),Ae=document.getElementById("recLabel");let ct=null,tt=[],Ht=null,gn=0;Ze.addEventListener("click",Hn),document.getElementById("btnPresent").addEventListener("click",()=>rt(!T)),document.getElementById("btnExitPresent").addEventListener("click",()=>rt(!1));const Vt=document.getElementById("slLabSmoke"),Gt=document.getElementById("slLabSw"),At=document.getElementById("slLabCloud"),Ut=document.getElementById("slLabPrecip"),ei=document.getElementById("slLabTemp"),vn=document.getElementById("slLabWind"),Ro=document.getElementById("valLabSmoke"),Po=document.getElementById("valLabSw"),Do=document.getElementById("valLabCloud"),Lo=document.getElementById("valLabPrecip"),Uo=document.getElementById("valLabTemp"),Io=document.getElementById("valLabWind"),os=document.getElementById("btnSyncAws");let Us=[],Is=[],Qc=1;const ti=nt("airMode"),Vn=nt("airSwitch"),Si=nt("profile");new URLSearchParams(location.search).get("air")==="model"&&(ti.value="model"),Vn.onclick=()=>{ti.value=ti.value==="photo"?"model":"photo",Et()},ti.onchange=Si.onchange=()=>Et();const eu=document.getElementById("btnPlay"),tu=document.getElementById("iconPlay"),nu=document.getElementById("iconPause");eu.addEventListener("click",()=>hn(!q)),hn(!1);const Oo=document.getElementById("btnSpeed");Oo.addEventListener("click",()=>{we=(we+1)%qe.length,Oo.textContent=`${String(qe[we]).replace(".",",")}×`}),K.oninput=()=>{hn(!1),Re=+K.value,Et()},document.querySelectorAll(".ctab").forEach(b=>{b.addEventListener("click",()=>{Me=b.dataset.metric,document.querySelectorAll(".ctab").forEach(se=>se.classList.toggle("active",se===b)),Lr(),Et()})}),document.querySelectorAll(".ep-item").forEach(b=>{b.addEventListener("click",async()=>{const se=b.dataset.episode,z=++ze;if(se==="live-now"){G.textContent="Chargement…";try{const{nowIdx:Ce,episode:Ve}=await Rg();if(z!==ze)return;B.episodes["live-now"]=Ve;const Ge=Ve.hours[Ce];G.textContent=`${dt(Ge.ta,0)} °C · ${Math.round(Ge.cloud*100)} %`,dc["live-now"].sub=`${dt(Ge.ta,0)} °C · nuages ${Math.round(Ge.cloud*100)} %`,yi("live-now",Ce)}catch(Ce){console.error("Live weather fetch failed:",Ce),G.textContent="Indisponible"}return}B.episodes[se]&&yi(se)})}),Vt.addEventListener("input",()=>{ni(),F.smoke=parseFloat(Vt.value)/100,Ro.textContent=`${Math.round(F.smoke*100)} %`,Et()}),Gt.addEventListener("input",()=>{ni(),F.sw=parseFloat(Gt.value),Po.textContent=`${Math.round(F.sw)} W m⁻²`,Et()}),At.addEventListener("input",()=>{ni(),F.cloud=parseFloat(At.value)/100,Do.textContent=`${Math.round(F.cloud*100)} %`,Et()}),Ut.addEventListener("input",()=>{ni(),F.precip=parseFloat(Ut.value),Lo.textContent=`${dt(F.precip,1)} mm/h`,Et()}),ei.addEventListener("input",()=>{ni(),F.ta=parseFloat(ei.value),Uo.textContent=`${dt(F.ta,1)} °C`,Et()}),vn.addEventListener("input",()=>{ni(),F.wind=parseFloat(vn.value),Io.textContent=`${dt(F.wind,1)} m/s`,Et()}),os.addEventListener("click",()=>{_=!1,os.classList.add("hidden"),Et()});const Bo=nt("btnCompare");lt.onchange=()=>{lt.value==="photo"?(hn(!1),V.flyTo("webcam",!0),Et()):Ns()},nt("portion").oninput=Ns,Bo.onclick=()=>Cn(ot.hidden),nt("endCompare").onclick=()=>Cn(!1),nt("btnAnalysis").onclick=()=>{hn(!1),rg(nt("analysis"),B.episodes[ye],Re,b=>{Re=b,Et()},b=>yi("2018-08-21_28",b))},nt("story").onclick=Ir,window.addEventListener("keydown",b=>{if(!(b.metaKey||b.ctrlKey||b.altKey||b.repeat||nt("analysis").open)){if(b.key==="Escape"){T?rt(!1):ot.hidden?(Xe(!1),Nr.classList.add("hidden"),nt("infoModal").classList.add("hidden")):Cn(!1);return}if(!["INPUT","SELECT"].includes(b.target.tagName)){if(b.code==="KeyH"){rt(!T);return}xe===null&&(b.code==="Space"&&b.target.tagName!=="BUTTON"&&(b.preventDefault(),hn(!q)),b.code==="KeyB"&&!T&&Cn(ot.hidden))}}});const ls=document.querySelectorAll(".preset-group .pill-btn");ls.forEach(b=>{b.addEventListener("click",()=>{ls.forEach(se=>se.classList.remove("active")),b.classList.add("active"),V.flyTo(b.dataset.preset)})}),document.getElementById("compassWrap").addEventListener("click",()=>V.flyTo("block")),Bi.addEventListener("dblclick",()=>V.flyTo("block"));const ko=document.getElementById("btnSettings"),Nr=document.getElementById("settingsDrawer");ko.addEventListener("click",()=>{const b=Nr.classList.toggle("hidden");ko.setAttribute("aria-expanded",b?"false":"true")});const zo=document.querySelectorAll(".mode-btn");zo.forEach(b=>b.addEventListener("click",()=>cs(Number(b.dataset.mode))));const Fr=document.getElementById("slExag"),Ho=document.getElementById("valExag");Fr.addEventListener("input",()=>{const b=parseFloat(Fr.value);Ho.textContent=`${dt(b,2)}×`,V.setExaggeration(b)});const Or=document.getElementById("slBoost"),Vo=document.getElementById("valBoost");Or.addEventListener("input",()=>{const b=parseFloat(Or.value);Vo.textContent=`${dt(b,1)}×`,V.setBoost(b)}),document.getElementById("chkClouds").addEventListener("change",b=>V.setShowClouds(b.target.checked)),document.getElementById("chkSmoke").addEventListener("change",b=>{V.setShowSmoke(b.target.checked),Et()}),document.getElementById("chkPrecip").addEventListener("change",b=>V.setShowPrecip(b.target.checked)),document.getElementById("chkSunArc").addEventListener("change",b=>V.setShowSunArc(b.target.checked)),document.getElementById("chkIsotherm").addEventListener("change",b=>V.setShowIsotherm(b.target.checked)),document.getElementById("chkShadows").addEventListener("change",b=>V.setShadows(b.target.checked)),document.getElementById("chkContours").addEventListener("change",b=>V.setContours(b.target.checked)),document.getElementById("chkLabels").addEventListener("change",b=>{ut=b.target.checked,uc.style.display=ut?"block":"none"}),document.getElementById("chkSpin").addEventListener("change",b=>{V.state.spin=b.target.checked}),document.getElementById("btnReset").addEventListener("click",()=>{_=!1,os.classList.add("hidden"),Cn(!1),ls.forEach(b=>b.classList.toggle("active",b.dataset.preset==="flyover")),Fr.value=Or.value="1",Ho.textContent="1,00×",Vo.textContent="1,0×",V.setExaggeration(1),V.setBoost(1),V.flyTo("flyover",!0),V.state.spin=!1,document.getElementById("chkSpin").checked=!1,cs(0),Si.value="auto",Et()}),document.getElementById("btnSnap").addEventListener("click",()=>{const b=B.episodes[ye],se=ki(b,Re),z=document.createElement("a");z.download=`athabasca_3d_${se.date}_${dr(se.hour).replace(":","h")}.png`,z.href=V.capturePNG(),z.click()});const us=document.getElementById("infoModal");document.getElementById("btnInfo").addEventListener("click",()=>us.classList.remove("hidden")),document.getElementById("btnCloseInfo").addEventListener("click",()=>us.classList.add("hidden")),us.addEventListener("click",b=>{b.target===us&&us.classList.add("hidden")}),window.addEventListener("resize",()=>V.resize()),nt("quality").value=In||innerWidth<700?"economy":"balanced",nt("quality").onchange(),fe(!1);const hs=new URLSearchParams(location.search),Go=hs.get("episode"),Wo=!In&&Object.hasOwn(B.episodes,Go),Xo=Number(hs.get("t")),qo=hs.get("view"),Yo=!In&&[...ls].some(b=>b.dataset.preset===qo)?qo:"flyover";yi(Wo?Go:ye,!In&&hs.has("t")&&Number.isFinite(Xo)?Zt(Xo,0,191):Wo?null:Re),await re,ls.forEach(b=>b.classList.toggle("active",b.dataset.preset===Yo)),V.flyTo(Yo,!0),!In&&hs.get("cam")==="1"&&fe(!0),In&&(window.seekStory=b=>{xe===null&&Ir(),Fs(b),V.update(0)},window.drawFrame=()=>V.update(0),window.surfaceReady=()=>re,window.benchmarkFrame=b=>{const se=V.renderer.getContext(),z=performance.now();window.seekStory(b);const Ce=performance.now();return se.readPixels(0,0,1,1,se.RGBA,se.UNSIGNED_BYTE,new Uint8Array(4)),{t:b,submitMs:Ce-z,completeMs:performance.now()-z,geometry:V.renderer.info.memory.geometries,textures:V.renderer.info.memory.textures}}),ba.classList.add("done");let Br=performance.now(),kr=!0;const Os=()=>{kr=!0};V.controls.addEventListener("change",Os);for(const b of["click","change","input","resize","keydown","pointerup"])window.addEventListener(b,Os,!0);document.addEventListener("visibilitychange",()=>{Br=performance.now(),Os()}),Bi.addEventListener("webglcontextlost",b=>{b.preventDefault(),hn(!1),rt(!1),ys.textContent="Interruption graphique · reconnexion en cours",ba.classList.remove("done")}),Bi.addEventListener("webglcontextrestored",()=>{ba.classList.add("done"),V.resize(),Et(),Os()}),In?V.update(0):requestAnimationFrame(zr)}catch(P){console.error("Athabasca 3D v2 boot error:",P),ys.textContent="Erreur d'initialisation : "+((P==null?void 0:P.message)||String(P))}}Lg();
