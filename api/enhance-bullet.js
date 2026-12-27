import {
  createHandler,
  clean,
  required,
  stringList,
  ApiError,
  DATA_NOTICE,
  NO_INVENTION,
} from './_lib/gemini.js'

// Rewrites an experience description into 3 stronger versions.
export default createHandler({
  parse: (body) => ({
    draft: required(body.draft ?? body.draftBullet, 'Draft text', {
      min: 8,
      max: 1000,
    }),
    jobTitle: clean(body.jobTitle, 120) || 'Professional',
    company: clean(body.company, 120),
  }),

  prompt: ({ draft, jobTitle, company }) => `You are an expert resume writer.
${DATA_NOTICE}
${NO_INVENTION}

Rewrite the draft below into 3 distinct versions that are concise, specific, and ATS-friendly.
Start each line with a strong action verb. Prefer outcomes over duties.
Keep the same line structure as the draft (one achievement per line). Do not add bullet characters unless the draft uses them.
Keep each version under 900 characters.

Role: ${jobTitle}${company ? `\nCompany: ${company}` : ''}

<draft>
${draft}
</draft>

Return strictly JSON: {"suggestions": ["version 1", "version 2", "version 3"]}`,

  normalize: (raw) => {
    const suggestions = stringList(raw?.suggestions, 3, 1000)
    if (!suggestions.length) {
      throw new ApiError(502, 'The AI did not return any suggestions. Try again.')
    }
    return { suggestions }
  },
})
