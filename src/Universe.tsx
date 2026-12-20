import {Moonrise} from './Moonrise'
import {useEffect,useRef,useState} from 'react'
import {BrainCircuit,Workflow,PanelsTopLeft,Database,Users,CodeXml,Search,Blocks,PenTool,Terminal,ScanEye,Copy} from 'lucide-react'
import {projects} from './content'
import './universe.css'

const expertise=[
 ['Software engineering','I turn a workflow into testable components and APIs.',CodeXml],
 ['Artificial intelligence','I use Gemini to interpret questions and expense entries in Flow.',BrainCircuit],
 ['AI agents','Zara AI calls tools to check products and delivery options.',Workflow],
 ['Web development','I build responsive interfaces with React, Next.js and TypeScript.',PanelsTopLeft],
 ['Database management','I model stock, orders and relationships in MySQL.',Database],
 ['Leadership','I coordinate student research and plan IEEE events at NSBM.',Users]
] as const
const steps=[
 ['Understand','Start with the person using the app. In Flow, someone logging lunch wants to get back to their day quickly.',Search],
 ['Plan','Separate questions about spending from requests to change a record. Only one needs permission to write.',Blocks],
 ['Design','Show the amount and category together so the user can spot mistakes before saving.',PenTool],
 ['Develop','Connect the Flutter interface to Ripple so Gemini can suggest an entry for review.',Terminal],
 ['Refine','Try ambiguous messages, missing amounts and corrections. Check that the user always has the final say.',ScanEye]
] as const

export function Approach(){
 const [active,set]=useState(0)
 const rows=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(e=>{if(e.isIntersecting)set(Number((e.target as HTMLElement).dataset.row))})
  },{rootMargin:'-41% 0px -46% 0px'})
  Array.from(rows.current!.children).forEach(row=>observer.observe(row))
  return ()=>observer.disconnect()
 },[])
 return <><div className="capabilities" ref={rows}>{expertise.map(([name,text,Icon],i)=>
 <button key={name} data-row={i} aria-expanded={active===i} onPointerEnter={e=>{if(e.pointerType==="mouse")set(i)}} onClick={e=>set(e.detail===0&&active===i?-1:i)}>
 <small>0{i+1}</small><div><strong>{name}</strong>{active===i&&<p>{text}</p>}</div><Icon aria-hidden="true"/></button>)}</div>
 <div className="section-head"><h2>How I Build</h2><p>One small decision in Flow, from idea to implementation.</p></div>
 <div className="stack">{steps.map(([name,text,Icon],i)=><article key={name} style={{top:80+i*14}}>
 <Icon/><h3>{name}</h3><p>{text}</p><b aria-hidden="true">0{i+1}</b><i style={{width:(i+1)*20+'%'}}/></article>)}</div></>
}

const flows=[
 ['Shopping request','MCP tools','Delivery check'],
 ['Stock shortfall','Compare options','Approval'],
 ['Lunch expense','Ripple','Confirm entry'],
 ['Patient sign-in','Booking','Queue token'],
 ['Produce listing','Inventory','Stock dashboard'],
 ['Policy lookup','Claim','Review queue'],
 ['Question','FastAPI · Gemini','Chat history']
]
export function Preview({index}:{index:number}){
 const p=projects[index], flow=flows[index]
 return <div className={'device d'+index} aria-label={p.name+' interface concept'}>
 <div><small>● ● ●　 {p.name}</small><strong>{flow[0]}</strong>
 {[0,6,3,5].includes(index)?<div className="sample">
 <span>{['Birthday cake · Kandy','','','Next appointment','','Motor claim 024','Summarize this chat'][index]}</span>
 <span>{['Checking delivery…','','','Queue token · 08','','Ready for review','Reading history…'][index]}</span>
 </div>:<div className="chart">{[28,45,34,72,58,90,70,99].map((height,i)=><i key={i} style={{height:height+'%',animationDelay:i*.1+'s'}}/>)}</div>}
 <span>{flow[1]}　 →　 {flow[2]}</span></div>
 <aside><small>●</small><b>{flow[2]}</b><i/><i/><i/></aside></div>
}
export function Inside({index}:{index:number}){
 const p=projects[index]
 return <details className="inside"><summary>How it works</summary>
 <div>{flows[index].map(x=><span key={x}>{x}</span>)}</div>
 <p>{p.study?.decision||p.bullets[1]}</p></details>
}

export function Effects({home}:{home:boolean}){
 const [intro,show]=useState<'initial'|'replay'|null>(home?'initial':null)
 const bar=useRef<HTMLDivElement>(null), cursor=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion:no-preference)')
  let timer=0,magnet:HTMLElement|null=null
  function finish(){
   show(null)
   if(!home || !motion.matches || scrollY)return
   document.querySelector('#hero .hero-text')?.animate(
    [{transform:'translateY(12px)'},{transform:'translateY(0)'}],
    {duration:650,easing:'ease-out'}
   )
   document.querySelector('#hero .portrait-halo')?.animate(
    [{transform:'scale(.96)'},{transform:'scale(1)'}],
    {duration:850,easing:'ease-out'}
   )
  }
  function play(){
   if(!motion.matches)return
   show('replay')
   clearTimeout(timer)
   timer=window.setTimeout(finish,4300)
  }
  // The initial overlay ships in the HTML so it starts before hydration.
  if(home && motion.matches)timer=window.setTimeout(finish,4300)
  else show(null)
  function scroll(){
   if(bar.current)bar.current.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'
  }
  function reset(){
   if(magnet)magnet.style.translate=''
   magnet=null
   if(cursor.current)cursor.current.style.opacity='0'
  }
  function move(e:PointerEvent){
   reset()
   if(e.pointerType!=='mouse'||!motion.matches||!cursor.current)return
   cursor.current.style.cssText='opacity:1;transform:translate('+e.clientX+'px,'+e.clientY+'px)'
   magnet=(e.target as Element).closest<HTMLElement>('.btn')
   if(magnet){
    const r=magnet.getBoundingClientRect()
    magnet.style.translate=(e.clientX-r.left-r.width/2)*.06+'px '+(e.clientY-r.top-r.height/2)*.18+'px'
   }
  }
  scroll()
  window.addEventListener('scroll',scroll)
  window.addEventListener('resize',scroll)
  window.addEventListener('pointermove',move)
  document.documentElement.addEventListener('pointerleave',reset)
  window.addEventListener('dc-replay',play)
  return ()=>{clearTimeout(timer);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);window.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',reset);window.removeEventListener('dc-replay',play)}
 },[home])
 return <><div ref={bar} className="reading"/><div ref={cursor} className="aura"/>
 {intro&&<div key={intro} className="opening" aria-hidden="true"
 style={intro==='initial'?{background:'radial-gradient(ellipse at center,#36105b 0%,#120622 45%,#03020a 80%)'}:undefined}>
 {intro==='replay'?<Moonrise intro/>:<svg width="100%" height="100%" style={{position:'absolute',inset:0}} aria-hidden="true">
 {Array.from({length:95},(_,i)=><circle key={i} cx={i*37%101+'%'} cy={i*i*13%103+'%'} r={i%4*.45+.45} fill="#e6caff">
 <animate attributeName="opacity" values=".12;.95;.12" dur={1.5+i%5*.4+'s'} begin={-i*.27+'s'} repeatCount="indefinite"/>
 </circle>)}
 </svg>}
 <div className="signature" style={intro==='initial'?{top:'48%'}:undefined}>
 <svg viewBox="0 0 400 190" fill="none">
 {[0,1,2].map(i=><g key={i} transform={'rotate('+(i*19-19)+' 200 95)'}>
 <ellipse cx="200" cy="95" rx="178" ry="57" stroke="#deacff" strokeOpacity=".32"/>
 <ellipse className="comet" cx="200" cy="95" rx="178" ry="57" stroke="white" pathLength="100" strokeDasharray="1 2 12 85" style={{animationDelay:-i*.6+'s'}}/>
 </g>)}
 <path className="monogram" pathLength="1" d="M128 57H158A38 38 0 0 1 158 133H128V77 M273 69A38 38 0 1 0 273 121" stroke="white" strokeWidth="12"/>
 </svg>
 <strong>Darsha Chamika</strong><span>Software Engineering　✦　AI</span>
 </div><div className="lightbar"/></div>}</>
}

export function Horizon(){
 const [time,tick]=useState(''),[copied,set]=useState('')
 const email='darshachamika99@gmail.com'
 const contact=email
 useEffect(()=>{
  const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Colombo',hour:'2-digit',minute:'2-digit'})
  const update=()=>tick(clock.format(new Date()))
  update()
  const id=setInterval(update,10000)
  return ()=>clearInterval(id)
 },[])
 async function copy(){
  try{await navigator.clipboard.writeText(contact);set('Copied')}catch{set(contact)}
 }
 return <><div className="clock">Sri Lanka　{time}<a href={"mailto:"+email}>{email}</a><button onClick={copy}><Copy size={15}/><span aria-live="polite">{copied||'Copy email'}</span></button>
 <button className="seal" aria-label="Replay the DC animation" onClick={()=>window.dispatchEvent(new Event('dc-replay'))}>DC</button></div>
 <div className="night" aria-hidden="true"><Moonrise/><strong>Darsha<span>.</span></strong></div></>
}
