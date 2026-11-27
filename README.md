# Sujith Reddy Sama — Portfolio

Premium personal portfolio built with React, Vite, TypeScript, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Configuration

Copy `.env.example` to `.env` and add your contact links:

```env
VITE_EMAIL=your.email@example.com
VITE_GITHUB_URL=https://github.com/yourusername
VITE_LINKEDIN_URL=https://linkedin.com/in/yourprofile
VITE_GITHUB_USERNAME=yourusername
```

## Resume

Place your resume at `public/resume.pdf` (already included from source PDF).

## Project Structure

```
src/
  components/     # UI and section components
  data/           # Content (projects, skills, certifications)
  hooks/          # Custom React hooks
  types/          # TypeScript interfaces
```

## Tech Stack

- React 19 + Vite
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React


## Portfolio images

Add your profile photograph as `public/images/profile.jpg`. Add one screenshot for each project under `public/images/projects/` using the filenames listed in `public/images/projects/ADD_PROJECT_SCREENSHOTS_HERE.txt`. The portfolio uses the supplied screenshot when present and falls back to its built-in project preview until then.
