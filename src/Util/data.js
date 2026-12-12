const publicUrl = process.env.PUBLIC_URL || "";
const mediaUrl = `${publicUrl}/media`;
const orgUrl = `${publicUrl}/orgs`;

const publicationImage = (fileName) => `${mediaUrl}/publications/${fileName}`;

export const FULL_NAME = "Navapat Nananukul";
export const PROFILE_IMAGE = `${mediaUrl}/authors/me.png`;
export const PROFILE_HOVER_IMAGE = `${mediaUrl}/authors/me.jpg`;
export const LANDING_SUBTITLE = "Ph.D. Student / Research Assistant @ USC Information Sciences Institute";
export const LANDING_DESCRIPTION = "";
export const RESUME_LINK = `${publicUrl}/files/Navapat_s_CV_2026.pdf`;

export const FOOTER_TEXT = {
  text: "",
  link: "",
  linkText: "",
};

export const RESEARCH_INTERESTS = [
  "Neurosymbolic AI",
  "AI in Healthcare",
  "Knowledge Graphs",
  "Entity Resolution",
  "Large Language Models",
  "Computational Social Science",
];

export const SOCIAL_LINKS = [
  {
    name: "Email",
    icon: "email",
    link: "mailto:nananuku@usc.edu",
    text: "nananuku@usc.edu",
    showText: false,
  },
  {
    name: "Google Scholar",
    icon: "scholar",
    link: "https://scholar.google.com/citations?user=h_YWvdAAAAAJ&hl=en",
    showText: false,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/navapat/",
    showText: false,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/navapatn",
    showText: false,
  },
  {
    name: "CV",
    icon: "cv",
    link: `${publicUrl}/files/Navapat_s_CV_2026.pdf`,
    showText: false,
  },
];

export const NEWS = [
  {
    date: "Dec 2026",
    content:
      "🎉 Our demo paper <strong>CommAgents</strong>, a multi-agent system that extracts knowledge from scientific PDFs and helps researchers promote their work with a human in the loop, is accepted at the <strong>AAAI-27 Demonstration Track</strong>. See you in Montréal this February! 🍁",
  },
  {
    date: "Dec 2026",
    content:
      "🎉 <a href='https://arxiv.org/abs/2510.01530' target='_blank' rel='noopener noreferrer'><strong>LOGicalThought</strong></a> is accepted at the <strong>42nd ACM/SIGAPP Symposium on Applied Computing (SAC 2027)</strong> and at the <strong>IJCAI 2026 Workshop on Logical and Symbolic Reasoning</strong>!",
  },
  {
    date: "Oct 2026",
    content:
      "🎤 I gave talks on <strong>recursive self-refinement (RSI)</strong> at <strong>LA Tech Week</strong> and <strong>SF Tech Week</strong>.",
  },
  {
    date: "May 2026",
    content: "💼 I am joining <strong>GRAIL AI</strong> as a research scientist intern!",
  },
  {
    date: "Apr 2026",
    content:
      "🎉 Our new demonstration paper <a href='https://dl.acm.org/doi/10.1145/3786335.3813224' target='_blank' rel='noopener noreferrer'><strong>ClinicBot</strong></a> is accepted at the <strong>ACM Conference on AI and Agentic Systems (CAIS 2026)</strong>!",
  },
  {
    date: "Apr 2026",
    content:
      "📄 <strong>LOGicalThought</strong> is available as an <a href='https://arxiv.org/abs/2510.01530' target='_blank' rel='noopener noreferrer'>arXiv preprint</a>, introducing a neurosymbolic method for high-assurance reasoning over long-form rules and regulations.",
  },
  {
    date: "Aug 2025",
    content:
      "🎓 I began my Ph.D. study at the <strong>University of Southern California</strong>.",
  },
  {
    date: "May 2025",
    content:
      "🎉 Our <a href='https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2834525' target='_blank' rel='noopener noreferrer'>JAMA Network Open paper</a> on physician practice locations was featured alongside <a href='https://jamanetwork.altmetric.com/details/177474306/news' target='_blank' rel='noopener noreferrer'>media coverage</a> and an <a href='https://www.isi.edu/news/76579/where-doctors-go-using-data-to-map-where-physicians-start-their-careers/' target='_blank' rel='noopener noreferrer'>ISI article</a>.",
  },
];

export const FEATUREDPUBLICATIONS = [
  {
    id: 1,
    name: "LOGicalThought: Logic-Based Ontological Grounding of LLMs for High-Assurance Reasoning",
    journal: "The 42nd ACM/SIGAPP Symposium on Applied Computing (SAC 2027) · Workshop on Logical and Symbolic Reasoning (IJCAI 2026)",
    date: "2026-04-01",
    authors: "N.Nananukul, Y.Zhang, R.Lee, E.Boxer, J.May, V.G.Gogate, J.Pujara, et al.",
    link: "https://arxiv.org/abs/2510.01530",
    image: publicationImage("ICML-approach-4.png"),
    description:
      "A neurosymbolic approach that grounds LLM reasoning in symbolic graph and logic-based contexts for verifiable decision making.",
  },
  {
    id: 2,
    name: "HealthEQKG: A Knowledge Graph and Data Model for Health Equity Research",
    journal: "International Semantic Web Conference (ISWC 2025)",
    date: "2025-01-01",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:ufrVoPGSRksC",
    image: publicationImage("healtheqkg.png"),
    description:
      "An open-source health equity knowledge graph that supports natural-language-driven research workflows for non-coders.",
  },
  {
    id: 3,
    name: "Medical school ranking and neighborhood characteristics of initial practice location among physicians",
    journal: "JAMA Network Open (2025)",
    date: "2025-01-01",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:W7OEmFMy1HYC",
    image: publicationImage("jama.png"),
    description:
      "A data-driven study of physician practice locations that connects medical school rank with neighborhood-level characteristics.",
    extraLinks: [
      { type: "news", url: "https://jamanetwork.altmetric.com/details/177474306/news" },
      { type: "article", url: "https://www.isi.edu/news/76579/where-doctors-go-using-data-to-map-where-physicians-start-their-careers/" },
    ],
  },
  {
    id: 4,
    name: "Semi-Automatic Extraction and Analysis of Health Equity Covariates in Registered Research Projects",
    journal: "Applied Sciences (2025)",
    date: "2025-01-01",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:_FxGoFyzp5QC",
    image: publicationImage("all-of-us-v3.png"),
    description:
      "A workflow for extracting and analyzing health equity variables from registered research projects at scale.",
  },
];

export const PUBLICATIONS = [
  {
    id: 13,
    name: "ClinicBot: A Guideline-Grounded Clinical Chatbot with Prioritized Evidence RAG and Verifiable Citations",
    journal: "ACM Conference on AI and Agentic Systems (CAIS 2026)",
    date: "2026-05-26",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://dl.acm.org/doi/10.1145/3786335.3813224",
    image: publicationImage("clinicbot.png"),
    // Clips for the card's "Preview" button. They open in a separate player.
    preview: [
      {
        label: "Method",
        src: publicationImage("clinicbot/clinicbot-method.mp4?v=2"),
        poster: publicationImage("clinicbot/clinicbot-method.png?v=2"),
      },
      {
        label: "Results",
        src: publicationImage("clinicbot/clinicbot-results.mp4?v=2"),
        poster: publicationImage("clinicbot/clinicbot-results.png?v=2"),
      },
    ],
    website: `${publicUrl}/clinicbot.html`,
    tags: ["AI in Healthcare", "Large Language Models"],
    publicationType: "paper-conference",
    researchFocuses: ["AI in High-Assurance Domains", "AI Reasoning"],
    domains: ["AI in Healthcare", "Large Language Models"],
    contributions: ["Modeling", "Agentic System"],
    selectedRank: 2,
  },
  {
    id: 1,
    name: "An Analysis of Artificial Intelligence Adoption in NIH-Funded Research",
    journal: "IEEE International Conference on Digital Health (ICDH 2026) · arXiv preprint",
    date: "2026-01-02",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://arxiv.org/pdf/2604.07424",
    image: publicationImage("ICDH-collaboration-network.png"),
    tags: ["AI in Healthcare", "Computational Social Science"],
    publicationType: "article",
    researchFocuses: ["Computational Social Science"],
    domains: ["AI in Healthcare", "Network Science"],
    contributions: ["Evaluation"],
  },
  {
    id: 2,
    name: "LOGicalThought: Logic-Based Ontological Grounding of LLMs for High-Assurance Reasoning",
    journal: "The 42nd ACM/SIGAPP Symposium on Applied Computing (SAC 2027) · Workshop on Logical and Symbolic Reasoning (IJCAI 2026)",
    date: "2026-04-01",
    authors: "N.Nananukul, Y.Zhang, R.Lee, E.Boxer, J.May, V.G.Gogate, J.Pujara, et al.",
    link: "https://arxiv.org/abs/2510.01530",
    image: publicationImage("ICML-approach-4.png"),
    tags: ["Neurosymbolic AI", "Large Language Models", "Trustworthy AI"],
    publicationType: "paper-conference",
    researchFocuses: ["AI in High-Assurance Domains", "AI Reasoning", "Knowledge Graphs & Networks"],
    domains: ["Knowledge Graphs", "Large Language Models"],
    contributions: ["Modeling"],
    selectedRank: 1,
  },
  {
    id: 3,
    name: "HealthEQKG: A Knowledge Graph and Data Model for Health Equity Research",
    journal: "International Semantic Web Conference (ISWC 2025)",
    date: "2025-01-01",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:ufrVoPGSRksC",
    image: publicationImage("healtheqkg.png"),
    // Clips for the card's "Preview" button. They open in a separate player.
    preview: [
      {
        label: "Method",
        src: publicationImage("healtheqkg/healtheqkg-method.mp4"),
        poster: publicationImage("healtheqkg/healtheqkg-method.png"),
      },
      {
        label: "Results",
        src: publicationImage("healtheqkg/healtheqkg-results.mp4"),
        poster: publicationImage("healtheqkg/healtheqkg-results.png"),
      },
    ],
    tags: ["AI in Healthcare", "Computational Social Science"],
    publicationType: "paper-conference",
    researchFocuses: ["Knowledge Graphs & Networks", "Computational Social Science"],
    domains: ["AI in Healthcare", "Knowledge Graphs"],
    contributions: ["Dataset", "Agentic System"],
    selectedRank: 3,
  },
  {
    id: 4,
    name: "Medical school ranking and neighborhood characteristics of initial practice location among physicians",
    journal: "JAMA Network Open (2025)",
    date: "2025-01-01",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:W7OEmFMy1HYC",
    image: publicationImage("jama.png"),
    // Clips for the card's "Preview" button. They open in a separate player.
    preview: [
      {
        label: "Method",
        src: publicationImage("jama/jama-method.mp4"),
        poster: publicationImage("jama/jama-method.png"),
      },
      {
        label: "Results",
        src: publicationImage("jama/jama-results.mp4"),
        poster: publicationImage("jama/jama-results.png"),
      },
    ],
    extraLinks: [
      { type: "news", url: "https://jamanetwork.altmetric.com/details/177474306/news" },
      { type: "article", url: "https://www.isi.edu/news/76579/where-doctors-go-using-data-to-map-where-physicians-start-their-careers/" },
    ],
    tags: ["AI in Healthcare", "Computational Social Science"],
    publicationType: "article-journal",
    researchFocuses: ["Computational Social Science"],
    domains: ["AI in Healthcare", "Network Science"],
    contributions: ["Evaluation"],
    selectedRank: 6,
  },
  {
    id: 5,
    name: "Balancing Efficiency and Quality in LLM-Based Entity Resolution on Structured Data",
    journal: "IEEE/ACM International Conference on Advances in Social Networks Analysis and Mining (ASONAM 2024)",
    date: "2024-01-01",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:Y0pCki6q_DkC",
    image: publicationImage("balancing.png"),
    tags: ["Entity Resolution", "Data Integration", "Large Language Models"],
    publicationType: "paper-conference",
    researchFocuses: ["Entity Resolution", "AI Reasoning"],
    domains: ["Entity Resolution", "Large Language Models"],
    contributions: ["Evaluation"],
    selectedRank: 4,
  },
  {
    id: 6,
    name: "What if Red Can Talk? Dynamic Dialogue Generation Using Large Language Models",
    journal: "Workshop on Wordplay at the Annual Meeting of the Association for Computational Linguistics (Wordplay @ ACL 2024)",
    date: "2024-01-02",
    authors: "N.Nananukul, W.Wongkamjan",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:qjMakFHDy7sC",
    image: publicationImage("What-if-red.png"),
    tags: ["Entity Resolution", "Data Integration", "Large Language Models"],
    publicationType: "paper-conference",
    researchFocuses: ["AI Reasoning"],
    domains: ["Large Language Models"],
    contributions: ["Modeling"],
  },
  {
    id: 7,
    name: "Multi-source data integration for segmentation of unannotated MRI images",
    journal: "IEEE Journal of Biomedical and Health Informatics (2024)",
    date: "2024-01-01",
    authors: "N.Nananukul, H.Soltanian-Zadeh, M.Rostami",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:2osOgNQ5qMEC",
    image: publicationImage("DA.png"),
    tags: ["Computer Vision", "AI in Healthcare"],
    publicationType: "article-journal",
    researchFocuses: ["AI in High-Assurance Domains"],
    domains: ["AI in Healthcare"],
    contributions: ["Modeling"],
  },
  {
    id: 8,
    name: "Cost-efficient prompt engineering for unsupervised entity resolution in the product matching domain",
    journal: "Discover Artificial Intelligence (2024)",
    date: "2024-01-01",
    authors: "N.Nananukul, K.Sisaengsuwanchai, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:UeHWp8X0CEIC",
    image: publicationImage("prompt-engineering.png"),
    tags: ["Entity Resolution", "Data Integration", "Large Language Models"],
    publicationType: "article-journal",
    researchFocuses: ["Entity Resolution", "AI Reasoning"],
    domains: ["Entity Resolution", "Large Language Models"],
    contributions: ["Evaluation"],
  },
  {
    id: 9,
    name: "Semi-Automatic Extraction and Analysis of Health Equity Covariates in Registered Research Projects",
    journal: "Applied Sciences (2025)",
    date: "2025-01-01",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:_FxGoFyzp5QC",
    image: publicationImage("all-of-us-v3.png"),
    tags: ["AI in Healthcare", "Computational Social Science"],
    publicationType: "article-journal",
    researchFocuses: ["Computational Social Science"],
    domains: ["AI in Healthcare"],
    contributions: ["Evaluation"],
  },
  {
    id: 10,
    name: "HALO: an ontology for representing and categorizing hallucinations in large language models",
    journal: "Disruptive Technologies (2024)",
    date: "2024-01-01",
    authors: "N.Nananukul, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:9yKSN-GCB0IC",
    image: publicationImage("HALO-data-process.png"),
    tags: ["Large Language Models", "Trustworthy AI"],
    publicationType: "paper-conference",
    researchFocuses: ["AI in High-Assurance Domains", "Knowledge Graphs & Networks"],
    domains: ["Knowledge Graphs", "Large Language Models"],
    contributions: ["Dataset"],
    selectedRank: 5,
  },
  {
    id: 11,
    name: "ISAC: An Interactive Hierarchical Interface for Efficient Structural Analysis and Vertex Search in Complex Networks",
    journal: "IEEE/ACM International Conference on Advances in Social Networks Analysis and Mining (ASONAM 2024)",
    date: "2024-01-01",
    authors: "N.Nananukul, K.Sisaengsuwanchai, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:YsMSGLbcyi4C",
    image: publicationImage("ISAC-demo-v4.png"),
    tags: ["Graph Analytics", "HCI"],
    publicationType: "paper-conference",
    researchFocuses: ["Knowledge Graphs & Networks"],
    domains: ["Network Science"],
    contributions: ["Agentic System"],
  },
  {
    id: 12,
    name: "The plausibility machine commonsense (PMC) dataset: A massively crowdsourced human-annotated dataset for studying plausibility in large language models",
    journal: "Data in Brief (2024)",
    date: "2024-01-01",
    authors: "N.Nananukul, K.Shen, M.Kejriwal",
    link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h_YWvdAAAAAJ&citation_for_view=h_YWvdAAAAAJ:IjCSPb-OGe4C",
    image: publicationImage("PMC.png"),
    tags: ["Large Language Models"],
    publicationType: "article-journal",
    researchFocuses: ["AI Reasoning"],
    domains: ["Large Language Models"],
    contributions: ["Dataset"],
  },
];

export const TALKS = [
  {
    id: 1,
    title: "Invited Talk to USC President Beong-Soo Kim",
    image: `${publicUrl}/uploads/talk-usc-president.png`,
    description:
      "I was invited to present to USC President Beong-Soo Kim about the critical need for AI systems that are not just smart, but fundamentally verifiable and compliant, especially in legal, ethical, and healthcare domains. The presentation highlighted our ongoing DARPA CODORD research and how neurosymbolic approaches can help AI agents follow deontic rules in high-stakes settings.",
  },
];

export const SERVICES = [
  {
    title: "Research Scientist Intern",
    date: "May 2026 - Aug 2026",
    venue: "GRAIL AI",
    icon: `${orgUrl}/grail.png`,
  },
  {
    title: "Graduate Research Assistant",
    date: "Aug 2023 - Present",
    venue: "USC ISI, AICS Lab",
    icon: `${orgUrl}/isi.webp`,
  },
  {
    title: "Data Scientist (Contract)",
    date: "Dec 2024 - Jun 2025",
    venue: "Genuine Parts Company",
    icon: `${orgUrl}/gpc.svg`,
  },
  {
    title: "Senior Data Analyst / Scientist",
    date: "Sep 2018 - Jul 2021",
    venue: "Agoda International (USA)",
    icon: `${orgUrl}/agoda.png`,
  },
  {
    title: "Business Intelligence Developer",
    date: "Jun 2017 - Sep 2018",
    venue: "Agoda",
    icon: `${orgUrl}/agoda.png`,
  },
];

export const EDUCATION = [
  {
    degree: "Ph.D. in Industrial and Systems Engineering",
    institution: "University of Southern California",
    date: "Aug 2025 - Present",
    icon: `${orgUrl}/usc.avif`,
  },
  {
    degree: "M.S. in Computer Science",
    institution: "University of Southern California",
    date: "Aug 2021 - Aug 2023",
    icon: `${orgUrl}/usc.avif`,
  },
  {
    degree: "B.S. in Computer Science",
    institution: "Chulalongkorn University",
    date: "May 2013 - May 2017",
    icon: `${orgUrl}/chula.png`,
  },
];

export const ABOUT_TEXT = `
  <p>I am Navapat (Pat), a Ph.D. student at USC's Information Sciences Institute (ISI), advised by Prof. <a href="https://usc-isi-i2.github.io/kejriwal/" target="_blank" rel="noopener noreferrer">Mayank Kejriwal</a> in the <a href="https://aicomplex.github.io/index.html" target="_blank" rel="noopener noreferrer">Artificial Intelligence and Complex Systems (AICS)</a> Group. I build AI systems for high-assurance domains such as healthcare, law, and public policy. My research question is: how can AI reason accurately, transparently, and accountably when the underlying knowledge is complex and full of exceptions?</p>
  <p>Working across neurosymbolic AI, large language models, formal logic, and knowledge graphs, I develop methods that improve language-model reasoning with explicit symbolic representations, trace conclusions to authoritative sources, and let people refine the rules that guide them. Through DARPA's <a href="https://www.darpa.mil/research/programs/codord" target="_blank" rel="noopener noreferrer">Human-AI Communication for Deontic Reasoning (CODORD)</a> program, I am developing scalable methods for expressing and reasoning about natural-language obligations, permissions, and prohibitions by</p>
  <ol>
    <li>Rigorously <strong>evaluating and verifying</strong> AI systems</li>
    <li>Improving AI systems with <strong>formal logic and structured knowledge</strong></li>
    <li>Building <strong>personalized knowledge</strong> structures for AI systems</li>
  </ol>
`;
