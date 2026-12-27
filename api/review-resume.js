import {
  createHandler,
  clean,
  required,
  stringList,
  ApiError,
  DATA_NOTICE,
  NO_INVENTION,
} from './_lib/gemini.js'

const PRIORITIES = ['high', 'medium', 'low']

// Gives an overall review with section-level fixes.
export default createHandler({
  parse: (body) => ({
    resume: required(body.resume, 'Resume content', { min: 20, max: 12000 }),
    targetRole: clean(body.targetRole, 120),
  }),

  prompt: ({ resume, targetRole }) => `You are a senior recruiter reviewing a resume${targetRole ? ` for a ${targetRole} role` : ''}.
${DATA_NOTICE}
${NO_INVENTION}

Review clarity, impact (outcomes and numbers), consistency, wording, and completeness.
- score: integer 0-100 for overall quality.
- summary: 2 sentences.
- strengths: 2 to 4 specific things done well.
- improvements: 3 to 6 items, most important first. Each has "section" (e.g. Summary, Experience, Skills), "priority" (high, medium or low), "issue" (what is wrong), and "fix" (what to do, with an example rewrite where useful).

<resume>
${resume}
</resume>

Return strictly JSON: {"score": 0, "summary": "", "strengths": [], "improvements": [{"section": "", "priority": "high", "issue": "", "fix": ""}]}`,

  normalize: (raw) => {
    const score = Math.round(Number(raw?.score))
    if (!Number.isFinite(score) || !Array.isArray(raw?.improvements)) {
      throw new ApiError(502, 'The AI response was incomplete. Try again.')
    }

    const improvements = raw.improvements
      .filter((item) => item && typeof item === 'object')
      .map((item) => ({
        section: String(item.section || 'General').slice(0, 60),
        priority: PRIORITIES.includes(item.priority) ? item.priority : 'medium',
        issue: String(item.issue || '').slice(0, 500),
        fix: String(item.fix || '').slice(0, 800),
      }))
      .filter((item) => item.issue && item.fix)
      .slice(0, 6)

    return {
      score: Math.min(100, Math.max(0, score)),
      summary: String(raw?.summary || '').slice(0, 600),
      strengths: stringList(raw?.strengths, 4, 300),
      improvements,
    }
  },
})
