'use client'
const flowCover='/assets/flow-cover.webp'
const xtremeCoding='/assets/ieeextreme-coding.webp'
const xtremePoster='/assets/ieeextreme-poster.webp'
const technoGroup='/assets/technovac-group.jpg'
const technoPresenter='/assets/technovac-presenter.jpg'
const technoAudience='/assets/technovac-audience.jpg'
const jamborieeePhoto='/assets/jamborieee-zone-b.jpg'
const duothanGroup='/assets/duothan-group.jpg'
const duothanLogo='/assets/duothan-logo.jpg'
import { ResearchPosters } from './ResearchPosters'
import { HeroWaves } from './HeroWaves'
import { useState, useEffect, useRef } from 'react'

import { Gamepad2, Rocket, Menu, X, Github, Linkedin, CircleCheck, GraduationCap, Award, MapPin, Users, BookOpen, CalendarDays, Mic2, Network, Download, ArrowUp, ShoppingBag, MessageCircle, Truck, Warehouse, ClipboardCheck, PackageCheck, Wallet, ChartPie, Receipt, Hospital, Ticket, CalendarCheck, Wheat, Store, Car, FileSearch, ListChecks, RotateCcw } from 'lucide-react'
import {siHtml5,siCss,siPython,siJavascript,siNextdotjs,siTypescript} from 'simple-icons'
import {profile as p,nav,leadership,credentials,projects,requests} from './content'
import {SkillLanes, Timeline, Ambient, ProjectStage} from './motion'


const outside={target:'_blank',rel:'noopener noreferrer'}
const home='/'
const work=(id:string,demo=false)=>'/work/'+id+(demo?'#demo':'')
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
 <a className="brand" href={home+'#hero'}>{p.short}</a>
 <button ref={toggle} className="toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 <nav id="menu" aria-label="Main" className={open?'open':''}>{nav.map((name,i)=><a key={name} aria-current={(!study&&active===links[i])||(study&&i===3)?'location':undefined} href={home+'#'+links[i]}>{name}</a>)}</nav>
 </header>
}
function Role(){
 const [label,setLabel]=useState(p.roles[0])
 const paused=useReducedMotion()
 useEffect(()=>{
 if(paused)return
 let i=0,n=p.roles[0].length,back=true,timer:number
 function tick(){
  n+=back?-1:1
  setLabel(p.roles[i].slice(0,n))
  let delay=back?34:69
  if(!n){i=(i+1)%p.roles.length;back=false;delay=150}
  else if(n===p.roles[i].length){back=true;delay=2700}
  timer=window.setTimeout(tick,delay)
 }
 setLabel(p.roles[0]); timer=window.setTimeout(tick,3100)
 return()=>clearTimeout(timer)
 },[paused])
 return <div className={'role '+(paused?'paused':'')}><span className="sr-only">{p.roles.join(', ')}</span><span aria-hidden="true">{label}</span></div>
}
function Hero({hasCV}:{hasCV:boolean}){
 const [failed,setFailed]=useState(false)
 const still=useReducedMotion()
 return <section id="hero" className={still?'hero-still':''}><HeroWaves paused={still}/><div className="wrap hero-layout">
  <div className="hero-text"><div className="label"><i/>{p.label}</div>
  <h1>Hi, I’m <em>Darsha<br/>Chamika<br className="mobile-name"/> Sudusinghe</em></h1>
  <Role/><p>{p.intro}</p>
  <div className="actions flex flex-wrap gap-3">{hasCV && p.cvs.map(c=><a className="btn primary" key={c.label} href={c.href} download="Darsha_Chamika_CV.pdf"><Download/>{c.label}</a>)}
  <a className="btn primary" href="#projects"><Rocket/>View Projects</a><a className="btn" href={p.linkedin} {...outside}><Linkedin/>Connect on LinkedIn</a></div>
  <div className="social flex gap-4"><a href={p.github} aria-label="GitHub" {...outside}><Github/></a><a href={p.linkedin} aria-label="LinkedIn" {...outside}><Linkedin/></a></div>
  
  </div>
  <div className="portrait">{failed?<b>DCS</b>:<img src={p.portrait} width="1023" height="1537" fetchPriority="high" alt={p.name} onError={()=>setFailed(true)}/>}</div>
 </div></section>
}
function Heading({tag,title,sub}:{tag:string,title:string,sub?:string}){
 return <div className="section-head"><span className="kicker">// {tag}</span><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>
}
function Chips({tags}:{tags:string}){return <div className="chips">{tags.split(',').map(t=><span key={t}>{t}</span>)}</div>}
function About(){
 const facts=[projects.length,credentials.length,leadership.length,p.graduation,p.location]
 return <section id="about" className="block-section"><div className="wrap">
 <Heading tag="about" title="About Me"/>
 <div className="about-grid"><article className="card bio">
 <p>I’m <strong>{p.name}</strong>, a third-year <em>Management Information Systems undergraduate</em> at <strong>{p.university}</strong> in Sri Lanka. I chose MIS because I wanted to understand how businesses make decisions and how software can help.</p>
 <p>In <a href="#zara-ai">Zara AI</a>, finding a product is only half the job. The assistant also checks whether it can reach the customer. In <a href="#opsflow-ai">OpsFlow AI</a>, a manager reviews a recovery plan before the system creates a mock order. I like building the checks between an AI suggestion and the action that follows.</p>
 <p>Alongside my projects, I coordinate student research and technical learning through the <strong>IEEE Computer Society at NSBM</strong>. I’m also interested in robotics and experimenting with Arduino.</p>
 <p><em>Open to software engineering and AI engineering internships.</em></p>
 <div className="flex gap-3 items-center degree"><GraduationCap/><div>{p.degree}<br/>{p.university} · 2025–2028 (expected)</div></div></article>
 <div className="stats">{[Rocket,Award,Users,GraduationCap,MapPin].map((Icon,i)=><div key={i} className="card stat"><Icon/><b>{facts[i]}</b><span>{['Featured projects','Credentials','IEEE roles','Expected graduation','Based in'][i]}</span></div>)}</div>
 </div></div></section>
}
function Experience({hasDuothan,hasOpenDay}:{hasDuothan:boolean,hasOpenDay:boolean}){
 return <section id="experience" className="block-section"><div className="wrap"><Heading tag="experience" title="Experience & Leadership" sub="Student leadership and volunteering at NSBM."/>
 <div className="pairs">{leadership.map(([role,org,date,body,tags],i)=>{
 const Icon=[BookOpen,GraduationCap,CalendarDays,Network,Mic2,Users,Gamepad2][i]
 return <article key={role} className="card pad flex flex-col">
 {role==='Programme Team Member, IEEE DAY NSBM 2026'&&
  <div className="mb-5 grid gap-2">
   <a href="/assets/ieee-day-group.webp" {...outside}>
    <img className="w-full rounded-xl" src="/assets/ieee-day-group.webp" width="1280" height="506" alt="IEEE DAY NSBM 2026 group outside NSBM Green University" loading="lazy"/>
   </a>
   <a href="/assets/ieee-day-team.webp" {...outside}>
    <img className="w-full rounded-xl" src="/assets/ieee-day-team.webp" width="1280" height="720" alt="IEEE Day team selfie in an NSBM classroom" loading="lazy"/>
   </a>
  </div>}
 {hasOpenDay && role==='Volunteer, NSBM Open Day 2026'&&
  <div className="mb-5 grid grid-cols-[27fr_40fr] items-center gap-2">
   <a href="/assets/open-day.webp" {...outside}>
    <img className="w-full rounded-xl" src="/assets/open-day.webp" width="1152" height="1280" alt="Volunteers and visitors at the IEEE booth on NSBM Open Day" loading="lazy"/>
   </a>
   <a href="/assets/open-day-team.webp" {...outside}>
    <img className="w-full rounded-xl" src="/assets/open-day-team.webp" width="1280" height="960" alt="Open Day volunteer team in the NSBM campus lobby" loading="lazy"/>
   </a>
  </div>}
 {role==='Event Chair, TechnoVac 3.0'&&<div className="technovac-photos">
 <img src={technoGroup} width="1536" height="805" alt="TechnoVac 3.0 group beneath the IEEE logo" loading="lazy"/>
 <img src={technoPresenter} width="1536" height="809" alt="Workshop presenter demonstrating code on the projector" loading="lazy"/>
 <img src={technoAudience} width="1536" height="802" alt="TechnoVac participants following the workshop on their laptops" loading="lazy"/>
 </div>}
 {role==='Programme Team Member, JAMBORIEEE Zone B'&&<img className="jamborieee-photo" src={jamborieeePhoto} width="1536" height="864" alt="Group on stage at the JamborIEEE 2026 Zone B closing ceremony" loading="lazy"/>}
 {hasDuothan && role==='Programme Director, Duothan 6.0'&&<div className="duothan-photos">
 <img src={duothanGroup} width="1536" height="864" alt="Duothan 6.0 group photo with winner and runner-up boards at IEEE" loading="lazy"/>
 <img src={duothanLogo} width="1536" height="1536" alt="Duothan 6.0 event logo" loading="lazy"/>
 </div>}
 {role==='Research Committee Lead'&&<ResearchPosters/>}
 <div className="meta"><Icon/>{date}</div><h3>{role}</h3><div className="org">{org}</div><p className="grow">{body}</p><Chips tags={tags}/></article>})}</div>
 </div></section>
}
function Skills(){
 return <section id="skills" className="block-section animated-section"><Ambient/><div className="wrap">
 <Heading tag="toolbox" title="Toolbox & Expertise" sub="Languages, frameworks and tools I use in my projects."/>
 <div className="logos">{[siHtml5,siCss,siPython,siJavascript,siNextdotjs,siTypescript].map((s,i)=><div key={s.title} className="card"><svg aria-hidden="true" viewBox="0 0 24 24" fill={i===4?'white':['#F8693E','#729aff','#61b0f4','#f7df1e','','#458fea'][i]}><path d={s.path}/></svg>{i===1?'CSS3':s.title}</div>)}</div>
 <SkillLanes/></div></section>
}
const designs=[[MessageCircle,ShoppingBag,Truck],[Warehouse,ClipboardCheck,PackageCheck],[ChartPie,Wallet,Receipt],[CalendarCheck,Hospital,Ticket],[Wheat,Truck,Store],[Car,FileSearch,ListChecks],[BookOpen,MessageCircle,ListChecks]]
function Artwork({index}:{index:number}){
 const color=['#a239f5','#74d7ff','#b8a2ff','#5ef7cb','#ffbd67','#95aaff','#a98cff'][index]
 const icons=designs[index]
 return <div className="art" style={{'--ink':color} as React.CSSProperties}>
 <svg viewBox="0 0 400 192" aria-hidden="true" fill="none">
 <defs><pattern id={'grid'+index} width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" stroke="currentColor" opacity=".11"/></pattern></defs>
 <rect width="400" height="192" fill={'url(#grid'+index+')'}/>
 {[95,118,140].map(r=><ellipse key={r} cx="200" cy="99" rx={r*1.6} ry={r*.52} transform={'rotate('+(index%2?12:-12)+' 200 99)'} stroke="currentColor" opacity=".13"/>)}
 <path d="M65 105 H111 Q118 105 118 98 V89 Q118 82 125 82 H275 Q282 82 282 89 V98 Q282 105 289 105 H335" stroke="currentColor" strokeDasharray="4 4"/>
 {icons.map((Icon,j)=>{const size=j===1?84:54, x=70+130*j,y=j===1?82:105;return <g key={j} transform={'translate('+x+' '+y+')'}><rect x={-size/2} y={-size/2+5} width={size} height={size} rx={size*.25} stroke="currentColor" opacity=".3" fill="black"/><rect x={-size/2} y={-size/2} width={size} height={size} rx={size*.25} fill="#0c1110" stroke="currentColor" strokeOpacity=".75"/><Icon size={size*.5} x={-size*.25} y={-size*.25} strokeWidth={1.5}/></g>})}
 </svg>
 <span>PROJECT 0{index+1}</span></div>
}
function Projects(){
 return <section id="projects" className="block-section animated-section"><Ambient/><div className="wrap">
 <Heading tag="featured work" title="Featured Projects" sub="AI assistants, mobile apps and backend systems."/>
 <div className="projects">{projects.map((item,i)=><ProjectStage key={item.id} id={item.id}>
 {item.id==='flow'?<img src={flowCover} width="1000" height="480" loading="lazy" style={{display:'block',width:'100%',height:'auto'}} alt="Flow app concept preview with its wave logo, sample spending summary and Ripple assistant"/>:<Artwork index={i}/>}<div className="proj-body"><h3>{item.name}</h3><div className="org">{item.subtitle}</div>{item.date&&<small>{item.date}</small>}
 <ul>{item.bullets.map(line=><li key={line}><CircleCheck/>{line}</li>)}</ul>
 <Chips tags={item.tags}/><div className="repo">
 {item.study&&<a href={work(item.id)} className="study-link">Read case study</a>}
 {i===0&&<a href={work(item.id,true)} className="study-link demo-link">Try the example</a>}
 <a href={p.github+'/'+item.repo} {...outside}><Github/>{item.backend?'Frontend':'View GitHub Repository'}</a>
 {item.backend&&<a href={p.github+'/'+item.backend} {...outside}><Github/>Backend</a>}
 </div></div></ProjectStage>)}</div>
 <div className="center"><a className="btn" href={p.github} {...outside}><Github/>Explore more on GitHub</a></div></div></section>
}
function Journey(){
 return <section id="journey" className="block-section animated-section"><Ambient/><div className="wrap">
 <Heading tag="journey" title="My Journey" sub="From my first web design course to building AI assistants."/>
 <Timeline/>
 <div className="community">
 <Heading tag="community" title="Beyond the classroom"/>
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
 return <section id="credentials" className="block-section"><div className="wrap"><Heading tag="certifications" title="Credentials"/>
 <div className="pairs">{credentials.map(([title,org,date])=><article key={title} className="card pad"><div className="meta"><Award/>{date}</div><h3>{title}</h3><p>{org}</p></article>)}</div>
 <div className="center"><a href={p.linkedin} {...outside} className="btn"><Linkedin/>View credentials on LinkedIn</a></div>
 </div></section>
}
function Contact(){
 return <section id="contact" className="block-section"><div className="wrap">
 <Heading tag="contact" title="Let’s build something useful." sub={p.contact}/>
 <div className="flex flex-wrap justify-center gap-4"><a className="btn primary" {...outside} href={p.linkedin}><Linkedin/>Connect on LinkedIn</a><a className="btn" {...outside} href={p.github}><Github/>Explore my GitHub</a></div>
 <p className="location"><MapPin size={18}/>{p.location}</p></div></section>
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
 return <main className="case wrap" id="case"><a className="example" href={home+'#'+item.id}>Back to {item.name}</a>
 <h1>{item.name}</h1><p className="org">{item.subtitle}</p>
 <div className="actions flex gap-3 flex-wrap">{!index&&<a className="btn primary" href={work(item.id,true)}>Try the example</a>}<a className="btn" {...outside} href={p.github+'/'+item.repo}><Github/>View code</a></div>
 <h2>The problem</h2><p>{study.problem}</p><h2>What I built</h2><p>{item.bullets.join(' ')}</p>
 <ol className="process">{study.steps.map(step=><li key={step}>{step}</li>)}</ol>
 <h2>Engineering decision</h2><p>{study.decision}</p><h2>Limits</h2><p>{study.limit}</p>
 {index===0&&<Demo/>}
 <a className="example" href={home+'#'+item.id}>Back to projects</a></main>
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
 return <><Header study={index>=0}/>{index<0?<main><Hero hasCV={hasCV}/><About/><Experience hasOpenDay={hasOpenDay} hasDuothan={hasDuothan}/><Skills/><Projects/><Journey/><Credentials/><Contact/></main>:<Study index={index}/>}
 <footer><div className="wrap"><a className="brand" href={home+'#hero'}>{p.name}</a><nav aria-label="Footer">{nav.map((n,i)=><a key={n} href={home+'#'+links[i]}>{n}</a>)}</nav><p>© {new Date().getFullYear()} {p.name}</p></div></footer>
 {up&&<a className="top" aria-label="Back to top" href={index>=0?work(projects[index].id):'#hero'}><ArrowUp/></a>}</>
}
