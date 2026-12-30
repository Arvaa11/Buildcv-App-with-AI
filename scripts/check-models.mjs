// Run with:  node scripts/check-models.mjs
// Times several Gemini models with YOUR key and tells you which answers fastest.
// Prints a masked key only, so the output is safe to copy.
import { readFileSync } from 'node:fs'
import { GoogleGenAI } from '@google/genai'

let raw = ''
try {
  raw = readFileSync('.env', 'utf8')
} catch {
  console.log('X  No .env file found here. Run: copy .env.example .env')
  process.exit(1)
}

const vars = {}
for (const line of raw.replace(/^\uFEFF/, '').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z_]+)\s*=(.*)$/)
  if (m) vars[m[1]] = m[2].trim().replace(/^["']|["']$/g, '')
}

const key = vars.GEMINI_API_KEY
if (!key) {
  console.log('X  GEMINI_API_KEY is missing in .env')
  process.exit(1)
}

console.log(`Key: ${key.slice(0, 3)}...${key.slice(-3)} (length ${key.length})\n`)

const MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.8-flash',
  'gemini-3.6-flash',
  'gemini-3.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
]
const LIMIT_MS = 20000
const ai = new GoogleGenAI({ apiKey: key })

const within = (promise, ms) => {
  let timer
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('TIMEOUT')), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

const results = []

for (const model of MODELS) {
  const start = Date.now()
  let firstWord = null

  try {
    const config = /^gemini-3/.test(model)
      ? { thinkingConfig: { thinkingLevel: 'low' } }
      : {}

    const run = (async () => {
      const stream = await ai.models.generateContentStream({
        model,
        contents: 'Write two short sentences about teamwork at work.',
        config,
      })
      for await (const chunk of stream) {
        if (chunk.text && firstWord === null) firstWord = Date.now() - start
      }
    })()

    await within(run, LIMIT_MS)
    const total = Date.now() - start
    console.log(`OK    ${model.padEnd(24)} first word ${(firstWord / 1000).toFixed(1)}s, done ${(total / 1000).toFixed(1)}s`)
    results.push({ model, firstWord })
  } catch (error) {
    const msg = String(error?.message || error).replace(/\s+/g, ' ')
    if (msg === 'TIMEOUT') {
      console.log(`SLOW  ${model.padEnd(24)} no answer within ${LIMIT_MS / 1000}s`)
    } else if (/not found|404|no longer available/i.test(msg)) {
      console.log(`--    ${model.padEnd(24)} not available for this key`)
    } else {
      console.log(`X     ${model.padEnd(24)} ${msg.slice(0, 110)}`)
    }
  }
}

results.sort((a, b) => a.firstWord - b.firstWord)

if (!results.length) {
  console.log('\nNo model answered. Check your key and network (node scripts/check-key.mjs).')
  process.exit(1)
}

console.log('\nSuggested settings (add to .env, and to Vercel Environment Variables):')
console.log(`GEMINI_MODEL=${results[0].model}`)
if (results[1]) console.log(`GEMINI_FALLBACK_MODEL=${results[1].model}`)
