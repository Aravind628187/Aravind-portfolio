import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { socials, profile } from '../data';
import { copyText } from '../lib/navigation';
export default function Contact({onResume,notify}) {
 const form=useRef(null), [status,setStatus]=useState('idle');
 async function sendEmail(event) {
  event.preventDefault();
  if(status==='loading')return;
  const fields=['user_name','user_email','subject','message'];
  for(const name of fields){const input=form.current.elements.namedItem(name);input.value=input.value.trim();}
  for(const name of fields){const input=form.current.elements.namedItem(name);const minimum={user_name:2,user_email:3,subject:3,message:10}[name];input.setCustomValidity(input.value.length<minimum?`Please enter at least ${minimum} characters.`:'');}
  if(!form.current.reportValidity())return;
  setStatus('loading');
  try { await emailjs.sendForm('service_8y10fpm','template_q9b7h3w',form.current,{publicKey:'UE7oG5_-UWJoqHxnm'});setStatus('success');form.current.reset(); }
  catch {setStatus('error');}
 }
 return <section id="contact" className="section wrap contact"><div className="eyebrow">08 / CONNECT</div><h2>Let’s build something<br/><em>intelligent.</em><span className="contact-star" aria-hidden="true">✳</span></h2><div className="contact-grid"><div className="contact-copy"><p className="lead">Good things start with a conversation.</p><p>I’m open to internships and entry-level opportunities in Artificial Intelligence, Machine Learning, Generative AI, Software Engineering, and Backend Development.</p><p>I’m interested in contributing to teams that solve meaningful problems through intelligent systems and reliable software.</p><button type="button" className="copy-email text-button" onClick={async()=>{try{await copyText(profile.email);notify('Email address copied.');}catch(e){notify(e.message);}}}>Copy email address</button><a className="email-link" href="mailto:chithamanaravind@gmail.com">chithamanaravind@gmail.com ↗</a><div className="contact-meta"><div><span className="mono">BASED IN</span><p>Andhra Pradesh, India</p></div><div><span className="mono">AVAILABILITY</span><p><i className="status-dot"/> Open to opportunities</p></div></div><div className="links"><a href={socials[1][1]} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={socials[0][1]} target="_blank" rel="noreferrer">GitHub ↗</a><button className="text-button" onClick={onResume}>Resume ↓</button></div></div><form ref={form} onSubmit={sendEmail} className="contact-form" onInput={e=>e.target.setCustomValidity?.('')} aria-busy={status==='loading'}><div className="form-row"><label>Your name<input autoComplete="name" name="user_name" placeholder="Alex Morgan" required minLength={2} maxLength={100}/></label><label>Email address<input type="email" autoComplete="email" name="user_email" placeholder="alex@company.com" required maxLength={254}/></label></div><label>Subject<input name="subject" placeholder="An opportunity to build something great" required minLength={3} maxLength={200}/></label><label>Your message<textarea name="message" placeholder="Tell me a little about what you have in mind…" rows={5} required minLength={10} maxLength={5000}/></label><button className="button primary primary-btn" disabled={status==='loading'}>{status==='loading'?'Sending…':'Send Message'} <span>↗</span></button><p className={`form-status ${status}`} role="status" aria-live="polite">{status==='success'?'Message delivered. Thank you for reaching out.':status==='error'?'Could not send your message. Please retry or email me directly.':'Your message goes directly to my inbox.'}</p></form></div></section>;
}
