import { Snowfall } from '../src/Snowfall'
import '../src/style.css'
import type {ReactNode} from 'react'
export const metadata={title:'Darsha Chamika Sudusinghe | Software Engineering & AI',description:'Explore Darsha’s software projects, AI assistants and IEEE leadership at NSBM Green University.'}
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}<Snowfall/></body></html>}
