# Technical Roadmap & Architecture Specification: AI Educator & Portfolio Platform

## 1. Executive Summary & Platform Analysis
Based on the analysis of `aiwithmayank.com`, the target platform is a modern **Personal Brand, AI/ML Education Hub, and Consulting Portal**. It serves two primary user personas:
1. **Learners & Students:** Looking for structured courses (Udemy, YouTube), interactive learning resources (e.g., AI/LLM explorers), and career guidance.
2. **Enterprise Clients & Event Organizers:** Looking for corporate AI training, 1:1 technical consultation, and keynote speaking engagements.

To differentiate our clone visually while maintaining high readability and a cutting-edge "AI Engineering" aesthetic, we will shift from standard dark/monochrome themes to a **"Deep Obsidian & Electric Emerald/Cyber-Cyan"** palette.

---

## 2. Visual Identity & Color System Redesign

### New Color Palette: *"Obsidian Cyber-Mint"*
* **Primary Background:** `#090D16` (Deep Obsidian Slate) — Reduces eye strain and creates high contrast for code snippets and video embeds.
* **Secondary Surface / Cards:** `#111827` (Elevated Charcoal) with `1px solid #1F2937` borders and subtle glassmorphism (`backdrop-filter: blur(12px)`).
* **Primary Brand Accent:** `#10B981` (Electric Emerald) — Used for primary CTAs ("Book Consultation", "Explore Courses"), active states, and key metrics.
* **Secondary Accent:** `#06B6D4` (Cyber Cyan) — Used for interactive badges, speaking event tags, and gradient highlights.
* **Typography Colors:**
  * Primary Text: `#F9FAFB` (Crisp Off-White)
  * Secondary Text: `#9CA3AF` (Muted Cool Gray)
  * Code/Technical Tags: `#34D399` (Mint Glow)

### Typography
* **Headings:** `Plus Jakarta Sans` or `Space Grotesk` (Geometric, modern, authoritative).
* **Body Copy:** `Inter` (Clean, highly legible for long-form experience descriptions).
* **Monospace / Badges:** `JetBrains Mono` (Used for tech stack tags, typing animations, and metrics like `100k+ Students`).

---

## 3. Core Feature Breakdown (MVP to Advanced)

### Phase 1: Core Portfolio & Conversion Engine (Weeks 1–2)
1. **Dynamic Hero Section:**
   * Animated typewriter role switcher (`AI Educator | Senior ML Engineer | LLM Architect`).
   * Dual CTA architecture: Primary action (Direct Contact / Consultation Modal) and Secondary action (Explore Learning Center).
   * Quick-access social & platform pills (YouTube, Udemy, LinkedIn, GitHub).
2. **Services & Engagement Cards:**
   * **1:1 Career & AI Consultation:** Integrated booking trigger (Calendly / Cal.com embed or direct inquiry modal).
   * **Corporate Training:** Custom curriculum showcase for enterprise engineering teams (GenAI, LLMs, System Design).
3. **Interactive Career Timeline (Work Experience):**
   * Structured experience cards highlighting measurable engineering impact (e.g., scale metrics, latency reductions, enterprise clients).
   * Tech stack pill tags per role (Kafka, Cassandra, PyTorch, AWS, etc.).
4. **Speaking & Community Proof Gallery:**
   * Filterable/scrollable bento grid showcasing conferences, summits, and guest lectures with badge indicators (Keynote, Workshop, Panel).

### Phase 2: Media & Content Integration (Weeks 3–4)
5. **Embedded YouTube Video Theater:**
   * Custom-styled video player modal/theater mode (`Esc` to close, playlist sidebar, "Up Next" queue).
   * Direct "Grab Resources" CTA linked to GitHub repos or downloadable PDFs per video.
   * Automated sync via YouTube Data API v3 to fetch latest uploads and view counts.
6. **Course & Resource Directory (Learning Center):**
   * Filterable catalog of Udemy courses, free YouTube crash courses, and architecture cheat sheets.
   * Search functionality by topic (e.g., *RAG, Agents, Big Data, DSA*).

### Phase 3: Interactive AI Flagship Feature (Weeks 5–6)
7. **"AI Architecture / Prompt Explorer" (Equivalent to *Claude Explorer*):**
   * An interactive sandbox tab in the navigation bar where students can test prompt engineering patterns, explore LLM workflows, or inspect interactive system design diagrams.
   * Rate-limited API integration or pre-computed interactive walkthroughs so visitors experience hands-on learning directly on the site.

---

## 4. Recommended Tech Stack

| Layer | Technology Choice | Justification |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14+ (App Router)** | Server-side rendering (SSR) for optimal SEO, fast initial load, and built-in API routes. |
| **Language** | **TypeScript** | Strict type safety for CMS data, API responses, and component props. |
| **Styling** | **Tailwind CSS + Framer Motion** | Rapid implementation of the custom Emerald/Obsidian theme and smooth scroll/modal animations. |
| **UI Primitives** | **Radix UI / Shadcn UI** | Accessible modals (for video theater & contact forms), tabs, and accordions. |
| **Content / CMS** | **MDX + Sanity.io (or Notion API)** | Allows easy updates to courses, speaking events, and blog/resource guides without redeploying code. |
| **Integrations** | **YouTube Data API, Cal.com, Resend** | Live video feeds, seamless 1:1 scheduling, and reliable transactional emails for inquiries. |
| **Deployment** | **Vercel** | Zero-config CI/CD, edge caching, and analytics. |

---

## 5. System Architecture & Folder Structure

```text
src/
├── app/
│   ├── layout.tsx              # Global fonts, Obsidian theme wrapper, Navbar & Footer
│   ├── page.tsx                # Landing page (Hero, Services, Experience, Events, Video Hub)
│   ├── learning-center/        # Dedicated filterable course & resource hub
│   ├── ai-explorer/            # Interactive AI/LLM sandbox feature
│   └── api/
│       ├── youtube/route.ts    # Cached YouTube Data API fetcher
│       └── contact/route.ts    # Resend email handler for corporate/1:1 inquiries
├── components/
│   ├── ui/                     # Reusable buttons, badges, glass cards, modals
│   ├── sections/
│   │   ├── Hero.tsx            # Typewriter intro + primary CTAs
│   │   ├── Services.tsx        # Consultation & Corporate Training cards
│   │   ├── Experience.tsx      # Timeline with impact metrics
│   │   ├── SpeakingGrid.tsx    # Bento grid of conferences & workshops
│   │   └── VideoTheater.tsx    # Interactive YouTube player + resource links
├── data/
│   ├── experience.ts           # Structured work history & tech tags
│   ├── events.ts               # Speaking engagements metadata
│   └── courses.ts              # Udemy & free resource catalog
└── styles/
    └── globals.css             # CSS variables for Obsidian & Electric Emerald palette
```

---

## 6. Step-by-Step Implementation Roadmap

### Milestone 1: Foundation & Design System (Days 1–3)
* Initialize Next.js with TypeScript and Tailwind CSS.
* Configure custom CSS variables for the **Obsidian & Electric Emerald** color tokens.
* Build responsive Navigation Bar (with mobile drawer) and Footer with quick links.

### Milestone 2: Core Sections & Data Modeling (Days 4–7)
* Create TypeScript interfaces for `ExperienceItem`, `SpeakingEvent`, `Course`, and `VideoResource`.
* Build the Hero section with framer-motion entrance animations and typewriter text effect.
* Implement the **Work Experience** and **Speaking & Events** sections with hover micro-interactions.

### Milestone 3: Video Theater & Learning Center (Days 8–12)
* Integrate YouTube Data API v3 with Next.js `revalidate` caching (refresh every 6 hours) to display latest videos without hitting quota limits.
* Build the interactive **Video Theater Modal** (supporting keyboard `Esc` close, playlist navigation, and downloadable resource links).
* Create the `/learning-center` route with category filters (`All`, `GenAI & LLMs`, `System Design`, `Data Engineering`).

### Milestone 4: Interactive AI Explorer & Lead Capture (Days 13–17)
* Build the `/ai-explorer` interactive tool (e.g., an interactive LLM System Architecture Visualizer or Prompt Playground).
* Implement the **1:1 Consultation & Corporate Training** inquiry modal connected to Resend API / Cal.com.

### Milestone 5: Performance, SEO & Launch (Days 18–21)
* Add dynamic OpenGraph images, JSON-LD `Person` & `Course` structured schema for Google Search rich snippets.
* Run Lighthouse audits (target: 95+ Performance, 100 Accessibility, 100 SEO).
* Deploy to production on Vercel with custom domain configuration.