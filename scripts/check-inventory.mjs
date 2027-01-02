// Run with the LUMA repository path as the first argument.
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
const { readInventory } = await import(pathToFileURL(resolve(process.argv[2], 'lib/availability.mjs')).href)
const product = {sku:'A', active:true, sizes:['S','M']}
for (const [name, rows, stock, blocked] of [
  ['in stock', [product], [2,1], []],
  ['sold out', [product], [0,0], ['S','M']],
  ['missing size', [product], [1], ['M']],
  ['missing product', [], [1,1], ['S','M']],
  ['offline', null, [], ['S','M']]
]) {
  const db = async () => {
    if (!rows) throw new Error('Simulated outage')
    const inventory = stock.map((available,i)=>({sku:'A', size:product.sizes[i], available}))
    return {collection: key=>({find:()=>({toArray:async()=>key==='products'?rows:inventory})})}
  }
  const result = await readInventory(db,[product],true)
  assert.equal(result.offline, !rows)
  assert.deepEqual(result.items[0].unavailable, blocked)
  console.log('Passed:', name)
}
