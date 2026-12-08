import { useEffect, useId, useRef, useState } from 'react';
import { Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { resumeOptions } from '../data';

function dismissOutside(event) {
 if (event.target !== event.currentTarget) return;
 const rect = event.currentTarget.getBoundingClientRect();
 if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
}

function containFocus(event) {
 if (event.key !== 'Tab' || event.target.closest('dialog') !== event.currentTarget) return;
 const controls = [...event.currentTarget.querySelectorAll('button, a[href], iframe')].filter(el => el.closest('dialog') === event.currentTarget && el.getClientRects().length);
 const first = controls[0], last = controls.at(-1);
 if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
 else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
}

export function ResumeContent({selected='ai-ml'}) {
 const [preview,setPreview]=useState(null);
 const viewer=useRef(null);
 const titleId=useId();
 useEffect(()=>{
  if(preview) viewer.current.showModal();
 },[preview]);
 return <>
  <div className="eyebrow">RESUME / A CLOSER LOOK</div>
  <h2>Explore My Resumes</h2>
  <p className="resume-intro">Two specialized resumes highlighting my expertise in Artificial Intelligence, Machine Learning, and Software Engineering.</p>
  <div className="resume-options">{resumeOptions.map(r=><article key={r.id} className={`resume-option ${r.id===selected?'highlighted':''}`}>
   <div className="resume-option-meta"><span className="mono">{r.label}</span><FileText size={21} aria-hidden="true"/></div>
   <h3>{r.title}</h3><p>{r.description}</p>
   <ul className="resume-skills" aria-label={`${r.title} skills`}>{r.skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
   <div className="links resume-actions">
    <button className="text-button" aria-haspopup="dialog" aria-label={`Preview PDF: ${r.title}`} onClick={()=>setPreview(r)}><Eye size={16} aria-hidden="true"/>Preview PDF</button>
    <a href={r.file} target="_blank" rel="noopener noreferrer" aria-label={`Open PDF: ${r.title} (new tab)`}><ExternalLink size={16} aria-hidden="true"/>Open PDF</a>
    <a href={r.file} download={r.filename} aria-label={`Download PDF: ${r.title}`}><Download size={16} aria-hidden="true"/>Download PDF</a>
   </div>
  </article>)}</div>
  <dialog ref={viewer} className="modal resume-preview-modal" aria-labelledby={titleId} onClick={dismissOutside} onKeyDown={containFocus} onClose={()=>setPreview(null)}>
   <div className="resume-preview-heading"><h2 id={titleId}>{preview?.title} Resume</h2><button className="icon-button" autoFocus aria-label="Close PDF preview" onClick={()=>viewer.current.close()}><X aria-hidden="true"/></button></div>
   {preview&&<><div className="resume-preview-links"><a href={preview.file} target="_blank" rel="noopener noreferrer">Open PDF directly if the embedded preview is unsupported <ExternalLink size={15} aria-hidden="true"/></a><a href={preview.file} download={preview.filename}><Download size={16} aria-hidden="true"/>Download PDF</a></div><iframe src={preview.file} title={`${preview.title} resume PDF preview`}/></>}
  </dialog>
 </>;
}
export default function ResumeExperience({selected,dialog}) {
 return dialog?<dialog ref={dialog} className="modal resume-modal" aria-label="Explore My Resumes" onClick={dismissOutside} onKeyDown={containFocus} onClose={()=>dialog.current.querySelector('dialog[open]')?.close()}><form method="dialog"><button className="close" autoFocus aria-label="Close resume selector"><X aria-hidden="true"/></button></form><ResumeContent selected={selected}/></dialog>:<main id="main" className="route-page wrap resume-route"><a href="#home" className="back-link">← Full portfolio</a><ResumeContent selected={selected}/></main>;
}
