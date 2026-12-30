BuildCV

BuildCV is a modern resume builder designed to help users create professional, polished, and ATS-friendly resumes through a simple and intuitive interface.

Users can choose from professionally designed resume templates, enter their information, customize their resume, preview the result in real time, and prepare it for download.

The project focuses on combining clean UI/UX, responsive design, reusable React components, and smooth animations to create a premium resume-building experience.

---

✨ Features

- 🎨 Multiple Resume Templates
  
  - Professional
  - Modern
  - Creative
  - ATS-focused
  - One-column layouts
  - Two-column layouts
  - Photo-based templates

- 📝 Resume Builder
  
  - Personal information
  - Education
  - Work experience
  - Skills
  - Projects
  - Certifications
  - Languages
  - Achievements
  - Interests
  - References

- 👀 Live Resume Preview
  
  - See resume changes instantly while editing
  - Preview selected templates in real time

- 📱 Responsive Design
  
  - Optimized for desktop, tablet, and mobile devices

- 🎞️ Smooth Animations
  
  - Interactive transitions and animations powered by GSAP

- 💾 Local Data Persistence
  
  - Resume information and selected templates are stored locally using browser localStorage

- 📄 Resume Export
  
  - Generate a printable/downloadable resume from the selected template

- 🧩 Reusable Components
  
  - Modular React architecture for maintainability and scalability

---

🛠️ Tech Stack

Frontend

- React.js — UI development
- JavaScript (ES6+) — Application logic
- Tailwind CSS — Styling and responsive layouts
- GSAP — Animations and interactions
- React Router — Client-side routing

Additional Tools & Libraries

- Vite — Development environment and build tool
- localStorage — Client-side resume data persistence
- html2canvas — Resume rendering
- jsPDF — PDF generation
- Git & GitHub — Version control

---

📂 Project Structure

BuildCV/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── Resume/
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Templates.jsx
│   │   ├── Builder.jsx
│   │   └── Preview.jsx
│   │
│   ├── templates/
│   │   ├── ClassicPreview.jsx
│   │   ├── MinimalPreview.jsx
│   │   ├── ModernPreview.jsx
│   │   ├── ProfessionalPreview.jsx
│   │   └── ...
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md

«The exact structure may change as BuildCV continues to evolve.»

---

🚀 Getting Started

Prerequisites

Make sure you have the following installed:

- "Node.js" (https://nodejs.org/)
- npm
- Git

1. Clone the Repository

git clone https://github.com/Arvaa11/Buildcv.git

2. Navigate to the Project

cd Buildcv

3. Install Dependencies

npm install

4. Start the Development Server

npm run dev

The application will be available at the local development URL provided by Vite, usually:

http://localhost:5173

---

📜 Available Scripts

Command| Description
"npm run dev"| Starts the development server
"npm run build"| Creates a production build
"npm run preview"| Previews the production build
"npm install"| Installs project dependencies

---

🧭 Application Flow

The main BuildCV experience follows a simple workflow:

Home
  ↓
Choose a Template
  ↓
Resume Builder
  ↓
Enter Resume Information
  ↓
Live Preview
  ↓
Export / Download

This flow is designed to keep resume creation simple while giving users control over the final design.

---

🎨 Template System

BuildCV uses a reusable template architecture where each resume design is implemented as a separate React component.

Templates support different visual structures, including:

- One-column resumes
- Two-column resumes
- ATS-focused layouts
- Professional layouts
- Modern layouts
- Creative layouts
- Photo-based resumes

The template system allows users to switch designs while keeping their resume information available.

---

💾 Data Management

BuildCV currently uses browser localStorage for client-side persistence.

Resume data and template selection are stored locally so that users can continue working without requiring a backend database.

Example storage keys:

buildcv-form-data
buildcv-selected-template

This approach keeps the current application lightweight while providing a foundation for future backend integration.

---

📱 Responsive Experience

BuildCV is designed with responsive layouts so users can create and review their resumes across different screen sizes.

The interface adapts to:

- Desktop
- Laptop
- Tablet
- Mobile

Special attention is given to the builder experience because resume editing involves multiple forms, sections, and a live preview.

---

🎯 Project Goals

The main goals of BuildCV are to:

1. Make professional resume creation easier.
2. Provide high-quality resume templates.
3. Offer a simple and intuitive editing experience.
4. Provide real-time resume previews.
5. Maintain responsive and accessible layouts.
6. Create a scalable frontend architecture.
7. Provide a strong foundation for future SaaS features.

---

🔮 Future Improvements

Planned improvements may include:

- User authentication
- Cloud resume storage
- Multiple saved resumes
- Additional premium templates
- Advanced customization options
- Drag-and-drop section ordering
- Custom color themes
- More PDF export improvements
- Resume sharing through a public link
- Backend API integration
- Database integration
- AI-assisted resume suggestions

---

🧠 What I Learned

Building BuildCV provided practical experience with:

- React component architecture
- React Router
- State management
- Form handling
- Reusable UI components
- Responsive design
- Tailwind CSS
- GSAP animations
- Browser localStorage
- Template-based rendering
- Client-side PDF generation
- Git and GitHub
- Production deployment

---

🤝 Contributing

Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

# Fork the repository

# Create a new branch
git checkout -b feature/your-feature

# Make your changes

# Commit your changes
git commit -m "Add your feature"

# Push the branch
git push origin feature/your-feature

Then open a pull request.

---

📄 License

This project is currently available for educational and portfolio purposes.

A formal open-source license can be added as the project evolves.

---

👩‍💻 Author

Arvaa11

BuildCV is a frontend project created to explore modern web development, UI/UX design, resume generation, and scalable React application architecture.

---

⭐ Support

If you find BuildCV useful or interesting, consider giving the repository a ⭐ on GitHub.

Build better resumes. Build your professional identity.

## AI features

All AI features use Google Gemini through serverless routes in `/api`, so the API key never reaches the browser.

| Feature | Where | Route |
| --- | --- | --- |
| Professional summary writer | Builder → Personal info | `/api/generate-summary` |
| Experience description improver | Builder → Experience | `/api/enhance-bullet` |
| ATS match against a job description | `/ai-tools` | `/api/ats-match` |
| Cover letter generator | `/ai-tools` | `/api/cover-letter` |
| Resume review with prioritized fixes | `/ai-tools` | `/api/review-resume` |

### Setup

1. Create a Gemini API key in Google AI Studio.
2. Locally: copy `.env.example` to `.env` and set `GEMINI_API_KEY`. `npm run dev` serves the `/api` routes automatically.
3. On Vercel: add `GEMINI_API_KEY` under Project Settings → Environment Variables, then redeploy.

Optional: set `GEMINI_MODEL` to change the model (default `gemini-2.5-flash`).

### Streaming

The summary writer, experience improver, and cover letter stream their text, so the first words appear within a couple of seconds and fill in live. The ATS match and resume review return one complete JSON result, so they show a loading state until finished.

### Privacy and limits

- Name, summary, experience, education, skills, and projects are sent to Gemini. Email, phone, links, and the profile photo are not.
- Suggestions are never applied automatically; the user picks one.
- Each route validates and caps its input, and allows 10 requests per minute per IP. This limit is per server instance, so use a shared store such as Upstash Redis if you need a strict limit.
- Scores are AI estimates, not output from a real applicant tracking system.

## Accounts, saved resumes and share links

Optional. With Supabase connected, people can create accounts, save several resumes, share a read-only public link, and keep their cover letters, ATS matches and reviews. Without it the site works as before and the account buttons are hidden.

### Setup

1. Create a free project at supabase.com.
2. Open **SQL Editor**, paste all of `supabase/schema.sql`, and run it. It is safe to run again.
3. Open **Authentication → URL Configuration**. Set **Site URL** to your live address and add your live address and `http://localhost:5173` under **Redirect URLs** (end each with `/**`).
4. Open **Project Settings → API** and copy the **Project URL** and the **anon / publishable** key.
5. Put them in `.env` locally, and in Vercel under Environment Variables, then redeploy:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```

### How it is protected

- The two keys above are public by design. Row-level security in `supabase/schema.sql` makes each person's rows visible only to them.
- Visitors cannot read any table. A shared resume opens only through its secret code, and only while sharing is on.
- Each person is limited to 25 resumes and 300 saved AI results.
- Never put the `service_role` key in this project.
