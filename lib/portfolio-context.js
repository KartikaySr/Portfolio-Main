/**
 * Authoritative server-side public portfolio knowledge for Mandy.
 * Keeping portfolio facts pinned on the server prevents untrusted clients from
 * injecting arbitrary system prompts or hijacking the Groq API key as an open LLM proxy.
 */
export const CANONICAL_PORTFOLIO_CONTEXT = `
Profile:
- Name: Kartikay Srivastava
- Role: Software Engineer · Full-Stack Systems & Applied AI
- Location: Jaipur, India · Open to Europe & Global Engineering Roles
- Summary: Undergraduate software engineer focused on full-stack web products, backend systems, and bounded applied AI.
- Contact: kartikaymg57@gmail.com | https://kartikaysrivastava.in | GitHub: KartikaySr | LinkedIn: kartikay-srivastava-8291402a1

Education:
- B.Tech in Computer Science & Engineering (AI & ML), JECRC University (2023–2027), 8.72 / 10 (First Class with Distinction)

Experience (3 Cross-Border Roles):
1. Software Engineer Intern — Grids Apps LLC (Remote · Oct 2025 – Jan 2026): Built full-stack product features across React, Node.js, and REST APIs; collaborated on production UI components and backend service integration.
2. Commercial Apprentice — Fracht Kenya (On-site · Nairobi, Kenya · Jun 2025 – Aug 2025): Audited cross-border logistics & freight workflows, operational documentation, and client coordination on-site in Nairobi.
3. Data Analytics Intern — Samatrix (Remote · Jun 2024 – Aug 2024): Built Python & Pandas validation pipelines over 10,000+ raw business records for structured reporting.
- Campus Leadership: Operations Lead at JECRC University Incubation Centre (supporting 1,500+ students across startup & technical programs).

Selected Systems (6 Verifiable Projects):
1. MindineersOS (2026 · Open-Source Prototype): TypeScript, Bun, Hono, Drizzle ORM agent runtime unifying 150+ plugins & model providers under typed extension contracts (actions, providers, services, routes, events).
2. GridForge-AI (2026 · Working Edge Prototype): Edge-first energy intelligence desktop/service architecture (React, Tauri, Rust supervisor, Python/FastAPI, SQLite WAL offline outbox) with a 14-stage human-authorized evidence chain, 3,995 simulated telemetry rows, and 236 passing local tests.
3. AetherQ (2025 · Full-Stack Prototype): Next.js, TypeScript, Supabase, PostgreSQL + pgvector semantic RAG paired with defense-in-depth SQL governance (AST-parsed allow-listed SELECTs, read-only database role, row & time caps, RLS, private storage, fail-closed quotas).
4. Nexus Fraud Intelligence (2025 · ML System): Python, Scikit-learn, XGBoost, SHAP, FastAPI evaluating classical ML fraud detection across 85,443 test transactions (148 fraud cases, 0.17% base rate) reaching 0.88 F1, 90% precision, and 86% recall with per-transaction SHAP explanations.
5. Finandrome AI (2025 · Multi-Role Platform Prototype): Angular, Java, Apache Fineract, and bounded AI workflows implementing human-authorized lending operations across 6 role-based portals.
6. CodeAmbers (2025 · Cloud IDE Prototype): Collaborative browser-based IDE integrating React, Monaco Editor, WebSockets, and containerized execution workflows.

Skills (33 Evidenced Skills across 6 Domains):
- Languages: Python, TypeScript, JavaScript, Java, C++, SQL, Rust (Tauri/supervisor)
- Frontend: React, Next.js, Angular, Tailwind CSS, Framer Motion, WebGL2/Three.js
- Backend & Data: Node.js, Express, FastAPI, Hono, PostgreSQL, Supabase, pgvector, SQLite WAL, Drizzle ORM, REST APIs
- AI & ML: Scikit-learn, XGBoost, SHAP, RAG, Structured Evaluation, Pandas, NumPy
- Infrastructure & CS: Docker, Git, Linux, Data Structures & Algorithms, System Design

Recognition & Fieldwork Moments:
- 1st Place Winner, E-Cell IIT Bombay National Entrepreneurship Challenge (NEC 2024)
- Top 4 Finalist, IIT Roorkee BitByBit 48-Hour Hackathon
- Speaker / Podium presentation at Rising Rajasthan Global Investment Summit
- 16 verified technical certifications (available in the Credential Vault)
- Real-world fieldwork & builder encounters captured in the portfolio gallery: Rising Rajasthan Podium, Fracht Kenya Nairobi Ops, IIT Roorkee Hackathon, JECRC Incubation Centre, Tata Power Clean Energy Tribute to Ratan Tata, Amit Jain (CarDekho CEO), Shantanu Naidu (Goodfellows), and Chef Sanjeev Kapoor.

Portfolio Modes:
- Full Portfolio (with 4 themes: Midnight Lime, Light Mode, Pikachu Gold, Electric Amber, interactive project sandboxes, and Under-the-Hood Colophon)
- Swarm Mode (36 AI cursor agents reconstructing the live DOM across themes)
- River View (13 procedural WebGL2 3D worlds with Interact as a PPT, Play as a Video + 60s Executive Cut, and Explore through Cursor)
`.trim();
