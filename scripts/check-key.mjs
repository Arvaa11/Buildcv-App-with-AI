// Run with:  node scripts/check-key.mjs
// Checks your .env key and model WITHOUT starting the app.
// Prints a masked key, so it is safe to copy the output.
import { readFileSync } from 'node:fs'
import { GoogleGenAI } from '@google/genai'

let raw = ''
try {
  raw = readFileSync('.env', 'utf8')
} catch {
  console.log('X  No .env file found in this folder. Run: copy .env.example .env')
  process.exit(1)
}

const vars = {}
for (const line of raw.replace(/^\uFEFF/, '').split(/\r?\n/)) {
  const match = line.match(/^\s*([A-Z_]+)\s*=(.*)$/)
  if (match) vars[match[1]] = match[2]
}

const key = vars.GEMINI_API_KEY ?? ''
const model = (vars.GEMINI_MODEL ?? 'gemini-3.8-flash').trim()

if (!key) {
  console.log('X  GEMINI_API_KEY is missing or empty in .env')
  console.log('   (a line starting with # is a comment and is ignored)')
  process.exit(1)
}

const problems = []
if (key !== key.trim()) problems.push('has spaces before or after it')
if (/^["']|["']$/.test(key.trim())) problems.push('is wrapped in quotes (remove them)')
if (/\s/.test(key.trim())) problems.push('contains a space in the middle')
if (key.trim().length < 30) problems.push('looks too short, so it may be cut off')

const k = key.trim().replace(/^["']|["']$/g, '')
console.log(`Key: ${k.slice(0, 3)}...${k.slice(-3)}  (length ${k.length})`)
console.log(`Model: ${model}`)
if (problems.length) console.log('!  Key problems: ' + problems.join('; '))

try {
  const ai = new GoogleGenAI({ apiKey: k })
  const response = await ai.models.generateContent({
    model,
    contents: 'Reply with the single word: ready',
  })
  console.log('OK  Gemini answered:', String(response.text).trim().slice(0, 60))
} catch (error) {
  console.log('X  Gemini rejected the request:')
  console.log('  ', String(error?.message || error).replace(/\s+/g, ' ').slice(0, 400))
  process.exit(1)
}
