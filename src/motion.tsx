import {basePath} from './basePath'
import {useEffect, useState, useRef, type CSSProperties} from 'react'
import {Shirt, BrainCircuit, ScanFace, CodeXml, Database, Smartphone, Wrench, Server, Network, Languages, UserCheck, Workflow, Cloud, TestTube2, Braces, GitPullRequest, ChartScatter, ScanLine, Boxes, Waypoints, type LucideIcon} from 'lucide-react'
import {
 siHtml5,siCss,siPython,siJavascript,siNextdotjs,siTypescript,siModelcontextprotocol,siNvidia,
 siGooglegemini,siOpenjdk,siDart,siReact,siTailwindcss,siVite,siFramer,siFlutter,
 siFastapi,siFlask,siSpringboot,siDotnet,siNodedotjs,siExpress,siSqlalchemy,siSpring,
 siMongodb,siPostgresql,siMysql,siFirebase,siJsonwebtokens,siGit,siGithub,siDocker,siJenkins,
 siPytest,siOpencv,siScikitlearn,type SimpleIcon
} from 'simple-icons'
import {skills,profile,journey} from './content'

function CSharpIcon(){
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
  <path strokeWidth="1.5" d="M12 1 22 6.5v11L12 23 2 17.5v-11Z"/>
  <path strokeWidth="2.2" d="M12 8.5a4.5 4.5 0 1 0 0 7"/>
  <path strokeWidth="1.3" d="m15.5 9-1 6m4-6-1 6M13.5 11h6m-6.5 2h6"/>
 </svg>
}

const marks:Record<string,[SimpleIcon|LucideIcon|typeof CSharpIcon|string,string]> = {
 SignalR:[Network,'#ba9aff'],'Entity Framework Core':[Database,'#b592ff'],Neon:[Database,'#5bf5b5'],Vercel:[Cloud,'white'],Render:[Server,'#a4a1ff'],
 MongoDB:[siMongodb,'#65dc91'],MediaPipe:[ScanFace,'#72d2ef'],'Virtual try-on':[Shirt,'#de9aff'],
 'LLM APIs':[BrainCircuit,'#72e0bc'],'Model Context Protocol (MCP)':[siModelcontextprotocol,'white'],
 'Tool calling':[Workflow,'#9c93ff'],'DeepSeek via NVIDIA API':[siNvidia,'#85cf0b'],
 'Google Gemini':[siGooglegemini,'#6aa3ff'],'Multilingual assistants':[Languages,'#ffad4e'],
 'Human approval workflows':[UserCheck,'#65dacf'],
 HTML5:[siHtml5,'#f46030'],CSS3:[siCss,'#a875ff'],Python:[siPython,'#60afff'],
 JavaScript:[siJavascript,'#f7df1e'],TypeScript:[siTypescript,'#368bed'],Java:[siOpenjdk,'#ff7050'],
 'C#':[CSharpIcon,'#bd95ff'],SQL:[Database,'#67c9ff'],Dart:[siDart,'#21baff'],
 React:[siReact,'#61dafb'],'Next.js':[siNextdotjs,'white'],'Tailwind CSS':[siTailwindcss,'#29c7ed'],
 Vite:[siVite,'#ad6aff'],'Framer Motion':[siFramer,'#ff66a3'],Flutter:[siFlutter,'#38bcf6'],
 FastAPI:[siFastapi,'#24c4ad'],Flask:[siFlask,'white'],'Spring Boot':[siSpringboot,'#75cf55'],
 'ASP.NET Core Web API':[siDotnet,'#ac8cff'],'Node.js':[siNodedotjs,'#72c954'],
 'Express.js':[siExpress,'white'],'REST APIs':[Braces,'#a438ff'],SQLAlchemy:[siSqlalchemy,'#ff6755'],
 'Spring Data JPA':[siSpring,'#6dca46'],PostgreSQL:[siPostgresql,'#68afec'],MySQL:[siMysql,'#4bb9df'],
 'Firebase Authentication':[siFirebase,'#ff9b31'],'Microsoft Azure':[Cloud,'#54bfff'],'Cloud Firestore':[Cloud,'#fabb31'],
 JWT:[siJsonwebtokens,'#f56dcc'],Alembic:[GitPullRequest,'#9f98ff'],
 Git:[siGit,'#f35b38'],GitHub:[siGithub,'white'],Docker:[siDocker,'#33a0ff'],
 'Docker Compose':[Boxes,'#6dc1ff'],Jenkins:[siJenkins,'#f47263'],'CI/CD':[Network,'#a438ff'],
 pytest:[siPytest,'#50b6f8'],'API testing':[TestTube2,'#ff9956'],OpenCV:[siOpencv,'#5cdc81'],
 'scikit-learn':[siScikitlearn,'#ffaf51'],'Support vector machines (SVM)':[ChartScatter,'#6dc1ff'],
 'Histogram of oriented gradients (HOG)':[ScanLine,'#cf98ff']
}
function SkillMark({name}:{name:string}){
 const [Mark,color]=marks[name]??[Waypoints,'#a438ff']
 return <li className="skill-tile">
 <span aria-hidden="true" style={{color}}>{typeof Mark==='string'?Mark:'path' in Mark?
 <svg viewBox="0 0 24 24" fill="currentColor"><path d={Mark.path}/></svg>:
 <Mark/>}</span>{name}</li>
}
const descriptions=[
 'I connect language models to tools and ask for confirmation before an assistant changes stored data.',
 'I use MediaPipe for in-browser measurement estimates in LUMA and OpenCV for image processing.',
 'I use TypeScript for browser interfaces, Python for AI experiments and Dart for mobile apps.',
 'I build responsive web interfaces with React and Next.js, and mobile screens with Flutter.',
 'I connect app screens to services that handle bookings, inventory and conversations.',
 'SuwaDora stores bookings in Neon PostgreSQL via Entity Framework Core and uses Firebase Authentication for sign-in.',
 'I deploy SuwaDora’s Next.js portal on Vercel and its ASP.NET Core API on Render. LUMA runs on Microsoft Azure App Service.'
]
export function SkillLanes(){
 const [active,set]=useState(0)
 const panel=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const root=panel.current!
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false, timer=0
  function schedule(){
   clearTimeout(timer)
   if(!visible || document.hidden || reduced.matches || root.querySelector(':focus-visible'))return
   timer=window.setTimeout(()=>{
    set(current=>(current+1)%skills.length)
    schedule()
   },5000)
  }
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   schedule()
  })
  observer.observe(root)
  function afterFocus(){queueMicrotask(schedule)}
  root.addEventListener('focusin',afterFocus)
  root.addEventListener('focusout',afterFocus)
  root.addEventListener('click',schedule)
  reduced.addEventListener('change',schedule)
  document.addEventListener('visibilitychange',schedule)
  return ()=>{
   visible=false
   clearTimeout(timer)
   observer.disconnect()
   root.removeEventListener('focusin',afterFocus)
   root.removeEventListener('focusout',afterFocus)
   root.removeEventListener('click',schedule)
   reduced.removeEventListener('change',schedule)
   document.removeEventListener('visibilitychange',schedule)
  }
 },[])
 const icons=[BrainCircuit,ScanFace,CodeXml,Smartphone,Server,Database,Wrench]
 return <div ref={panel} className="workbench">
  <div className="tool-menu" role="group" aria-label="Choose a technology area">
   {skills.map(([label],i)=>{
    const Icon=icons[i]
    return <button type="button" key={label} aria-pressed={active===i} aria-controls="tool-detail" onClick={()=>set(i)}><Icon/>{label}<span aria-hidden="true">↗</span></button>
   })}
  </div>
  <div className="tool-glass" id="tool-detail" aria-live="off">
   {skills.map(([name,tags,link,repo],i)=><article key={name} aria-hidden={i!==active}><small>0{i+1}　/　0{skills.length}</small>
    <h3>{name}</h3><p>{descriptions[i]}</p>
    <ul>{tags.split(',').map(t=><SkillMark key={t} name={t}/>)}</ul>
    {link&&<a className="example" href={profile.github+'/'+repo} target="_blank" rel="noopener noreferrer">{link} ↗</a>}
   </article>)}
  </div>
 </div>
}

const memories:Record<string,string>={
 'Feb 2026':'research-team.webp','May 2026':'technovac-group.jpg','Aug 2026':'duothan-group.jpg'
}
export function Timeline(){
 const [index,set]=useState(()=>Math.max(0,journey.findIndex(([date])=>date==='Feb 2026')))
 const [date,title,note]=journey[index]
 const rail=useRef<HTMLDivElement>(null)
 function choose(i:number){
  set(i)
  const track=rail.current!
  const target=track.children[i] as HTMLElement
  track.scrollLeft=target.offsetLeft+(target.offsetWidth-track.clientWidth)/2
 }
 return <div className="chapters">
  <div ref={rail} className="year-rail" role="group" aria-label="Choose a milestone">
   {journey.map(([when,label],i)=><button key={when} aria-label={when+' · '+label} aria-pressed={index===i} onClick={()=>choose(i)}>
    {when}<i/><small>{['First course','University','Research','Event chair','Director','Internship','Graduation'][i]}</small>
   </button>)}
  </div>
  <article className="chapter" aria-live="polite">
   <div key={date}><small>{date}　·　0{index+1} / 0{journey.length}</small><h3>{title}</h3><p>{note}</p>
    {date==='Now'&&<a href="#contact">Get in touch ↗</a>}
   </div>
   {memories[date]?<img key={title} src={basePath+'/assets/'+memories[date]} alt={title} loading="lazy"/>:<b aria-hidden="true">{date.split(' ')[date.startsWith('Jun')?1:0]}</b>}
  </article>
  <div className="chapter-nav">
   <button disabled={!index} onClick={()=>choose(index-1)}>← Previous</button>
   <button disabled={index===journey.length-1} onClick={()=>choose(index+1)}>Next →</button>
  </div>
 </div>
}

const symbols=['{ }','✓','[ ]','</>','MCP','AI','API','200 OK','=>','SQL','Git','01','( )','<>','TS']
export function Ambient(){
 return <div className="ambient" aria-hidden="true">{symbols.map((s,i)=>
 <span key={s} style={{left:(2+(i*31)%96)+'%',animationDelay:-(i*6.13%26)+'s',animationDuration:22+i%7*2+'s'} as CSSProperties}>{s}</span>)}</div>
}

// Keep pointer measurements on a stationary parent so the tilted face never
// changes the coordinate system used for the next frame.
export function ProjectStage({id,children}:{id:string,children:React.ReactNode}){
 const pending=useRef(0)
 const cancel=()=>{cancelAnimationFrame(pending.current);pending.current=0}
 useEffect(()=>()=>cancelAnimationFrame(pending.current),[])

 function track(event:React.PointerEvent<HTMLElement>){
  if(event.pointerType==='touch')return
  const {currentTarget:stage,clientX,clientY}=event
  if(!stage.dataset.hover)stage.dataset.hover='true'
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  cancel()
  pending.current=requestAnimationFrame(()=>{
   const box=stage.getBoundingClientRect()
   const x=Math.max(-1,Math.min(1,2*(clientX-box.left)/box.width-1))
   const y=Math.max(-1,Math.min(1,2*(clientY-box.top)/box.height-1))
   stage.style.setProperty('--pitch',(-y*3.2).toFixed(2)+'deg')
   stage.style.setProperty('--yaw',(x*4.6).toFixed(2)+'deg')
  })
 }
 function reset(event:React.PointerEvent<HTMLElement>){
  cancel()
  const stage=event.currentTarget
  delete stage.dataset.hover
  stage.style.removeProperty('--pitch')
  stage.style.removeProperty('--yaw')
 }
 return <article className="project-stage" id={id} onPointerEnter={track} onPointerMove={track}
  onPointerLeave={reset} onPointerCancel={reset}>
  <div className="card project">{children}</div>
 </article>
}
