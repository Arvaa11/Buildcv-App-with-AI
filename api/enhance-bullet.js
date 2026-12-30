import {
  createStreamHandler,
  clean,
  required,
  DATA_NOTICE,
  NO_INVENTION,
  OPTIONS_FORMAT,
} from './_lib/gemini.js'

// Streams 3 stronger versions of an experience description.
export default createStreamHandler({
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
${OPTIONS_FORMAT}

Role: ${jobTitle}${company ? `\nCompany: ${company}` : ''}

<draft>
${draft}
</draft>`,
})
