(() => {
"use strict";
const root=document.querySelector("[data-lab]");
if(!root)return;
const key="data-engineering-ai-ready-lab:progress:v1";
const levels=["essential","intermediate","advanced","specialized"];
const approaches=["build","simulate","study"];
const states=["Not started","Can explain","Can implement and troubleshoot","Can defend independently"];
let progress={};
try { const saved=JSON.parse(localStorage.getItem(key)||"{}"); if(saved && typeof saved==="object" && !Array.isArray(saved))progress=saved; } catch {}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const status=id=>Number.isInteger(progress[id])&&progress[id]>=0&&progress[id]<states.length?progress[id]:0;
function save(id,value){progress[id]=value;try{localStorage.setItem(key,JSON.stringify(progress));return true;}catch{return false;}}
function select(label,options){const wrap=el("label",label),s=el("select");for(const [v,t] of options){const o=el("option",t);o.value=v;s.append(o);}wrap.append(s);return [wrap,s];}
function link(text,url){const a=el("a",text);a.href=url;return a;}
function field(parent,name,value){parent.append(el("dt",name),el("dd",value));}
function card(c,mode,all){
 const d=el("details",undefined,"lab-card");d.id=c.id;
 d.append(el("summary",c.objective),el("p",c.id+" · "+c.track+" · "+c.level+" · "+c.approach,"lab-meta"));
 const dl=el("dl");field(dl,"Failure scenario",c.failure);
 const dt=el("dt","Prerequisites"),dd=el("dd");
 if(!c.dependencies.length)dd.textContent="None";
 else c.dependencies.forEach((id,i)=>{if(i)dd.append(document.createTextNode(" · "));dd.append(link(id,"knowledge-map.html#"+encodeURIComponent(id)));});
 dl.append(dt,dd);
 for(const [k,v] of Object.entries(c.assessment))field(dl,k[0].toUpperCase()+k.slice(1),v);
 d.append(dl);
 if(mode==="progress"||mode==="explorer"){
 const [label,s]=select("Your mastery",states.map((v,i)=>[String(i),v]));s.value=String(status(c.id));
 const msg=el("span","","lab-meta");s.addEventListener("change",()=>{msg.textContent=save(c.id,Number(s.value))?"Saved on this browser.":"Updated for this page only; browser storage unavailable.";document.dispatchEvent(new Event("lab-progress"));});d.append(label,msg);
 }
 return d;
}
async function init(){
 const response=await fetch("docs/knowledge_map.yml");if(!response.ok)throw Error("Curriculum file unavailable");
 const map=await response.json();const all=map.tracks.flatMap(t=>t.competencies.map(c=>({...c,track:t.id})));
 const mode=root.dataset.lab;root.replaceChildren();
 if(mode==="overview"){
 const grid=el("div",undefined,"track-grid");
 for(const t of map.tracks){const box=el("div",undefined,"lab-card");box.append(el("h3",t.title),el("p",t.competencies.length+" competencies"),link("Explore track","knowledge-map.html?track="+encodeURIComponent(t.id)));grid.append(box);}root.append(grid);return;
 }
 const controls=el("div",undefined,"lab-controls");
 const [tl,ts]=select("Track",[["","All tracks"],...map.tracks.map(t=>[t.id,t.title])]);
 const [ll,ls]=select("Level",[["","All levels"],...levels.map(v=>[v,v])]);
 const [al,as]=select("Approach",[["","All approaches"],...approaches.map(v=>[v,v])]);
 const ql=el("label","Search competencies"),q=el("input");q.type="search";q.placeholder="e.g. CDC, metrics";ql.append(q);
 controls.append(tl,ll,al,ql);
 const overview=el("div"),count=el("p",undefined,"lab-count"),list=el("div");
 if(mode==="progress"){
 root.append(overview);
 const refresh=()=>{overview.replaceChildren();for(const t of map.tracks){const n=t.competencies.filter(c=>status(c.id)>0).length,mastered=t.competencies.filter(c=>status(c.id)===3).length;const b=el("div",undefined,"lab-card"),p=el("progress");p.max=t.competencies.length;p.value=mastered;p.setAttribute("aria-label",t.title+" independently defended");b.append(el("strong",t.title),el("p",n+" started · "+mastered+" independently defended / "+t.competencies.length),p);overview.append(b);}};refresh();document.addEventListener("lab-progress",refresh);
 }
 root.append(controls,count,list);
 const initial=new URLSearchParams(location.search).get("track");if(map.tracks.some(t=>t.id===initial))ts.value=initial;
 const render=()=>{const term=q.value.trim().toLowerCase();const filtered=all.filter(c=>(!ts.value||c.track===ts.value)&&(!ls.value||c.level===ls.value)&&(!as.value||c.approach===as.value)&&(!term||JSON.stringify(c).toLowerCase().includes(term)));count.textContent=filtered.length+" of "+all.length+" competencies";list.replaceChildren();for(const c of filtered)list.append(card(c,mode,all));if(!filtered.length)list.append(el("p","No matching competencies. Try changing the filters."));};
 [ts,ls,as,q].forEach(n=>n.addEventListener(n===q?"input":"change",render));render();
 if(location.hash){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}const target=document.getElementById(id);if(target){target.open=true;target.scrollIntoView();}}
}
init().catch(e=>{root.replaceChildren(el("p","Unable to load the knowledge map. Run quarto preview from the repository root. "+e.message,"lab-error"));});
})();
