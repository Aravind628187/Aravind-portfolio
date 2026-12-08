import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Search, MessageSquare, BriefcaseBusiness } from 'lucide-react';
import InteractiveEnvironment from './components/InteractiveEnvironment';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import PortfolioAssistant from './components/PortfolioAssistant';
import ExpertiseExplorer from './components/ExpertiseExplorer';
import CredentialArchive from './components/CredentialArchive';
import ResumeExperience from './components/ResumeExperience';
import DeveloperActivity from './components/DeveloperActivity';
import { Hero, About, Work, LabSection, Journey, Footer } from './components/PortfolioSections';
import { projects } from './data';
import { useRoute } from './lib/navigation';
import './App.css';
import './Evolution.css';
const ProjectCaseStudy=lazy(()=>import('./components/ProjectCaseStudy'));
const RecruiterView=lazy(()=>import('./components/RecruiterView'));
const sections=[['home','Home'],['expertise','Expertise'],['work','Work'],['lab','Lab'],['contact','Contact']];
function NotFound(){return <main className="route-page wrap not-found" id="main"><span className="eyebrow">404 / SIGNAL NOT FOUND</span><h1>A different<br/>kind of unknown.</h1><p>This page or project could not be found. Explore the verified work or return to the studio.</p><div className="links"><a className="button primary" href="#home">Back to the studio</a><a href="#work">Explore selected work</a></div></main>;}
export default function App() {
 const route=useRoute();
 const [menu,setMenu]=useState(false),[active,setActive]=useState('home'),[stats,setStats]=useState(null),[toast,setToast]=useState(''),[ambient,setAmbient]=useState(true);
 const command=useRef(null),resume=useRef(null),assistant=useRef(null),progress=useRef(null),toastTimer=useRef(null);
 const recruiter=route==='recruiter';
 function notify(message){setToast(message);clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(''),5000);}
 function openModal(ref){document.querySelectorAll('dialog[open]').forEach(d=>{if(d!==ref.current)d.close();});ref.current.showModal();setMenu(false);}
 useEffect(()=>{
  const controller=new AbortController();
  fetch('/stats.json',{signal:controller.signal}).then(r=>{if(!r.ok)throw new Error('Unavailable');return r.json();}).then(data=>{if(Number.isInteger(data.leetcodeSolved)&&data.verifiedAt)setStats(data);}).catch(()=>{});
  return()=>{controller.abort();clearTimeout(toastTimer.current);};
 },[]);
 useEffect(()=>{
  const key=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(command.current.open)command.current.close();else{document.querySelectorAll('dialog[open]').forEach(d=>d.close());command.current.showModal();}}if(e.key==='Escape'){setMenu(false);const open=[...document.querySelectorAll('dialog[open]')].at(-1);if(open){e.preventDefault();open.close();}}};
  const navigate=()=>{setMenu(false);document.querySelectorAll('dialog[open]').forEach(d=>d.close());};
  window.addEventListener('keydown',key);window.addEventListener('hashchange',navigate);
  return()=>{window.removeEventListener('keydown',key);window.removeEventListener('hashchange',navigate);};
 },[]);
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){setActive(e.target.id);e.target.classList.add('is-visible');}}),{rootMargin:'-10% 0px -40% 0px',threshold:0});
  document.querySelectorAll('main > section[id]').forEach(el=>observer.observe(el));
  const scroll=()=>{const height=document.documentElement.scrollHeight-innerHeight;progress.current.style.width=`${height>0?scrollY/height*100:0}%`;};
  window.addEventListener('scroll',scroll,{passive:true});scroll();
  return()=>{observer.disconnect();window.removeEventListener('scroll',scroll);};
 },[route]);
 const project=route.startsWith('projects/')?projects.find(p=>p.slug===route.slice(9)):null;
 let page;
 if(project)page=<ProjectCaseStudy key={project.slug} project={project} notify={notify}/>;
 else if(recruiter)page=<RecruiterView notify={notify} onResume={()=>openModal(resume)}/>;
 else if(route.startsWith('resume/')&&['ai-ml','software','current'].includes(route.slice(7)))page=<ResumeExperience key={route} selected={route.slice(7)}/>;
 else if(route)page=<NotFound/>;
 else page=<main id="main"><Hero onResume={()=>openModal(resume)} stats={stats}/><About/><ExpertiseExplorer/><Work/><LabSection/><Journey/><DeveloperActivity/><CredentialArchive/><Contact onResume={()=>openModal(resume)} notify={notify}/></main>;
 return <div className={recruiter?'app recruiter-active':'app'}>
  {!recruiter&&<InteractiveEnvironment ambient={ambient}/>}
  <a className="skip-link" href="#main" onClick={event=>{event.preventDefault();const main=document.getElementById('main');if(main){main.tabIndex=-1;main.focus();}}}>Skip to content</a>
  <header><div className="scroll-progress" ref={progress}/><a href="#home" className="brand" aria-label="Aravind Kumar home"><b className="monogram">AK<span>.</span></b><span>Aravind Kumar<small>OBSIDIAN INTELLIGENCE / 2.0</small></span></a>
   <nav id="navigation" className={menu?'open':''} aria-label="Main navigation">{sections.map(([id,name])=><a key={id} href={`#${id}`} aria-current={!route&&active===id?'location':undefined}>{name}</a>)}<div className="mobile-navigation-actions"><a href="#about">About</a><a href="#experience">Experience</a><a href="#education">Education</a><a href="#credentials">Credentials</a><a href="#activity">Developer activity</a><button onClick={()=>openModal(resume)}>Resume selector</button><a href="#/recruiter">Recruiter Mode</a><button onClick={()=>openModal(assistant)}>Ask the portfolio</button><button aria-pressed={ambient} onClick={()=>setAmbient(!ambient)}>Ambient motion: {ambient?'on':'off'}</button></div></nav>
   <div className="nav-actions"><button className="command-trigger" onClick={()=>openModal(command)} aria-label="Search portfolio, Command or Control K"><Search size={17} aria-hidden="true"/><kbd>⌘ K</kbd></button><a className="recruiter-trigger" href="#/recruiter"><BriefcaseBusiness size={15} aria-hidden="true"/>Recruiter Mode</a><button className="text-button nav-resume" onClick={()=>openModal(resume)}>Resume</button><a className="button primary compact" href="#contact">Let’s Talk</a></div>
   <button className="mobile-search icon-button" onClick={()=>openModal(command)} aria-label="Search portfolio"><Search size={18}/></button><button className="menu-toggle" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'} <span>{menu?'−':'+'}</span></button>
  </header>
  <Suspense fallback={<main className="route-page wrap" id="main"><p role="status">Loading the engineering view…</p></main>}>{page}</Suspense>
  <Footer onResume={()=>openModal(resume)}/>
  {!recruiter&&<button className="assistant-launcher" onClick={()=>openModal(assistant)} aria-label="Ask Aravind’s Portfolio"><MessageSquare size={18} aria-hidden="true"/><span>Ask the portfolio</span><span className="local-mode-dot"/></button>}
  <CommandPalette dialog={command}/><PortfolioAssistant dialog={assistant}/><ResumeExperience dialog={resume}/>
  <div className={`toast ${toast?'show':''}`} role="status" aria-live="polite">{toast}</div>
 </div>;
}
