import { useEffect, useState } from 'react';
import { github, socials } from '../data';
const cacheKey='obsidian-github-v1', ttl=60*60*1000;
function safeCache(){try{const c=JSON.parse(localStorage.getItem(cacheKey));return c?.data?.repositories?.length?c:null;}catch{return null;}}
export default function DeveloperActivity() {
 const [state,setState]=useState({status:'loading',data:null,message:''}),[attempt,setAttempt]=useState(0);
 useEffect(()=>{
  const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),9000);let alive=true;
  const cached=safeCache();
  async function load(){
   if(cached&&Date.now()-cached.savedAt<ttl){setState({status:'cached',data:cached.data,message:'Public GitHub data · cached for up to one hour'});clearTimeout(timeout);return;}
   let fallback=cached?.data;
   try{const r=await fetch('/github-snapshot.json',{signal:controller.signal});if(r.ok){const snapshot=await r.json();if(Array.isArray(snapshot.repositories)){fallback=fallback||snapshot;if(alive)setState({status:'snapshot',data:fallback,message:'Loading live GitHub data · showing verified snapshot'});}}}catch{/* Live lookup can still succeed when a local snapshot is unavailable. */}
   try{
    const repositories=[];let url='https://api.github.com/users/Aravind628187/repos?per_page=100&sort=updated',pages=0;
    while(url&&pages<5){const r=await fetch(url,{signal:controller.signal,headers:{Accept:'application/vnd.github+json'}});if(r.status===403||r.status===429)throw new Error('GitHub rate limit reached.');if(!r.ok)throw new Error('GitHub is temporarily unavailable.');const rows=await r.json();if(!Array.isArray(rows))throw new Error('Unexpected GitHub response.');repositories.push(...rows.filter(r=>typeof r.name==='string'&&typeof r.html_url==='string'&&r.html_url.startsWith(github+'/')));url=r.headers.get('link')?.match(/<([^>]+)>; rel="next"/)?.[1];pages++;}
    if(url)throw new Error('Repository listing exceeded the supported page limit.');
    const data={fetchedAt:new Date().toISOString(),repositories};
    try{localStorage.setItem(cacheKey,JSON.stringify({data,savedAt:Date.now()}));}catch{/* Storage is optional. */}
    if(alive)setState({status:'live',data,message:'Live public GitHub data · refreshed just now'});
   }catch(error){if(alive)setState({status:fallback?'snapshot':'error',data:fallback||null,message:`${error.name==='AbortError'?'Live lookup timed out.':error.message} ${fallback?'Showing a dated verified snapshot.':'Use the GitHub profile for current activity.'}`});}
   finally{clearTimeout(timeout);}
  }
  load();return()=>{alive=false;clearTimeout(timeout);controller.abort();};
 },[attempt]);
 const repos=state.data?.repositories||[], stars=repos.reduce((s,r)=>s+(r.stargazers_count||0),0), languages=Object.entries(repos.reduce((out,r)=>{if(r.language)out[r.language]=(out[r.language]||0)+1;return out;},{})).sort((a,b)=>b[1]-a[1]);
 return <section id="activity" className="section wrap activity-section"><div className="eyebrow">06 / DEVELOPER ACTIVITY</div><div className="section-heading"><h2>Work, in the open.<br/><span className="muted">A living engineering record.</span></h2><a className="text-button" href={github} target="_blank" rel="noreferrer">Explore GitHub ↗</a></div><div className="activity-status" role="status"><i className={state.status==='live'?'live':''}/><span>{state.message||'Loading public GitHub data…'}{state.data&&` · ${state.data.fetchedAt.slice(0,10)}`}</span><button className="text-button" onClick={()=>{try{localStorage.removeItem(cacheKey);}catch{/* optional cache */}setAttempt(n=>n+1);}}>Refresh</button></div>{!state.data&&state.status==='loading'?<div className="activity-skeleton" aria-label="Loading developer activity"><div/><div/><div/></div>:state.data?<><div className="activity-summary"><div><strong>{repos.length}</strong><span>Public repositories</span></div><div><strong>{stars}</strong><span>Repository stars</span></div><div><strong>{languages.length}</strong><span>Primary languages across repos</span></div><div><strong>GitHub</strong><span>Source · public repository API</span></div></div><div className="activity-grid"><div><h3>Recently updated</h3><div className="repository-list">{[...repos].sort((a,b)=>b.updated_at.localeCompare(a.updated_at)).slice(0,4).map(r=><a href={r.html_url} target="_blank" rel="noreferrer" key={r.name}><div><h4>{r.name}</h4><p>{r.language||'Language not reported'} · Updated {r.updated_at.slice(0,10)}</p></div><span>↗</span></a>)}</div></div><div className="language-directory"><h3>Language footprint</h3><p>Number of repositories with each reported primary language. This is not a proficiency measure.</p>{languages.map(([name,count])=><div className="language-row" key={name}><span>{name}</span><div><i style={{width:`${count/repos.length*100}%`}}/></div><span>{count}</span></div>)}</div></div></>:<p className="empty-state">Activity could not be loaded. <a href={github} target="_blank" rel="noreferrer">Visit the GitHub profile.</a></p>}<div className="coding-links"><span>Algorithmic practice, beyond the projects.</span>{socials.slice(2).map(([name,url])=><a key={name} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}</div></section>;
}
