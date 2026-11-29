export type NavItem = { id: string; label: string; href?: string };

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  icon: "evidence" | "programme" | "capital" | "csr";
  homeSummary: string;
  overviewSummary: string;
  headline: string;
  lede: string;
  whatWeDo: string[];
  emphasisTitle: string;
  emphasisBody: string;
  outputs: string;
  cta: string;
  photo: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "data-research-evidence",
    number: "01",
    title: "Data, Research & Evidence Generation",
    shortTitle: "Research and evidence",
    icon: "evidence",
    homeSummary:
      "We design and deliver research, assessments and data services that generate credible evidence for planning, policy, programme improvement and impact measurement.",
    overviewSummary:
      "Research, assessments, data management, analysis, monitoring, evaluation and learning.",
    headline: "Reliable evidence for informed decisions",
    lede: "Organisations need credible evidence to understand needs, assess performance, guide policy and make effective use of resources. AWG Consulting supports the design and delivery of research, assessments and data services that help clients generate, interpret and apply evidence.",
    whatWeDo: [
      "Baseline, midline and endline assessments",
      "Needs assessments and feasibility studies",
      "Socioeconomic and community assessments",
      "Quantitative and qualitative research",
      "Surveys and data collection",
      "Data management, cleaning, analysis and visualisation",
      "Monitoring, Evaluation, Accountability and Learning (MEAL) support",
      "Impact assessments and programme evaluations",
      "Research design and methodology development",
      "Policy and programme research",
      "Knowledge management and evidence synthesis",
      "Research reports, policy briefs and technical reports",
      "Digital data collection using KoboCollect and other appropriate tools",
      "Research frameworks, questionnaires and data-collection instruments",
    ],
    emphasisTitle: "From data collection to actionable evidence",
    emphasisBody:
      "AWG places emphasis on turning raw data and research findings into practical evidence that organisations can use to improve programme quality, allocate resources, demonstrate results and inform policy.",
    outputs:
      "Research design, assessment tools, data collection, analysis, reporting and learning products.",
    cta: "Explore a research or evaluation assignment with AWG Consulting.",
    photo: "A field interview",
    image: "/photos/service-research.jpg",
  },
  {
    slug: "programme-advisory",
    number: "02",
    title: "Project Management & Programme Advisory",
    shortTitle: "Programme advisory",
    icon: "programme",
    homeSummary:
      "We support organisations across the project lifecycle, from programme design and planning to implementation, performance monitoring, reporting and close-out.",
    overviewSummary:
      "Programme design, project planning, implementation support, performance tracking, quality assurance and reporting.",
    headline: "Stronger systems for effective programme delivery",
    lede: "Effective programmes require clear design, realistic planning, coordinated implementation and consistent performance management. AWG Consulting provides technical and project management support across the project lifecycle, from concept development and planning through implementation, monitoring, reporting and close-out.",
    whatWeDo: [
      "Project and programme design",
      "Project planning and implementation support",
      "Workplans, implementation plans and activity schedules",
      "Results frameworks and logical frameworks",
      "Project monitoring and performance tracking",
      "Risk identification and mitigation",
      "Stakeholder coordination and engagement",
      "Project documentation and reporting",
      "Grant and project management support",
      "Standard Operating Procedures (SOPs) development",
      "Programme quality assurance",
      "Project performance reviews",
      "Lessons learned and best-practice documentation",
      "Sustainability and scale-up strategies",
    ],
    emphasisTitle: "Connecting plans, delivery and results",
    emphasisBody:
      "We support organisations to establish practical systems for managing scope, timelines, budgets, responsibilities, risks and performance against clearly defined results and indicators.",
    outputs:
      "Programme design, planning, implementation support, monitoring, quality assurance and reporting.",
    cta: "Talk to us about programme design, delivery or a performance review.",
    photo: "Planning a programme",
    image: "/photos/service-programme.jpg",
  },
  {
    slug: "human-capital",
    number: "03",
    title: "Human Capital Development",
    shortTitle: "Human capital",
    icon: "capital",
    homeSummary:
      "We strengthen individual and organisational capabilities through professional training, leadership development, facilitation and organisational capacity support.",
    overviewSummary:
      "Training needs assessments, professional training, leadership development, organisational development and facilitation.",
    headline: "Building capabilities. Strengthening organisational performance.",
    lede: "Strong institutions depend on capable people, effective leadership and systems that support performance. AWG Consulting designs and delivers capacity-development interventions to strengthen the knowledge, skills and leadership capabilities of individuals and teams.",
    whatWeDo: [
      "Training needs assessments",
      "Staff capacity assessments",
      "Professional and technical training",
      "Leadership and management development",
      "Project and grant management training",
      "Monitoring and evaluation training",
      "Research and data management training",
      "Fundraising and resource mobilisation",
      "Proposal and grant writing",
      "Organisational development",
      "Communication and advocacy",
      "Gender mainstreaming and social inclusion",
      "Safeguarding and protection",
      "Digital skills and technology for development",
      "Workshop, seminar and learning-event facilitation",
      "Training manuals, curricula and learning materials",
    ],
    emphasisTitle: "Learning that supports practical performance",
    emphasisBody:
      "Our approach is participatory and context-responsive. We work to ensure that learning is relevant to participants’ roles and contributes to improved individual capability and organisational performance.",
    outputs:
      "Training needs assessments, tailored learning programmes, facilitation, leadership development and learning materials.",
    cta: "Tell us about the capability you want to strengthen.",
    photo: "A training session",
    image: "/photos/service-training.jpg",
  },
  {
    slug: "csr-sustainability",
    number: "04",
    title: "CSR & Sustainability Advisory",
    shortTitle: "CSR and sustainability",
    icon: "csr",
    homeSummary:
      "We help businesses develop and assess strategic social-impact initiatives that respond to community priorities and organisational objectives.",
    overviewSummary:
      "CSR strategy, community assessments, social-impact programme design, stakeholder engagement and impact reporting.",
    headline: "Designing social-impact initiatives with purpose and measurable value",
    lede: "Corporate social responsibility is most effective when it is connected to organisational priorities, informed by community needs and supported by clear measures of progress. AWG Consulting supports businesses and private-sector organisations to design, implement and assess strategic CSR and social-impact initiatives.",
    whatWeDo: [
      "CSR strategy development",
      "Community needs and stakeholder assessments",
      "Social-impact programme design",
      "CSR project planning and implementation",
      "Community engagement and stakeholder management",
      "Social-impact measurement",
      "CSR monitoring and evaluation",
      "CSR reporting frameworks",
      "Sustainability and ESG-related advisory support",
      "Employee volunteering and community-engagement programmes",
      "Education, youth, gender, livelihood and community-development initiatives",
      "Partnerships between businesses, communities, government and civil society organisations",
      "Documentation and communication of social impact",
    ],
    emphasisTitle: "Moving beyond one-off activities",
    emphasisBody:
      "We help organisations consider how social-impact initiatives can respond to community priorities, align with business objectives and generate measurable social value over time.",
    outputs:
      "CSR strategy, community assessment, programme design, stakeholder engagement, impact measurement and reporting.",
    cta: "Discuss a social-impact or sustainability assignment.",
    photo: "A community conversation",
    image: "/photos/service-csr.jpg",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const whyAwg = [
  {
    title: "Evidence-led thinking",
    body: "We use research and reliable data to inform decisions and recommendations.",
  },
  {
    title: "Context-specific solutions",
    body: "We consider the institutional, social and operational realities in which clients work.",
  },
  {
    title: "Collaborative engagement",
    body: "We work with clients and relevant stakeholders to understand needs and develop practical responses.",
  },
  {
    title: "Focus on implementation",
    body: "We connect analysis and planning with delivery, performance monitoring and learning.",
  },
  {
    title: "Sustainable capacity",
    body: "We aim to strengthen the systems and capabilities organisations need beyond an individual assignment.",
  },
];

export const audiences = [
  "Non-governmental and civil society organisations",
  "International development partners",
  "Government institutions and public-sector agencies",
  "Private-sector organisations and socially responsible businesses",
  "Foundations and philanthropic institutions",
];

export const approach = [
  {
    title: "Evidence",
    body: "We ground decisions and recommendations in credible data, research and analysis.",
  },
  {
    title: "Quality",
    body: "We aim for professional standards in research, consultancy, project delivery and reporting.",
  },
  {
    title: "Innovation",
    body: "We apply appropriate tools, technology and locally relevant methods.",
  },
  {
    title: "Participation",
    body: "We involve clients and relevant stakeholders throughout the engagement.",
  },
  {
    title: "Results",
    body: "We focus on measurable outcomes and practical improvements.",
  },
  {
    title: "Sustainability",
    body: "We consider how solutions, systems and capabilities can be sustained beyond the engagement.",
  },
  {
    title: "Local context",
    body: "We ground our recommendations in the realities, opportunities and constraints of the environments in which clients operate.",
  },
];

export const howWeWork = [
  {
    number: "01",
    title: "Understand the assignment",
    body: "Clarify objectives, stakeholders, context, constraints and expected results.",
  },
  {
    number: "02",
    title: "Define the approach",
    body: "Agree on scope, methodology, deliverables, responsibilities and timelines.",
  },
  {
    number: "03",
    title: "Deliver collaboratively",
    body: "Work with the client and relevant stakeholders throughout the assignment.",
  },
  {
    number: "04",
    title: "Review and learn",
    body: "Assess outputs, communicate findings and identify practical next steps.",
  },
];

export const sectors = [
  {
    title: "International Development",
    body: "Research, programme advisory, monitoring and evaluation, capacity development and institutional strengthening for development initiatives.",
  },
  {
    title: "Government and Public Institutions",
    body: "Research, policy and programme support, project management, stakeholder engagement and institutional capacity development.",
  },
  {
    title: "NGOs and Civil Society",
    body: "Programme design, MEAL support, organisational development, project management and technical capacity building.",
  },
  {
    title: "Education",
    body: "Research, assessment, programme support, professional development and institutional strengthening in education-related initiatives.",
  },
  {
    title: "Gender and Social Protection",
    body: "Research, inclusion-focused capacity development, safeguarding and protection support, and social-impact programme advisory.",
  },
  {
    title: "Private Sector",
    body: "CSR strategy, community needs assessments, stakeholder engagement, social-impact measurement and reporting.",
  },
  {
    title: "Foundations and Philanthropy",
    body: "Research, grant and programme management support, impact measurement and organisational capacity development.",
  },
];

export type Person = {
  slug: string;
  name: string;
  title: string;
  group: "leadership" | "expert";
  summary: string;
  qualifications: string;
  expertise: string;
  experience: string;
  image: string;
};

function pendingPerson(index: number, group: Person["group"]): Person {
  return {
    slug: `profile-${index}`,
    name: "Name to be confirmed",
    title: "Title to be confirmed",
    group,
    summary:
      "A short biography will be published here once the profile, qualifications and photograph have been confirmed.",
    qualifications: "Professional qualifications to be confirmed.",
    expertise: "Areas of expertise to be confirmed.",
    experience:
      "Selected relevant experience will be published with clear attribution to AWG Consulting or Illmi Children’s Foundation.",
    image: `/photos/profile-${index}.jpg`,
  };
}

export const people: Person[] = [
  pendingPerson(1, "leadership"),
  ...Array.from({ length: 8 }, (_, index) => pendingPerson(index + 2, "expert")),
];

export function getPerson(slug: string) {
  return people.find((person) => person.slug === slug);
}

export const practiceLeads = services.map((service) => ({
  title: service.title,
  href: `/services/${service.slug}`,
  lead: "Name to be confirmed",
}));

export type CaseStudy = {
  slug: string;
  label: string;
  title: string;
  summary: string;
  sector: string;
  location: string;
  client: string;
  serviceArea: string;
  period: string;
  challenge: string;
  approach: string;
  contribution: string;
  results: string;
  related: string;
  image: string;
};

export const caseStudies: CaseStudy[] = Array.from({ length: 6 }, (_, index) => ({
  slug: `institutional-experience-${index + 1}`,
  label: "Illmi Children’s Foundation institutional experience",
  title: "Title to be confirmed",
  summary:
    "Challenge, approach and the specific contribution of AWG or the Foundation, once documented and approved.",
  sector: "To be confirmed",
  location: "To be confirmed",
  client: "Where permitted",
  serviceArea: "To be confirmed",
  period: "To be confirmed",
  challenge:
    "The problem, need or opportunity that prompted the assignment will be written here once the case is documented.",
  approach:
    "Methodology, technical activities, stakeholders and the delivery process will be described once approved.",
  contribution:
    "This section will state precisely what AWG Consulting or Illmi Children’s Foundation did.",
  results:
    "Verified outputs, outcomes, findings and lessons will be presented here. Outputs will be distinguished from longer-term impact.",
  related: services[index % services.length].slug,
  image: `/photos/work-${index + 1}.jpg`,
}));

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export type Article = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  author: string;
  image: string;
};

export const insightCategories = [
  "All",
  "Research reports",
  "Policy briefs",
  "Technical articles",
  "Industry perspectives",
  "Guides and resources",
];

export const articles: Article[] = [
  {
    slug: "from-data-collection-to-better-decisions",
    category: "Technical articles",
    title:
      "From Data Collection to Better Decisions: Making Evidence Useful in Programme Design",
    summary: "Short summary of the article, to be confirmed before publication.",
    author: "AWG Team",
    image: "/photos/insight-data.jpg",
  },
  {
    slug: "strengthening-monitoring-evaluation-and-learning",
    category: "Research reports",
    title:
      "Strengthening Monitoring, Evaluation and Learning Systems in Development Organisations",
    summary: "Short summary of the article, to be confirmed before publication.",
    author: "AWG Team",
    image: "/photos/insight-meal.jpg",
  },
  {
    slug: "why-organisational-capacity-matters",
    category: "Policy briefs",
    title: "Why Organisational Capacity Matters for Sustainable Programme Delivery",
    summary: "Short summary of the article, to be confirmed before publication.",
    author: "AWG Team",
    image: "/photos/insight-capacity.jpg",
  },
  {
    slug: "improving-project-performance",
    category: "Industry perspectives",
    title: "Improving Project Performance Through Practical Management Systems",
    summary: "Short summary of the article, to be confirmed before publication.",
    author: "AWG Team",
    image: "/photos/insight-systems.jpg",
  },
  {
    slug: "beyond-philanthropy",
    category: "Guides and resources",
    title: "Beyond Philanthropy: Building Strategic Corporate Social Responsibility Programmes",
    summary: "Short summary of the article, to be confirmed before publication.",
    author: "AWG Team",
    image: "/photos/insight-csr.jpg",
  },
  {
    slug: "using-research-to-inform-policy",
    category: "Technical articles",
    title: "Using Research and Evidence to Inform Policy and Institutional Decisions",
    summary: "Short summary of the article, to be confirmed before publication.",
    author: "AWG Team",
    image: "/photos/insight-policy.jpg",
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export const serviceOptions = [
  "Not sure yet",
  ...services.map((service) => service.title),
];

export const enquiryCategories = [
  "Consultancy and project enquiries",
  "Requests for proposals and expressions of interest",
  "Institutional partnerships",
  "Training and facilitation enquiries",
  "General enquiries",
];

export const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Not yet defined",
];

export const heardAbout = ["Referral", "LinkedIn", "Event or conference", "Web search", "Other"];

export const scenes = {
  hero: "/photos/hero-planning.jpg",
  team: "/photos/team-session.jpg",
  foundation: "/photos/foundation-learning.jpg",
};

export const homeRail: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "who-we-are", label: "Who we are" },
  { id: "our-services", label: "Our services" },
  { id: "why-awg", label: "Why AWG" },
  { id: "who-we-work-with", label: "Who we work with" },
  { id: "our-foundation", label: "Our foundation" },
  { id: "meet-the-faculty", label: "Meet the faculty" },
  { id: "our-work", label: "Our work" },
  { id: "insights", label: "Insights" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const aboutRail: NavItem[] = [
  { id: "who-we-are", label: "Who we are" },
  { id: "mission", label: "Mission and vision" },
  { id: "approach", label: "Our approach" },
  { id: "foundation", label: "Institutional foundation" },
  { id: "faculty", label: "Meet the faculty" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const facultyRail: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "leadership", label: "Leadership" },
  { id: "experts", label: "Technical experts" },
  { id: "practice", label: "Expertise by practice" },
  { id: "profile", label: "Profile view" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const servicesRail: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "practices", label: "Our four practices" },
  { id: "how-we-work", label: "How we work" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const serviceRail: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "what-we-do", label: "What we do" },
  { id: "emphasis", label: "Our emphasis" },
  { id: "outputs", label: "Potential outputs" },
  { id: "related", label: "Related services" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const sectorsRail: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "sectors", label: "Sectors we serve" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const workRail: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "studies", label: "Case studies" },
  { id: "attribution", label: "Attribution" },
  { id: "format", label: "How we present work" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const caseRail: NavItem[] = [
  { id: "glance", label: "At a glance" },
  { id: "story", label: "The story" },
  { id: "related", label: "Related expertise" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const insightsRail: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "featured", label: "Featured" },
  { id: "latest", label: "Latest and categories" },
  { id: "get-in-touch", label: "Get in touch" },
];

export const contactRail: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "form", label: "Enquiry form" },
  { id: "details", label: "Contact details" },
];

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/sectors", label: "Sectors" },
  { href: "/work", label: "Our Work" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const caseFormat = [
  { number: "01", title: "Project title", body: "A specific, outcome-oriented title." },
  {
    number: "02",
    title: "At a glance",
    body: "Sector, location, client where permitted, service area and period.",
  },
  {
    number: "03",
    title: "The challenge",
    body: "The problem, need or opportunity behind the assignment.",
  },
  {
    number: "04",
    title: "Our approach",
    body: "Methodology, activities, stakeholders and delivery.",
  },
  {
    number: "05",
    title: "Our contribution",
    body: "Precisely what AWG or the Foundation did.",
  },
  {
    number: "06",
    title: "Results and learning",
    body: "Verified outputs, outcomes and lessons.",
  },
];
