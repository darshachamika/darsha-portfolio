import Portfolio from '../../../src/main'
import {projects} from '../../../src/content'
export const dynamicParams=false
export function generateStaticParams(){return projects.filter(p=>p.study).map(p=>({slug:p.id}))}
type Props={params:Promise<{slug:string}>}
export async function generateMetadata({params}:Props){const {slug}=await params;return {title:projects.find(p=>p.id===slug)?.name+' | Darsha Chamika Sudusinghe'}}
export default async function CaseStudy({params}:Props){return <Portfolio slug={(await params).slug}/>}
