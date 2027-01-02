'use client'
import {Engineering,Contribution} from './Evidence'
import Link from 'next/link'
import {Effects,Horizon,Approach,Preview,Inside,CaseShowcase} from './Universe'
import { basePath } from './basePath'
const xtremeCoding=basePath+'/assets/ieeextreme-coding.webp'
const xtremePoster=basePath+'/assets/ieeextreme-poster.webp'
const technoGroup=basePath+'/assets/technovac-group.jpg'
const technoPresenter=basePath+'/assets/technovac-presenter.jpg'
const technoAudience=basePath+'/assets/technovac-audience.jpg'
const jamborieeePhoto=basePath+'/assets/jamborieee-zone-b.jpg'
const duothanGroup=basePath+'/assets/duothan-group.jpg'
const duothanLogo=basePath+'/assets/duothan-logo.jpg'
import { ResearchPosters } from './ResearchPosters'
import { HeroWaves } from './HeroWaves'
import { useState, useEffect, useRef } from 'react'

import { ScanFace, Languages, Gamepad2, Rocket, Menu, X, Github, Linkedin, CircleCheck, GraduationCap, Award, MapPin, Users, BookOpen, CalendarDays, Mic2, Network, Download, ArrowUp, RotateCcw, Mail, Check, Copy, ArrowUpRight } from 'lucide-react'
import './profile.css'
import {profile as p,nav,leadership,credentials,projects,requests} from './content'
import {SkillLanes, Timeline, ProjectStage} from './motion'


const outside={target:'_blank',rel:'noopener noreferrer'}
const workPath=(id:string,demo=false)=>'/work/'+id+'/'+(demo?'#demo':'')
function useReducedMotion(){
 const [reduce,setReduce]=useState(false)
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduce(media.matches);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[])
 return reduce
}
const links=nav.map(name=>name.toLowerCase())
function Header({study}:{study:boolean}){
 const [open,setOpen]=useState(false),[active,setActive]=useState('hero'), toggle=useRef<HTMLButtonElement>(null), header=useRef<HTMLElement>(null)
 useEffect(()=>{
  const scroll=()=>setActive(['hero',...links].filter(id=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<window.innerHeight*.36).pop()||'hero')
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape'&&open){setOpen(false);toggle.current?.focus()}}
  const close=(e:Event)=>{if(!header.current?.contains(e.target as Node))setOpen(false)}
  const resize=new ResizeObserver(scroll)
  resize.observe(document.body)
  scroll(); window.addEventListener('scroll',scroll);document.addEventListener('keydown',key); document.addEventListener('pointerdown',close);document.addEventListener('focusin',close)
  return()=>{resize.disconnect();window.removeEventListener('scroll',scroll);document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',close);document.removeEventListener('focusin',close)}
 },[open,study])
 return <header ref={header} onClick={e=>{if((e.target as HTMLElement).closest('a'))setOpen(false)}}>
 {study?<Link className="brand" href="/#hero">Darsha<span style={{color:"#c17aff",textShadow:"0 0 7px #ac38ff99, 0 0 16px #9825ff66"}}>.dev</span></Link>:<a className="brand" href="#hero">Darsha<span style={{color:"#c17aff",textShadow:"0 0 7px #ac38ff99, 0 0 16px #9825ff66"}}>.dev</span></a>}
 <button ref={toggle} className="toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 <nav id="menu" aria-label="Main" className={open?'open':''}>{nav.map((name,i)=>study?<Link key={name} aria-current={name==="Projects"?'location':undefined} href={'/#'+links[i]}>{name}</Link>:<a key={name} aria-current={active===links[i]?'location':undefined} href={'#'+links[i]}>{name}</a>)}</nav>
 </header>
}
const rolePhrases = p.roles
function Role(){
 const [label,setLabel]=useState(rolePhrases[0])
 const paused=useReducedMotion()
 useEffect(()=>{
 if(paused){setLabel(rolePhrases[0]);return}
 let i=0,n=rolePhrases[0].length,back=true,timer:number
 function tick(){
  n+=back?-1:1
  setLabel(rolePhrases[i].slice(0,n))
  let delay=back?34:69
  if(!n){i=(i+1)%rolePhrases.length;back=false;delay=150}
  else if(n===rolePhrases[i].length){back=true;delay=2700}
  timer=window.setTimeout(tick,delay)
 }
 setLabel(rolePhrases[0]); timer=window.setTimeout(tick,3100)
 return()=>clearTimeout(timer)
 },[paused])
 return <div className={'role '+(paused?'paused':'')}><span className="sr-only">I lead the IEEE Computer Society Research Committee at NSBM and aspire to work in software engineering, AI engineering and computer science.</span><span aria-hidden="true">I’m {label}</span></div>
}

function HeroCopyEmail({email}:{email:string}){
 const [copied,setCopied]=useState(false)
 const timer=useRef(0)
 useEffect(()=>()=>window.clearTimeout(timer.current),[])
 async function copy(){
  try{await navigator.clipboard.writeText(email)}catch{}
  setCopied(true)
  window.clearTimeout(timer.current)
  timer.current=window.setTimeout(()=>setCopied(false),2600)
 }
 return <span className="hero-copy-wrap">
  <button type="button" className={'btn hero-copy-btn'+(copied?' is-copied':'')} onClick={copy} aria-label={'Copy email address '+email}>
   {copied?<Check/>:<Mail/>}{copied?'Copied!':'Copy Email'}
  </button>
  <span className={'copy-toast'+(copied?' show':'')} role="status" aria-live="polite">
   <strong>{copied?'Copied!':'Email'}</strong>
   <small>{email}</small>
  </span>
 </span>
}

function Hero({hasCV}:{hasCV:boolean}){
 const [failed,setFailed]=useState(false)
 const still=useReducedMotion()
 return <section id="hero" className={still?'hero-still':''}><HeroWaves paused={still}/><div className="wrap hero-layout">
  <div className="hero-text">
  <div className="hero-badges">
   <div className="label status-pill"><i/>{p.status}</div>
   <div className="label"><i/>{p.label}</div>
  </div>
  <h1>Hi, I’m <em>Darsha<br/>Chamika<br/>Sudusinghe</em></h1>
  <Role/><p>{p.intro}</p>
  <div className="actions flex flex-wrap gap-3">
   <a className="btn primary" href="#projects"><Rocket/>View Projects</a>
   {hasCV&&<a className="btn primary" style={{background:'linear-gradient(115deg,#6517bc,#8825cf)',color:'#fff',boxShadow:'0 0 22px #9b30ff59'}} href={p.cvs[0].href} download><Download/>Download CV</a>}
   <HeroCopyEmail email={p.email}/>
   <a className="btn" href={p.linkedin} {...outside}><Linkedin/>LinkedIn</a>
  </div>
  <div className="social flex gap-4"><a href={p.github} aria-label="GitHub" {...outside}><Github/></a><a href={p.linkedin} aria-label="LinkedIn" {...outside}><Linkedin/></a></div>
  
  </div>
  <div className="portrait-halo studio">
   <svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}>
    <defs><clipPath id="studio-cut" clipPathUnits="objectBoundingBox">
    <path transform="scale(.00243902439 .00162337662)" d="M80 387 Q78 360 89 269 Q100 211 110 208 L177 185 L192 166 L192 156 L187 144 Q175 154 176 120 L180 121 Q171 77 193 61 Q218 41 243 57 Q267 72 260 118 Q267 114 260 143 L256 145 L251 158 L251 173 L263 183 L317 197 Q327 198 329 229 L345 330 Q354 337 344 382 L322 467 L329 616 H105 L114 512 Z"/>
    </clipPath></defs>
   </svg>
   {failed?<b>DCS</b>:<img src={p.portrait} width="1023" height="1537" fetchPriority="high" alt={p.name} onError={()=>setFailed(true)}/>}
  </div>
 </div></section>
}
function Heading({title,sub}:{title:string,sub?:string}){
 return <div className="section-head"><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>
}
function Chips({tags}:{tags:string}){return <div className="chips">{tags.split(',').map(t=><span key={t}>{t}</span>)}</div>}
function About(){
 return <section id="about" aria-label="About me" className="block-section paper">
 <div className="wrap">
 <div className="eyebrow">NSBM Green University · Management Information Systems</div>
 <h2>What I’m <em>curious about</em></h2>
 <div className="story">
 <p>I’m interested in what happens when a model meets data it hasn’t seen before. Can it still spot a dent in poor lighting? Can it understand a shopper who switches between Sinhala and English?</p>
 <p>Studying Management Information Systems has taught me to ask how people will use a prediction. That shapes what I test, how I explain uncertainty and when I give someone a chance to correct the result.</p>
 <p>As Research Committee Lead for the IEEE Computer Society at NSBM, I help students explore research questions together. I also enjoy teaching myself new tools through hands-on experiments with Arduino robotics.</p>
 </div>
 <div className="story-links"><a href="#projects">Explore my projects ↘</a></div>
 </div></section>
}
type EventPhoto = [string, string]

function EventGallery({photos}:{photos:EventPhoto[]}) {
 const [selected, select] = useState(0)
 const [src, alt] = photos[selected]
 return <div className="event-gallery">
  <a href={src} {...outside} aria-label={'Open full photo: '+alt}>
   <img src={src} alt={alt} loading="lazy"/>
  </a>
  {photos.length > 1 && <div className="event-thumbnails">
   {photos.map(([url, description], index) =>
    <button key={url} type="button" aria-label={'Show '+description}
     aria-pressed={selected===index} onClick={()=>select(index)}>
     <img src={url} alt="" loading="lazy"/>
    </button>)}
  </div>}
 </div>
}

function Experience({hasDuothan,hasOpenDay}:{hasDuothan:boolean,hasOpenDay:boolean}){
 const galleries:Record<string, EventPhoto[]> = {
  'Programme Director, Duothan 6.0': hasDuothan ? [[duothanGroup,'Duothan 6.0 finalists and organisers'],[duothanLogo,'Duothan logo']] : [],
  'Programme Team Member, JAMBORIEEE Zone B': [[jamborieeePhoto,'JamborIEEE Zone B closing ceremony']],
  'Event Chair, TechnoVac 3.0': [[technoGroup,'TechnoVac group'],[technoPresenter,'Presenter demonstrating code'],[technoAudience,'Workshop participants']],
  'Volunteer, NSBM Open Day 2026': hasOpenDay ? [[basePath+'/assets/open-day.webp','IEEE booth'],[basePath+'/assets/open-day-team.webp','Open Day volunteer team']] : [],
  'Programme Team Member, IEEE DAY NSBM 2026': [[basePath+'/assets/ieee-day-group.webp','IEEE Day group at NSBM'],[basePath+'/assets/ieee-day-team.webp','IEEE Day classroom selfie']]
 }
 return <section id="experience" className="block-section"><div className="wrap">
  <Heading title="IEEE Leadership & Volunteering" sub="Student leadership and volunteering at NSBM."/>
  <div className="pairs">{leadership.map(([role,org,date,body,tags],i)=>{
   const Icon=[BookOpen,GraduationCap,CalendarDays,Network,Mic2,Users,Gamepad2][i]
   const photos=galleries[role]
   const research=role==='Research Committee Lead'
   return <article key={role} className={'card pad experience-card'+(research||photos?.length?'':' text-only')}>
    {research && <ResearchPosters/>}
    {!!photos?.length && <EventGallery photos={photos}/>}
    <div className="meta"><Icon/>{date}</div>
    <h3>{role}</h3>
    <div className="org">{org}</div>
    <p>{body}</p>
    <Chips tags={tags}/>
   </article>
  })}</div>
 </div></section>
}
function Research(){
 return <section id="research" className="block-section"><div className="wrap">
  <Heading title="Applied AI research" sub="Computer vision and multilingual AI · Student projects and proposed experiments"/>
  <div className="pairs">
   <article className="card pad">
    <div className="meta"><ScanFace/>Sample inspection · Team project</div>
    <h3>Can drivers verify a damage report?</h3>
    <p>In one AutoDoc AI inspection, our model flagged five possible findings across four photos. Each finding links to a numbered box so a driver can check it against the original image.</p>
    <p>The sample shows how review works. To test reliability, I would compare precision and recall on independently labelled daylight and low-light photos, using different vehicles for training and testing.</p>
    <Link className="study-link" href={workPath('autodoc-ai')}>Read the AutoDoc AI case study ↗</Link>
   </article>
   <article className="card pad">
    <div className="meta"><Languages/>Proposed experiment · Prototype</div>
    <h3>Does a budget survive a language switch?</h3>
    <p>I built Zara AI to handle English, Sinhala and Singlish. A shopper might ask for a cake under Rs. 5,000, then switch languages to ask about delivery to Kandy.</p>
    <p>I plan to compare matched requests in one language and mixed languages. I’ll score each reply on whether it preserves both constraints and record where the assistant asks for clarification.</p>
    <Link className="study-link" href={workPath('zara-ai',true)}>Try the Zara AI example ↗</Link>
   </article>
  </div>
 </div></section>
}
function Skills(){
 return <section id="skills" className="block-section animated-section"><div className="wrap">
 <Heading title="My Tech Stack" sub="I work primarily in Python, TypeScript and JavaScript. Select an area to explore the tools I use."/>
 <SkillLanes/><Approach/></div></section>
}
const priority=(id:string)=>['suwadora','flow','luma','autodoc-ai','opsflow-ai','zara-ai'].indexOf(id)
const featured = projects.map((item,i)=>({item,i})).sort((a,b)=>priority(b.item.id)-priority(a.item.id))
function Projects(){
 return <section id="projects" className="block-section animated-section"><div className="wrap">
 <Heading title="Featured Projects" sub="Software engineering and AI projects. Explore the interface concepts and case studies."/>
 <div className="projects">{featured.map(({item,i})=><ProjectStage key={item.id} id={item.id}>
 <Preview index={i}/><div className="proj-body"><h3>{item.name}</h3><div className="org">{item.subtitle}</div>{item.date==='Ongoing'?<small style={{display:'inline-flex',alignItems:'center',gap:6,marginTop:8,padding:'3px 10px',color:'#e1caff',background:'#311656',border:'1px solid #8450bd',borderRadius:20}}><span aria-hidden="true">●</span>{item.date}</small>:item.date&&<small>{item.date}</small>}
 <ul>{item.bullets.map(line=><li key={line}><CircleCheck/>{line}</li>)}</ul>
 <Contribution id={item.id}/><Inside index={i}/>{item.study&&<details className="inside"><summary>Scope and limitations</summary><p>{item.study.limit}</p></details>}<Chips tags={item.tags}/><div className="repo">
 {item.live&&<a className="study-link" href={item.live} {...outside}>{item.id==='supply'?'Open LK Supply ↗':item.id==='zara-ai'?'Open Zara AI ↗':item.id==='opsflow-ai'?'Open OpsFlow AI ↗':item.id==='suwadora'?'Open SuwaDora ↗':'Visit live store ↗'}</a>}
 {item.id==='suwadora'&&item.live&&<a className="study-link demo-link" href={item.live+'/display'} {...outside}>Live OPD queue ↗</a>}{item.id==='opsflow-ai'&&item.live&&<a className="study-link demo-link" href={item.live+'#demo'} {...outside}>Explore demo ↗</a>}
 {item.study&&<Link href={workPath(item.id)} className="study-link">Read case study</Link>}
 {i===0&&<Link href={workPath(item.id,true)} className="study-link demo-link">Try the example</Link>}
 <a href={item.repo.includes('/')?'https://github.com/'+item.repo:p.github+'/'+item.repo} {...outside}><Github/>{item.backend?'Frontend':'View GitHub Repository'}</a>
 {item.backend&&<a href={p.github+'/'+item.backend} {...outside}><Github/>Backend</a>}
 </div></div></ProjectStage>)}</div>
 <div className="center"><a className="btn" href={p.github} {...outside}><Github/>Explore more on GitHub</a></div></div></section>
}
function Journey(){
 return <section id="journey" className="block-section animated-section"><div className="wrap">
 <Heading title="My Journey" sub="From my first web design class to leading an IEEE research team."/>
 <Timeline/>
 <div className="community">
 <Heading title="Beyond the classroom"/>
 <article className="card extra xtreme-card">
 <div className="xtreme-photos">
 <img src={xtremeCoding} width="2048" height="1365" alt="IEEEXtreme 20.0 participants working together on laptops" loading="lazy"/>
 <img src={xtremePoster} width="1280" height="1600" alt="IEEEXtreme 20.0 Sri Lanka Section thank-you poster with the participant group photo" loading="lazy"/>
 </div>
 <div className="event-text"><h3>IEEEXtreme 20.0</h3><p>I competed in IEEEXtreme, a 24-hour programming competition. Outside competitions, I enjoy experimenting with Arduino robotics.</p>
 <a className="example" href="#experience">Explore my IEEE roles <span aria-hidden="true">↗</span></a></div>
 </article></div></div></section>
}
function Credentials(){
 return <section id="credentials" className="block-section"><div className="wrap"><Heading title="Licenses & Certifications"/>
 <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
 {credentials.map(([title,org,date,url,id])=><article key={title} className="card pad flex flex-col">
 <div className="meta"><Award/>Issued {date}</div><h3>{title}</h3><p>{org}</p>
 {id&&<small>Credential ID {id}</small>}
 {url&&<a href={url} {...outside} className="mt-auto pt-4 font-semibold text-purple-300 hover:underline" aria-label={'View credential for '+title}>View credential ↗</a>}
 </article>)}
 </div>
 <div className="center"><a href={p.linkedin+'details/certifications/'} {...outside} className="btn"><Linkedin/>View credentials on LinkedIn</a></div>
 </div></section>
}
function Contact({hasCV}:{hasCV:boolean}){
 const [copied,setCopied]=useState(false),[colomboTime,setTime]=useState('')
 const timer=useRef(0)
 useEffect(()=>{
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Colombo',hour:'2-digit',minute:'2-digit'})
  const tick=()=>setTime(fmt.format(new Date()))
  tick()
  const id=window.setInterval(tick,15000)
  return ()=>{window.clearInterval(id);window.clearTimeout(timer.current)}
 },[])
 async function copy(){
  try{await navigator.clipboard.writeText(p.email)}catch{}
  setCopied(true)
  window.clearTimeout(timer.current)
  timer.current=window.setTimeout(()=>setCopied(false),2600)
 }
 return <section id="contact" className="block-section"><div className="wrap contact-wrap">
  <div className="contact-badge"><span className="label status-pill"><i/>Available for Software Engineering &amp; AI Internships · {new Date().getFullYear()}</span></div>
  <Heading title="Let’s build something meaningful." sub={p.contact}/>
  <div className="contact-email-card">
   <div className="contact-mail-icon" aria-hidden="true"><Mail/></div>
   <a className="contact-email-link" href={'mailto:'+p.email}>{p.email}</a>
   <div className="contact-card-actions">
    <a className="btn primary" href={'mailto:'+p.email}>Send Email <ArrowUpRight size={17}/></a>
    <button type="button" className={'btn copy-pill'+(copied?' is-copied':'')} onClick={copy}>
     {copied?<><Check size={17}/>Copied</>:<><Copy size={17}/>Copy Email</>}
    </button>
   </div>
  </div>
  <div className="flex flex-wrap justify-center gap-3">
   <a className="btn" {...outside} href={p.linkedin}><Linkedin/>Connect on LinkedIn</a>
   {hasCV&&<a className="btn" href={p.cvs[0].href} download><Download/>Download CV (PDF)</a>}
   <a className="btn" {...outside} href={p.github}><Github/>Explore my GitHub</a>
  </div>
  <p className="location"><MapPin size={17}/>{p.location}{colomboTime&&<> · {colomboTime} IST (UTC+5:30)</>}</p>
 </div></section>
}
function Demo(){
 const [lang,L]=useState(0),[step,S]=useState(0),[available,A]=useState<boolean|null>(null)
 const reset=()=>{S(0);A(null)}
 return <section className="card pad demo" id="demo">
 <span className="org">Simulation · Fictional data · No live orders</span>
 <h2>Can this cake reach Kandy?</h2>
 <div className="choices">{requests.map(([label,code],i)=><button key={label} lang={code} aria-label={i===1?'Sinhala':label} aria-pressed={lang===i} onClick={()=>{L(i);reset()}}>{label}</button>)}</div>
 <blockquote lang={requests[lang][1]}>{requests[lang][2]}</blockquote>
 <div aria-live="polite" className="stage">
 <div className="org">Step {step+1} of 4</div>
 {step===0?<><h3>Read the request</h3><p>Chocolate cake · Under Rs. 5,000 · Kandy</p></>:step===1?<><h3>Compare prices</h3><p><em>Cocoa cake · Rs. 4,200</em> fits the budget.</p><p>Truffle cake · Rs. 5,300 exceeds the budget.</p></>:step===2?<><h3>Check delivery to Kandy</h3><p>Choose the delivery result for the cocoa cake.</p><div className="choices">{[true,false].map(v=><button key={String(v)} aria-pressed={available===v} onClick={()=>A(v)}>{v?'Available':'Unavailable'}</button>)}</div></>:available?<><h3>Delivery available</h3><p>Cocoa cake Rs. 4,200 + delivery Rs. 350</p><p><em>Total · Rs. 4,550</em></p><p>No order placed.</p></>:<><h3>Delivery unavailable</h3><p>I found a cake within your budget, but delivery to Kandy is unavailable. Would you like to try another city?</p></>}
 </div>
 <div className="flex flex-wrap gap-2"><button className="btn" disabled={!step} onClick={()=>S(step-1)}>Back</button><button className="btn primary" disabled={step===3||step===2&&available===null} onClick={()=>S(step+1)}>Next</button><button className="btn" onClick={reset}><RotateCcw/>Reset</button></div>
 </section>
}
function Study({index}:{index:number}){
 const item=projects[index],study=item.study!
 return <main className="case wrap" id="case">
  <Link className="example back-link" href={'/#'+item.id}>← Back to {item.name}</Link>
  <h1>{item.name}</h1>
  <div className="case-sub">
   <p className="org">{item.subtitle}{item.date?' · '+item.date:''}</p>
   <span className="case-pill">Case Study</span>
  </div>
  <Chips tags={item.tags}/>
  <div className="actions flex gap-3 flex-wrap">
   {item.live&&<a className="btn primary" href={item.live} {...outside}>{item.id==='supply'?'Open LK Supply ↗':item.id==='zara-ai'?'Open Zara AI ↗':item.id==='opsflow-ai'?'Open OpsFlow AI ↗':item.id==='suwadora'?'Open SuwaDora ↗':'Visit live store ↗'}</a>}
   {item.id==='suwadora'&&item.live&&<a className="study-link demo-link btn" href={item.live+'/display'} {...outside}>Live OPD queue ↗</a>}
   {item.id==='opsflow-ai'&&item.live&&<a className="btn" href={item.live+'#demo'} {...outside}>Explore demo ↗</a>}
   {!index&&<a className="btn primary" href="#demo">Try the example</a>}
   <a className="btn" {...outside} href={item.repo.includes('/')?'https://github.com/'+item.repo:p.github+'/'+item.repo}><Github/>View code</a>
  </div>
  <CaseShowcase index={index}/>
  <Engineering key={item.id} id={item.id}/>
  <div className="study-metrics" aria-label="Key engineering highlights">
   {study.metrics.map(([headline,detail])=><div key={headline} className="metric-card">
    <strong>{headline}</strong>
    <span>{detail}</span>
   </div>)}
  </div>
  <ol className="study-flow">{study.steps.map((step,idx)=><li key={step}><span>{idx+1}.</span> {step}</li>)}</ol>
  <div className="study-columns">
   <article className="card pad study-panel">
    <h2>Engineering decision<span>.</span></h2>
    <p>{study.decision}</p>
   </article>
   <article className="card pad study-panel">
    <h2>Honest limits<span>.</span></h2>
    <p>{study.limit}</p>
   </article>
  </div>
  <article className="card pad study-context">
   <div><h3>The problem</h3><p>{study.problem}</p></div>
   <div><h3>What I built</h3><p>{item.bullets.join(' ')}</p></div>
  </article>
  {index===0&&<Demo/>}
  <Link className="example back-link" href={'/#'+item.id}>← Back to projects</Link>
 </main>
}
export default function Portfolio({slug,hasCV=false,hasDuothan=false,hasOpenDay=false}:{hasOpenDay?:boolean,slug?:string,hasCV?:boolean,hasDuothan?:boolean}){
 const index=projects.findIndex(project=>project.study && project.id===slug)
 const [up,setUp]=useState(false)
 useEffect(()=>{
  const scroll=()=>setUp(window.scrollY>490)
  scroll();window.addEventListener('scroll',scroll,{passive:true})
  return()=>window.removeEventListener('scroll',scroll)
 },[])
 useEffect(()=>{
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}),{rootMargin:'40px'})
 document.querySelectorAll('.section-head,.card').forEach(el=>observer.observe(el))
 return()=>observer.disconnect()
 },[index])
 return <><Effects home={index<0}/><Header study={index>=0}/>{index<0?<main><Hero hasCV={hasCV}/><About/><Research/><Experience hasOpenDay={hasOpenDay} hasDuothan={hasDuothan}/><Skills/><Projects/><Journey/><Credentials/><Contact hasCV={hasCV}/></main>:<Study index={index}/>}
 <footer><Horizon/><div className="wrap">{index>=0?<Link className="brand" href="/#hero">{p.name}</Link>:<a className="brand" href="#hero">{p.name}</a>}<nav aria-label="Footer">{nav.map((n,i)=>index>=0?<Link key={n} href={'/#'+links[i]}>{n}</Link>:<a key={n} href={'#'+links[i]}>{n}</a>)}</nav><p>© {new Date().getFullYear()} {p.name}</p></div></footer>
 {up&&<a className="top" aria-label="Back to top" href={index>=0?'#case':'#hero'}><ArrowUp/></a>}</>
}
