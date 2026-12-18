import { basePath } from './basePath'
import {useRef,useState} from 'react'
const lead=basePath+'/assets/research-lead.webp'
const team=basePath+'/assets/research-team.webp'
const executive=basePath+'/assets/executive-committee.webp'

const posters=[
 {src:lead,title:'Research Committee Lead',alt:'Darsha Chamika’s Research Committee Lead appointment poster for 2026/27'},
 {src:team,title:'Research Committee',alt:'The five members of the 2026/27 Research Committee at IEEE NSBM'},
 {src:executive,title:'Executive Committee',alt:'The 2026/27 IEEE Computer Society of NSBM Executive Committee and their roles'}
]

export function ResearchPosters(){
 const dialog=useRef<HTMLDialogElement>(null)
 const [selected,setSelected]=useState(posters[0])
 return <div className="research-posters">
 {posters.map(poster=><button key={poster.src} type="button" aria-label={'Enlarge '+poster.title+' poster'} onClick={()=>{setSelected(poster);dialog.current?.showModal()}}>
 <img src={poster.src} alt={poster.alt} width="1024" height="1280" loading="lazy"/><span>{poster.title}</span></button>)}
 <dialog ref={dialog} aria-labelledby="poster-title" onClick={event=>{if(event.target===dialog.current)dialog.current.close()}}>
 <div className="poster-view"><div><strong id="poster-title">{selected.title}</strong><button type="button" onClick={()=>dialog.current?.close()}>Close</button></div>
 <img src={selected.src} alt={selected.alt}/></div></dialog>
 </div>
}
