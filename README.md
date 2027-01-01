# Akshat Tripathi — AI Engineer Portfolio

Interactive portfolio website for **Akshat Tripathi**, an AI Engineer specializing in Agentic AI, 15+ production AI agents, hybrid RAG & vector search pipelines, and scalable FastAPI/Django backend systems.

## Sections

- **Cosmic Landing (`#page0`)** — Interactive starfield canvas with smooth entry transition.
- **Hero & Story (`#page` – `#page3`)** — 300-frame scroll-driven WebP canvas sequence with GSAP ScrollTrigger pinning and Locomotive Scroll inertia on desktop.
- **Skills & Expertise (`#page4`)** — Combined previous + updated skills across AI & GenAI, AI Frameworks & Tools, Backend & APIs, ML & Computer Vision, Databases & Cloud, Dev Tools, and Certifications, paired with an interactive Three.js + Cannon.js 3D tech stack.
- **Projects (`#page5`)** — 3D scroll-triggered showcase (auto-adapts to project count):
  - **RAGentix** — Production-grade RAG pipeline with LangChain, custom vector stores, and FastAPI.
  - **RoyaltyFlow API** — Financial REST API managing authors, books, royalties, sales tracking, and withdrawals.
  - **Admin Dashboard** — Full-stack Django admin panel with RBAC, CSV/PDF export, live analytics, and AWS deployment.
  - **Portfolio** — Scroll-driven 300-frame canvas portfolio with Locomotive Scroll and GSAP pinning.
  - **AI Answer Engine (2026)** — Hybrid retrieval (BM25 + Qdrant), query decomposition, RRF, cross-encoder validation, async FastAPI + Redis streaming.
  - **Polis AI (2026)** — Multi-agent operational intelligence assistant using LangGraph, LangChain, Qdrant, PostgreSQL, and FastAPI.
  - **Smart Attendance System (2023)** — Real-time OpenCV face-recognition pipeline with 95%+ detection accuracy.
- **Certifications (`#page6`)** — Interactive 3D card stack (auto-adapts to card count):
  - **OCI Gen AI Professional** — Oracle Cloud
  - **AWS Cloud Foundations** — Amazon Web Services
  - **Frontend Architecture** — UI/UX & motion design patterns
  - **Scalable System Design** — Cloud-native & microservices architecture
  - **DevOps & Containers** — Docker orchestration & CI/CD
  - **Oracle AI Vector Search Certified Professional** — Oracle (Oct 2025)
  - **Generative AI, LLM Apps, AI Agents** — Cursor AI Bootcamp (Oct 2025)
  - **Prompt Design in Vertex AI / Build AI Applications** — Google Cloud (Jul 2025)
- **Experience (`#page7`)** — Scroll-synced 3D planet timeline covering:
  - **AI Agent Implementor — TNT4 Inc** (May 2026 – Present)
  - **Junior Python Developer — Beyond Info Technologies Pvt Ltd** (Apr 2025 – May 2026)
  - **Junior Python Developer — App Vin Technology** (Dec 2024 – Apr 2025)
- **Contact (`#page8`)** — Contact form powered by EmailJS with automatic pre-filled `mailto:` fallback when EmailJS keys are not configured.

## Project Structure

```text
Portfolio/
├── index.html          # Semantic HTML, SEO/OG metadata, deferred scripts
├── style.css           # Responsive styles, WCAG-compliant contrast, reduced-motion & touch states
├── script.js           # Locomotive Scroll, GSAP, Three.js, Cannon.js, IntersectionObservers
├── frames/             # 300 compressed RGBA WebP animation frames (male0001.webp–male0300.webp)
├── images/             # Optimized WebP tech stack textures & 64×64 favicon.png
├── three.min.js        # Local Three.js bundle
└── cannon.min.js       # Local Cannon.js physics bundle
```

## Local Preview

Serve the folder with any static HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Contact

- **Email:** [sakshattripathi@gmail.com](mailto:sakshattripathi@gmail.com)
- **LinkedIn:** [linkedin.com/in/akshattripathi1306](https://www.linkedin.com/in/akshattripathi1306)
- **GitHub:** [github.com/ATripathi13](https://github.com/ATripathi13)
