# ⚖️ CaseBuddy AI — Your AI Law Firm (v3.1 Unified)

The unified version that combines REAL implementations from 12+ CaseBuddy repos into one codebase. Not placeholders — actual working agent orchestration, case file system, jury simulator, OCR, trial prep, and voice.

## What's Real (Not Placeholders)

- **Case File System** — Shared `CaseFile` that all 8 agents read/write. Persists to localStorage, mirrors to Supabase. Tasks auto-assigned across agents after intake.
- **8 AI Agents** with full system prompts, distinct Deepgram voice models, and natural conversation directives
- **Intake Flow** — Maya conducts real AI-powered intake interviews, extracts structured case data, creates the case file, and auto-assigns tasks to every department
- **Jury Simulator** — 6 AI jurors with distinct backgrounds, personalities, and lean. Run opening/closing/evidence/rebuttal simulations. Each juror gives individual reactions, persuasion scores, and verdict predictions. Includes deliberation simulation.
- **Discovery Miner** — Paste discovery documents, AI mines for key facts, contradictions, privilege flags, and case impact
- **Document Lab** — OCR analysis with Bates numbering (ported from DiscoveryLens)
- **Trial Prep Checklist** — Witnesses, exhibits, jury instructions, motions in limine (ported from case-companion)
- **Video Rooms** — Daily.co integration for depositions and remote hearings
- **Trial Binder** — Print-ready compilation of all trial prep data
- **Timeline View** — Case timeline intelligence
- **Bates Manager** — Document numbering and tracking
- **Deposition Manager** — Deposition scheduling and notes
- **Conflict Checker** — AI-powered conflict of interest analysis
- **Legal Research Hub** — Case law research with Gemini
- **E-Filing** — Court formatting and filing preparation
- **Deadlines & Sol** — Statute of limitations tracking with urgency alerts
- **Legal Secretary** — 24/7 lead capture and qualification (Sierra)
- **Live Voice** — Deepgram Aura TTS, each agent has a unique voice. Hands-free conversation with auto-send on pause.
- **Client Portal** — Client-facing case status
- **Docket Monitor** — Court docket tracking
- **FOIA Engine** — Freedom of Information Act request management
- **Settlement Calculator** — AI-assisted settlement valuation
- **Video Evidence Pipeline** — Video evidence analysis
- **War Room** — Real-time case command center
- **PWA Installable** — Installable on mobile/desktop

## Meet the Firm

| Agent | Role | Module |
|-------|------|--------|
| 💼 **Sierra** | Legal Secretary — lead capture & qualification | `/legal-secretary` |
| ⚖️ **Maya** | Case Intake — interviews, builds case file, auto-assigns tasks | `/intake` |
| ⏱️ **Sol** | Deadlines & statutes of limitation | `/deadlines` |
| 🔍 **Doc** | Document analysis & discovery mining with OCR | `/documents` |
| 📚 **Lex** | Legal research, precedent, conflict checks | `/research` |
| 🗂️ **Max** | E-filing, court rules, formatting & service | `/e-filing` |
| ⚔️ **Rex** | Trial coaching & witness prep | `/trial` |
| 🎭 **Jules** | Jury simulation — 6 AI jurors, persuasion meters, verdict prediction | `/jury` |

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + RLS + Realtime + Storage) — optional, works with localStorage
- **AI**: Google Gemini (via serverless function or direct)
- **Voice**: Deepgram Aura TTS (each agent has unique voice)
- **Video**: Daily.co (depositions, remote hearings)
- **State**: Custom external store with localStorage persistence + Supabase cloud sync
- **Routing**: React Router v6
- **Hosting**: Vercel-ready

## Getting Started

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in keys (optional — app works in demo mode without them)
3. `npm run dev`
4. Open `http://localhost:5173`

## Source Repos

Consolidated from:
- `Casebuddy-AI-Trial-Prep` — Core architecture, 8-agent system, jury simulator, intake, discovery, case store
- `casebuddy-ai` — Client portal, docket monitor, FOIA engine, settlement calculator, video evidence, war room
- `case-companion` — Trial prep checklist, video rooms, trial binder, timeline, Bates manager, deposition manager, agent services
- `CaseBuddy-DiscoveryLens` — OCR, Bates tagging, document intelligence
- Plus 8 more CaseBuddy repos

## License

Private — Matthew Reardon
