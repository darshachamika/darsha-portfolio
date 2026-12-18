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
    function draw(){
      if (!ctx) return
      ctx.clearRect(0,0,width,height)
      for(let band=0;band<2;band++){
        const direction = band===0 ? 1 : -1
        const t = phase.current * direction
        const color = band===0 ? '147,24,255' : '114,16,231'
        const path = new Path2D()
        for(let x=-6;x<=width+6;x+=5){
          const u=x/width
          const y=height*(0.69-0.37*u+band*.14+.115*Math.sin(u*7.6+t*1.2+band*1.8)+.045*Math.sin(u*13-t*.77))
          if(x===-6)path.moveTo(x,y)
          else path.lineTo(x,y)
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
    if(!paused)frame=requestAnimationFrame(animate)
    return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
  },[paused])
  return <canvas className="hero-waves" ref={canvas} aria-hidden="true"/>
}
