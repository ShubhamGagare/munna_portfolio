export type WorkNote = { slug: string; title: string; area: string; status: string; summary: string; tags: string[]; steps: string[]; detail: string[][]; demo?: string };

export const currentWork: WorkNote[] = [
  {
    "slug": "ai-harness",
    "title": "AI Software Delivery Harness",
    "area": "Kforce · Current focus",
    "status": "In progress",
    "summary": "Designing how software teams give AI agents the right approved context for each task, without carrying unnecessary or stale material along.",
    "tags": [
      "Product design",
      "Agent workflows",
      "Context selection"
    ],
    "steps": [
      "Define the task",
      "Select approved sources",
      "Fit the context budget",
      "Review before handoff"
    ],
    "detail": [
      [
        "What I’m working on",
        "I’m mapping the solution lead’s workflow, including how context is reviewed, what to show when information is missing, and how to recover when a source is unavailable or no longer current."
      ],
      [
        "Key design decision",
        "Make the selected context inspectable before it is handed off. Show why information was included or excluded and what can be changed, rather than treating the assembled input as a black box."
      ],
      [
        "Status",
        "Active design and prototyping work. No rollout or performance claims."
      ]
    ]
  },
  {
    "slug": "web-accessibility",
    "title": "Website Accessibility Evaluator",
    "area": "Kforce · Accessibility",
    "status": "Redesign work",
    "summary": "Redesigned how teams choose a crawl scope, review accessibility findings and share a report with engineers.",
    "tags": [
      "WCAG",
      "Playwright",
      "UX"
    ],
    "steps": [
      "Set the audit scope",
      "Crawl pages",
      "Review findings",
      "Export a report"
    ],
    "detail": [
      [
        "Problem",
        "A single list of findings makes it hard to tell what was checked, which issues repeat and where an engineer should start."
      ],
      [
        "My contribution",
        "Worked on the product UI for quick and deeper scans, grouped findings, and PDF reporting. The underlying stack includes Chromium/Playwright, a Django API and background workers."
      ],
      [
        "Boundary",
        "Automated checks help surface issues. They do not replace manual accessibility testing."
      ]
    ]
  },
  {
    "slug": "requirements-to-stories",
    "title": "Requirements to User Stories",
    "area": "Kforce · Workflow automation",
    "status": "Built",
    "summary": "Worked on a workflow that turns business requirements into draft user stories for human review.",
    "tags": [
      "Requirements",
      "Workflow design",
      "Applied AI"
    ],
    "steps": [
      "Read the brief",
      "Draft stories",
      "Review against the source"
    ],
    "detail": [
      [
        "Problem",
        "Turning long requirements documents into actionable stories takes time and can lose important context."
      ],
      [
        "My contribution",
        "Worked on the workflow from a business requirements document to draft user stories. The reviewed draft is the output, not an automatic change to a delivery backlog."
      ]
    ]
  },
  {
    "slug": "bhai",
    "title": "Bhai · Android Productivity Companion",
    "area": "Independent · Mobile",
    "status": "On-device prototype",
    "summary": "A React Native companion for planning, focus and reflection, with an interactive character and gentle interruptions.",
    "tags": [
      "React Native",
      "Android",
      "On-device voice"
    ],
    "steps": [
      "Make a plan",
      "Notice an app limit",
      "Offer a small next step",
      "Reflect"
    ],
    "detail": [
      [
        "Product idea",
        "Help someone exit a scrolling session without making the experience feel punitive. The interface leaves room to dismiss a nudge or ask for a little more time."
      ],
      [
        "What I built",
        "A mobile interface with voice and captions, animated companion states, and Android app-limit interactions. Tested iterations on a Galaxy S25."
      ],
      [
        "What’s still being tested",
        "Offline voice quality and responsiveness, and the two-phone partner flow. This is not a published release."
      ]
    ]
  },
  {
    "slug": "curio",
    "title": "Curio · Personal Learning Feed",
    "area": "Independent · AI product",
    "status": "Local prototype",
    "summary": "A finite visual feed of useful discoveries designed to have a last item instead of inviting another hour of scrolling.",
    "tags": [
      "Android",
      "Editorial design",
      "Local sync"
    ],
    "steps": [
      "Find something useful",
      "Prepare a visual explanation",
      "Deliver to the reading inbox"
    ],
    "detail": [
      [
        "Product idea",
        "Combine the ease of a feed with the intentionality of a short edition: a useful idea, an illustration and optional links for deeper reading."
      ],
      [
        "What I’ve tested",
        "Illustrated discoveries delivered from a local workstation to the Android inbox. Regular delivery and alternative reading formats are still experiments."
      ]
    ]
  },
  {
    "slug": "weave-atlas",
    "title": "Weave Atlas",
    "area": "Independent · Developer tools",
    "status": "Public prototype",
    "summary": "A zoomable view of application workflows, from end-to-end journeys down to individual feature branches and missing paths.",
    "tags": [
      "Workflow visualization",
      "Modernization",
      "Interactive prototype"
    ],
    "steps": [
      "Map the full application",
      "Zoom into one feature",
      "Inspect gaps"
    ],
    "detail": [
      [
        "Product idea",
        "Make it easier to understand what a legacy system does before changing it, and to see where walkthroughs or tests miss a branch."
      ],
      [
        "What I built",
        "An independent interactive prototype that lets viewers navigate from an application map into feature flows. Missing-path and verification examples are simulated, not production analysis."
      ]
    ],
    "demo": "https://shubhamgagare.github.io/weave_atlas/"
  },
  {
    "slug": "ritika-travel",
    "title": "Ritika Tours · Scroll-led Travel Site",
    "area": "Independent · Frontend",
    "status": "Interactive prototype",
    "summary": "A bilingual React travel experience that lets visitors follow a trip through animated route scenes rather than reading a static itinerary.",
    "tags": [
      "React",
      "Scroll animation",
      "Marathi and English"
    ],
    "steps": [
      "Choose the destination",
      "Follow each stop",
      "Review the itinerary"
    ],
    "detail": [
      [
        "Product idea",
        "Show how the journey feels: a family gets ready, a plane takes off and a Traveller follows the road between stops."
      ],
      [
        "What I built",
        "React prototypes for layered scenery, continuous checkpoints, responsive route layouts and itinerary navigation. Kashmir, Kerala and Manali inform the route patterns."
      ],
      [
        "Status",
        "Prototype and handoff work. Final artwork and on-device motion review are separate from the prototype."
      ]
    ]
  }
,
  {
    "slug": "a2-physiocare",
    "title": "A² Physiocare",
    "area": "Independent · Client website",
    "status": "Private preview",
    "summary": "A clinic website concept with a movement guide, a first-visit walkthrough and a clear enquiry flow.",
    "tags": [
      "Responsive web",
      "Information design",
      "Client website"
    ],
    "steps": [
      "Find the relevant topic",
      "Understand a first visit",
      "Prepare an enquiry"
    ],
    "detail": [
      [
        "Design challenge",
        "Help visitors find practical information without presenting a website as a source of diagnosis or treatment."
      ],
      [
        "What I built",
        "A responsive site with a six-area movement guide, an appointment walkthrough, FAQs and an enquiry draft. The preview is private."
      ]
    ]
  }
];
