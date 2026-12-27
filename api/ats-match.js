import {
  createHandler,
  required,
  stringList,
  ApiError,
  DATA_NOTICE,
} from './_lib/gemini.js'

// Compares a resume to a job description and reports keyword coverage.
export default createHandler({
  parse: (body) => ({
    resume: required(body.resume, 'Resume content', { min: 20, max: 12000 }),
    jobDescription: required(body.jobDescription, 'Job description', {
      min: 50,
      max: 8000,
    }),
  }),

  prompt: ({ resume, jobDescription }) => `You are an applicant tracking system (ATS) analyst.
${DATA_NOTICE}

Compare the resume with the job description.
- score: integer 0-100 for how well the resume matches the role's requirements.
- matchedKeywords: skills, tools, and requirements from the job description that the resume clearly shows (max 15).
- missingKeywords: important requirements from the job description that the resume does not show (max 15).
- suggestions: 3 to 5 specific changes that would improve the match. Only suggest adding a keyword if the resume content makes it plausible; never tell the user to claim experience they do not have.
- summary: 2 sentences explaining the score.

<resume>
${resume}
</resume>

<job_description>
${jobDescription}
</job_description>

Return strictly JSON: {"score": 0, "summary": "", "matchedKeywords": [], "missingKeywords": [], "suggestions": []}`,

  normalize: (raw) => {
    const score = Math.round(Number(raw?.score))
    if (!Number.isFinite(score)) {
      throw new ApiError(502, 'The AI response was incomplete. Try again.')
    }

    return {
      score: Math.min(100, Math.max(0, score)),
      summary: String(raw?.summary || '').slice(0, 600),
      matchedKeywords: stringList(raw?.matchedKeywords, 15, 60),
      missingKeywords: stringList(raw?.missingKeywords, 15, 60),
      suggestions: stringList(raw?.suggestions, 5, 400),
    }
  },
})
