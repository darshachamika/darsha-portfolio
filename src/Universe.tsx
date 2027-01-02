import {basePath} from './basePath'
import {Moonrise} from './Moonrise'
import {useEffect,useRef,useState} from 'react'
import {BrainCircuit,Workflow,PanelsTopLeft,Database,Users,CodeXml,Search,Blocks,PenTool,Terminal,ScanEye,Copy,CheckCircle2,ShieldCheck} from 'lucide-react'
import {projects,profile} from './content'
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
 ['Choose a dress','Compare fit','Check stock'],
 ['Vehicle photos','YOLOv8n','Inspection report']
]
export function Preview({index,gallery=false}:{index:number,gallery?:boolean}){
 const p=projects[index], flow=flows[index]
 if(p.id==='amana')return <img className="luma-cover" src={basePath+'/assets/amana-purple-812a2fd.svg'} alt="Amana motor claims illustration with a purple car, insurance shield and claims form" width="1200" height="800" loading={gallery?'eager':'lazy'} style={{display:'block',width:'100%',height:'auto'}}/>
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
 {[0,3,5].includes(index)?<div className="sample">
 <span>{['Birthday cake · Kandy','','','Next appointment','','Motor claim 024'][index]}</span>
 <span>{['Checking delivery…','','','Queue token · 08','','Ready for review'][index]}</span>
 </div>:<div className="chart">{[28,45,34,72,58,90,70,99].map((height,i)=><i key={i} style={{height:height+'%',animationDelay:i*.1+'s'}}/>)}</div>}
 <span>{flow[1]}　 →　 {flow[2]}</span></div>
 <aside><small>●</small><b>{flow[2]}</b><i/><i/><i/></aside></div>
}

const showcaseTabs:Record<string,string[]>={
 'zara-ai':['Live Chat UI','Product Comparison','MCP Tool Trace','Cover Art'],
 'opsflow-ai':['Replenishment UI','Transaction Guard','Cover Art'],
 'flow':['Ripple Approval UI','Read vs. Write Guard','Cover Art'],
 'suwadora':['OPD Queue & Portal','Lab & Queue Safeguards','Cover Art'],
 'luma':['Virtual Fitting & Sizing','Fit Scoring Logic','Cover Art'],
 'autodoc-ai':['Inspection Screens','Detection Pipeline','Cover Diagram']
}

export function CaseShowcase({index}:{index:number}){
 const item=projects[index]
 const tabs=showcaseTabs[item.id]??['Interface Preview','Cover Art']
 const [tab,setTab]=useState(0)
 useEffect(()=>{setTab(0)},[item.id])
 const isCover=tab===tabs.length-1

 return <section className="case-window" aria-label={item.name+' interactive interface preview'}>
  <div className="window-bar">
   <div className="window-dots" aria-hidden="true"><i/><i/><i/></div>
   <div className="window-tabs" role="tablist" aria-label={item.name+' preview tabs'}>
    {tabs.map((label,i)=><button key={label} type="button" role="tab" aria-selected={tab===i} className={tab===i?'active':''} onClick={()=>setTab(i)}>
     {i===0&&<span className="live-dot" aria-hidden="true"/>}{label}
    </button>)}
   </div>
  </div>
  <div className="window-stage" role="tabpanel">
   {isCover ? (
    <div className="cover-frame"><Preview index={index} gallery={item.id!=='autodoc-ai'}/></div>
   ) : item.id==='zara-ai' && tab===0 ? (
    <div className="ui-split">
     <div className="ui-pane">
      <div className="chat-user">Kandy walata deliver karanna puluwan Rs. 5,000 ta adu chocolate cake ekak hoyala denna.</div>
      <div className="chat-agent">
       <small>Zara AI · Singlish detected</small>
       <p>I found 2 chocolate cakes under Rs. 5,000 with verified delivery to Kandy. Which one would you like to review?</p>
       <span className="trace-pill"><CheckCircle2 size={14}/>MCP · catalog + delivery-kandy verified in 1 session</span>
      </div>
     </div>
     <div className="ui-pane">
      <div className="pane-badge"><CheckCircle2 size={14}/>Kandy Delivery Verified via MCP</div>
      <div className="mini-grid">
       <div className="mini-card">
        <div className="mini-thumb cake-a" aria-hidden="true">🍫</div>
        <strong>Cocoa Fudge Cake</strong>
        <span>Rs. 4,200 · Delivery Rs. 350</span>
        <small>In stock · Total Rs. 4,550</small>
       </div>
       <div className="mini-card">
        <div className="mini-thumb cake-b" aria-hidden="true">🎂</div>
        <strong>Classic Double Choc</strong>
        <span>Rs. 4,600 · Delivery Rs. 350</span>
        <small>In stock · Total Rs. 4,950</small>
       </div>
      </div>
      <div className="approval-bar"><span>Confirm selection before guest checkout</span><b>Review Order →</b></div>
     </div>
    </div>
   ) : item.id==='zara-ai' && tab===1 ? (
    <div className="ui-table-wrap">
     <table className="ui-table">
      <thead><tr><th>Candidate Item</th><th>Base Price</th><th>Kandy Delivery</th><th>Budget Check (&lt; Rs. 5,000)</th></tr></thead>
      <tbody>
       <tr><td><strong>Cocoa Fudge Cake</strong></td><td>Rs. 4,200</td><td>Available (+Rs. 350)</td><td className="ok">✓ Fits budget (Rs. 4,550)</td></tr>
       <tr><td><strong>Classic Double Choc</strong></td><td>Rs. 4,600</td><td>Available (+Rs. 350)</td><td className="ok">✓ Fits budget (Rs. 4,950)</td></tr>
       <tr><td>Truffle Tier Cake</td><td>Rs. 5,300</td><td>Skipped</td><td className="warn">✕ Filtered out (exceeds budget)</td></tr>
      </tbody>
     </table>
    </div>
   ) : item.id==='zara-ai' && tab===2 ? (
    <div className="ui-trace">
     <div className="trace-head"><span>MCP Session · kapruka_shared_ctx</span><span className="ok">Connected (reused across calls)</span></div>
     <code>1. products.search(&#123; category: &quot;cakes&quot;, query: &quot;chocolate&quot;, max_lkr: 5000 &#125;) → 2 matches</code>
     <code>2. delivery.check_city(&#123; city: &quot;Kandy&quot;, skus: [&quot;CK-104&quot;, &quot;CK-219&quot;] &#125;) → deliverable: true, fee_lkr: 350</code>
     <code>3. checkout.stage_guest_review(&#123; auto_place_order: false, require_confirmation: true &#125;)</code>
    </div>
   ) : item.id==='opsflow-ai' && tab===0 ? (
    <div className="ui-split">
     <div className="ui-pane">
      <small className="pane-eyebrow">Warehouse Replenishment · LKR</small>
      <h4>Business Laptops (14&quot; Pro)</h4>
      <div className="stat-strip">
       <div><b>3</b><span>On hand</span></div>
       <div><b>8</b><span>Target min</span></div>
       <div><b>2</b><span>Already ordered</span></div>
      </div>
      <div className="trace-pill"><CheckCircle2 size={14}/>Suggested reorder: 3 units (deducts 2 incoming)</div>
     </div>
     <div className="ui-pane">
      <div className="pane-badge"><ShieldCheck size={14}/>Two-Person Purchase Review</div>
      <div className="mini-stack">
       <div className="mini-row"><span>Request #PR-208 · 3 units</span><b>Rs. 585,000</b></div>
       <div className="mini-row"><span>Forecast basis</span><small>Exponential smoothing (weekly)</small></div>
       <div className="mini-row"><span>Receipt lock</span><small className="ok">Row version v4 · Idempotent</small></div>
      </div>
      <div className="approval-bar"><span>Manager approval required before receipt</span><b>Record Delivery →</b></div>
     </div>
    </div>
   ) : item.id==='opsflow-ai' ? (
    <div className="ui-trace">
     <div className="trace-head"><span>PostgreSQL Receipt Transaction</span><span className="ok">Optimistic Version Check</span></div>
     <code>1. net_shortage = max(0, min_level(8) - on_hand(3) - open_requests(2)) → 3 units</code>
     <code>2. BEGIN; INSERT INTO goods_receipts (request_id, qty_received) VALUES (208, 3);</code>
     <code>3. UPDATE products SET stock = stock + 3, version = version + 1 WHERE id = 14 AND version = 4; COMMIT;</code>
    </div>
   ) : item.id==='flow' && tab===0 ? (
    <div className="ui-split">
     <div className="ui-pane">
      <div className="chat-user">Add lunch Rs. 1,450 to my food expenses.</div>
      <div className="chat-agent">
       <small>Ripple Assistant · Gemini + Dart</small>
       <p>I prepared a new Food expense entry. Please review and confirm before saving to Cloud Firestore.</p>
       <span className="trace-pill"><ShieldCheck size={14}/>Read/write intent separated · Staging write</span>
      </div>
     </div>
     <div className="ui-pane">
      <div className="pane-badge"><CheckCircle2 size={14}/>Proposed Firestore Record</div>
      <div className="mini-stack">
       <div className="mini-row"><span>Category · Food &amp; Dining</span><b>+ Rs. 1,450</b></div>
       <div className="mini-row"><span>Monthly food budget left (Dart)</span><small>Rs. 18,550</small></div>
       <div className="mini-row"><span>Database status</span><small>Awaiting user confirmation</small></div>
      </div>
      <div className="approval-bar"><span>Unconfirmed edits never touch Firestore</span><b>Confirm &amp; Save →</b></div>
     </div>
    </div>
   ) : item.id==='flow' ? (
    <div className="ui-trace">
     <div className="trace-head"><span>Intent Separation · Read vs. Write</span><span className="ok">Deterministic Summary Math</span></div>
     <code>Query: &quot;How much did I spend on lunch?&quot; → Dart local aggregate → Read-only explanation (0 writes)</code>
     <code>Action: &quot;Add lunch to my expenses&quot; → Gemini drafts ProposedEntry → UI Confirmation Gate → Firestore</code>
    </div>
   ) : item.id==='suwadora' && tab===0 ? (
    <div className="ui-split">
     <div className="ui-pane">
      <small className="pane-eyebrow">Patient Outpatient Portal</small>
      <h4>Token A-018 · General OPD</h4>
      <div className="mini-stack">
       <div className="mini-row"><span>Reception QR check-in</span><small className="ok">✓ Checked in · Active queue</small></div>
       <div className="mini-row"><span>Lab panel · Full Blood Count</span><small className="ok">✓ 2-staff verified · Published</small></div>
      </div>
     </div>
     <div className="ui-pane">
      <div className="pane-badge"><CheckCircle2 size={14}/>Waiting Room SignalR Display · 15s Sync</div>
      <div className="stat-strip">
       <div><b>A-016</b><span>Now calling</span></div>
       <div><b>Room 03</b><span>Consultation</span></div>
       <div><b>07</b><span>Checked-in</span></div>
      </div>
      <div className="approval-bar"><span>Unchecked bookings stay off the live board</span><b>Live OPD Queue</b></div>
     </div>
    </div>
   ) : item.id==='suwadora' ? (
    <div className="ui-trace">
     <div className="trace-head"><span>Queue &amp; Clinical Result Safeguards</span><span className="ok">ASP.NET Core + SignalR</span></div>
     <code>1. Booking created → status: BOOKED (hidden from waiting-room display until reception QR scan)</code>
     <code>2. Reception QR scan → status: CHECKED_IN → SignalR broadcasts room call + 15s board count refresh</code>
     <code>3. Lab result entered by Staff A → verified by Staff B → unlocked for Doctor to publish to patient</code>
    </div>
   ) : item.id==='luma' && tab===0 ? (
    <div className="ui-split">
     <div className="ui-pane">
      <small className="pane-eyebrow">Azure App Service · FASHN Try-On</small>
      <h4>Pleated Silk Midi · 1 of 46 Styles</h4>
      <p className="pane-copy">Combines the shopper’s uploaded photo with product imagery to preview fabric drape, print placement and hem length.</p>
      <span className="trace-pill"><CheckCircle2 size={14}/>Visual drape preview decoupled from size math</span>
     </div>
     <div className="ui-pane">
      <div className="pane-badge"><CheckCircle2 size={14}/>Measurement &amp; Stretch Size Matcher</div>
      <div className="mini-stack">
       <div className="mini-row"><span>Size M · Regular fit (medium stretch)</span><small className="ok">✓ Closest match · In stock</small></div>
       <div className="mini-row"><span>Size S · Bust/waist below ease threshold</span><small>Tight fit</small></div>
       <div className="mini-row"><span>Size L · Relaxed drape</span><small>Available</small></div>
      </div>
      <div className="approval-bar"><span>Sold-out sizes remain visible for fit reference only</span><b>Select Size M →</b></div>
     </div>
    </div>
   ) : item.id==='luma' ? (
    <div className="ui-trace">
     <div className="trace-head"><span>Two-Engine Architecture · Visual vs. Fit</span><span className="ok">Deterministic Garment Charts</span></div>
     <code>1. Visual Question (&quot;How does it look?&quot;) → FASHN virtual try-on synthesizes outfit preview on shopper photo</code>
     <code>2. Fit Question (&quot;Which size fits?&quot;) → Compares bust, waist &amp; hip + fabric stretch + preferred ease</code>
     <code>3. Stock Guard → Ranks closest match even if sold out, but restricts checkout selection to available stock</code>
    </div>
   ) : item.id==='autodoc-ai' && tab===0 ? (
    <div className="cover-frame"><Preview index={index} gallery/></div>
   ) : (
    <div className="ui-trace">
     <div className="trace-head"><span>Decoupled Inspection Models</span><span className="ok">YOLOv8n (ONNX) + Audio SVM</span></div>
     <code>1. Exterior Photos (4 views) → YOLOv8n detects dents/cracks → numbered boxes [#1..#5] + confidence scores</code>
     <code>2. Engine Recording (10–15s, optional) → spectral feature extraction → scikit-learn SVM classifier</code>
     <code>3. PDF Report Builder → links numbered photo overlays to table rows; degrades gracefully if audio model is absent</code>
    </div>
   )}
  </div>
 </section>
}

export function Inside({index}:{index:number}){
 const p=projects[index]
 return <details className="inside"><summary>How it works</summary>
 <div>{flows[index].map(x=><span key={x}>{x}</span>)}</div>
 <p>{p.study?.decision||p.bullets[1]}</p></details>
}

export function Effects({home}:{home:boolean}){
 const [intro,show]=useState<'initial'|'replay'|null>(null)
 const bar=useRef<HTMLDivElement>(null), cursor=useRef<HTMLDivElement>(null), timer=useRef(0)
 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion:no-preference)')
  let magnet:HTMLElement|null=null
  function finish(){
   show(null)
   if(!home || !motion.matches || scrollY)return
   document.querySelector('#hero .hero-text')?.animate(
    [{transform:'translateY(12px)'},{transform:'translateY(0)'}],
    {duration:550,easing:'ease-out'}
   )
   document.querySelector('#hero .portrait-halo')?.animate(
    [{transform:'scale(.97)'},{transform:'scale(1)'}],
    {duration:700,easing:'ease-out'}
   )
  }
  function play(){
   if(!motion.matches)return
   show('replay')
   clearTimeout(timer.current)
   timer.current=window.setTimeout(finish,4300)
  }
  let alreadySeen=false
  try{alreadySeen=sessionStorage.getItem('dc-intro-seen')==='1'}catch{}
  // Keep replay available on every screen. Avoid a second full-screen canvas on small devices.
  if(home && motion.matches && matchMedia('(min-width: 821px)').matches && !window.location.hash && !alreadySeen){
   try{sessionStorage.setItem('dc-intro-seen','1')}catch{}
   show('initial')
   timer.current=window.setTimeout(finish,1450)
  }else{
   show(null)
  }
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
 {intro&&<div key={intro} className={'opening'+(intro==='initial'?' opening-fast':'')}>
 <button type="button" className="skip-opening" onClick={()=>{window.clearTimeout(timer.current);show(null)}}>Skip intro</button>
 <Moonrise intro fast={intro==='initial'}/>
 {[['33%','3%','.08s'],['99%','7%','.32s'],['46%','0%','.58s'],['81%','12%','.84s'],['21%','21%','1.05s']].map(([left,top,delay])=>
  <i key={left} className="falling-star" style={{left,top,animationDelay:intro==='initial'?delay:parseFloat(delay)*2.3+'s'}}/>)}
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
 const email=profile.email
 useEffect(()=>{
  const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Colombo',hour:'2-digit',minute:'2-digit'})
  const update=()=>tick(clock.format(new Date()))
  update()
  const id=setInterval(update,10000)
  return ()=>clearInterval(id)
 },[])
 async function copy(){
  try{await navigator.clipboard.writeText(email);set('Copied');window.setTimeout(()=>set(''),2400)}catch{set(email)}
 }
 return <><div className="clock">Sri Lanka　{time}<a href={"mailto:"+email}>{email}</a><button onClick={copy}><Copy size={15}/><span aria-live="polite">{copied||'Copy email'}</span></button>
 <button className="seal" aria-label="Replay the DC animation" onClick={()=>window.dispatchEvent(new Event('dc-replay'))}>DC</button></div>
 <div className="night" aria-hidden="true"><Moonrise/><strong>Darsha<span>.</span></strong></div></>
}
