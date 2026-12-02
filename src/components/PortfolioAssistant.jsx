import { useRef, useState } from 'react';
const suggestions=['What are your strongest technical skills?','Explain BIForge.','What machine learning projects have you built?','Are you available for internships?'];
export default function PortfolioAssistant({dialog}) {
 const [question,setQuestion]=useState(''),[messages,setMessages]=useState([]),[busy,setBusy]=useState(false);
 const log=useRef(null),input=useRef(null);
 async function ask(text) {
  const value=text.trim();if(!value||busy)return;
  setQuestion('');setBusy(true);
  setMessages(old=>[...old.slice(-10),{type:'question',text:value}]);
  try {
   const {searchKnowledge}=await import('../lib/knowledge');
   const result=searchKnowledge(value);
   setMessages(old=>[...old,{type:'answer',text:result?.answer||'I could not find a supported answer in the verified portfolio. Try asking about a named project, skills, education, availability, or resume access. For anything else, please contact Aravind directly.',sources:result?.sources||[['Contact Aravind','#contact']]}]);
  }catch{setMessages(old=>[...old,{type:'answer',text:'Local knowledge search could not load. Please try again or use the Contact section.'}]);}
  finally{setBusy(false);input.current?.focus();requestAnimationFrame(()=>log.current?.scrollTo({top:log.current.scrollHeight,behavior:'auto'}));}
 }
 return <dialog ref={dialog} className="modal assistant-modal" aria-labelledby="assistant-title"><div className="assistant-heading"><div><span className="eyebrow">PORTFOLIO KNOWLEDGE / LOCAL MODE</span><h2 id="assistant-title">Ask Aravind’s Portfolio</h2></div><button className="icon-button" onClick={()=>dialog.current.close()} aria-label="Close portfolio assistant">×</button></div><p className="assistant-disclosure">Verified portfolio search & FAQ. Runs on your device. No live LLM; your questions are not sent to a server.</p><div className="chat-log" ref={log} role="log" aria-live="polite" aria-label="Conversation" aria-busy={busy}>{!messages.length&&<div className="assistant-welcome"><span className="assistant-symbol" aria-hidden="true">✳</span><h3>Start with a question.</h3><p>Projects, engineering decisions, skills, education, and what comes next.</p><div className="suggestions">{suggestions.map(q=><button key={q} onClick={()=>ask(q)}>{q}<span>↗</span></button>)}</div></div>}{messages.map((m,i)=><div key={i} className={`chat-message ${m.type}`}><span className="mono">{m.type==='question'?'YOU':'PORTFOLIO / VERIFIED CONTENT'}</span><p>{m.text}</p>{m.sources&&<div className="answer-sources">{m.sources.map(([title,url])=><a key={url} href={url} target={url.startsWith('http')||url.endsWith('.pdf')?'_blank':undefined} rel="noreferrer" onClick={()=>{if(url.startsWith('#'))dialog.current.close();}}>{title} ↗</a>)}</div>}</div>)}{busy&&<p role="status" className="searching">Searching the local portfolio…</p>}</div><form className="assistant-input" onSubmit={e=>{e.preventDefault();ask(question);}}><label htmlFor="assistant-question" className="sr-only">Your portfolio question</label><input id="assistant-question" ref={input} value={question} onChange={e=>setQuestion(e.target.value)} maxLength={600} autoComplete="off" placeholder="Ask about projects, skills, or opportunities…" autoFocus required/><button className="button primary" disabled={busy||!question.trim()} type="submit">Ask</button></form><div className="assistant-bottom"><button className="text-button" onClick={()=>setMessages([])} disabled={busy||!messages.length}>Clear conversation</button><span>Answers are limited to documented content.</span></div></dialog>;
}
