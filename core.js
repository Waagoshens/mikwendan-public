(function(root){
'use strict';
const RULES = {start:0, correct:5, wrong:-2};
function shuffle(a, random=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function deck(organisms, mode, random=Math.random){return shuffle(organisms.flatMap(o=>[0,1].map(v=>({key:o.id+':'+v,id:o.id,photo:o.photos[mode===1?0:v]}))),random);}
function result(score,correct){return score+(correct?RULES.correct:RULES.wrong);}
function choices(organisms,id,random=Math.random){return shuffle([organisms.find(o=>o.id===id),...shuffle(organisms.filter(o=>o.id!==id),random).slice(0,3)],random);}
const api={RULES,shuffle,deck,result,choices};
if(typeof module!=='undefined') module.exports=api; else root.MikwendanCore=api;
})(typeof window!=='undefined'?window:globalThis);
