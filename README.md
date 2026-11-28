# Teach-Back

### The student teaches. The AI learns.

Teach-Back is an agentic AI learning platform built on the idea of **learning by teaching**. Instead of an AI tutor that hands out answers, the student teaches a virtual classmate named **Rihin**, who is confused on purpose and holds hidden misconceptions. When the student explains clearly and correctly, Rihin's understanding rises. When the explanation is vague or wrong, he stays confused.

Built for the **BRAC University Hackathon** (Education / EdTech).

![UN SDG 4](https://img.shields.io/badge/UN%20SDG-4%20Quality%20Education-C5192D)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E?logo=supabase&logoColor=white)
![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=black)
![Status](https://img.shields.io/badge/status-hackathon%20prototype-orange)

[Demo video](#) | [Live demo](#) | [Pitch deck](#)

---

## Table of Contents

1. [Why Teach-Back](#why-teach-back)
2. [Target SDG](#target-sdg)
3. [Features](#features)
4. [How It Works](#how-it-works)
5. [Architecture](#architecture)
6. [The Agent Logic](#the-agent-logic)
7. [Tech Stack](#tech-stack)
8. [Getting Started](#getting-started)
9. [Environment Variables](#environment-variables)
10. [API Overview](#api-overview)
11. [Project Structure](#project-structure)
12. [Impact in Bangladesh](#impact-in-bangladesh)
13. [Safety, Ethics and Privacy](#safety-ethics-and-privacy)
14. [Limitations](#limitations)
15. [Roadmap](#roadmap)
16. [Team](#team)
17. [License](#license)

---

## Why Teach-Back

Many students can memorise answers but cannot explain **why** they are true. Hidden misconceptions stay undetected until an exam exposes them, and most AI tutors make students more passive by giving answers directly.

Research on learning shows that people understand a topic far better when they have to explain it to someone else (the *protege effect*). Teach-Back turns this into a product: if you cannot explain it to Rihin, you do not yet understand it.

| | Video lessons | AI tutor chatbot | **Teach-Back** |
|---|---|---|---|
| Student role | Passive viewer | Asks and receives answers | **Active explainer** |
| Finds misconceptions | No | Only if asked | **Yes, by design** |
| Builds explanation skill | No | Little | **Yes** |
| Teacher insight | Views only | Limited | **Class misconception map** |

## Target SDG

**SDG 4: Quality Education.** Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.

- **Target 4.1:** effective learning outcomes, by moving students from memorising to understanding
- **Target 4.5:** equity, through a free, Bangla-capable, low-bandwidth tool
- **Target 4.c:** support for teachers, through a class-wide misconception dashboard

Supporting goals: SDG 9 (innovation and digital infrastructure) and SDG 10 (reduced inequalities).

## Features

**For students**
- Choose a topic, a language (Bangla or English) and Rihin's personality (curious, stubborn, overconfident)
- Teach Rihin by **text or voice**
- Live **Understanding Meter** showing how much Rihin has understood
- Misconception tracker: each hidden misconception is marked *open* or *resolved*
- End-of-session **teaching report** with strengths, gaps and next steps
- Personal dashboard with mastery per concept and session history

**For teachers**
- Create classes with a join code
- Class-wide **misconception heatmap** and average mastery per concept
- Per-student progress (with an anonymised option)

**For everyone**
- Full English and Bangla interface
- **Low-data mode:** text-only, no animations, no voice
- Works in a basic phone browser

## How It Works

1. **Choose:** the student picks a topic, language and Rihin's personality.
2. **Rihin opens** with a belief that contains a hidden misconception, such as "plants get their food from the soil".
3. **The student explains**, by typing or speaking.
4. **The evaluator** scores the explanation against a concept map and reference explanations.
5. **Rihin's knowledge state updates** only for concepts the student actually explained correctly.
6. **Rihin responds** in character: still confused, asking a follow-up, or having an "Ohh!" moment.
7. **The loop repeats** until Rihin's understanding reaches the target or the turn limit is reached.
8. **A teaching report** is generated, the student's mastery is updated, and anonymised results feed the teacher dashboard.

Example:

```
Rihin:   I think plants get their food from the soil, like I eat rice.
Student: Um, plants need soil and water and stuff to grow.
Rihin:   Okay... but what stuff? I'm still confused.        [meter: 15%]
Student: Soil gives minerals, but the food is made in the leaves,
         using sunlight, water and carbon dioxide.
Rihin:   Ohh! So leaves are like little kitchens!            [meter: 78%]
         Misconception resolved
```

## Architecture

```mermaid
flowchart TD
    S[Student<br/>text or voice] --> F[React Frontend]
    T[Teacher] --> F
    F --> API[Node.js + Express API<br/>Session Orchestrator]
    API --> E[Explanation Evaluator]
    API --> R[Rihin: Learner Agent]
    API --> M[Misconception Detector]
    API --> B[Mastery Tracker - BKT]
    API --> W[Report Writer]
    E --> LLM[(Claude API)]
    R --> LLM
    W --> LLM
    API --> DB[(Supabase<br/>PostgreSQL + Auth + RLS)]
    F -.-> V[Web Speech API<br/>STT and TTS]
```

| Component | Responsibility |
|---|---|
| **Orchestrator** | Runs the session loop, calls each agent in order, stores state, enforces safety checks |
| **Rihin (learner agent)** | Generates confused, probing or "aha" replies that stay consistent with his hidden knowledge state |
| **Explanation Evaluator** | Scores each student turn for correctness, completeness and clarity |
| **Misconception Detector** | Decides whether a misconception was resolved, reinforced or ignored |
| **Mastery Tracker** | Updates each student's mastery per concept with Bayesian Knowledge Tracing |
| **Report Writer** | Produces the final teaching report in the student's language |

## The Agent Logic

Rihin is **not** a free-roaming chatbot. A raw LLM tends to be too agreeable and quickly "understands" anything. Instead, the backend keeps an explicit **knowledge-state object** and passes it into every prompt. Rihin cannot show knowledge he has not been taught.

**Teaching quality** of a student turn:

$$Q_t = 0.5\,a + 0.3\,b + 0.2\,d$$

where $a$ is correctness, $b$ is completeness and $d$ is clarity, each in $[0,1]$.

**Rihin's knowledge update** for each concept $c$ explained correctly (learning rate $\eta = 0.6$):

$$k_c(t+1) = k_c(t) + \eta\, Q_t\,\bigl(1 - k_c(t)\bigr)$$

A false claim about concept $c$ lowers his confidence: $k_c(t+1) = 0.85\,k_c(t)$. A misconception is marked resolved **only** when the evaluator confirms the student directly contradicted it with a correct reason and correctness is at least 0.6.

**Student mastery (Bayesian Knowledge Tracing)** with slip $s=0.1$, guess $g=0.2$ and learn $T=0.15$:

$$P(L \mid \text{good}) = \frac{L(1-s)}{L(1-s) + (1-L)\,g}, \qquad L_{t+1} = P(L \mid \text{obs}) + \bigl(1 - P(L \mid \text{obs})\bigr)\,T$$

The values above are starting points and should be tuned with real pilot data.

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js (v20+), Express |
| Database and auth | Supabase (PostgreSQL, Supabase Auth, Row Level Security) |
| Frontend | React, Vite, Tailwind CSS |
| AI | Anthropic Claude API (called from the backend only) |
| Voice | Browser Web Speech API (speech-to-text) and `speechSynthesis` (text-to-speech) |
| Charts | Recharts |
| Validation and security | zod, helmet, cors, express-rate-limit |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- A [Supabase](https://supabase.com) project
- An [Anthropic API key](https://console.anthropic.com)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/teach-back.git
cd teach-back
```

### 2. Set up the database

1. Create a new Supabase project.
2. Open the **SQL Editor** and run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Copy your project URL, anon key and service role key from **Project Settings > API**.

### 3. Configure environment variables

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Fill in the values described in [Environment Variables](#environment-variables).

### 4. Install and run

```bash
# install dependencies
npm install --prefix server
npm install --prefix client

# run the backend (http://localhost:4000)
npm run dev --prefix server

# in a second terminal, run the frontend (http://localhost:5173)
npm run dev --prefix client
```

### 5. Try it

Open `http://localhost:5173`, sign up as a student, pick **Photosynthesis**, and start teaching Rihin.

> **Demo mode:** if the AI API is unavailable, enable the pre-scripted Photosynthesis session so a demo still works.

## Environment Variables

**`server/.env`**

| Variable | Description |
|---|---|
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (**server only, never expose**) |
| `ANTHROPIC_API_KEY` | Your Anthropic API key (**server only**) |
| `ANTHROPIC_MODEL` | Claude model name to use |
| `CLIENT_ORIGIN` | Frontend URL for CORS, e.g. `http://localhost:5173` |
| `PORT` | Backend port, default `4000` |

**`client/.env`**

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key |
| `VITE_API_URL` | Backend URL, e.g. `http://localhost:4000/api` |

> **Never commit `.env` files.** Make sure `.env` is listed in `.gitignore`.

## API Overview

All routes are under `/api` and require a valid Supabase JWT, except `/health`.

| Method | Route | Description |
|---|---|---|
| `GET` | `/health` | Health check |
| `GET` | `/topics` | List topics |
| `POST` | `/sessions` | Start a session `{topic_id, personality, language}` |
| `POST` | `/sessions/:id/turn` | Send a student message, get Rihin's reply and the meter value |
| `POST` | `/sessions/:id/end` | End the session and generate the report |
| `GET` | `/sessions` | Current student's session history |
| `GET` | `/mastery` | Current student's mastery per concept |
| `POST` | `/classes` | Teacher creates a class, returns a join code |
| `POST` | `/classes/join` | Student joins a class with a code |
| `GET` | `/classes/:id/dashboard` | Teacher dashboard data |

## Project Structure

```
teach-back/
├── server/
│   ├── src/
│   │   ├── index.ts
│   │   ├── routes/
│   │   ├── services/
│   │   │   ├── orchestrator.ts
│   │   │   ├── evaluator.ts
│   │   │   ├── rihin.ts
│   │   │   ├── bkt.ts
│   │   │   └── report.ts
│   │   ├── middleware/
│   │   └── lib/            # supabase and anthropic clients
│   └── .env.example
├── client/
│   ├── src/                # pages, components, i18n (en / bn)
│   └── .env.example
├── supabase/
│   ├── schema.sql          # tables and Row Level Security
│   └── seed.sql            # topics, concepts, misconceptions (en / bn)
└── README.md
```

## Impact in Bangladesh

- **Students:** deeper understanding instead of memorisation, a safe place to make mistakes, and free self-study for those who cannot afford private coaching.
- **Teachers:** a class-wide misconception map shows where help is needed, which is valuable in large classes.
- **Equity and access:** Bangla-first, low-bandwidth text mode, and no installation needed.
- **Education research:** builds a locally relevant, anonymised misconception dataset for Bangladeshi curricula.

Suggested pilot indicators: conceptual gain (pre/post test), misconceptions resolved per student, weekly engagement, teacher time saved, and share of users on low-end devices.

## Safety, Ethics and Privacy

- Concept maps and reference explanations should be **reviewed by teachers** for accuracy.
- Students are told clearly that Rihin is an AI and **may be wrong**.
- Minimal data collection, anonymised identifiers, and consent before the first session. For minors, school or guardian consent is needed.
- API keys stay on the server; Row Level Security limits data access to the owner, and to teachers for their own classes only.
- Teach-Back provides **learning feedback only**, not high-stakes grading.

## Limitations

- This is a **hackathon prototype**. Content currently covers a small set of topics.
- The AI evaluator can make mistakes; teacher review and spot-checks are essential.
- Bangla speech recognition quality varies by browser, device and accent; a typing fallback is always available.
- Learning effectiveness has **not yet been validated**. A pre/post pilot with real students is planned.
- BKT and update parameters are initial values, not tuned on real data.

## Roadmap

- [ ] More subjects and grades aligned with national curricula
- [ ] Peer mode: two students teach each other's Rihin and compare reports
- [ ] Diagram and drawing mode for geometry and science
- [ ] Offline or school-server deployment for low-connectivity areas
- [ ] Pilot study with partner schools and published findings
- [ ] Open, anonymised misconception dataset for research

## Team

| Name | Role |
|---|---|
| _Md. Mahfuz Ahmed Rihin_ | _AI / Backend_ |
| _Md Azmain Taki_ | _Frontend_ |
| _Rashid Mostofa Kanon_ | _Content / Research_ |

Built for the **BRAC University Hackathon**.

## License

Released under the [MIT License](LICENSE). Add a `LICENSE` file to your repository to match.

---

*If you can explain it, you know it. Teach-Back: the best way to learn is to teach.*
