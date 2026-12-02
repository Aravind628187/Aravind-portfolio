import { useEffect, useMemo, useRef, useState } from 'react';
import { projects, socials } from '../data';
import { fuzzyScore } from '../lib/search';
const commands=[
 ...[['About Me','about'],['Technical Skills','expertise'],['Featured Projects','work'],['AI Playground / Intelligence Lab','lab'],['Developer Activity','activity'],['Experience','experience'],['Education','education'],['Certifications','credentials'],['Contact','contact']].map(([name,id])=>({name,url:`#${id}`,category:'Explore'})),
 ...projects.map(p=>({name:p.name,url:`#/projects/${p.slug}`,category:'Case studies'})),
 {name:'Recruiter Mode',url:'#/recruiter',category:'Profile'},
 {name:'AI/ML Resume',url:'#/resume/ai-ml',category:'Resumes'},
 {name:'Software Engineer Resume',url:'#/resume/software',category:'Resumes'},
 ...socials.slice(0,2).map(([name,url])=>({name,url,category:'Connect',external:true})),
];
export default function CommandPalette({dialog}) {
 const [query,setQuery]=useState(''), [selected,setSelected]=useState(0);
 const input=useRef(null), resultRefs=useRef([]);
 const results=useMemo(()=>commands.map(c=>({...c,score:fuzzyScore(query,`${c.name} ${c.category}`)})).filter(c=>c.score>0).sort((a,b)=>b.score-a.score),[query]);
 useEffect(()=>{const node=dialog.current;const close=()=>{setQuery('');setSelected(0);};node.addEventListener('close',close);return()=>node.removeEventListener('close',close);},[dialog]);
 function choose(command){if(!command)return;dialog.current.close();if(command.external)window.open(command.url,'_blank','noopener,noreferrer');else window.location.hash=command.url;}
 function key(event){let next;if(event.key==='ArrowDown')next=(selected+1)%Math.max(1,results.length);if(event.key==='ArrowUp')next=(selected-1+results.length)%Math.max(1,results.length);if(event.key==='Home')next=0;if(event.key==='End')next=Math.max(0,results.length-1);if(next!==undefined){event.preventDefault();setSelected(next);resultRefs.current[next]?.scrollIntoView({block:'nearest'});}if(event.key==='Enter'){event.preventDefault();choose(results[selected]);}}
 return <dialog ref={dialog} className="modal command-modal" aria-labelledby="command-title"><h2 id="command-title" className="sr-only">Search portfolio commands</h2><div className="command-search"><span aria-hidden="true">⌕</span><input ref={input} autoFocus role="combobox" aria-expanded="true" aria-controls="command-results" aria-activedescendant={results[selected]?`command-${selected}`:undefined} autoComplete="off" placeholder="Where would you like to go?" value={query} onChange={e=>{setQuery(e.target.value);setSelected(0);}} onKeyDown={key} aria-label="Search portfolio"/><button onClick={()=>dialog.current.close()} className="keycap" aria-label="Close command palette">Esc</button></div><div id="command-results" role="listbox" aria-label="Search results" className="command-results">{results.map((c,i)=><div key={c.name} role="option" aria-selected={i===selected} id={`command-${i}`} ref={el=>{resultRefs.current[i]=el;}} className={i===selected?'active':''}><button onMouseEnter={()=>setSelected(i)} onClick={()=>choose(c)} tabIndex={-1}><span><small>{c.category}</small>{c.name}</span><span aria-hidden="true">{c.external?'↗':'↵'}</span></button></div>)}{!results.length&&<p className="empty-state">No matches. Try “projects”, “resume”, or “contact”.</p>}</div><div className="command-footer"><span>↑ ↓ Navigate <b>↵</b> Select</span><span>OBSIDIAN / COMMAND</span></div></dialog>;
}
