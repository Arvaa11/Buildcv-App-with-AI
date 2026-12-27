import {
  createHandler,
  clean,
  required,
  stringList,
  ApiError,
  DATA_NOTICE,
  NO_INVENTION,
} from './_lib/gemini.js'

// Writes 3 professional summary options from the resume content.
export default createHandler({
  parse: (body) => ({
    resume: required(body.resume, 'Resume content', { min: 20, max: 12000 }),
    jobTitle: clean(body.jobTitle, 120),
  }),

  prompt: ({ resume, jobTitle }) => `You are an expert resume writer.
${DATA_NOTICE}
${NO_INVENTION}

Write 3 distinct professional summaries for the resume below${jobTitle ? ` (target title: ${jobTitle})` : ''}.
Each summary is 2 to 3 sentences and under 450 characters.
Write without first-person pronouns ("I", "my"). Lead with the person's strongest, most relevant strength.
If the resume has little detail, stay general rather than guessing.

<resume>
${resume}
</resume>

Return strictly JSON: {"suggestions": ["summary 1", "summary 2", "summary 3"]}`,

  normalize: (raw) => {
    const suggestions = stringList(raw?.suggestions, 3, 600)
    if (!suggestions.length) {
      throw new ApiError(502, 'The AI did not return any summaries. Try again.')
    }
    return { suggestions }
  },
})
