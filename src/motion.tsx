import {basePath} from './basePath'
import {useEffect, useRef, type CSSProperties} from 'react'
import {BrainCircuit, ScanFace, CodeXml, Database, Smartphone, Wrench, Server, Network, Languages, UserCheck, Workflow, Cloud, TestTube2, Braces, GitPullRequest, ChartScatter, ScanLine, Boxes, Waypoints, type LucideIcon} from 'lucide-react'
import {
 siHtml5,siCss,siPython,siJavascript,siNextdotjs,siTypescript,siModelcontextprotocol,siNvidia,
 siGooglegemini,siOpenjdk,siDart,siReact,siTailwindcss,siVite,siFramer,siFlutter,
 siFastapi,siFlask,siSpringboot,siDotnet,siNodedotjs,siExpress,siSqlalchemy,siSpring,
 siPostgresql,siMysql,siFirebase,siJsonwebtokens,siGit,siGithub,siDocker,siJenkins,
 siPytest,siOpencv,siScikitlearn,type SimpleIcon
} from 'simple-icons'
import {skills,projects,profile,journey} from './content'

const marks:Record<string,[SimpleIcon|LucideIcon|string,string]> = {
 'LLM APIs':[BrainCircuit,'#72e0bc'],'Model Context Protocol (MCP)':[siModelcontextprotocol,'white'],
 'Tool calling':[Workflow,'#9c93ff'],'DeepSeek via NVIDIA API':[siNvidia,'#85cf0b'],
 'Google Gemini':[siGooglegemini,'#6aa3ff'],'Multilingual assistants':[Languages,'#ffad4e'],
 'Human approval workflows':[UserCheck,'#65dacf'],
 HTML5:[siHtml5,'#f46030'],CSS3:[siCss,'#a875ff'],Python:[siPython,'#60afff'],
 JavaScript:[siJavascript,'#f7df1e'],TypeScript:[siTypescript,'#368bed'],Java:[siOpenjdk,'#ff7050'],
 'C#':['C#','#bd95ff'],SQL:[Database,'#67c9ff'],Dart:[siDart,'#21baff'],
 React:[siReact,'#61dafb'],'Next.js':[siNextdotjs,'white'],'Tailwind CSS':[siTailwindcss,'#29c7ed'],
 Vite:[siVite,'#ad6aff'],'Framer Motion':[siFramer,'#ff66a3'],Flutter:[siFlutter,'#38bcf6'],
 FastAPI:[siFastapi,'#24c4ad'],Flask:[siFlask,'white'],'Spring Boot':[siSpringboot,'#75cf55'],
 'ASP.NET Core Web API':[siDotnet,'#ac8cff'],'Node.js':[siNodedotjs,'#72c954'],
 'Express.js':[siExpress,'white'],'REST APIs':[Braces,'#a438ff'],SQLAlchemy:[siSqlalchemy,'#ff6755'],
 'Spring Data JPA':[siSpring,'#6dca46'],PostgreSQL:[siPostgresql,'#68afec'],MySQL:[siMysql,'#4bb9df'],
 'Firebase Authentication':[siFirebase,'#ff9b31'],'Cloud Firestore':[Cloud,'#fabb31'],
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
function Lane({index,reverse}:{index:number,reverse:boolean}){
 const [name,tags,link,repo]=skills[index]
 const Icon=[BrainCircuit,ScanFace,CodeXml,Smartphone,Server,Database,Wrench][index]
 const tools=tags.split(',')
 const isAI=index===0
 const duration=tools.length*(isAI?4:reverse?4.45:3)
 return <article className={'card lane'+(isAI?' ai-lane':'')}>
  <div className="lane-head">
   <span><Icon/></span><div><h3>{name}</h3>{isAI&&<p>Tools I use to build AI assistants</p>}</div>
  </div>
  <div className="belt" role="group" tabIndex={0} aria-label={name+' skills'}>
   <div className="runner" style={{animationDuration:duration+'s',animationDirection:reverse?'reverse':'normal'}}>
    {[0,1].map(copy=><ul key={copy} aria-hidden={copy===1||undefined}>{tools.map(t=><SkillMark name={t} key={t}/>)}</ul>)}
   </div>
  </div>
  {isAI&&<div className="examples">{projects.slice(0,3).map(project=><a key={project.id} href={'#'+project.id}>{project.study?.example}</a>)}</div>}
  {link&&<a className="example" target="_blank" rel="noopener noreferrer" href={profile.github+'/'+repo}>{link}</a>}
 </article>
}
export function SkillLanes(){
 return <div className="pairs tools">{[0,2,3,4,5,1,6].map((i,n)=><Lane index={i} key={i} reverse={n%2===1}/>)}</div>
}

export function Timeline(){
 const ref=useRef<HTMLOListElement>(null)
 useEffect(()=>{
  const el=ref.current!
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)')
  const items=Array.from(el.children) as HTMLElement[]
  let frame=0
  function paint(){
   frame=0
   const rect=el.getBoundingClientRect()
   const height=window.innerHeight
   const progress=Math.min(rect.height,Math.max(0,height*.59-rect.top))
   const positions=items.map(item=>item.offsetTop)
   const active=positions.reduce((last,top,index)=>top+34<=progress?index:last,-1)
   el.style.setProperty('--progress',String(progress/Math.max(1,rect.height)))
   items.forEach((item,i)=>{
    item.classList.toggle('is-active',i===active)
    item.classList.toggle('reached',positions[i]+34<=progress)
    if(preference.matches||rect.top+positions[i]<height*.94)item.classList.add('arrived')
    else if(rect.top+positions[i]>height+35)item.classList.remove('arrived')
   })
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint)}
  const resize=new ResizeObserver(schedule)
  resize.observe(el)
  paint()
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  preference.addEventListener('change',schedule)
  return()=>{cancelAnimationFrame(frame);resize.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);preference.removeEventListener('change',schedule)}
 },[])
 return <ol className="timeline" ref={ref}>{journey.map(([date,title,note])=>
  <li key={date}><div className="milestone"><span>{date}</span><h3>{title}</h3><p>{note}</p>{date==='Now'?<a href="#contact">Get in touch ↗</a>:date==='Feb 2026'||date==='May 2026'||date==='Aug 2026'?<img className="memory" loading="lazy" alt={title} src={basePath+'/assets/'+(date==='Feb 2026'?'research-team.webp':date==='May 2026'?'technovac-group.jpg':'duothan-group.jpg')}/>:null}</div></li>)}</ol>
}

const symbols=['//','{ }','✓','[ ]','</>','MCP','AI','API','200 OK','=>','SQL','Git','01','( )','<>','TS']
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
