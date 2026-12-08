import bi from './assets/enterprise-Dashboard.jpg';
import cars from './assets/hubs-cars.jpg';
import resume from './assets/resume-analyzer.jpg';
import leads from './assets/leadflow-preview.jpg';
export const github = 'https://github.com/Aravind628187';
export const socials = [['GitHub', github], ['LinkedIn', 'https://www.linkedin.com/in/chinthamanuaravindkumar/'], ['LeetCode', 'https://leetcode.com/u/aravind628187/'], ['HackerRank', 'https://www.hackerrank.com/chithamanaravind']];
const originalProjects = [
 {name:'BIForge', subtitle:'Enterprise AI Business Intelligence Platform', category:['AI & ML','Generative AI'], image:bi, repo:'enterprise-ai-bi-platform', problem:'Business data is only useful when people can understand it.', solution:'An intelligent analytics workspace connecting predictive models, interactive dashboards, and natural-language business insights.', contributions:['Dataset ingestion and automated data quality checks','Forecasting, clustering, and Isolation Forest anomaly detection','LLM-assisted analysis, role-based access, and report exports'], tech:['Python','FastAPI','Scikit-learn','PostgreSQL','React','Gemini API']},
 {name:'Support Copilot', subtitle:'AI-powered customer support workspace', category:['Generative AI','Software Engineering'], repo:'support-copilot', problem:'Support agents need useful context without losing control of customer replies.', solution:'A unified workspace for ticket triage, customer records, knowledge-base content, and human-reviewed AI response drafts.', contributions:['Gemini drafting grounded in knowledge-base content','Ticket search, bulk actions, CSV export, and audit records','Prisma data models, role-based access, and refresh-token authentication'], tech:['React','Node.js','Express','Prisma','PostgreSQL','Gemini API']},
 {name:'HUB Cars', subtitle:'Machine learning-powered vehicle marketplace', category:['AI & ML'], image:cars, repo:'Car-price-prediction-system', problem:'Vehicle buyers and sellers need a clearer starting point for valuation.', solution:'A vehicle marketplace with a Python pricing service that estimates price ranges from vehicle attributes.', contributions:['Scikit-learn pricing engine integrated through a Flask microservice','Vehicle attribute preprocessing and pricing ranges','JWT authentication, image uploads, and expiring listings'], tech:['Python','Flask','Scikit-learn','React','Node.js','MongoDB']},
 {name:'AI Resume Analyzer Pro', subtitle:'A clearer view of career readiness', category:['Software Engineering'], image:resume, repo:'ai-resume-analyzer-pro', demo:'https://ai-resume-analyzer-pro-pi.vercel.app', problem:'Candidates need actionable feedback on resume structure and missing skills.', solution:'A resume evaluation interface for PDF uploads, compatibility estimates, skill detection, and career-focused suggestions.', contributions:['PDF upload and resume content analysis','ATS category breakdown and missing-skill identification','Recruiter suggestions and interview question generation'], tech:['React','JavaScript','Vite','PDF parsing']},
 {name:'LeadFlow Pro', subtitle:'Sales operations, connected', category:['Software Engineering'], image:leads, repo:'LeadFlow-Pro', demo:'https://lead-flow-pro-green.vercel.app/', problem:'Scattered leads and follow-ups make sales operations hard to track.', solution:'A role-aware sales workspace with an audited lead lifecycle, pipeline workflows, and operational analytics.', contributions:['Lead capture, Kanban pipeline, and task management','Role-scoped reporting, CSV import, and exports','JWT access tokens and rotating refresh sessions'], tech:['React','Express','MongoDB','JWT','Docker']},
];
export const disciplines = [
 ['Artificial intelligence & machine learning','From raw data to useful predictions.','Python · Scikit-learn · Pandas · NumPy · SciPy · Regression · Clustering · PCA · Anomaly detection · Data preprocessing · Model evaluation','BIForge / HUB Cars'],
 ['Deep learning','Learning visual patterns through neural networks.','Convolutional neural networks (CNN) · MNIST · Python','Handwritten digit recognition'],
 ['Generative AI & language systems','Connecting language models with real application context.','Large language models · Gemini API · LLM integration · Knowledge-grounded drafting · Natural-language analytics','Support Copilot / BIForge'],
 ['Programming languages','Clear, maintainable code and algorithmic problem-solving.','Python · Java · JavaScript · SQL','Across the project collection'],
 ['Software engineering & backend','Reliable services behind useful products.','FastAPI · Flask · Node.js · Express.js · REST APIs · React · SQLAlchemy · Prisma · JWT · MVC architecture','Support Copilot / LeadFlow Pro'],
 ['Databases','Structured data, sound relationships, dependable access.','PostgreSQL · MySQL · MongoDB','BIForge / Orbit ERP + CRM'],
 ['Deployment & tools','Reproducible environments and a practical delivery workflow.','Docker · Git · GitHub · GitHub Actions · Postman','LeadFlow Pro / Orbit ERP + CRM'],
 ['Computer science fundamentals','The foundations that support every engineering decision.','Data structures & algorithms · Object-oriented programming · Database design','Coding practice / Application architecture'],
];
export const certificates = [
 ['React (Basic)','HackerRank','/certificates/react-certificate.png','https://www.hackerrank.com/certificates/4e6f3a4ead28'],
 ['Java (Basic)','HackerRank','/certificates/java-certificate.png','https://www.hackerrank.com/certificates/673e452c0ef7'],
 ['Data Science & Analytics','HP LIFE · June 2026','/certificates/hp-data-science.pdf', null, '/certificates/hp-data-science-preview.jpg'],
 ['Android Development Bootcamp','Udemy · July 2025','/certificates/android-kotlin-certificate.jpg'],
 ['ICAT Participation','ICAT · December 2025','/certificates/icat-certificate.pdf', null, '/certificates/icat-certificate-preview.jpg'],
];

export const profile = {
  name: 'Aravind Kumar Chinthamanu',
  title: 'AI & ML Engineer | Software Engineer',
  email: 'chithamanaravind@gmail.com',
  summary: 'Final-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I build machine learning models, generative AI applications, and reliable software, with a foundation in Python, Java, SQL, APIs, and algorithmic problem-solving.',
  education: 'B.Tech, Computer Science & Engineering (AI & ML) · Parul University · 2023–2027',
};
const engineering = {
  'enterprise-ai-bi-platform': {
    slug: 'biforge',
    nodes: [['React dashboard', 'A Vite/TypeScript interface presents datasets, charts, predictions, and natural-language analysis.'], ['FastAPI REST API', 'Versioned endpoints coordinate datasets, analytics, predictions, chat, and reports.'], ['PostgreSQL', 'Persistent application data is accessed through SQLAlchemy models and Alembic migrations.'], ['ML engine', 'Documented workflows include Random Forest, forecasting, clustering, SHAP explanations, and anomaly detection.'], ['Redis', 'Redis is included in the documented platform infrastructure.']],
    edges: [[0,1],[1,2],[1,3],[1,4]],
    decisions: ['Separate the interactive React dashboard from the Python API and ML engine.', 'Use role-based authentication to control access to datasets and platform actions.'],
    challenge: 'Analytics must support different data formats while keeping model outputs understandable. The documented platform pairs automated quality checks with visualizations and model explainability.',
  },
  'support-copilot': {
    slug: 'support-copilot',
    nodes: [['React workspace', 'Agents manage tickets, customers, knowledge-base content, and reporting.'], ['Express API', 'Validated endpoints enforce admin/agent roles and coordinate support workflows.'], ['Prisma / PostgreSQL', 'Typed data access connects ticket records, customers, messages, and knowledge content.'], ['Gemini', 'AI-assisted drafts use knowledge-base context and remain human-reviewed.']],
    edges: [[0,1],[1,2],[1,3]],
    decisions: ['Ground response drafts in knowledge-base content and keep an agent in control.', 'Use rotating refresh tokens in httpOnly cookies and enforce roles in the API.'],
    challenge: 'AI drafts need useful context and human oversight. The documented design uses knowledge-base grounding and keeps every response human-reviewed.',
  },
  'Car-price-prediction-system': {
    slug: 'hub-cars',
    nodes: [['React marketplace', 'Vehicle discovery, listing management, and price estimates in a responsive interface.'], ['Express API', 'JWT authentication, image uploads, and marketplace operations.'], ['Flask ML service', 'A Python microservice accepts vehicle attributes and returns pricing estimates.'], ['Scikit-learn model', 'Brand, model, age, kilometers, and condition inform multiple valuation ranges.']],
    edges: [[0,1],[1,2],[2,3]],
    decisions: ['Keep the Python pricing engine separate from marketplace API concerns.', 'Use multiple estimated pricing ranges rather than implying a single guaranteed sale price.'],
    challenge: 'A marketplace needs both listings and a usable valuation workflow. The documented microservice architecture integrates Python predictions into the JavaScript application.',
  },
  'ai-resume-analyzer-pro': {
    slug: 'resume-analyzer',
    nodes: [['PDF upload', 'Candidates supply their resume as a PDF.'], ['React / PDF parsing', 'The interface extracts resume content for evaluation.'], ['Resume evaluation', 'The documented categories include structure, keywords, experience impact, and completeness.'], ['Feedback interface', 'Skills, missing terms, compatibility estimates, and recruiter suggestions are presented to the candidate.']],
    edges: [[0,1],[1,2],[2,3]],
    decisions: ['Present category-level feedback so candidates can identify actionable improvements.', 'Treat ATS compatibility as an estimate, rather than an employer hiring decision.'],
    challenge: 'A single score can obscure useful feedback. The documented application breaks evaluation into categories and highlights missing skills and suggestions.',
  },
  'LeadFlow-Pro': {
    slug: 'leadflow-pro',
    nodes: [['React workspace', 'A lead-capture site and role-scoped sales workspace.'], ['Express REST API', 'Versioned /api/v1 endpoints validate inputs and enforce ownership.'], ['Services / repositories', 'Business workflows coordinate lead lifecycle, follow-ups, tasks, and reporting.'], ['MongoDB', 'Indexed collections persist leads, activities, tasks, and refresh sessions.']],
    edges: [[0,1],[1,2],[2,3]],
    decisions: ['Enforce administrator/member permissions on each protected API route.', 'Separate validation, service logic, and repository access; record lead lifecycle actions.'],
    challenge: 'Sales workflows need consistent ownership and history. The documented system combines scoped permissions, audit records, rotating refresh sessions, and a versioned API.',
  },
  'Orbit-ERP-CRM': {
    slug: 'orbit-erp-crm',
    nodes: [['React operations UI', 'Role-aware CRM, inventory, challan documents, and analytics.'], ['Express API', 'Authentication and role middleware protect validated operations.'], ['Services / repositories', 'Business rules coordinate stock changes, follow-ups, and dispatch workflows.'], ['PostgreSQL transactions', 'Row locks, foreign keys, and atomic transactions keep dispatches and inventory consistent.']],
    edges: [[0,1],[1,2],[2,3]],
    decisions: ['Confirm dispatches inside a transaction with deterministic row locks.', 'Reject stock shortages and preserve immutable stock movement history.'],
    challenge: 'A confirmed dispatch and inventory deduction must stay consistent. The documented implementation uses transactions, row locking, and compensating cancellation movements.',
  },
};
const orbit = {
  name:'Orbit ERP + CRM', subtitle:'Connected operations for distribution teams', category:['Software Engineering'], repo:'Orbit-ERP-CRM',
  problem:'Customer conversations, inventory, and dispatch documents often live in disconnected spreadsheets.',
  solution:'A role-aware operations workspace connecting CRM, warehouse inventory, sales challans, and management analytics.',
  contributions:['CRM timelines and scheduled follow-ups','Inventory movements, stock thresholds, and role-scoped workspaces','Atomic dispatch confirmation with row locks and stock checks'],
  tech:['React','Express','PostgreSQL','Docker','GitHub Actions'],
};
export const projects = [...originalProjects, orbit].map(p => ({...p, ...engineering[p.repo], source:`${github}/${p.repo}#readme`}));
export const resumeOptions = [
  { id:'ai-ml', title:'AI & ML Engineer', label:'PRIMARY PROFILE', file:'/resumes/Aravind_Kumar_AI_ML_Engineer_Resume.pdf', filename:'Aravind_Kumar_AI_ML_Engineer_Resume.pdf', description:'Focused on Machine Learning, Generative AI, Deep Learning, LLM-powered applications, and intelligent system development.', skills:['Python','Machine Learning','Generative AI','LLMs','RAG','FastAPI'] },
  { id:'software', title:'Software Engineer', label:'SOFTWARE ENGINEERING', file:'/resumes/Aravind_Kumar_Software_Engineer_Resume.pdf', filename:'Aravind_Kumar_Software_Engineer_Resume.pdf', description:'Focused on scalable full-stack applications, backend engineering, REST APIs, databases, automated testing, and software deployment.', skills:['Java','Python','React','Node.js','PostgreSQL','Docker'] },
];
export const credentialCategories = ['Programming','Programming','Data & AI','Development','Participation'];
