import {useEffect,useRef} from 'react'

const {sin,cos,PI}=Math
const ease=(x:number)=>1-(1-Math.max(0,Math.min(1,x)))**3

// Pre-render the tree line and ridges once per size. Only light and water move.
function terrain(w:number,h:number,layer:number){
 const surface=document.createElement('canvas')
 surface.width=w
 surface.height=h
 const c=surface.getContext('2d')!
 let seed=837+layer
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const ink=['#7135a8','#421b79','#200e49','#09051a'][layer]
 c.fillStyle=ink
 const coast=h*.73
 for(let x=0;x<w;x++){
  const u=x/w
  const distance=Math.abs(u-.5)*2
  const phase=u*17+layer*9
  const noise=sin(phase)*.058+sin(phase*2.35)*.037+sin(phase*6)*.009+sin(phase*14)*.003
  const y=coast-h*((.39-layer*.058)*distance+noise*Math.sqrt(distance)+random()*.006-.038*layer)
  if(y>coast)continue
  c.fillRect(x,y,1,h-y)
  if(layer<2||random()>.19)continue
  const size=h*(.006+random()**3*.13*distance)*(layer===2?.32:1)
  c.fillRect(x,y-size,Math.max(1,size*.024),size+5)
  for(let i=0;i<17;i++){
   const v=i/17,half=size*v*(.08+random()*.14),top=y-size+v*size
   c.beginPath()
   c.moveTo(x,top-size*.18)
   c.lineTo(x-half,top)
   c.lineTo(x+half,top+random()*size*.06)
   c.fill()
  }
 }
 return surface
}

export function Moonrise({intro=false,fast=false}:{intro?:boolean,fast?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const canvas=ref.current!,c=canvas.getContext('2d')
  if(!c)return
  const reflection=document.createElement('canvas')
  const water=reflection.getContext('2d')!
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let w=0,h=0,layers:HTMLCanvasElement[]=[],frame=0,last=0,start=0,visible=false
  let aim=0,shift=0
  const point=(e:PointerEvent)=>{aim=e.clientX/innerWidth-.5}
  function draw(now:number){
   if(!c||!w||!h)return
   const t=motion.matches?5:(now-start)/1000
   shift+=(aim-shift)*.05
   const coast=Math.round(h*.73),mid=w/2
   const radius=Math.min(w*.115,h*.122)
   const cy=coast-radius*(1.24*ease(t/(intro?(fast?.95:2.6):3.8))-.15)+sin(t*.75)*h*.009
   const sky=c.createRadialGradient(mid,coast,0,mid,coast,Math.max(h*.82,w*.39))
   ;['#ffbfda','#be4fff','#6a20c6','#280765','#10072a','#04030b'].forEach((s,i)=>sky.addColorStop(i/5,s))
   c.fillStyle=sky;c.fillRect(0,0,w,h)
   c.globalCompositeOperation='lighter'
   // Two folded aurora curtains, each ribbon made from individual light rays.
   for(let band=0;band<2;band++){
    const beam=c.createLinearGradient(0,0,0,h*.34)
    beam.addColorStop(0,'transparent')
    beam.addColorStop(.86,band?'#d844ff35':'#505eff51')
    beam.addColorStop(1,'transparent')
    c.fillStyle=beam
    for(let x=0;x<w;x+=3){
     const a=x/w*8+band*3+t*.39
     const end=h*(.37+.09*sin(a)+.045*cos(a*2.4+t*.47)+.012*sin(a*5))
     c.setTransform(1,0,-.24,1,x+h*.082,end-h*.34)
     c.globalAlpha=.62+.32*cos(a*18)+.06*sin(x)
     c.fillRect(0,0,3,h*.34)
    }
   }
   c.resetTransform()
   c.fillStyle='white'
   for(let i=1;i<300;i++){
    c.globalAlpha=.53+.42*sin(i*7+t*(1+i%4*.35))
    const x=(w*((i*.618034)%1)+t*(1+i%4))%w,y=h*.58*((i*i*.37527)%1)
    const r=i%17===0?2:1
    c.fillRect(x,y,r,r)
    if(i%29===0){c.fillRect(x-4,y,9,1);c.fillRect(x,y-4,1,9)}
   }
   c.globalAlpha=1
   const flight=(t+.2)%(intro?2.2:5)
   if(flight<1.4){
    const x=w*(.92-flight*.43),y=h*(.03+flight*.26)
    const trail=c.createLinearGradient(x,y,x+w*.14,y-h*.085)
    trail.addColorStop(0,'white');trail.addColorStop(1,'transparent')
    c.strokeStyle=trail;c.lineWidth=2;c.globalAlpha=sin(PI*flight/1.4)
    c.beginPath();c.moveTo(x,y);c.lineTo(x+w*.14,y-h*.085);c.stroke()
   }
   c.globalAlpha=1
   const halo=c.createRadialGradient(mid,cy,0,mid,cy,radius*2.1)
   halo.addColorStop(0,'#fff5ee');halo.addColorStop(.47,'#fff4de')
   halo.addColorStop(.48,'#ff9adb88');halo.addColorStop(1,'transparent')
   c.fillStyle=halo;c.fillRect(mid-radius*2.1,cy-radius*2.1,radius*4.2,radius*4.2)
   c.globalCompositeOperation='source-over'
   layers.forEach((layer,i)=>c.drawImage(layer,-w*.04+shift*w*.012*i,0,w*1.08,h))
   // Sample the actual skyline in broken horizontal strips for the reflection.
   water.drawImage(canvas,0,0,w,coast,0,0,w,coast)
   for(let y=coast;y<h;y+=2){
    const v=(y-coast)/(h-coast)
    const dx=(sin(y*.31+t*2)+cos(y*1.87-t*3))*(1+v*16)
    c.drawImage(reflection,0,Math.floor(coast-2-(y-coast)*.86),w,2,dx-40,y,w+80,2)
   }
   const shade=c.createLinearGradient(0,coast,0,h)
   shade.addColorStop(0,'#1b06324d');shade.addColorStop(.6,'#100424ba');shade.addColorStop(1,'#020203')
   c.fillStyle=shade;c.fillRect(0,coast,w,h-coast)
   for(let i=1;i<95;i++){
    const v=i/95
    c.fillStyle='rgba(255,209,255,'+((1-v)*(.45+.42*sin(t*2+i)))+')'
    c.fillRect(mid+radius*(cos(i*71+t*.5)*.85-.22),coast+v*h*.26,radius*(.34+.24*sin(t+i)),1.4)
   }
   // A lone observer on the near bank.
   c.save();c.translate(mid-radius*2.18,h*.805);c.scale(radius/76,radius/76)
   c.fillStyle='#060411'
   c.beginPath();c.moveTo(-w*2,-70);c.lineTo(-84,-12);c.lineTo(14,-2);c.lineTo(45,10);c.lineTo(-65,23);c.lineTo(-w*2,99);c.fill()
   c.beginPath();c.arc(0,-39,4.6,0,2*PI);c.fill()
   c.fill(new Path2D('M-5 -33 Q0 -37 5 -33 L8 -17 L5 -16 L4 0 H1 L0 -14 L-3 0 H-6 L-5 -17 L-8 -17 Z'))
   c.restore()
  }
  function loop(now:number){
   if(!visible||motion.matches)return
   if(now-last>32){draw(now);last=now}
   frame=requestAnimationFrame(loop)
  }
  function restart(){
   cancelAnimationFrame(frame)
   if(!visible)return
   const scale=Math.min(devicePixelRatio,2,1800/Math.max(1,canvas.clientWidth),1150/Math.max(1,canvas.clientHeight))
   const width=Math.round(canvas.clientWidth*scale),height=Math.round(canvas.clientHeight*scale)
   if(!width||!height)return
   if(w!==width||h!==height){
    w=canvas.width=width;h=canvas.height=height
    reflection.width=w;reflection.height=h
    layers=[0,1,2,3].map(i=>terrain(w,h,i))
   }
   start=performance.now();draw(start)
   if(!motion.matches)frame=requestAnimationFrame(loop)
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()})
  const resize=new ResizeObserver(restart)
  observer.observe(canvas);resize.observe(canvas)
  motion.addEventListener('change',restart);window.addEventListener('pointermove',point)
  return ()=>{cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();motion.removeEventListener('change',restart);window.removeEventListener('pointermove',point)}
 },[intro])
 return <canvas ref={ref} aria-hidden="true"/>
}
