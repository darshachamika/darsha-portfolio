import { useEffect, useRef } from 'react'

export function HeroWaves({paused}:{paused:boolean}){
  const canvas = useRef<HTMLCanvasElement>(null)
  const phase = useRef(0)
  useEffect(()=>{
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx) return
    let frame = 0
    let previous = 0
    let width = 0
    let height = 0
    let xAim=-999,yAim=-999
    function follow(e:PointerEvent){
      const box=surface!.getBoundingClientRect()
      xAim=e.clientX-box.left
      yAim=e.clientY-box.top
    }
    function draw(){
      if (!ctx) return
      ctx.clearRect(0,0,width,height)
      if(!paused){
        ctx.fillStyle='#e7baff'
        for(let i=0;i<54;i++){
          const x=(i*193.7+phase.current*6)%width, y=height*(.5+.42*Math.sin(i*47+phase.current*.16))
          ctx.beginPath();ctx.arc(x,y,i%3*.6+.6,0,Math.PI*2);ctx.fill()
          const d=Math.hypot(x-xAim,y-yAim)
          if(d<165){
            ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xAim,yAim)
            ctx.lineWidth=1;ctx.strokeStyle='rgba(189,100,255,'+(.6-d/275)+')';ctx.stroke()
          }
        }
      }
      for(let band=0;band<2;band++){
        const direction = band===0 ? 1 : -1
        const t = phase.current * direction
        const color = band===0 ? '147,24,255' : '114,16,231'
        const path = new Path2D()
        for(let x=-6;x<=width+6;x+=5){
          const u=x/width
          const y=height*(0.69-0.37*u+band*.14+.115*Math.sin(u*7.6+t*1.2+band*1.8)+.045*Math.sin(u*13-t*.77))
          const bend=Math.exp(-((x-xAim)**2)/40000)*(yAim-height*.5)*.14
          if(x===-6)path.moveTo(x,y+bend)
          else path.lineTo(x,y+bend)
        }
        for(const [thickness,alpha] of [[36,.045],[19,.09],[9,.18],[3,.85]]){
          ctx.lineWidth=thickness
          ctx.strokeStyle='rgba('+color+','+alpha+')'
          ctx.stroke(path)
        }
      }
    }
    function resize(){
      if(!surface||!ctx)return
      width=surface.clientWidth
      height=surface.clientHeight
      const ratio=Math.min(window.devicePixelRatio||1,1.5)
      surface.width=Math.round(width*ratio)
      surface.height=Math.round(height*ratio)
      ctx.setTransform(ratio,0,0,ratio,0,0)
      draw()
    }
    function animate(now:number){
      phase.current+=previous?Math.min((now-previous)/1000,.08):0
      previous=now
      draw()
      frame=requestAnimationFrame(animate)
    }
    resize()
    const observer=new ResizeObserver(resize)
    observer.observe(surface)
    const visibility=new IntersectionObserver(([entry])=>{
      cancelAnimationFrame(frame)
      if(!paused&&entry.isIntersecting)frame=requestAnimationFrame(animate)
    })
    visibility.observe(surface)
    if(!paused)window.addEventListener('pointermove',follow)
    return ()=>{visibility.disconnect();window.removeEventListener('pointermove',follow);observer.disconnect();cancelAnimationFrame(frame)}
  },[paused])
  return <canvas className="hero-waves" ref={canvas} aria-hidden="true"/>
}
