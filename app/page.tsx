import { existsSync } from 'node:fs'
import { join } from 'node:path'
import Portfolio from '../src/main'
import { profile } from '../src/content'

export default function Home() {
  const hasCV = existsSync(join(process.cwd(), 'public', profile.cvs[0].href))
  const hasDuothan = ["group","logo"].every(name => existsSync(join(process.cwd(), "public/assets", "duothan-" + name + ".jpg")))
  return <Portfolio hasCV={hasCV} hasDuothan={hasDuothan} />
}
