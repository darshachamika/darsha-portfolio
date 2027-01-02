import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = path => readFileSync('out/' + path + 'index.html','utf8')
const home = read('')
for (const id of ['hero','about','research','experience','skills','projects','journey','credentials','contact']) {
  assert.ok(home.includes('id="'+id+'"'), 'Missing section: '+id)
}
assert.equal((home.match(/<summary>My contribution<\/summary>/g)||[]).length, 8)
for (const slug of ['zara-ai','opsflow-ai','flow','suwadora','luma','autodoc-ai']) {
  const path = 'work/'+slug+'/'
  const page = read(path)
  assert.ok(home.includes('href="/'+path+'"'), 'Missing link: '+slug)
  assert.ok(page.includes('rel="canonical" href="https://darshachamika.dev/'+path+'"'),slug)
  assert.match(page, /class="pipeline"/)
  assert.match(page, /github\.com\/[^"]+\/commit\/[a-f0-9]{40}/)
  assert.match(page, /github\.com\/[^"]+\/blob\/[a-f0-9]{40}/)
}
console.log('Verified homepage, eight contributions and six case studies.')
