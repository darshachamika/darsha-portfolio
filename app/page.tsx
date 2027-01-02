import { basePath } from '../src/basePath'
import { existsSync } from 'node:fs'
import { basename, join } from 'node:path'
import Portfolio from '../src/main'
import { profile } from '../src/content'

export const metadata = { alternates: { canonical: basePath + '/' } }

export default function Home() {
  const hasCV = existsSync(join(process.cwd(), 'public/assets', basename(profile.cvs[0].href)))
  const hasDuothan = ["group","logo"].every(name => existsSync(join(process.cwd(), "public/assets", "duothan-" + name + ".jpg")))
  const hasOpenDay = existsSync(join(process.cwd(), "public/assets/open-day.webp"))
  return <Portfolio hasOpenDay={hasOpenDay} hasCV={hasCV} hasDuothan={hasDuothan} />
}
