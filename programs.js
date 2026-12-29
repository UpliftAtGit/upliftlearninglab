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

   Optional fields: `stack`, `roadmap`, `projects`, `aiFeatures`, `note`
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
    image: "Everyone Can Code.jpg",
    duration: "4 Months", mode: "Online", level: "Advanced",
    formValue: "Everyone Can Code",
    headline: "Master Language-Agnostic Coding and Problem-Solving",
    intro: "Everyone Can Code wipes away coding anxiety by replacing intimidating syntax memorization with a logic-first, \"Learn By Doing\" approach. By mastering the universal, language-agnostic fundamentals of programming, you build the core engineering infrastructure needed to effortlessly pick up any new framework or language down the line. Solving over 200+ curated logic problems ensures you develop the unshakeable confidence and problem-solving mastery required to crack both campus and lateral technical interview assessments.",
    why: [
      "\"Learn By Doing\" Lab Experience:  Your learning happens entirely in real-time, guided labs within structured environments with expert mentorship to ensure you build practical coding muscle memory from day one.",
      "Logic-First, Language-Agnostic Training: Instead of trapping you inside a single framework, this program teaches you universal coding concepts that apply across Java, Python, and JavaScript. You will master the underlying engineering logic, making you highly adaptable to any tech stack.",
      "A Highly Structured Support System: No fragmented paths or getting stuck alone. This program provides a completely clear roadmap consisting of high-impact instructor-led sessions perfectly paired with mentor-assisted lab sessions for consistent, daily practice."
    ],
    learn: [
      "Advanced Problem-Solving Mastery: You will graduate having successfully tackled and solved over 200+ carefully curated logic problems, giving you the deep technical confidence and critical thinking required to crack rigorous IT interview rounds.",
      "Production-Ready Communication: Through our \"Present, Discuss, Grow\" framework, you will gain the ability to present your technical solutions clearly, explain your architectural approach to senior developers, and successfully collaborate in professional peer reviews.",
      "Cross-Functional Adaptability: You will emerge with a highly versatile portfolio that proves you can build clean, structured code and apply universal design principles to any real-world scenario—regardless of the area of discipline you started from."
    ],
    curriculum: [
      ["Language-agnostic fundamentals", "Compare and contrast Java, JavaScript and Python for programming fundamentals, OOPS, and core data structures and collections."],
      ["Advanced language features", "Explore exception handling, threading, file handling, and language-exclusive capabilities to build robust applications."],
      ["Practice & Labs", "100 demonstrated problems plus 150+ mentor-assisted lab problems to reinforce learning and build confidence."],
      ["Git, GitHub portfolio, collaboration", "Learn version control workflows, repository management, branching and pull requests, and how to craft a polished GitHub portfolio for teamwork and hiring."]
    ],
    eligibility: "All individuals, especially those eager but intimidated to take their first step into programming.."
  }
];
