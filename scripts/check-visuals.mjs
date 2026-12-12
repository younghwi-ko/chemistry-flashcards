import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'

const server = await createServer({server:{middlewareMode:true,hmr:false},appType:'custom',base:'/'})
try {
  const { cards } = await server.ssrLoadModule('/src/cards.ts')
  const { Visual } = await server.ssrLoadModule('/src/Visual.tsx')
  const figures = {}
  for (const card of cards) {
    const html = renderToStaticMarkup(createElement(Visual,{card}))
    if (!html) continue
    for (const [,path] of html.matchAll(/<img [^>]*src="([^"]+)"/g)) {
      assert.ok(path.startsWith('/structures/') && existsSync('public'+path),card.id+' '+path)
    }
    figures[card.id] = html.includes('role="table"') ? '비교표' : html.includes('<img') ? '구조식' : '도식'
  }
  mkdirSync('tmp',{recursive:true})
  writeFileSync('tmp/visuals.json',JSON.stringify(figures))
  console.log(Object.keys(figures).length,'cards with figures or tables')
} finally {
  await server.close()
}
