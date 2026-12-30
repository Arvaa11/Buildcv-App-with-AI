import {
  createStreamHandler,
  clean,
  required,
  DATA_NOTICE,
  NO_INVENTION,
  OPTIONS_FORMAT,
} from './_lib/gemini.js'

// Streams 3 professional summary options.
export default createStreamHandler({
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
${OPTIONS_FORMAT}

<resume>
${resume}
</resume>`,
})
