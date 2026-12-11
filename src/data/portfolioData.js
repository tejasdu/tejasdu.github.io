const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const portfolioData = {
  personal: {
    name: "Tejas Dumpeta",
    role: "Engineer",
    avatar: asset("/pfp-focus.jpg"),
    statusBadge: "Open to Software Engineering Roles",
    location: "Ann Arbor, MI • United States",
    shortBio: "I am a product and solutions-oriented engineer with experience building AI-powered applications, integrating enterprise systems in workflows, and working directly with end users to solve complex technical problems.",
    extendedBio: "I thrive in technically challenging environments where I can work directly in stakeholder environments and collaborate across teams on ambiguous problems.",
    interests: "Outside of work, I'm deeply interested in exploring new cuisines, reading science fiction, and watching Formula 1.",
    socials: {
      github: "https://github.com/tejasdu",
      linkedin: "https://www.linkedin.com/in/tejas-dumpeta/",
      email: "tejasd2022@gmail.com",
      phone: "+1 (734) 489-4824",
      substack: "https://tejasdu.substack.com/",
      resume: "https://drive.google.com/file/d/13gznMslX1CAzfUujkzkGXp8K1d2MxbnN/view?usp=sharing",
    },
    bentoHighlights: [
      {
        title: "Education",
        value: "B.S. in Computer Science",
        subtext: "University of Michigan '26",
        badge: "Degree"
      },
      {
        title: "Focus Areas",
        value: "Real-Time Systems & Data Pipelines",
        subtext: "Scalable APIs & Cloud Infrastructure",
        badge: "Specialty"
      }
    ]
  },

  education: {
    degree: "B.S. in Computer Science",
    school: "University of Michigan - Ann Arbor",
    period: "August 2022 – May 2026",
    schoolLogo: asset("/logos/umich-its.png"),
    coursework: [
      {
        name: "Database Management Systems",
        topic: "Relational algebra, SQL query optimization, B+ tree indexing internals, and ACID concurrency control with write-ahead logging (WAL)."
      },
      {
        name: "Computer Networks",
        topic: "Socket programming, TCP flow & congestion control, packet routing algorithms (BGP/OSPF), and transport protocols across the network stack."
      },
      {
        name: "Data Structures & Algorithms",
        topic: "Advanced algorithmic paradigms including dynamic programming, graph traversals, balanced trees, heaps, and asymptotic runtime analysis."
      },
      {
        name: "Intro to Artificial Intelligence",
        topic: "Heuristic state-space search (A*), adversarial game trees (minimax/alpha-beta), Markov Decision Processes, and reinforcement learning."
      },
      {
        name: "Computer Organization",
        topic: "CPU microarchitecture, 5-stage instruction pipelining, multi-level cache hierarchies, virtual memory paging, and assembly linkage."
      },
      {
        name: "Computer Science Theory",
        topic: "Finite automata, Turing decidability, computational complexity classes (P vs. NP reductions), cryptography, and randomized algorithms."
      },
      {
        name: "Statistics & Data Analysis",
        topic: "Statistical inference, hypothesis testing, linear regression modeling, sampling distributions, and probabilistic data analysis in R."
      },
      {
        name: "User Interface Development",
        topic: "Event-driven front-end architectures, DOM state management, usability heuristics, accessibility standards, and responsive web design."
      },
      {
        name: "Digital Product Design",
        topic: "User-centered design methodologies, interactive Figma prototyping, design system architecture, and stakeholder problem discovery."
      },
      {
        name: "Software Engineering Principles",
        topic: "Large-scale software lifecycle management, mutation and integration testing, static code analysis, and automated CI/CD workflows."
      }
    ]
  },
  
  experiences: [
    {
      id: "exp-1",
      role: "Software Developer Intern",
      company: "University of Michigan - IT Services",
      companyUrl: "https://its.umich.edu",
      logo: asset("/logos/umich-its.png"),
      logoFit: "cover",
      logoBg: "bg-[#00274c]",
      period: "May 2025 – May 2026",
      location: "Ann Arbor, MI",
      summary: "Built enterprise data integrations, AI-powered applications, and backend systems to improve infrastructure visibility and operational workflows.",
      techStack: ["Python", "API Integrations", "ETL Pipelines", "Applied AI & RAG", "LLM Evaluations", "FastAPI", "Prompt Engineering"],
      achievements: [
        "Architected automated ETL pipelines integrating Sunbird DC Track and Netbox APIs to synchronize server inventory across 23,000+ network devices in real time.",
        "Redesigned the backend of a Wi-Fi Usage Data analytics application by replacing a legacy Splunk polling with FastAPI NDJSON streaming, enabling low-latency, real-time delivery of RADIUS queries."
      ]
    },
    {
      id: "exp-2",
      role: "Software Developer Intern",
      company: "Capoom",
      companyUrl: "https://www.capoom.com/",
      logo: asset("/logos/capoom.png"),
      logoFit: "cover-left",
      logoBg: "bg-zinc-950",
      period: "August 2025 – December 2025",
      location: "Ann Arbor, MI",
      summary: "Developed and evaluated 3D reconstruction pipelines to create digital twins for autonomous vehicle simulation and testing.",
      techStack: ["Python", "Computer Vision", "Gaussian Splatting", "Semantic Segmentation", "3D Reconstruction", "Model Evaluation"],
      achievements: [
        "Engineered an end-to-end 3D reconstruction pipeline using Gaussian Splatting to process 18,000+ real-world images into an autonomous vehicle digital twin of the Mcity test track.",
        "Integrated semantic segmentation and inpainting workflows into the pipeline to enable dynamic object removal, insertion, and synthetic edge-case scenario generation."
      ]
    },
    {
      id: "exp-3",
      role: "Technology Consultant II",
      company: "University of Michigan - IT Services",
      companyUrl: "https://its.umich.edu",
      logo: asset("/logos/umich-its.png"),
      logoFit: "cover",
      logoBg: "bg-[#00274c]",
      period: "July 2024 – May 2026",
      location: "Ann Arbor, MI",
      summary: "Worked directly with university stakeholders to troubleshoot complex technical issues, integrate enterprise platforms, and support technology adoption across campus.",
      techStack: ["Technical Consulting", "Enterprise Integrations", "Identity & Access Management", "Root-Cause Analysis", "Stakeholder Management", "Technical Onboarding", "Incident Resolution"],
      achievements: [
        "Delivered technical diagnostic resolutions on university-managed applications & software for faculty and students across 19+ campus departments and 3 campus computing sites to aid in smooth business operations.",
        "Triaged and resolved complex system incidents across university enterprise software and macOS, Windows, and Linux environments."
      ]
    },
    {
      id: "exp-4",
      role: "Technology and Cybersecurity Intern",
      company: "Concurrent",
      formerName: "Spire Investment Partners",
      companyUrl: "https://poweredbyconcurrent.com/",
      logo: asset("/logos/concurrent.png"),
      logoFit: "cover",
      logoBg: "bg-white",
      period: "June 2024 – August 2024",
      location: "McLean, VA",
      summary: "Translated business requirements into enterprise software solutions and automated workflows to improve internal operations.",
      techStack: ["Requirements Scoping", "Workflow Automation", "Azure", "SQL", "REST APIs", "Technical Documentation", "Business Process Improvement"],
      achievements: [
        "Built a centralized staff directory and identity verification pipeline via Azure and SQL REST APIs for 300+ employees, cutting onboarding approval time by 60%.",
        "Managed concurrent security and IT initiatives across the full SDLC, authoring system architecture documentation and rollout plans for executive stakeholders."
      ]
    },
    {
      id: "exp-5",
      role: "Research Intern",
      company: "Skylark Drones",
      companyUrl: "https://skylarkdrones.com/",
      logo: asset("/logos/skylark.png"),
      logoFit: "cover",
      logoBg: "bg-[#ea532a]",
      period: "June 2023 – August 2023",
      location: "Bengaluru, India",
      summary: "Developed internal software tools to optimize drone imagery processing & worksite visualization",
      techStack: ["Python", "Tkinter", "Image Processing", "Process Automation", "Technical Research"],
      achievements: [
        "Built an aerial photo deduplication tool that accelerated post-drone mission image processing by 20% for worksite visualization in an enterprise 3D geospatial site analytics platform."
      ]
    }
  ],

  projects: [
    {
      id: "proj-pitwall",
      title: "F1 Pitwall Telemetry Engine",
      category: "Personal Project / Real-Time Systems",
      tagline: "Real-time Formula 1 pit wall platform streaming live vehicle tracking and telemetry analytics for past F1 Grand Prix sessions.",
      liveUrl: "https://pitwall-f1.live/",
      githubUrl: "https://github.com/tejasdu/pitwall-telemetry-engine",
      techStack: ["Python", "FastAPI", "WebSockets", "Docker", "Nginx", "Oracle Cloud"],
      preview: {
        src: asset("projects/pitwall.png"),
        alt: "Qatar Grand Prix replay with the Lusail circuit, standings and cockpit telemetry for Norris and Russell.",
        width: 2940, height: 1598
      },
      details: [
        "Formula 1 generates an enormous amount of telemetry that viewers rarely get to explore. I wanted to recreate the pit wall experience through interactive race replays and vehicle performance visualization.",
        "The biggest challenge was synchronizing GPS and vehicle sensor data collected at different frequencies. Using temporal interpolation, the engine reconstructs smooth 60 FPS replays and streams synchronized telemetry through WebSockets.",
        "To address API rate limits and expensive on-demand fetching, I built a caching pipeline that prepares and stores historical race sessions ahead of time."
      ],
      diagramTitle: "Pipeline Topology",
      diagram: `[Historical F1 Data Feeds] (~17 GB across 87 Grand Prix)
          │
          ▼  (Async Ingestion + Polite Rate-Limit Pacing)
[FastAPI Telemetry Ingestion]
          │
          ▼  (Time-Alignment: 3 Hz GPS ⇄ 20 Hz Engine Sensors)
[Temporal Interpolator] ──(Linear Interpolation & Binary Search)
          │
          ▼  (Pre-calculated 60 FPS Frames)
[In-Memory Ring Buffer]
          │
          ▼  (Bidirectional WebSockets, <15ms Latency)
[Nginx Reverse Proxy]  (Hosted on Oracle Cloud Infrastructure / OCI)
          │
          ▼  (Real-Time Track Canvas & Live Telemetry Graphs)
[Client Pitwall UI (React)]`
    },
    {
      id: "proj-api-assistant",
      title: "AI-Powered (U-M Maizey) API Discovery Assistant",
      showcaseUrl: "https://drive.google.com/file/d/1BXPVPM-v5ArEMxpZgqJJ9gixw8vupls4/view?usp=sharing",
      category: "U-M ITS / Applied AI",
      tagline: "Making university APIs more accessible through a conversational AI assistant that simplifies endpoint discovery, authentication, and code generation.",
      techStack: ["Python", "Streamlit", "Maizey", "Swagger/OpenAPI"],
      preview: {
        src: asset("projects/api-assistant.png"),
        alt: "University of Michigan API Directory chat with Maizey, example questions and a new chat button.",
        width: 1832, height: 910
      },
      details: [
        "Navigating Michigan's API directory requires users to understand endpoint specifications, authentication, and technical documentation. We wanted to make that information accessible through natural language.",
        "Built on U-M's Maizey platform, the assistant uses API documentation to recommend endpoints and generate contextual code examples, and answer questions about Michigan's API Directory.",
        "The application uses a Streamlit frontend connected to U-M's Maizey AI platform through custom prompting logic. Swagger/OpenAPI documentation grounds the assistant's responses in actual endpoint specifications, authentication requirements, and response schemas.",
        "The main challenge was ensuring the model didn't fabricate endpoints or parameters. We evaluated approximately 340 questions across 43 APIs, refining prompts and model configurations over three testing rounds."
      ],
      diagramTitle: "Application Architecture",
      diagramImage: asset("projects/api-assistant.svg"),
      diagramAlt: "Streamlit sends questions to a custom prompt engine connected to Maizey and Swagger documentation for 43 APIs. Answers return to chat, and logs support manual evaluation."
    },
    {
      id: "proj-netbox",
      title: "Network Infrastructure Data Integration",
      showcaseUrl: "https://drive.google.com/file/d/10InUGUe1oICh5BRWi6X5SagChDA0_I2Z/view?usp=sharing",
      category: "U-M ITS / Enterprise Integration",
      tagline: "Unifying fragmented infrastructure data across multiple enterprise systems to establish a reliable source of truth for Michigan's network infrastructure web.",
      techStack: ["Python", "OracleDB", "Sunbird dcTrack", "NetBox", "PostgreSQL"],
      details: [
        "Michigan's network infrastructure data is distributed across multiple systems and internal tools, making it difficult for infrastructure teams to maintain a consistent record of their assets.",
        "I built Python ETL pipelines connecting network asset data across Sunbird DCTrack, OracleDB, and NetBox to consolidate this information.",
        "The complexity wasn't in connecting the systems, but reconciling inconsistent records, mapping different data models, and ensuring repeated synchronization runs maintained data integrity across 23,000+ network devices."
      ],
      diagramTitle: "Data Integration Architecture",
      diagram: `[Source systems]                [Python ETL]
 U-M API Directory ──────┬────▶ Locations & organization
 UMNet Oracle DB ────────┘         │
    └─────────────────────────▶ IP address management
 Git / YAML ─────────────┬────▶ Hardware catalog
 EquipDB Oracle DB ──────┘         │
    └─────────────────────────▶ Devices & virtual chassis
 Sunbird dcTrack ─────────────▶ Racks & placement

[Locations + catalog + EquipDB]
          │
          ▼
[Device synchronization]
          ├──▶ Match serial numbers to dcTrack racks
          └──▶ Combine IP data, modules & asset records
                         │
                         ▼
[Python ETL] ── JSON ──▶ [NetBox REST API] ──┐
      ↕                                      ▼
[SyncState IDs] ◀─────▶ [datasync plugin] ──▶ [PostgreSQL]`
    },
    {
      id: "proj-umazing",
      title: "UMazing • AI Academic Advisor",
      category: "Team Project / Applied AI",
      tagline: "Conversational AI degree advisor that audits student transcripts and generates prerequisite-verified course recommendations.",
      devpostUrl: "https://devpost.com/software/umazing",
      githubUrl: "https://github.com/MishanGagnon/mhacks2024",
      techStack: ["Next.js", "TypeScript", "Python", "PostgreSQL", "FastAPI", "OpenAI", "Railway", "Vercel"],
      preview: {
        src: asset("projects/umazing.png"),
        alt: "UMazing answering a student's question with a scatter plot of ten EECS classes.",
        width: 1530, height: 700
      },
      details: [
        "Degree planning at U-M requires manually cross-referencing messy unofficial PDF transcripts against dozens of strict prerequisites, distribution requirements, and credit rules. With academic advisors often in high demand and with limited availability, we wanted to simplify and ease this process through conversational AI.",
        "Our application is a deterministic validation pipeline that parses uploaded PDF transcripts, checks completed credits against a structured EECS catalog database, combines a student's degree audit with data from over 500 EECS courses, and uses multi-step LLM tool calling to stream prerequisite-verified schedule cards directly into the UI.",
        "PostgreSQL-backed document caching maintains context, while streamed responses and custom React components make recommendations more interactive."
      ],
      diagramTitle: "Application Architecture",
      diagram: `[Student PDF Transcript]
          │
          ▼  (Text Extraction & Course Code Parsing)
[FastAPI Ingestion Service]
          │
          ▼  (Cross-Reference Against Degree Catalog)
[PostgreSQL Database] ──(500+ EECS Courses, Prerequisites & Core Rules)
          │
          ▼  (Verified History & Prerequisite Tree)
[OpenAI Agent Engine] ──(Multi-Step Tool Calling for Degree Audit)
          │
          ▼  (Server-Sent Events / SSE Stream)
[Interactive Course Cards UI] (Next.js & React on Vercel)`
    },
    {
      id: "proj-selectaurant",
      title: "Selectaurant",
      category: "Team Project / Real-Time Multiplayer",
      tagline: "Real-time multiplayer voting app eliminating group indecision when picking where to eat through collaborative restaurant discovery and real-time multiplayer voting.",
      liveUrl: "https://selectaraunt.up.railway.app/",
      githubUrl: "https://github.com/MishanGagnon/restaurant",
      techStack: ["Next.js", "Node.js", "TypeScript", "Tailwind CSS", "Supabase", "Socket.IO", "Google Places API"],
      preview: {
        src: asset("projects/selectaurant.png"),
        alt: "Selectaurant home screen with options to join or host a session.",
        width: 1416, height: 1116
      },
      details: [
        "We built Selectaurant to solve a familiar problem: deciding where to eat with a group of friends.",
        "The application retrieves nearby restaurants through the Google Places API and lets participants vote in shared multiplayer lobbies via private 6 digit room codes. Restaurant card swipes and live vote counts synchronize instantly across all devices, eliminating refreshes and locking in a winning pick automatically.",
        "Socket.IO keeps votes and room states synchronized across connected users, while Node.js and Supabase support the backend."
      ],
      diagramTitle: "Application Architecture",
      diagram: `[Lobby Host & Friends] ──(Join via 6-Digit Room Code)──▶ [Client Next.js App]
                                                                  │
                                                       (Location & Diet Filters)
                                                                  ▼
                                                      [Google Places API Engine]
                                                                  │
                                                       (Live Restaurant Deck)
                                                                  ▼
[Multiplayer Session Server] ◀──(Bi-directional WebSockets)── [Socket.io Event Bus]
          │
          ▼  (Real-Time Swipe Events & Vote Tallying)
[Supabase PostgreSQL]
          │
          ▼  (Instant Consensus & Winning Restaurant Reveal)
[All Connected Devices]`
    },
    {
      id: "proj-neuroprosthetics",
      title: "Michigan Neuroprosthetics - Pediatric Device Interface",
      category: "Mobile & Embedded Systems / Hardware & Telemetry",
      tagline: "iOS companion app and telemetry interface connecting pediatric patients with smart prosthetic arm hardware.",
      techStack: ["React Native", "Node.js", "Express.js", "BLE", "REST APIs", "Figma"],
      details: [
        "Calibrating prosthetic arms traditionally requires clinical software and tethered cables. For pediatric patients, these setups are intimidating, rigid, and fail to provide quick, encouraging visual feedback during motor grip training.",
        "I designed the iOS flows in Figma and built the interface in React Native. The app pairs with the arm over Bluetooth Low Energy and uses live grip and pressure readings to give children feedback during calibration exercises."
      ],
      diagramTitle: "Application Architecture",
      diagram: `[Smart Prosthetic Arm Hardware] (Grip Motors & Pressure Sensors)
          │
          ▼  (Wireless Advertising & Auto-Handshake)
[Bluetooth Low Energy (BLE)] ──(CoreBluetooth GATT Service)
          │
          ▼  (Live Grip Tension & Motor Telemetry Stream)
[React Native iOS Companion App]
          │
          ├────────────────────────────────────────┐
          ▼ (Real-time Visual Feedback)            ▼ (Auth & Calibration Profiles)
[Gamified Calibration UI]                 [Node.js / Express Backend]`
    }
  ],

  skills: {
    categories: [
      {
        name: "Languages",
        skills: ["Python", "JavaScript", "TypeScript", "C++", "SQL", "Go", "R"]
      },
      {
        name: "Frameworks & Libraries",
        skills: ["FastAPI", "React", "Next.js", "Node.js", "Redis", "Socket.io", "PyTorch", "Pandas", "NumPy", "Tailwind CSS", "REST APIs"]
      },
      {
        name: "Systems & Platforms",
        skills: ["Docker", "Kubernetes", "OpenShift", "PostgreSQL", "Azure", "AWS", "Supabase", "Figma", "Vercel", "Railway", "CI/CD"]
      },
      {
        name: "Product & Engineering Strategy",
        skills: ["Requirement Scoping", "Stakeholder Discovery", "Technical Documentation", "Workflow Automation", "Cross-Functional Triage", "SDLC"]
      }
    ]
  }
}
