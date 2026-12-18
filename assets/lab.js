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
async function journey(mode,all){
 const get=async url=>{const r=await fetch(url);if(!r.ok)throw Error("Missing "+url);return r.json();};
 const {paths}=await get("docs/learning_paths.yml"), content=await get("docs/lesson_content.json");
 const by=new Map(all.map(c=>[c.id,c]));
 const url=(p,id,practice=false)=>"journey.html?path="+encodeURIComponent(p.id)+(id?"&lesson="+encodeURIComponent(id):"")+(practice?"&view=practice":"");
 const available=p=>p.sequence.filter(id=>content[id]);
 const resume=p=>available(p).find(id=>status(id)===0)||available(p).at(-1)||p.sequence[0];
 const button=(label,href)=>{const a=link(label,href);a.className="btn btn-primary";return a;};
 if(mode==="paths"){
 const grid=el("div",undefined,"path-list");
 for(const p of paths){const b=el("section",undefined,"path-card");const n=p.sequence.filter(id=>status(id)>0).length;b.append(el("p",p.id==="ALL"?"COMPREHENSIVE PATH":"FOCUSED PATH","eyebrow"),el("h2",p.title),el("p",p.description),el("span",available(p).length+" lessons available · "+p.sequence.length+" roadmap competencies · "+n+" started","lab-meta"),button(n?"Continue learning":"Start learning",url(p,resume(p))));grid.append(b);}root.append(grid);return;
 }
 const params=new URLSearchParams(location.search),p=paths.find(p=>p.id===params.get("path"))||paths[0];
 const id=p.sequence.includes(params.get("lesson"))?params.get("lesson"):resume(p),i=p.sequence.indexOf(id),c=by.get(id),lesson=content[id];
 const practice=!!lesson?.practice&&params.get("view")==="practice";
 const layout=el("div",undefined,"journey-layout"),nav=el("nav",undefined,"journey-nav"),body=el("article",undefined,"lesson-body");
 nav.setAttribute("aria-label","Learning path");nav.append(link("← All learning paths","learning-centre.html"),el("h3",p.title));
 const meter=el("progress");meter.max=p.sequence.length;meter.value=p.sequence.filter(id=>status(id)>0).length;meter.setAttribute("aria-label","Competencies started");nav.append(meter);
 const roadmap=el("details",undefined,"lesson-roadmap");roadmap.append(el("summary","Planned competencies ("+(p.sequence.length-available(p).length)+")"));nav.append(el("p",available(p).length+" lessons available","lab-meta"));
 for(const [j,k] of p.sequence.entries()){const a=link(String(j+1).padStart(2,"0")+" · "+(content[k]?.title||by.get(k).objective)+(status(k)>0?" ✓":""),url(p,k));if(k===id)a.setAttribute("aria-current","page");(content[k]?nav:roadmap).append(a);if(k===id&&lesson?.practice){a.removeAttribute("aria-current");const sub=el("div",undefined,"lesson-subnav"),learn=link("Learn",url(p,k)),work=link("Practice",url(p,k,true));(practice?work:learn).setAttribute("aria-current","page");sub.append(learn,work);nav.append(sub);}if(k===id&&!content[k])roadmap.open=true;}if(roadmap.children.length>1)nav.append(roadmap);
 body.append(el("p",(lesson?"LESSON ":"ROADMAP COMPETENCY ")+(i+1)+" · "+c.track,"eyebrow"),el("h2",lesson?.title||c.objective),el("p",c.level+" · "+c.approach,"lab-meta"));
 if(practice){
 body.append(el("h3",lesson.practice.title),el("p","Attempt these tasks before requesting a solution. Answers are saved in this browser when storage is available."));
 const storageKey=key+":practice:"+id;let answers={};try{const saved=JSON.parse(localStorage.getItem(storageKey)||"{}");if(saved&&typeof saved==="object"&&!Array.isArray(saved))answers=saved;}catch{}
 const notice=el("p","","lab-meta"),fields=[];
 lesson.practice.prompts.forEach((prompt,j)=>{const label=el("label",(j+1)+". "+prompt,"practice-label"),input=el("textarea");input.rows=4;input.value=typeof answers[prompt]==="string"?answers[prompt]:"";input.addEventListener("input",()=>{answers[prompt]=input.value;try{localStorage.setItem(storageKey,JSON.stringify(answers));notice.textContent="Saved on this browser.";}catch{notice.textContent="Storage unavailable; copy answers before leaving.";}});label.append(input);body.append(label);fields.push([prompt,input]);});
 const copy=el("button","Copy answers for instructor review","btn btn-primary");copy.type="button";copy.addEventListener("click",async()=>{const value=lesson.title+"\n\n"+fields.map(([q,a],j)=>(j+1)+". "+q+"\n"+a.value).join("\n\n");try{await navigator.clipboard.writeText(value);notice.textContent="Copied. Paste into your classroom conversation.";}catch{const fallback=el("textarea");fallback.value=value;fallback.readOnly=true;fallback.rows=8;body.append(fallback);fallback.select();notice.textContent="Select and copy manually.";}});body.append(copy,notice,el("p","No SQL or Python is required for this lesson yet.","lab-meta"));
 }else if(lesson){body.append(el("p",lesson.intro));if(lesson.scenario){const sc=el("section",undefined,"lesson-scenario");sc.append(el("h3",lesson.scenario.title),el("blockquote",lesson.scenario.quote));const figures=el("div",undefined,"scenario-figures");for(const f of lesson.scenario.figures||[]){const b=el("div");b.append(el("span",f.label),el("strong",f.value,f.tone==="negative"?"scenario-negative":undefined));figures.append(b);}sc.append(figures);body.append(sc);}if(lesson.flow){const flow=el("ol",undefined,"lesson-flow");for(const step of lesson.flow)flow.append(el("li",step));body.append(flow);}for(const s of lesson.sections){body.append(el("h3",s.heading));if(s.text)body.append(el("p",s.text));if(s.items){const ul=el("ul");for(const item of s.items){const li=el("li"),split=item.indexOf(" — ");if(split>0){li.append(el("strong",item.slice(0,split)),document.createTextNode(item.slice(split)));}else li.textContent=item;ul.append(li);}body.append(ul);}for(const t of s.tables||[]){const wrap=el("div",undefined,"lesson-table-wrap"),table=el("table",undefined,"lesson-table"),head=el("thead"),hr=el("tr"),tbody=el("tbody");table.append(el("caption",t.caption));for(const col of t.columns){const th=el("th",col);th.scope="col";hr.append(th);}head.append(hr);table.append(head);for(const row of t.rows){const tr=el("tr");for(const cell of row)tr.append(el("td",cell));tbody.append(tr);}table.append(tbody);wrap.append(table);body.append(wrap);}if(s.takeaway)body.append(el("p",s.takeaway,"lesson-note"));}}
 else{body.append(el("p","Lesson in preparation. The competency objectives below are a preview, not a completed lesson.","lesson-note"),el("h3","Learning objective"),el("p",c.objective));}
 if(c.dependencies.length){const d=el("div");d.append(el("h3","Prerequisites"));for(const k of c.dependencies){d.append(link(by.get(k).objective,url(p,k)),el("br"));}body.append(d);}
 const assessment=el("details",undefined,"lab-card");assessment.append(el("summary","Interview & self-assessment"));for(const [k,v] of Object.entries(c.assessment))assessment.append(el("h3",k),el("p",v));body.append(assessment);
 const [label,s]=select("Your mastery",states.map((v,i)=>[String(i),v]));s.value=String(status(id));const msg=el("p","","lab-meta");s.addEventListener("change",()=>{msg.textContent=save(id,Number(s.value))?"Saved on this browser.":"Storage unavailable; change is temporary.";meter.value=p.sequence.filter(k=>status(k)>0).length;});body.append(label,msg);
 const actions=el("div",undefined,"lesson-actions");if(i>0)actions.append(link("← Previous lesson",url(p,p.sequence[i-1])));else actions.append(link("← Learning paths","learning-centre.html"));if(lesson?.practice&&!practice)actions.append(button("Start practice →",url(p,id,true)));else if(i+1<p.sequence.length&&content[p.sequence[i+1]])actions.append(button("Next lesson →",url(p,p.sequence[i+1])));else actions.append(button("View progress","my-progress.html"));body.append(actions);layout.append(nav,body);root.append(layout);
 }
async function init(){
 const response=await fetch("docs/knowledge_map.yml");if(!response.ok)throw Error("Curriculum file unavailable");
 const map=await response.json();const all=map.tracks.flatMap(t=>t.competencies.map(c=>({...c,track:t.id})));
 const mode=root.dataset.lab;root.replaceChildren();
 if(mode==="paths"||mode==="journey"){await journey(mode,all);return;}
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
 const refresh=()=>{overview.replaceChildren();for(const t of map.tracks){const n=t.competencies.filter(c=>status(c.id)>0).length,mastered=t.competencies.filter(c=>status(c.id)===3).length;const b=el("div",undefined,"lab-card"),p=el("progress");p.max=t.competencies.length;p.value=mastered;p.setAttribute("aria-label",t.title+" independently defended");b.append(el("strong",t.title),el("p",n+" started · "+mastered+" independently defended / "+t.competencies.length),p);overview.append(b);}};refresh();document.addEventListener("lab-progress",refresh);return;
 }
 root.append(controls,count,list);
 const initial=new URLSearchParams(location.search).get("track");if(map.tracks.some(t=>t.id===initial))ts.value=initial;
 const render=()=>{const term=q.value.trim().toLowerCase();const filtered=all.filter(c=>(!ts.value||c.track===ts.value)&&(!ls.value||c.level===ls.value)&&(!as.value||c.approach===as.value)&&(!term||JSON.stringify(c).toLowerCase().includes(term)));count.textContent=filtered.length+" of "+all.length+" competencies";list.replaceChildren();for(const c of filtered)list.append(card(c,mode,all));if(!filtered.length)list.append(el("p","No matching competencies. Try changing the filters."));};
 [ts,ls,as,q].forEach(n=>n.addEventListener(n===q?"input":"change",render));render();
 if(location.hash){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}const target=document.getElementById(id);if(target){target.open=true;target.scrollIntoView();}}
}
init().catch(e=>{root.replaceChildren(el("p","Unable to load the knowledge map. Run quarto preview from the repository root. "+e.message,"lab-error"));});
})();
