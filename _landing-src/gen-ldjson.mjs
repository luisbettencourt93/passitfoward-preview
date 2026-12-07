// Regenerates the FAQPage JSON-LD in index.html from src/content.js so structured data always matches the page.
import fs from 'node:fs'
const C = await import('./src/content.js')
const html = fs.readFileSync('index.html', 'utf8')
const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
const data = JSON.parse(m[1])
const faq = data.find((d) => d['@type'] === 'FAQPage')
faq.mainEntity = C.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
fs.writeFileSync('index.html', html.replace(m[0], `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`))
console.log('faq entries', faq.mainEntity.length)
