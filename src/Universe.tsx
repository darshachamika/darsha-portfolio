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
 const [intro,show]=useState(false)
 const bar=useRef<HTMLDivElement>(null), cursor=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion:no-preference)')
  let timer=0,magnet:HTMLElement|null=null
  function play(){
   if(!motion.matches)return
   show(true)
   clearTimeout(timer)
   timer=window.setTimeout(()=>show(false),2050)
  }
  try{
   if(home&&!location.hash&&!scrollY&&!sessionStorage.getItem('dc-intro')){
    play()
    sessionStorage.setItem('dc-intro','1')
   }
  }catch{}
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
 {intro&&<div className="opening" aria-hidden="true"><div>
 {Array.from({length:48},(_,i)=><i key={i} style={{rotate:i*7.5+'deg',width:60+i%9*12+'px'}}/>)}
 <b>DC</b><strong>Darsha Chamika</strong></div>
 <svg viewBox="0 0 1200 300" preserveAspectRatio="none">{[0,1].map(i=><path key={i} d={i?'M0 170 Q360 20 600 160T1200 80':'M0 200 Q360 310 600 140T1200 160'}/>)}</svg></div>}</>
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
 <div className="night" aria-hidden="true">
 <svg viewBox="0 0 1200 440" preserveAspectRatio="xMidYMax slice">
 <defs>
 <radialGradient id="sky" cx=".5" cy=".71" r=".73"><stop stopColor="#ffbdf5"/><stop offset=".2" stopColor="#ad31fb"/><stop offset=".55" stopColor="#321063"/><stop offset="1" stopColor="#06030d"/></radialGradient>
 <linearGradient id="lake" x2="0" y2="1"><stop stopColor="#8225cc"/><stop offset="1" stopColor="#07040d"/></linearGradient>
 <g id="pine"><path d="M0 0l-6 18 3-1-7 14 5-2-9 15h28L5 29l5 2-7-14 3 1Z"/></g>
 </defs>
 <rect width="1200" height="440" fill="url(#sky)"/>
 {Array.from({length:144},(_,i)=><circle key={i} cx={i*173%1200} cy={i*i*13%265} r={i%4*.38+.35} fill="white" className={i%3?'':'twinkle'}/>)}
 <path className="meteor" stroke="white" d="M890 20l-85 38"/>
 <text x="600" y="161" textAnchor="middle" fill="white" fontSize="112" fontWeight="700" letterSpacing="-7">DARSHA.</text>
 <circle className="moon" cx="600" cy="271" r="75" fill="#ffeafa"/>
 <path className="ridge" fill="#602197" d="M-80 170L90 138 184 209 258 182 399 251 460 224 570 284 633 280 730 224 798 248 920 157 951 181 1090 108 1280 180V310H-80Z"/>
 <path fill="#260e48" d="M0 147L178 212 232 202 370 273 454 266 560 306H663L746 278 812 265 904 222 974 231 1200 123V322H0Z"/>
 <path fill="url(#lake)" d="M0 306H1200V440H0Z"/>
 {Array.from({length:44},(_,i)=><rect className="ripple" key={i} x={553+i*37%63} y={308+3*i} width={30+i*29%71} height="1.6" fill="#ffd2ff" opacity={.85-i*.018} style={{animationDelay:-i*.3+'s'}}/>)}
 <g fill="#07040e"><path d="M0 220L180 260 320 290 427 306 512 349 365 375 520 440H0ZM1200 200L950 280 817 312 690 344 821 363 679 440H1200Z"/>
 {Array.from({length:62},(_,i)=>[0,1].map(side=><use key={i+'-'+side} href="#pine" transform={'translate('+(side?1200-i*7:i*7)+' '+(237+i*1.45)+') scale('+(1.8-i*.021+i%5*.17)+') translate(0 -44)'}/>))}
 <circle cx="466" cy="289" r="5"/><path d="M460 297Q466 291 472 297L476 316H471L473 335H468L465 317 463 333H458L461 315H456Z"/></g>
 </svg></div></>
}
