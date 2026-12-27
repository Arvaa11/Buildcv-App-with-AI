import {
  createHandler,
  clean,
  required,
  ApiError,
  DATA_NOTICE,
  NO_INVENTION,
} from './_lib/gemini.js'

const TONES = ['professional', 'friendly', 'confident']

// Writes a tailored cover letter from the resume and job description.
export default createHandler({
  parse: (body) => ({
    resume: required(body.resume, 'Resume content', { min: 20, max: 12000 }),
    jobDescription: required(body.jobDescription, 'Job description', {
      min: 50,
      max: 8000,
    }),
    company: clean(body.company, 120),
    role: clean(body.role, 120),
    fullName: clean(body.fullName, 120),
    tone: TONES.includes(body.tone) ? body.tone : 'professional',
  }),

  prompt: ({ resume, jobDescription, company, role, fullName, tone }) => `You are an expert career coach writing a cover letter.
${DATA_NOTICE}
${NO_INVENTION}

Write a ${tone} cover letter of 250 to 350 words.
- Address it to ${company ? `the ${company} hiring team` : 'the Hiring Team'}.
- Role: ${role || 'the role described in the job description'}.
- Connect 2 or 3 of the strongest, most relevant points from the resume to the job description's needs.
- Avoid cliches such as "I am writing to apply" and "passionate team player".
- No bracketed placeholders. End with a short closing and sign off as ${fullName || 'the applicant'}.
- Plain text paragraphs separated by blank lines. No markdown.

<resume>
${resume}
</resume>

<job_description>
${jobDescription}
</job_description>

Return strictly JSON: {"letter": "full letter text"}`,

  normalize: (raw) => {
    const letter = String(raw?.letter || '').trim().slice(0, 4000)
    if (letter.length < 100) {
      throw new ApiError(502, 'The AI did not return a complete letter. Try again.')
    }
    return { letter }
  },
})
