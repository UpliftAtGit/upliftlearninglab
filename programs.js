/* ==========================================================================
   PROGRAM CATALOG — the only file you edit to add / remove / change programs.

   • Add a program   : copy any object in PROGRAMS, give it a new unique `id`, edit.
   • Remove a program: delete its object (or set `hidden: true` to keep it but not show it).
   • Reorder         : change the order of objects in the array.
   Cards (Programs section) and detail pages (Learn More) are generated from this
   file by program-template.js. index.html does not need to change.

   After ANY change here run:  node tools/build.js   then commit everything it changed.
   It regenerates the home-page cards, /programs/<id>/ pages, sitemap.xml and robots.txt.
   Optional SEO override per program: seo: { title: "...", description: "..." } (else auto-generated).

   Optional fields: `stack`, `roadmap` (month `notes`), `outcomes`, `projects` (`points`
   replaces the m3/m4 lines), `aiFeatures`, `note`
   — leave them out and that block simply doesn't render (e.g. Everyone Can Code).
   ========================================================================== */

window.SITE = {
  // Registration form ("https://forms.gle/VU51RnsuB1WxXRuk9" resolves to this URL; the short
  // link cannot carry pre-filled values, so the full viewform URL is used).
  formBase: "https://docs.google.com/forms/d/e/1FAIpQLSefshi_5RASnf2lmHX3WSXMhyGWTsDHywVIyDzGnuWvQe1bHA/viewform?usp=pp_url",
  // Entry id of the form's "Program Name" question, e.g. 123456789 (from a pre-filled link,
  // the part "entry.123456789="). While null, the buttons open the form without a program.
  // Each program's `formValue` is sent into that question.
  programEntry: "1784085046",
  // ---- SEO / business details (used by tools/build.js) ----
  url: "https://upliftlearninglab.com",
  name: "Uplift Learning Lab",
  tagline: "Uplifting Minds Through Art of Doing",
  logo: "Uplift Learning Lab WBG.jpeg",
  ogImage: "og-home.jpg",
  instagram: "https://www.instagram.com/upliftlearninglab/",
  address: { street: "1st Floor, Cohort Coworking Space, M R Prime, Survey No. 6, BP Raju Marg, Whitefield's, Kondapur", city: "Hyderabad", region: "Telangana", postalCode: "500081", country: "IN" },
  email: "info@upliftlearninglab.com",
  whatsapp: "+91 9000231332",
  defaultFees: "Please contact us for fee details at Email:info@upliftlearninglab.com or WhatsApp: +91 9000231332",
  defaultDates: "Please contact us to know about upcoming batches at Email:info@upliftlearninglab.com or WhatsApp: +91 9000231332"
};

/* ---- Shared by the three AI-Powered full stack tracks (edit once, applies to all) ---- */
const AI_STACK_WHY = [
  "Driven by \"Learn By Doing\": every Month 1 assignment follows the same professional loop — fork the repo, clone it, solve it, push your code, open a pull request. GitHub becomes a daily habit, not an afterthought.",
  "AI from Week 1, used the right way: solve it yourself first, then use AI to explain, review, test and debug. You learn to verify AI output, direct a coding agent on scoped tasks, and add an AI feature to your own backend.",
  "Three projects across three industries (e-commerce & logistics, banking & financial services, healthcare), one of them deployed as your AI-powered capstone — a portfolio that stands out to hiring managers.",
  "Job preparation is built in: résumé, GitHub portfolio, project READMEs, mock technical interviews and a capstone demo."
];
const AI_STACK_ELIGIBILITY = "Anyone who is willing to commit 6 - 8 hours a day for 4 months.";

window.PROGRAMS = [

  /* ===================================================================== */
  {
    id: "ai-forward-deployed-engineering",
    title: "AI Forward Deployed Engineering",
    image: "AI Forward Deployed Engineering.png",
    duration: "6 Months",
    mode: "Classroom",
    level: "New & Experienced",
    formValue: "AI Forward Deployed Engineering",
    headline: "From your first pull request to a customer handover",
    stack: "Python, Java, JavaScript or an approved alternative · SQL · NoSQL · React · Docker · CI/CD · MCP · A2A",
    intro: "Build a full-stack application, add an evaluated AI workflow, and deliver a staging pilot that addresses a customer problem. Six months take you from problem solving and SQL to a benchmarked, monitored AI pilot that you hand over.",
    seo: { description: "6-month AI Forward Deployed Engineering program: full stack, agentic AI, evaluation and AgentOps. 3 industry projects and an AI pilot. Kondapur, Hyderabad." },
    stats: [
      ["6", "months"],
      ["24", "weeks"],
      ["3", "projects, 3 industries"],
      ["1", "AI pilot, handed over"]
    ],
    why: [
      "Every Month 1 assignment follows the same professional loop: fork the repo, clone your fork, solve it, push your code, open a pull request.",
      "Month 2 is team work: you resolve real merge conflicts and design your three projects.",
      "Months 3 and 4 build, test and connect all three projects. Months 5 and 6 turn one of them into an AI pilot that you hand over.",
      "Job preparation runs throughout: résumé, GitHub portfolio and mock interviews."
    ],
    learn: [
      "Month 1 — Problem Solving & SQL: a tested command-line workflow and SQL queries.",
      "Month 2 — Object-Oriented Design, SOLID & NoSQL: tested domain models for your three projects, with a NoSQL repository.",
      "Month 3 — Backend Engineering by Language: independently built APIs and a reviewed AI-assisted extension.",
      "Month 4 — Frontend Engineering: accessible React applications connected to the APIs.",
      "Month 5 — Agentic AI Foundations & System Design: a grounded AI feature and a bounded agent prototype.",
      "Month 6 — Agent Engineering, Evaluation & AgentOps: a benchmarked, monitored staging pilot and customer handover."
    ],
    roadmap: [
      { month: "Month 1", title: "Problem Solving & SQL", subtitle: "Weeks 1 to 4. Solo work: write, test and explain small programs in one primary language. Every assignment goes through GitHub.", weeks: [
          { n: 1, text: "Input, output and decisions: variables, types, operators and branching; validate input and test boundary values. SQL: SELECT, WHERE, ORDER BY, LIMIT and NULL values.", extra: [["GitHub", "Fork, clone, commit, push, and open your first pull request."], ["AI", "Ask AI to explain code line by line, then explain it back in your own words."]] },
          { n: 2, text: "Loops, functions and patterns: counted and condition-based loops, nested loops and reusable functions. SQL: COUNT, SUM, AVG, GROUP BY and HAVING.", extra: [["GitHub", "Use branches and clear commits, and respond to reviews."], ["AI", "Solve it yourself first, then ask AI to review your solution."]] },
          { n: 3, text: "Arrays, lists and strings: traverse and search sequences, count frequencies, normalize and parse strings. SQL: related tables with keys, inner and left joins.", extra: [["AI", "Find and fix the mistakes in AI-written solutions."]] },
          { n: 4, text: "Problem decomposition: split a specification into functions, trace failures, test edge cases and compare solutions. SQL: subqueries, constraints, INSERT, UPDATE and DELETE on a sandbox dataset.", extra: [["AI", "Use AI to suggest test cases, then judge which ones matter."], ["Career", "Set up your GitHub profile with your merged work."]] }
        ], notes: [
          ["New developers", "Use guided traces and starter test cases. Build a command-line ticket classifier or order validator and answer business questions using SQL."],
          ["Experienced developers", "Complete a diagnostic, then extend the same brief with ambiguity resolution, complexity trade-offs, boundary tests, and an index or query-plan comparison."],
          ["Assessment", "Independently implement a small program from examples, explain the test cases, and write SQL joins and aggregate queries."]
        ] },
      { month: "Month 2", title: "Object-Oriented Design, SOLID & NoSQL", subtitle: "Weeks 5 to 8. Group work in one shared repository. Model your three projects as maintainable designs and select suitable storage.", weeks: [
          { n: 5, text: "Domain modelling: entities, value objects and business rules; classes, encapsulation and composition. Unit-test business rules and compare a domain model with its stored representation.", extra: [["Project", "Choose three briefs, one from each industry."], ["Team", "Plan the group assignment on a GitHub Projects board."]] },
          { n: 6, text: "Interfaces and SOLID: inheritance, polymorphism and refactoring around the SOLID principles. Replace a data adapter with a test double and record where a simpler design is sufficient.", extra: [["Team", "Review each other’s pull requests and resolve merge conflicts."], ["Customer", "Interview a mock customer and write user stories."]] },
          { n: 7, text: "Language-specific design (Python dataclasses and protocols, Java records and streams, JavaScript modules and async/await, or equivalents). Test exceptions and validation, keeping domain rules independent of storage.", extra: [["Team", "Debug an existing codebase, fix the bug, and add a test. Use AI to navigate it."]] },
          { n: 8, text: "Document modelling: design the same workflow as a relational schema and a MongoDB document model. Use CRUD, indexes, aggregation, embedding and references, and explain the storage choice.", extra: [["Project", "Present your data models and API contracts for review."], ["Career", "Draft your résumé."]] }
        ], notes: [
          ["New developers", "Turn your three project briefs into small domain models, add tests, and implement one MongoDB repository."],
          ["Experienced developers", "Refactor an existing code sample, compare storage designs, and document compatibility and migration trade-offs."],
          ["Assessment", "Present a tested domain model, an example SOLID refactor, and a NoSQL design with a reasoned storage choice."]
        ] },
      { month: "Month 3", title: "Backend Engineering by Language", subtitle: "Weeks 9 to 12. Build a baseline API yourself for each of your three projects, then use AI on a scoped extension against the same standards.", weeks: [
          { n: 9, text: "HTTP and API contracts: REST routes, status codes, validation and an OpenAPI contract from written acceptance criteria.", extra: [["AI", "Use GenAI to review the contract and suggest missing examples. Manually verify responses and error cases."], ["Project", "Build the first workflow for each project."], ["Python", "Routes + Pydantic models"], ["Java", "Spring Web + DTO validation"], ["Node.js", "Routes + middleware + request schemas"], ["C#", "Controllers + validation"]] },
          { n: 10, text: "Persistence and business logic: services, repositories, schema changes and transactional rules.", extra: [["AI", "Ask a coding agent to implement a bounded filter or pagination feature in a branch. Inspect its changes and verify database behavior."], ["Project", "Connect all three projects to their databases."], ["Python", "SQLAlchemy + Alembic + PostgreSQL"], ["Java", "Spring Data JPA + Flyway + PostgreSQL"], ["Node.js", "Mongoose + MongoDB schemas/indexes"], ["C#", "EF Core + PostgreSQL"]] },
          { n: 11, text: "Identity and reliability: library-based authentication, role checks, predictable errors and logs.", extra: [["AI", "Have AI propose authorization and failure-path test cases. Confirm expected behavior through integration tests."], ["Project", "Add sign-in and roles to your projects."], ["Python", "Dependencies, auth, errors"], ["Java", "Spring Security + exception handling"], ["Node.js", "Library-based auth + error middleware"], ["C#", "ASP.NET Core authorization + error handling"]] },
          { n: 12, text: "Testing and release: integration tests, setup documentation and running the service locally with its dependencies.", extra: [["AI", "Use an agent to draft tests and documentation for an extension. Run them, review the diff, and produce a tested pull request."], ["Career", "First mock technical interview."], ["Python", "pytest, API tests and Docker"], ["Java", "JUnit, integration tests and Docker"], ["Node.js", "API integration tests and Docker"], ["C#", "xUnit integration tests and Docker"]] }
        ], notes: [
          ["New developers", "Ship one authenticated CRUD workflow with tests for each project."],
          ["Experienced developers", "Extend an existing API with idempotency or backward compatibility and explain the trade-offs."],
          ["Assessment", "A documented API, a passing baseline test suite, and a reviewed AI-assisted pull request."]
        ] },
      { month: "Month 4", title: "Frontend Engineering", subtitle: "Weeks 13 to 16. Build an accessible React interface, then extend it with AI-assisted development. Finish all three projects, then choose one as your AI pilot.", weeks: [
          { n: 13, text: "Browser and UI foundations: responsive layouts with semantic HTML, CSS and JavaScript; keyboard navigation and form labels.", extra: [["AI", "Draft component variations from the design brief. Verify responsive behavior and remove unnecessary generated code."], ["Project", "Build the key screens for your three projects."]] },
          { n: 14, text: "Components and state: React components, routes, forms and validation, with JavaScript or TypeScript for props and API payloads.", extra: [["AI", "Assign a scoped component or form change to a coding agent. Specify keyboard behavior and assert validation rules."], ["Customer", "Show your screens to a mock customer and act on the feedback."]] },
          { n: 15, text: "API integration and UX: connect to your Month 3 API, build protected views and handle loading, empty, error and retry states.", extra: [["AI", "Use an agent to implement a search or review flow with mock responses. Confirm data access and failure states manually."], ["Project", "Connect each project’s screens to its API."]] },
          { n: 16, text: "Verification and staging: component and end-to-end tests, a browser smoke test and deployment to staging.", extra: [["AI", "Generate a test outline and release notes, then validate the tests and browser behavior before merging."], ["Project", "Deploy the project you chose as your pilot."], ["Career", "Write project READMEs and tidy your GitHub portfolio."]] }
        ], notes: [
          ["New developers", "Deliver a list, detail view, and accessible form for one complete workflow per project, connected to the API."],
          ["Experienced developers", "Extend an existing UI with role-specific navigation, a measured performance improvement, and stronger regression coverage."],
          ["Assessment", "A staging demo with a manual baseline, a reviewed AI-assisted extension, and evidence from browser and accessibility checks."]
        ] },
      { month: "Month 5", title: "Agentic AI Foundations & System Design", subtitle: "Weeks 17 to 20. From a client workflow and an LLM prototype to a justified agent architecture. From here, all your work goes into your pilot.", weeks: [
          { n: 17, text: "AI-enabled systems and LLMs: map the customer workflow, data boundary and baseline KPI. Compare rules, an LLM feature and an agent; practise prompting, structured outputs and bounded autonomy.", extra: [["Project", "Create a use-case brief and build a typed extraction or classification prototype with a manual fallback."], ["Customer", "Agree the problem and the KPI with your mock customer."]] },
          { n: 18, text: "RAG and grounding: ingest approved documents, create embeddings, retrieve passages and generate cited answers. Test retrieval and abstention when evidence is missing.", extra: [["Project", "Build a grounded AI feature. Report retrieval misses and unsupported answers separately."]] },
          { n: 19, text: "Architecture and trade-offs: pipelines, single agents and multi-agent orchestration, compared on quality, latency, cost, reliability and maintainability.", extra: [["Project", "Write an architecture decision record and draw the workflow, tool permissions, approval points, and fallbacks."], ["Career", "Practise defending your design in an interview."]] },
          { n: 20, text: "Reasoning, planning and action: a bounded loop with typed function calls and short-lived state. Compare direct SDK code with a framework such as LangGraph.", extra: [["Project", "Deliver a single-agent prototype over mock data with tool traces, a stop condition, and a human review step."]] }
        ], notes: [
          ["New developers", "Use a starter corpus and implement a single-agent workflow with a read-only tool. Walk through its state and fallback."],
          ["Experienced developers", "Benchmark a deterministic baseline against an agent, prototype a coordination pattern, and justify the design using observed trade-offs."],
          ["Assessment", "A working AI prototype and a design decision supported by evidence from the case study."]
        ] },
      { month: "Month 6", title: "Agent Engineering, Evaluation & AgentOps", subtitle: "Weeks 21 to 24. Build, benchmark, deploy and hand over an agentic system in a customer-style pilot.", weeks: [
          { n: 21, text: "Tools, memory and interoperability: tool schemas, scoped access, state and memory boundaries, retries and approvals. Connect a sandbox tool with Model Context Protocol (MCP) and demonstrate Agent2Agent (A2A) handoffs.", extra: [["Project", "Integrate the agent with the full-stack app. Show a tool call, a state transition, and a human escalation."]] },
          { n: 22, text: "Testing and benchmarking: component, integration and held-out scenario tests. Score task success, grounding, tool selection, latency and cost. Test failures and approval paths.", extra: [["Project", "Compare the agent with the baseline and review user acceptance testing (UAT) scenarios with a mock stakeholder."], ["Career", "Mock FDE interview with a customer scenario."]] },
          { n: 23, text: "Deployment and AgentOps: Docker and CI/CD, traces, monitoring, alerts, config versioning and rollback.", extra: [["Project", "Deploy to staging with a dashboard, runbook, and a rehearsed rollback or recovery."], ["Career", "Finalize your résumé and portfolio."]] },
          { n: 24, text: "Forward deployment capstone: demo the pilot with realistic scenarios and failure recovery. Compare results with the original KPI and estimate ROI using stated assumptions.", extra: [["Project", "Hand over the repository, evaluation report, architecture decision, deployment runbook, and next-iteration backlog."], ["Career", "Final mock interviews, using your pilot as the story."]] }
        ], notes: [
          ["New developers", "Ship a single-agent workflow with one or two tools, assisted interoperability labs, and a reproducible staging deployment."],
          ["Experienced developers", "Implement an MCP integration and evaluate whether A2A or multi-agent coordination is justified. Defend permissions, failure handling, and rollout decisions."],
          ["Assessment", "A staging capstone with a repeatable benchmark, production-readiness evidence, and a customer handover."]
        ] }
    ],
    outcomes: [
      "Design an agentic system and defend its architecture trade-offs.",
      "Build the workflow from scratch with production-readiness controls.",
      "Evaluate it with a repeatable benchmark.",
      "Operate it with deployment, monitoring, and recovery procedures."
    ],
    projectsIntro: "Pick one customer problem from each industry. Later, one becomes your AI pilot.",
    projects: [
      { industry: "E-commerce & logistics", name: "Order Exception Desk", desc: "Delayed and stuck orders get lost between teams.", points: [["Build", "An exception queue with owners, statuses, and notes."], ["AI pilot", "Suggests a likely cause and next action for a person to approve."]] },
      { industry: "E-commerce & logistics", name: "Returns Triage", desc: "Refund reviews are slow because every request is read by hand.", points: [["Build", "A return form and a review queue."], ["AI pilot", "Classifies the reason and cites the returns policy."]] },
      { industry: "Banking & financial services", name: "Loan Document Check", desc: "Applications stall over missing or mismatched details.", points: [["Build", "An application tracker with reviewer stages."], ["AI pilot", "Extracts details and flags gaps. A reviewer decides."]] },
      { industry: "Banking & financial services", name: "Payment Dispute Desk", desc: "Dispute evidence is scattered, so cases take too long.", points: [["Build", "A case timeline with an evidence list."], ["AI pilot", "Drafts a case summary that links to its sources."]] },
      { industry: "Healthcare", name: "Claims Intake Review", desc: "Claims reach reviewers with paperwork missing.", points: [["Build", "A claim form, a checklist, and a status history."], ["AI pilot", "Checks each claim against the checklist and drafts a request."]] },
      { industry: "Healthcare", name: "Clinic Help Desk", desc: "Staff answer the same routine questions all day.", points: [["Build", "A request inbox with replies and handoffs."], ["AI pilot", "Answers from approved documents. Sends medical questions to staff."]] },
      { industry: "Healthcare", name: "Discharge Follow-Up Planner", desc: "Administrative follow-ups are missed after discharge.", points: [["Build", "A task board with owners and due dates."], ["AI pilot", "Turns notes into draft tasks for staff to approve."]] }
    ],
    note: "Ground rules: use synthetic healthcare and financial records and simulated payment or decision workflows. A person approves every decision that affects a customer or patient.",
    eligibility: "Two entry paths. New developers (freshers and career switchers): start with guided coding labs and build one feature at a time; no prior professional development experience is assumed. Experienced developers: take an entry diagnostic, then work on the same milestones with deeper architecture, integration, reliability, and performance requirements."
  },

  /* ===================================================================== */
  {
    id: "python-fullstack",
    title: "AI-Powered Python Full Stack Developer",
    image: "AI Powered Python Full Stack.png",
    duration: "4 Months", mode: "Classroom", level: "Advanced",
    formValue: "AI Powered Python Full Stack",
    headline: "Python, FastAPI & React — with AI from Week 1",
    stack: "Python · FastAPI · PostgreSQL · MongoDB · React · Docker · GitHub Actions",
    intro: "Build your coding foundations, develop full-stack applications, and learn to work with AI from Week 1. Sixteen weeks take you from problem solving, SQL and GitHub to a deployed, AI-powered capstone, with three industry projects and job preparation along the way.",
    stats: [["4","months"],["16","weeks"],["3","projects, 3 industries"],["1","deployed AI capstone"]],
    why: AI_STACK_WHY,
    learn: [
      "Month 1 — Problem Solving, SQL & GitHub: decision logic, loops, lists, strings and SQL (filters, aggregates, joins, subqueries), all submitted through GitHub pull requests.",
      "Month 2 — OOP, SOLID, NoSQL & Project Design: classes, inheritance, SOLID with protocols and dependency injection, pytest, type hints, dataclasses, generators, decorators, MongoDB with PyMongo.",
      "Month 3 — Backend Engineering & AI Features: FastAPI and Pydantic, SQLAlchemy and Alembic on PostgreSQL, authentication and roles, OpenAPI, and calling an AI model from your backend.",
      "Month 4 — Frontend, DevOps & Career Launch: React dashboards and protected routes, Docker, CI with GitHub Actions, deployment, log inspection and mock interviews."
    ],
    roadmap: [
      { month: "Month 1", title: "Problem Solving, SQL & GitHub", subtitle: "Solo work. Every assignment goes through GitHub: fork, clone, solve, push, pull request.", weeks: [
        { n: 1, text: "Use operators and if/elif/else to solve decision problems. Write SQL queries for filtering and sorting.", extra: [["GitHub","Fork, clone, commit, push, and open your first pull request."],["AI","Ask AI to explain code line by line, then explain it back in your own words."]] },
        { n: 2, text: "Write loops and functions for number and pattern problems. Practise SQL aggregates and GROUP BY.", extra: [["GitHub","Use branches and clear commits, and respond to reviews."],["AI","Solve it yourself first, then ask AI to review your solution."]] },
        { n: 3, text: "Use lists as arrays to search, traverse, count frequencies, and solve grid problems. Practise SQL joins.", extra: [["AI","Find and fix the mistakes in AI-written solutions."]] },
        { n: 4, text: "Solve string problems with slicing, parsing, normalization, and validation. Practise SQL subqueries.", extra: [["AI","Use AI to suggest test cases, then judge which ones matter."],["Career","Set up your GitHub profile with your merged work."]] }
      ]},
      { month: "Month 2", title: "OOP, SOLID, NoSQL & Project Design", subtitle: "Group work in one shared repository. Your own project design starts here.", weeks: [
        { n: 5, text: "Model entities with classes, encapsulation, composition, inheritance, and polymorphism.", extra: [["Project","Choose three briefs, one from each industry. Write user stories."],["Team","Plan the group assignment on a GitHub Projects board."]] },
        { n: 6, text: "Apply SOLID with protocols or abstract base classes and dependency injection. Refactor and test with pytest.", extra: [["Team","Review each other’s pull requests and resolve merge conflicts."],["Project","Sketch screens and workflows."]] },
        { n: 7, text: "Use type hints, dataclasses, comprehensions, generators, decorators, and exception handling.", extra: [["Team","Debug an existing codebase, fix the bug, and add a test."],["AI","Use AI to navigate unfamiliar code."]] },
        { n: 8, text: "Use PyMongo for CRUD, indexes, and aggregation. Compare document models with relational tables.", extra: [["Project","Present your data models and API contracts for review."],["Career","Draft your résumé."]] }
      ]},
      { month: "Month 3", title: "Backend Engineering & AI Features", subtitle: "Build the backends for your three projects from the designs you made in Month 2.", weeks: [
        { n: 9, text: "Build FastAPI routes from your API contracts and validate data with Pydantic.", extra: [["Project","Build the first workflow for each project."],["AI","Use a coding agent on one scoped task and review every diff."]] },
        { n: 10, text: "Implement business logic and PostgreSQL persistence using SQLAlchemy. Manage migrations with Alembic.", extra: [["Project","Connect all three projects to their databases."]] },
        { n: 11, text: "Add authentication, role-based authorization, filtering, pagination, and consistent API errors.", extra: [["Project","Add sign-in and roles to your projects."],["AI","Call an AI model from your backend. Handle errors, limits, and cost."]] },
        { n: 12, text: "Test with pytest and document the API with OpenAPI.", extra: [["AI","Build your capstone’s AI feature and test its answers against known cases."],["Career","First mock technical interview."]] }
      ]},
      { month: "Month 4", title: "Frontend, DevOps & Career Launch", subtitle: "Finish two focused builds. Deploy the third as your capstone.", weeks: [
        { n: 13, text: "Create responsive React screens using components, hooks, routing, and forms.", extra: [["Project","Build the key screens for your three projects."]] },
        { n: 14, text: "Connect React to FastAPI. Build dashboards and protected routes.", extra: [["AI","Add the AI feature’s screen, and verify agent-assisted changes in the browser."],["Career","Write project READMEs and tidy your GitHub portfolio."]] },
        { n: 15, text: "Containerize the frontend and backend. Add GitHub Actions checks and configure deployment secrets.", extra: [["Project","Take your capstone through CI."],["Career","Finalize your résumé and practise explaining your projects."]] },
        { n: 16, text: "Deploy, inspect application logs, and smoke-test key workflows.", extra: [["AI","Draft an operations guide with GenAI and check every claim."],["Career","Mock interviews and a capstone demo."]] }
      ]}
    ],
    projectsIntro: "Pick one brief from each industry. Design it in Month 2, then build it in Months 3 and 4.",
    projects: [
      { industry: "E-commerce & logistics", name: "Warehouse Replenishment Planner", desc: "Track inventory by warehouse and flag stock below reorder thresholds.", m3: "Validate inventory imports and calculate replenishment suggestions.", m4: "Build a low-stock dashboard and a reorder review screen." },
      { industry: "E-commerce & logistics", name: "Returns & Refund Review", desc: "File return requests, record inspections, and simulate refund decisions.", m3: "Validate return windows and enforce review stages.", m4: "Build a return form and a review queue with status filters." },
      { industry: "Banking & financial services", name: "Transaction Reconciliation Workbench", desc: "Match simulated bank statement rows with internal payment records.", m3: "Import CSVs, match by reference and amount, and flag differences.", m4: "Build a review board for unmatched records and resolution notes." },
      { industry: "Banking & financial services", name: "Expense & Budget Dashboard", desc: "Import mock transactions, categorize spending, and compare it with budgets.", m3: "Validate imports and calculate category totals by month.", m4: "Build spending charts and budget alerts." },
      { industry: "Healthcare", name: "Clinic Waitlist & Check-In", desc: "Check in scheduled visitors, manage waiting lists, and display queue status.", m3: "Implement check-in and queue rules with timestamped events.", m4: "Build a receptionist view and an anonymized queue display." },
      { industry: "Healthcare", name: "Medical Supplies Inventory", desc: "Track supply batches, expiry dates, and stock across departments.", m3: "Model stock movements and query low-stock and expiry windows.", m4: "Build stock, batch, and expiry dashboards." },
      { industry: "Healthcare", name: "Discharge Follow-Up Coordinator", desc: "Assign administrative follow-up tasks and track appointments after discharge.", m3: "Implement ownership, due dates, and status history.", m4: "Build a coordinator board and a follow-up checklist." }
    ],
    aiFeatures: [
      ["E-commerce & logistics","Answer customer questions using order, stock, or delivery records."],
      ["Banking & financial services","Explain a flagged record in plain language for a reviewer."],
      ["Healthcare","Turn free-text staff notes into a structured summary that staff approve."]
    ],
    note: "Extra practice idea: support ticket dashboard for submitting, assigning, and resolving requests. Use synthetic healthcare and financial records and simulated payment or decision workflows.",
    eligibility: AI_STACK_ELIGIBILITY
  },

  /* ===================================================================== */
  {
    id: "java-fullstack",
    title: "AI-Powered Java Full Stack Developer",
    image: "AI Powered Java Full Stack.png",
    duration: "4 Months", mode: "Classroom", level: "Advanced",
    formValue: "AI Powered Java Full Stack",
    headline: "Java, Spring Boot & React — with AI from Week 1",
    stack: "Java · Spring Boot · PostgreSQL · MongoDB · React · Docker · GitHub Actions",
    intro: "Build your coding foundations, develop full-stack applications, and learn to work with AI from Week 1. Sixteen weeks take you from problem solving, SQL and GitHub to a deployed, AI-powered capstone, with three industry projects and job preparation along the way.",
    stats: [["4","months"],["16","weeks"],["3","projects, 3 industries"],["1","deployed AI capstone"]],
    why: AI_STACK_WHY,
    learn: [
      "Month 1 — Problem Solving, SQL & GitHub: decision logic, loops, arrays, strings and SQL (filters, aggregates, joins, subqueries), all submitted through GitHub pull requests.",
      "Month 2 — OOP, SOLID, NoSQL & Project Design: classes, inheritance, interfaces, SOLID, JUnit, collections, generics, lambdas and streams, MongoDB, plus team work with real merge conflicts.",
      "Month 3 — Backend Engineering & AI Features: REST with Spring Boot, Spring Data JPA and PostgreSQL, Spring Security, OpenAPI, integration tests, and calling an AI model from your backend.",
      "Month 4 — Frontend, DevOps & Career Launch: React screens, hooks, routes and protected pages, Docker, CI with GitHub Actions, deployment, smoke tests and mock interviews."
    ],
    roadmap: [
      { month: "Month 1", title: "Problem Solving, SQL & GitHub", subtitle: "Solo work. Every assignment goes through GitHub: fork, clone, solve, push, pull request.", weeks: [
        { n: 1, text: "Use operators, if/else, and switch to solve decision problems. Query data with SELECT, WHERE, and ORDER BY.", extra: [["GitHub","Fork, clone, commit, push, and open your first pull request."],["AI","Ask AI to explain code line by line, then explain it back in your own words."]] },
        { n: 2, text: "Solve number and pattern problems with loops and methods. Summarize SQL data with aggregates and GROUP BY.", extra: [["GitHub","Use branches and clear commits, and respond to reviews."],["AI","Solve it yourself first, then ask AI to review your solution."]] },
        { n: 3, text: "Traverse and search arrays, count frequencies, and work with 2D grids. Join related SQL tables.", extra: [["AI","Find and fix the mistakes in AI-written solutions."]] },
        { n: 4, text: "Parse, validate, and count characters in strings. Practise SQL subqueries in a combined coding and query challenge.", extra: [["AI","Use AI to suggest test cases, then judge which ones matter."],["Career","Set up your GitHub profile with your merged work."]] }
      ]},
      { month: "Month 2", title: "OOP, SOLID, NoSQL & Project Design", subtitle: "Group work in one shared repository. Your own project design starts here.", weeks: [
        { n: 5, text: "Model entities with classes, constructors, encapsulation, and composition.", extra: [["Project","Choose three briefs, one from each industry. Write user stories."],["Team","Plan the group assignment on a GitHub Projects board."]] },
        { n: 6, text: "Use inheritance, polymorphism, and interfaces. Refactor with SOLID principles and test with JUnit.", extra: [["Team","Review each other’s pull requests and resolve merge conflicts."],["Project","Sketch screens and workflows."]] },
        { n: 7, text: "Work with exceptions, collections, generics, records, lambdas, and streams.", extra: [["Team","Debug an existing codebase, fix the bug, and add a test."],["AI","Use AI to navigate unfamiliar code."]] },
        { n: 8, text: "Use MongoDB CRUD and aggregation. Compare embedded and referenced documents with a relational schema.", extra: [["Project","Present your data models and API contracts for review."],["Career","Draft your résumé."]] }
      ]},
      { month: "Month 3", title: "Backend Engineering & AI Features", subtitle: "Build the backends for your three projects from the designs you made in Month 2.", weeks: [
        { n: 9, text: "Build REST endpoints with Spring Boot and Spring Web from your API contracts.", extra: [["Project","Build the first workflow for each project."],["AI","Use a coding agent on one scoped task and review every diff."]] },
        { n: 10, text: "Build controllers, services, and repositories with Spring Data JPA and PostgreSQL. Add migrations, validation, and errors.", extra: [["Project","Connect all three projects to their databases."]] },
        { n: 11, text: "Use Spring Security for authentication and roles. Document endpoints with OpenAPI.", extra: [["Project","Add sign-in and roles to your projects."],["AI","Call an AI model from your backend. Handle errors, limits, and cost."]] },
        { n: 12, text: "Add pagination and integration tests.", extra: [["AI","Build your capstone’s AI feature and test its answers against known cases."],["Career","First mock technical interview."]] }
      ]},
      { month: "Month 4", title: "Frontend, DevOps & Career Launch", subtitle: "Finish two focused builds. Deploy the third as your capstone.", weeks: [
        { n: 13, text: "Build responsive React screens with components, hooks, routes, and forms.", extra: [["Project","Build the key screens for your three projects."]] },
        { n: 14, text: "Connect React to the API. Add sign-in, protected routes, and loading and error states.", extra: [["AI","Add the AI feature’s screen, and verify agent-assisted changes in the browser."],["Career","Write project READMEs and tidy your GitHub portfolio."]] },
        { n: 15, text: "Containerize the app. Configure secrets and automate tests and builds with GitHub Actions.", extra: [["Project","Take your capstone through CI."],["Career","Finalize your résumé and practise explaining your projects."]] },
        { n: 16, text: "Deploy, run smoke tests, and check health endpoints and logs.", extra: [["AI","Draft deployment documentation with GenAI and check every claim."],["Career","Mock interviews and a capstone demo."]] }
      ]}
    ],
    projectsIntro: "Pick one brief from each industry. Design it in Month 2, then build it in Months 3 and 4.",
    projects: [
      { industry: "E-commerce & logistics", name: "Order Fulfillment Portal", desc: "Reserve stock, move orders through fulfillment, and release inventory on cancellation.", m3: "Build a transactional order API and test insufficient-stock cases.", m4: "Ship an order queue and order-status timeline." },
      { industry: "E-commerce & logistics", name: "Parcel Tracking & Exceptions", desc: "Record carrier scan events and flag delayed, failed, or returned shipments.", m3: "Validate scan events and reject duplicate event IDs.", m4: "Build a tracking page and an operations exception queue." },
      { industry: "Banking & financial services", name: "Digital Wallet Ledger", desc: "Simulate wallet top-ups and transfers with a transaction history.", m3: "Post balanced ledger entries and test duplicate requests.", m4: "Build a transfer form and a wallet statement view." },
      { industry: "Banking & financial services", name: "Loan Application Workflow", desc: "Capture applications and route them through reviewer stages.", m3: "Enforce valid status changes and record reviewer actions.", m4: "Build applicant and reviewer screens with a decision history." },
      { industry: "Healthcare", name: "Clinic Appointment Booking", desc: "Manage clinician availability, bookings, and cancellations.", m3: "Prevent double booking and test slot reuse after cancellation.", m4: "Build a slot picker and a receptionist calendar." },
      { industry: "Healthcare", name: "Diagnostic Lab Order Tracker", desc: "Track test requests, sample collection, and mock report availability.", m3: "Implement status transitions and role-scoped report access.", m4: "Build staff and patient status views." },
      { industry: "Healthcare", name: "Hospital Bed & Admission Board", desc: "Track admissions, bed assignments, ward transfers, and discharges.", m3: "Enforce bed availability and keep assignment history.", m4: "Build a ward dashboard with occupancy and transfer views." }
    ],
    aiFeatures: [
      ["E-commerce & logistics","Answer customer questions using order, stock, or delivery records."],
      ["Banking & financial services","Explain a flagged record in plain language for a reviewer."],
      ["Healthcare","Turn free-text staff notes into a structured summary that staff approve."]
    ],
    note: "Extra practice idea: campus placement portal for student applications and coordinator workflows. Use synthetic healthcare and financial records and simulated payment or decision workflows.",
    eligibility: AI_STACK_ELIGIBILITY
  },

  /* ===================================================================== */
  {
    id: "mern-fullstack",
    title: "AI-Powered MERN Stack Developer",
    image: "AI Powered MERN Stack.png",
    duration: "4 Months", mode: "Classroom", level: "Advanced",
    formValue: "AI Powered MERN Stack",
    headline: "MongoDB, Express, React & Node — with AI from Week 1",
    stack: "JavaScript · MongoDB · Express · React · Node.js · Docker · GitHub Actions",
    intro: "Build your coding foundations, develop full-stack applications, and learn to work with AI from Week 1. Sixteen weeks take you from problem solving, SQL and GitHub to a deployed, AI-powered capstone, with three industry projects and job preparation along the way.",
    stats: [["4","months"],["16","weeks"],["3","projects, 3 industries"],["1","deployed AI capstone"]],
    why: AI_STACK_WHY,
    learn: [
      "Month 1 — Problem Solving, SQL & GitHub: decision logic, loops, arrays, strings and SQL (filters, aggregates, joins, subqueries), all submitted through GitHub pull requests.",
      "Month 2 — OOP, SOLID, NoSQL & Project Design: objects, prototypes, classes, SOLID in modular JavaScript, ES modules, promises and async/await, MongoDB document design.",
      "Month 3 — Backend Engineering & AI Features: Node.js and Express routes and middleware, Mongoose, authentication and roles, centralized error handling, OpenAPI, and calling an AI model from your backend.",
      "Month 4 — Frontend, DevOps & Career Launch: React with hooks, routes and protected pages, Docker, MongoDB connectivity and secrets, CI with GitHub Actions, deployment and mock interviews."
    ],
    roadmap: [
      { month: "Month 1", title: "Problem Solving, SQL & GitHub", subtitle: "Solo work. Every assignment goes through GitHub: fork, clone, solve, push, pull request.", weeks: [
        { n: 1, text: "Use operators, if/else, and switch to solve decision problems. Write SQL queries for filtering and sorting.", extra: [["GitHub","Fork, clone, commit, push, and open your first pull request."],["AI","Ask AI to explain code line by line, then explain it back in your own words."]] },
        { n: 2, text: "Use loops and functions for number and pattern problems. Practise SQL aggregates and grouping.", extra: [["GitHub","Use branches and clear commits, and respond to reviews."],["AI","Solve it yourself first, then ask AI to review your solution."]] },
        { n: 3, text: "Solve array problems using traversal, searching, frequency counting, and grids. Join related SQL tables.", extra: [["AI","Find and fix the mistakes in AI-written solutions."]] },
        { n: 4, text: "Use string parsing, normalization, and validation. Practise subqueries in a combined JavaScript and SQL challenge.", extra: [["AI","Use AI to suggest test cases, then judge which ones matter."],["Career","Set up your GitHub profile with your merged work."]] }
      ]},
      { month: "Month 2", title: "OOP, SOLID, NoSQL & Project Design", subtitle: "Group work in one shared repository. Your own project design starts here.", weeks: [
        { n: 5, text: "Work with objects, prototypes, classes, encapsulation, composition, and polymorphism.", extra: [["Project","Choose three briefs, one from each industry. Write user stories."],["Team","Plan the group assignment on a GitHub Projects board."]] },
        { n: 6, text: "Apply SOLID principles to modular JavaScript. Refactor a small application and write unit tests.", extra: [["Team","Review each other’s pull requests and resolve merge conflicts."],["Project","Sketch screens and workflows."]] },
        { n: 7, text: "Use ES modules, destructuring, array methods, promises, async/await, and exception handling.", extra: [["Team","Debug an existing codebase, fix the bug, and add a test."],["AI","Use AI to navigate unfamiliar code."]] },
        { n: 8, text: "Design MongoDB documents with embedding and references. Practise CRUD, indexes, and aggregation.", extra: [["Project","Present your data models and API contracts for review."],["Career","Draft your résumé."]] }
      ]},
      { month: "Month 3", title: "Backend Engineering & AI Features", subtitle: "Build the backends for your three projects from the designs you made in Month 2.", weeks: [
        { n: 9, text: "Set up REST routes and middleware with Node.js and Express from your API contracts.", extra: [["Project","Build the first workflow for each project."],["AI","Use a coding agent on one scoped task and review every diff."]] },
        { n: 10, text: "Connect Express to MongoDB with Mongoose. Add schema validation, business logic, filtering, and pagination.", extra: [["Project","Connect all three projects to their databases."]] },
        { n: 11, text: "Add authentication, role-based authorization, and centralized error handling. Document endpoints with OpenAPI.", extra: [["Project","Add sign-in and roles to your projects."],["AI","Call an AI model from your backend. Handle errors, limits, and cost."]] },
        { n: 12, text: "Add API integration tests.", extra: [["AI","Build your capstone’s AI feature and test its answers against known cases."],["Career","First mock technical interview."]] }
      ]},
      { month: "Month 4", title: "Frontend, DevOps & Career Launch", subtitle: "Finish two focused builds. Deploy the third as your capstone.", weeks: [
        { n: 13, text: "Build a responsive React interface using components, hooks, routes, and forms.", extra: [["Project","Build the key screens for your three projects."]] },
        { n: 14, text: "Connect React to Express. Add protected routes, filters, and loading and error states.", extra: [["AI","Add the AI feature’s screen, and verify agent-assisted changes in the browser."],["Career","Write project READMEs and tidy your GitHub portfolio."]] },
        { n: 15, text: "Containerize the app. Configure MongoDB connectivity and secrets, and automate tests and builds with GitHub Actions.", extra: [["Project","Take your capstone through CI."],["Career","Finalize your résumé and practise explaining your projects."]] },
        { n: 16, text: "Deploy, run smoke tests, and inspect logs.", extra: [["AI","Draft release notes with GenAI and check every claim."],["Career","Mock interviews and a capstone demo."]] }
      ]}
    ],
    projectsIntro: "Pick one brief from each industry. Design it in Month 2, then build it in Months 3 and 4.",
    projects: [
      { industry: "E-commerce & logistics", name: "Multi-Vendor Storefront", desc: "Publish seller listings, filter products, and place mock orders.", m3: "Model sellers, products, and order snapshots with role-scoped routes.", m4: "Build a seller dashboard, searchable catalog, and cart." },
      { industry: "E-commerce & logistics", name: "Last-Mile Dispatch Board", desc: "Assign delivery jobs, update delivery status, and flag exceptions.", m3: "Implement driver assignment and timestamped status events.", m4: "Build dispatcher and driver views with status filters." },
      { industry: "Banking & financial services", name: "Invoice & Collections Portal", desc: "Issue sample invoices, record mock payments, and track overdue balances.", m3: "Validate invoice totals and apply partial-payment updates.", m4: "Build invoice detail, payment history, and aging views." },
      { industry: "Banking & financial services", name: "Savings Goals & Contributions", desc: "Create savings goals and track simulated deposits and progress.", m3: "Model goals and contributions with ownership checks and aggregates.", m4: "Build the goal dashboard and contribution form." },
      { industry: "Healthcare", name: "Medical Camp Registration", desc: "Publish camp schedules, manage session capacity, and track check-ins.", m3: "Enforce capacity and prevent duplicate registrations.", m4: "Build registration and staff check-in screens." },
      { industry: "Healthcare", name: "Health Insurance Claims Tracker", desc: "Submit mock claims and follow reviewer requests and decisions.", m3: "Implement claim states, reviewer roles, and status history.", m4: "Build claimant and reviewer dashboards." },
      { industry: "Healthcare", name: "Care Team Shift Handover", desc: "Assign operational tasks and record handover acknowledgements.", m3: "Build team-scoped access, task states, and acknowledgement events.", m4: "Build a shift board and a handover checklist." }
    ],
    aiFeatures: [
      ["E-commerce & logistics","Answer customer questions using order, stock, or delivery records."],
      ["Banking & financial services","Explain a flagged record in plain language for a reviewer."],
      ["Healthcare","Turn free-text staff notes into a structured summary that staff approve."]
    ],
    note: "Extra practice idea: campus events platform with organizer, registration, and capacity workflows. Use synthetic healthcare and financial records and simulated payment or decision workflows.",
    eligibility: AI_STACK_ELIGIBILITY
  },

  /* ===================================================================== */
  {
    id: "everyone-can-code",
    title: "Everyone Can Code",
    image: "Everyone Can Code.png",
    duration: "8 Weeks Classroom · 12–14 Weeks Online", mode: "Classroom & Online", level: "Foundation to Advanced",
    formValue: "Everyone Can Code",
    headline: "From your first line of code to three tested project designs",
    stack: "Java, JavaScript or Python · OOP · SOLID · Testing · Git & GitHub",
    intro: "A logic-first, Learn By Doing program in two modules. Foundation builds problem solving from zero. Advanced turns that into object-oriented design for three industry projects.",
    seo: { description: "Everyone Can Code: coding foundations, OOP, SOLID and testing with 3 project designs. 8 weeks classroom in Kondapur, Hyderabad, or 12–14 weeks online." },
    stats: [["8", "weeks classroom"], ["12–14", "weeks online"], ["80", "CleanCode assignments"], ["3", "projects, 3 industries"]],
    why: [
      "Learn By Doing: you practise in guided, mentor-assisted labs from day one.",
      "Logic first: the same concepts carry across Java, JavaScript and Python.",
      "Every assignment follows the same professional loop: fork the repo, clone your fork, solve it, push your code, open a pull request.",
      "Job preparation runs throughout: GitHub portfolio, résumé and mock interviews."
    ],
    learn: [
      "Foundation (Module 1) — Problem Solving: a tested command-line program.",
      "Advanced (Module 2) — Object-Oriented Design & SOLID: tested domain models for your three projects."
    ],
    roadmap: [
      {
        month: "Foundation", title: "Problem Solving",
        subtitle: "Module 1. Solo work: write, test and explain small programs in one primary language. Every assignment goes through GitHub.",
        weeks: [
          { n: 1, text: "Input, output and decisions: variables, types, operators and branching; validate input and test boundary values.",
            extra: [["Practice", "CleanCode A001–A019: converters, calculators, leap year, vote eligibility, day names."], ["GitHub", "Fork, clone, commit, push, and open your first pull request."], ["AI", "Ask AI to explain code line by line, then explain it back in your own words."]] },
          { n: 2, text: "Loops, functions and patterns: counted and condition-based loops, nested loops and reusable functions.",
            extra: [["Practice", "CleanCode A020–A057: FizzBuzz, prime and Armstrong numbers, sequences, star and number patterns."], ["GitHub", "Use branches and clear commits, and respond to reviews."], ["AI", "Solve it yourself first, then ask AI to review your solution."]] },
          { n: 3, text: "Arrays, matrices and strings: traverse, search and sort sequences, count frequencies, normalize and parse strings.",
            extra: [["Practice", "CleanCode A061–A088: searching, sorting, matrix traversals, string cleanup and substrings."], ["AI", "Find and fix the mistakes in AI-written solutions."]] },
          { n: 4, text: "Problem decomposition: split a specification into functions, trace failures, test edge cases and compare solutions.",
            extra: [["Practice", "Revisit the harder array and string assignments, such as subarray, water-trapping and matrix path problems."], ["AI", "Use AI to suggest test cases, then judge which ones matter."], ["Career", "Set up your GitHub profile with your merged work."]] }
        ],
        notes: [["Assessment", "Independently implement a small program from examples, and explain the test cases."]]
      },
      {
        month: "Advanced", title: "Object-Oriented Design & SOLID",
        subtitle: "Module 2. Group work in one shared repository. Model your three projects as maintainable, tested designs.",
        weeks: [
          { n: 5, text: "Domain modelling: entities, value objects and business rules; classes, encapsulation and composition. Unit-test business rules.",
            extra: [["Project", "Choose three briefs, one from each industry."], ["Team", "Plan the group assignment on a GitHub Projects board."]] },
          { n: 6, text: "Interfaces and SOLID: inheritance, polymorphism and refactoring around the SOLID principles. Replace an external dependency with a test double.",
            extra: [["Team", "Review each other’s pull requests and resolve merge conflicts."], ["Customer", "Interview a mock customer and write user stories."]] },
          { n: 7, text: "Language-specific design: collections, exceptions, file handling and concurrency basics, with Python dataclasses, Java records and streams, or JavaScript modules and async/await.",
            extra: [["Team", "Debug an existing codebase, fix the bug, and add a test. Use AI to navigate it."]] },
          { n: 8, text: "Testing and refactoring: bring your domain models together in a command-line application, test complete workflows and edge cases, and refactor with confidence.",
            extra: [["Project", "Present your domain models and tests for review."], ["Career", "Draft your résumé and do a mock technical interview."]] }
        ],
        notes: [["Assessment", "Present a tested domain model, an example SOLID refactor, and tests for a complete workflow."]]
      }
    ],
    projectsIntro: "Advanced module: pick one brief from each industry, then design and test its domain model.",
    projects: [
      ["E-commerce & logistics", "Order Exception Desk", "Delayed and stuck orders get lost between teams.", "Exceptions, owners, statuses and notes.", "Only valid status changes are accepted."],
      ["E-commerce & logistics", "Returns Triage", "Refund reviews are slow because every request is read by hand.", "Return requests, reasons and a review queue.", "Each request is routed by clear policy rules."],
      ["Banking & financial services", "Loan Document Check", "Applications stall over missing or mismatched details.", "Applications, documents and reviewer stages.", "Missing and mismatched details are flagged."],
      ["Banking & financial services", "Payment Dispute Desk", "Dispute evidence is scattered, so cases take too long.", "Cases, evidence items and a timeline.", "A case cannot close without its evidence."],
      ["Healthcare", "Claims Intake Review", "Claims reach reviewers with paperwork missing.", "Claims, checklists and status history.", "Incomplete claims never reach a reviewer."],
      ["Healthcare", "Clinic Help Desk", "Staff answer the same routine questions all day.", "Requests, replies and handoffs.", "Medical questions are always sent to staff."],
      ["Healthcare", "Discharge Follow-Up Planner", "Administrative follow-ups are missed after discharge.", "Tasks, owners and due dates.", "Overdue follow-ups are listed correctly."]
    ].map(([industry, name, desc, model, prove]) => ({ industry, name, desc, points: [["Model", model], ["Test", prove]] })),
    note: "Use synthetic healthcare and financial records and simulated payment or decision workflows.",
    eligibility: "Anyone, especially those eager but intimidated to take their first step into programming. No prior coding experience is assumed."
  }
];
