export const aiCaseStudies = [
  {
    slug: "enterprise-ai-platform",
    title: "Modular AI Framework",
    subtitle: "A configurable workspace for document-grounded AI applications",
    summary: "Connecting knowledge management, document analysis, agent configuration and evaluation in a coherent enterprise workspace.",
    role: "UX architecture · Product design · Engineering collaboration",
    tags: ["Enterprise UX", "RAG", "Knowledge Graphs", "AI Agents"],
    steps: ["Organize knowledge", "Configure agents", "Analyze documents", "Inspect evidence", "Evaluate responses"],
    sections: [
      { title: "Problem", paragraphs: ["Enterprise AI applications need more than a conversational interface. Teams need to organize knowledge, configure agent behavior, inspect evidence and evaluate responses to understand when an answer can be trusted."] },
      { title: "Context", paragraphs: ["A modular enterprise AI platform supporting banking, healthcare and insurance use cases. Administrators and client-facing users need connected workflows for knowledge management, document analysis and evaluation."] },
      { title: "My Role", paragraphs: ["Defined user journeys, information architecture and interaction models for administrator and client-facing experiences. Worked with engineering stakeholders to translate AI capabilities and technical requirements into understandable product behavior."] },
      { title: "Approach", paragraphs: ["Organized the experience around knowledge, workspaces, agents and evaluation. Connected ingestion and indexing states to downstream analysis, and made evidence and review accessible alongside AI-generated results."], items: ["Mapped journeys across document ingestion, analysis and review.", "Designed navigation for client-specific configurations and reusable workflows.", "Worked with engineering on feasibility, data representation and interaction patterns."] },
      { title: "Solution", paragraphs: ["A configurable workspace bringing related AI workflows together without hiding the information users need to assess results."], items: ["Knowledge management: document ingestion, datasets, indexing status and knowledge-graph exploration.", "AI workspaces: document comparison, policy compliance, completeness checks, anomaly identification and timeline analysis.", "Agent configuration: interfaces for agent behavior and reusable configurations.", "Trust and evaluation: source grounding, evaluation results, regression testing and improvement workflows."] },
      { title: "Technical Context", paragraphs: ["Solution-design context includes RAG, vector search, knowledge graphs, AI agents, document processing and evaluation workflows. I built a configurable React chat interface with client-specific branding and contributed to client-specific answer evaluation; Azure AI and Azure OpenAI provide the broader technical context."] },
      { title: "Outcome", paragraphs: ["Delivered configurable chat and contributed to knowledge and answer-evaluation workflows. Broader automated agent controls were design work, not a claimed production rollout."] },
    ],
  },
  {
    "slug": "conversational-benefits",
    "title": "Conversational AI for Benefits Support",
    "subtitle": "An authenticated, text-only SMS support workflow for health savings accounts",
    "summary": "An SMS support prototype that routes questions, grounds answers in approved policy, and keeps private account information behind authentication.",
    "role": "Applied AI · Intent routing · Support workflow design",
    "tags": [
      "SMS",
      "Policy Retrieval",
      "Authentication",
      "Evaluation"
    ],
    "steps": [
      "Receive a text",
      "Identify the intent",
      "Retrieve approved policy",
      "Authenticate account requests",
      "Respond or route the exception"
    ],
    "sections": [
      {
        "title": "Problem",
        "paragraphs": [
          "Members need clear answers about health savings accounts without searching long policy documents. General questions and account-specific requests need different handling."
        ]
      },
      {
        "title": "Context",
        "paragraphs": [
          "This case covers the text-only HSA support implementation, not a receipt-processing or claims deployment. Client details and policy examples have been generalized."
        ]
      },
      {
        "title": "My Role",
        "paragraphs": [
          "I worked on intent routing, the retrieval design, and the workflow that separates policy answers from authenticated account access."
        ]
      },
      {
        "title": "Approach",
        "paragraphs": [
          "Route the member’s question before pulling in policy context. Keep private account data behind the secure sign-in path; if the information is missing or unsupported, do not guess."
        ]
      },
      {
        "title": "Solution",
        "paragraphs": [
          "The prototype connects text intake, approved knowledge retrieval, authenticated account actions, and recovery paths when a request cannot be handled normally."
        ]
      },
      {
        "title": "Technical Context",
        "paragraphs": [
          "The implementation used an SMS provider and Azure SQL. Policy retrieval combined vector search with a knowledge graph; service integration included MCP tooling."
        ]
      },
      {
        "title": "Outcome",
        "paragraphs": [
          "This was implemented as a prototype. No production rollout, adoption, or accuracy claim is made here."
        ]
      }
    ]
  },
];
