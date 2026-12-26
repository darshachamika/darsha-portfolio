import {basePath} from './basePath'
import {Moonrise} from './Moonrise'
import {useEffect,useRef,useState} from 'react'
import {BrainCircuit,Workflow,PanelsTopLeft,Database,Users,CodeXml,Search,Blocks,PenTool,Terminal,ScanEye,Copy} from 'lucide-react'
import {projects} from './content'
import './universe.css'

const expertise=[
 ['Software engineering','I turn a workflow into testable components and APIs.',CodeXml],
 ['AI & machine learning','I use Python and scikit-learn to train classifiers and inspect the examples they get wrong.',BrainCircuit],
 ['AI agents','I connect language models to APIs and ask for confirmation before an agent changes a record.',Workflow],
 ['Web development','I build responsive interfaces with React, Next.js and TypeScript.',PanelsTopLeft],
 ['Database management','I model stock, orders and relationships in MySQL.',Database],
 ['Leadership','I coordinate student research and plan IEEE events at NSBM.',Users]
] as const
const steps=[
 ['Define the problem','I start with the decision someone needs to make. I write down what a good result looks like and which mistakes would matter most.',Search],
 ['Choose a baseline','I test a simple approach first. If I add a model, I compare its results, speed and cost against that starting point.',Blocks],
 ['Design for uncertainty','I sketch the normal path and the failure cases. When a prediction is uncertain, I give people a way to review or correct it.',PenTool],
 ['Build in small steps','I connect the interface, API and data layer for one task at a time. I validate inputs and test each change before expanding the feature.',Terminal],
 ['Test and refine','I check unfamiliar inputs, inspect incorrect predictions and turn recurring failures into test cases. Then I compare the results with the baseline.',ScanEye]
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
 <div className="section-head"><h2>How I Build</h2><p>How I decide when to use machine learning and how I test the result.</p></div>
 <div className="stack">{steps.map(([name,text,Icon],i)=><article key={name} style={{top:80+i*14}}>
 <Icon/><h3>{name}</h3><p>{text}</p><b aria-hidden="true">0{i+1}</b><i style={{width:(i+1)*20+'%'}}/></article>)}</div></>
}

const flows=[
 ['Shopping request','MCP tools','Delivery check'],
 ['Check shortage','Review request','Receive stock'],
 ['Lunch expense','Ripple','Confirm entry'],
 ['Book token','QR check-in','Room call','Follow-up'],
 ['Produce listing','Inventory','Stock dashboard'],
 ['Policy lookup','Claim','Review queue'],
 ['Question','FastAPI · Gemini','Chat history'],
 ['Choose a dress','Compare fit','Check stock'],
 ['Vehicle photos','YOLOv8n','Inspection report']
]
export function Preview({index,gallery=false}:{index:number,gallery?:boolean}){
 const p=projects[index], flow=flows[index]
 if(p.id==='amana')return <img className="luma-cover" src={basePath+'/assets/amana-cover.svg'} alt="Amana motor claims illustration with an emerald car, insurance shield and claims form" width="1200" height="800" loading={gallery?'eager':'lazy'} style={{display:'block',width:'100%',height:'auto'}}/>
 if(p.id==='suwadora')return <img className="luma-cover" src={basePath+'/assets/suwadora-cover.svg'} alt="SuwaDora live OPD queue with an illustrated Colombo hospital, ticket A018 and stethoscope" width="1200" height="800" loading={gallery?'eager':'lazy'} style={{display:'block',width:'100%',height:'auto'}}/>
 if(p.id==='flow'||p.id==='supply')return <img className="luma-cover" src={basePath+'/assets/'+p.id+'-cover.svg'} alt={p.id==='flow'?'Flow expense tracker concept with a phone, wallet and coins':'National Food Supply Chain delivery truck carrying fresh vegetables'} width="1200" height="800" loading={gallery?'eager':'lazy'} style={{display:'block',width:'100%',height:'auto'}}/>
 if(p.id==='zara-ai')return <img className="luma-cover" src={basePath+'/assets/zara-cover.svg'} alt="Zara AI shopping assistant with a gold shopping cart, headphones and a wrapped gift" width="1200" height="800" loading={gallery?'eager':'lazy'} style={{display:'block',width:'100%',height:'auto'}}/>
 if(p.id==='opsflow-ai')return <img className="luma-cover" src={basePath+'/assets/opsflow-cover.svg'} alt="OpsFlow AI inventory and purchasing cover with a purple forklift and warehouse shelves" width="1200" height="800" loading={gallery?'eager':'lazy'} style={{display:'block',width:'100%',height:'auto'}}/>
 if(p.id==='autodoc-ai'&&!gallery)return <svg className="luma-cover" viewBox="0 0 600 400" role="img" aria-label="AutoDoc AI vehicle inspection diagram showing a purple sports car, a damage marker and an engine waveform">
 <defs>
 <linearGradient id="adPearl" x2="1" y2="1"><stop stopColor="#fff9ec"/><stop offset="1" stopColor="#d4bfdc"/></linearGradient>
 <linearGradient id="adPaint"><stop stopColor="#2a123c"/><stop offset=".1" stopColor="#b592da"/><stop offset=".2" stopColor="#562778"/><stop offset=".52" stopColor="#8956af"/><stop offset=".82" stopColor="#472260"/><stop offset=".92" stopColor="#bb94da"/><stop offset="1" stopColor="#301340"/></linearGradient>
 <linearGradient id="adGlass" x2=".8" y2="1"><stop stopColor="#110c22"/><stop offset=".45" stopColor="#49425e"/><stop offset=".48" stopColor="#312943"/><stop offset="1" stopColor="#100a1a"/></linearGradient>
 </defs>
 <rect width="600" height="400" fill="url(#adPearl)"/>
 <path d="M312 400V162A132 132 0 0 1 576 162V400" fill="#fdf7f3" opacity=".62"/>
 <g fill="#311632" textAnchor="middle">
 <text x="158" y="116" fontSize="12" letterSpacing="3">VEHICLE INSPECTION</text>
 <text x="158" y="193" fontFamily="Georgia,serif" fontSize="62" letterSpacing="-2">AutoDoc<tspan fill="#78399d" fontSize="46"> AI</tspan></text>
 <text x="158" y="232" fontSize="17">Damage &amp; engine sound</text>
 {[4,9,16,8,23,38,18,10,26,14,6,12,5].map((h,i)=><rect key={i} x={95+i*10} y={275-h/2} width="5" height={h} rx="2.5" fill={i%3?'#603083':'#ae77b4'}/>)}
 </g>
 <g transform="translate(444 202)">
 <rect x="-76" y="-139" width="157" height="301" rx="54" fill="#442058" opacity=".13"/>
 <path d="M-73-106Q-72-142-49-148Q0-162 49-148Q72-142 73-106L70 36Q82 127 65 141Q50 154 0 154Q-50 154-65 141Q-82 127-70 36Z" fill="url(#adPaint)" stroke="#32183f" strokeWidth="2"/>
 <path d="M-63-60Q0-85 63-60L59 88Q0 119-59 88Z" fill="url(#adGlass)" stroke="#c3a3db" strokeWidth="2"/>
 <path d="M-45-12Q0-25 45-12L48 53Q0 68-48 53Z" fill="url(#adPaint)" stroke="#281639" strokeWidth="3"/>
 {[-1,1].map(dir=><g key={dir} transform={'scale('+dir+' 1)'}>
 <path d="M62-59L46-12L49 54L59 88M42-79L28-131" fill="none" stroke="#c9a2ea" strokeWidth="3"/>
 <path d="M70-47Q94-45 88-30L68-36Z" fill="#32183f"/>
 <path d="M63-132L34-139L55-121L65-117Z" fill="#fdfaff" stroke="#20122f" strokeWidth="3"/>
 <path d="M63 118L60 133L17 140" fill="none" stroke="#ff738d" strokeWidth="6"/>
 </g>)}
 <path d="M-27-148Q0-154 27-148L20-140H-20Z M-43 112H43L35 122H-35Z" fill="#241330"/>
 <path d="M-106-35H106" stroke="#b15aff" strokeWidth="12" opacity=".21"/>
 <path d="M-106-35H106" stroke="#fdf6ff" strokeWidth="2"/>
 <rect x="32" y="-146" width="56" height="52" rx="6" fill="#ffb12c" fillOpacity=".13" stroke="#f59c14" strokeWidth="3"/>
 <circle cx="88" cy="-146" r="12" fill="#502265"/><text x="88" y="-141" fill="white" textAnchor="middle" fontSize="14">1</text>
 </g></svg>
 if(p.id==='autodoc-ai')return <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:'3%',padding:'5%',background:'radial-gradient(ellipse at top,#214663,#130e26)',borderRadius:18,maxWidth:740,margin:'auto'}}>
 {[10,8,9].map((n,i)=><a key={n} href={basePath+'/assets/autodoc-'+n+'.svg'} target="_blank" rel="noopener noreferrer" style={{width:i?'32%':'24%'}}><img loading="lazy" style={{width:'100%',display:'block',borderRadius:10}} width={i?572:430} height={1280} src={basePath+'/assets/autodoc-'+n+'.svg'} alt={['Start a guided eight-photo inspection or check engine sound','Damage overlay with a numbered detection','Review a second dent detection'][i]}/></a>)}
 </div>
 if(p.id==='luma')return <svg className="luma-cover" viewBox="0 0 600 400" role="img" aria-label="LUMA fashion store concept with a pleated purple dress">
 <defs>
  <linearGradient id="silk"><stop stopColor="#39114f"/><stop offset=".28" stopColor="#965bb6"/><stop offset=".49" stopColor="#40165f"/><stop offset=".78" stopColor="#a880ca"/><stop offset="1" stopColor="#361445"/></linearGradient>
  <linearGradient id="pearl" x2="1" y2="1"><stop stopColor="#fff9ec"/><stop offset="1" stopColor="#d4bfdc"/></linearGradient>
  <path id="gown" d="M410 61L429 54Q444 111 459 54L478 61Q471 91 487 112L474 151Q512 202 556 321Q459 370 332 321Q369 219 414 151L401 112Q417 91 410 61Z"/>
  <clipPath id="hem"><use href="#gown"/></clipPath>
 </defs>
 <rect width="600" height="400" fill="url(#pearl)"/>
 <path d="M312 400V162A132 132 0 0 1 576 162V400" fill="#fdf7f3" opacity=".62"/>
 <g fill="#311632" textAnchor="middle">
  <text x="158" y="116" fontSize="12" letterSpacing="3">SRI LANKA</text>
  <text x="158" y="196" fontFamily="Georgia,serif" fontSize="83" letterSpacing="3">LUMA</text>
  <text x="158" y="232" fontSize="17">Virtual fitting room</text>
  {['#52276a','#bd8c99','#d3b794','#25343c'].map((color,i)=><circle key={color} cx={113+i*30} cy="272" r="10" fill={color}/>)}
 </g>
 <use href="#gown" fill="url(#silk)"/>
 <g clipPath="url(#hem)">
 {Array.from({length:17},(_,i)=><path key={i} d={'M'+(412+i*4)+' 148 Q'+(402+i*5)+' 216 '+(318+i*16)+' 366 l12 0Z'} fill={i%2?'#240638':'#f6d7ff'} opacity=".24"/>)}
 <path d="M405 148H482" stroke="#ddbc86" strokeWidth="5"/>
 </g></svg>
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
 const bar=useRef<HTMLDivElement>(null), cursor=useRef<HTMLDivElement>(null), timer=useRef(0)
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion:no-preference)')
  let magnet:HTMLElement|null=null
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
   clearTimeout(timer.current)
   timer.current=window.setTimeout(finish,4300)
  }
  // The initial overlay ships in the HTML so it starts before hydration.
  if(home && motion.matches)timer.current=window.setTimeout(finish,4300)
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
  return ()=>{clearTimeout(timer.current);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);window.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',reset);window.removeEventListener('dc-replay',play)}
 },[home])
 return <><div ref={bar} className="reading"/><div ref={cursor} className="aura"/>
 {intro&&<div key={intro} className="opening">
 <button type="button" className="skip-opening" onClick={()=>{window.clearTimeout(timer.current);show(null)}}>Skip intro</button>
 <Moonrise intro/>
 {[['33%','3%','.15s'],['99%','7%','.74s'],['46%','0%','1.42s'],['81%','12%','2.03s'],['21%','21%','2.58s']].map(([left,top,delay])=>
  <i key={left} className="falling-star" style={{left,top,animationDelay:delay}}/>)}
 <div className="signature" aria-hidden="true">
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
