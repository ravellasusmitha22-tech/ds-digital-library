// Platform content: hackathons, projects, skill tracks and career roadmaps.

export const hackathons = [
  {
    id: 'h1',
    name: 'Smart India Hackathon 2026',
    org: 'Ministry of Education, Govt. of India',
    date: '2027-03-12',
    deadline: '2027-02-02',
    mode: 'Hybrid',
    location: 'National · nodal centres',
    prize: '₹1,00,000 per winning team',
    status: 'closing',
    roles: ['Data Scientist', 'Cloud Solutions Architect', 'ML Engineer'],
    tags: ['Problem solving', 'Data Science', 'Public good'],
    blurb:
      'Solve a real ministry problem statement in a 36-hour grand finale. Team of six with at least one woman member.',
    link: 'https://sih.gov.in',
  },
  {
    id: 'h2',
    name: 'Google Solution Challenge',
    org: 'Google Developer Student Clubs',
    date: '2027-04-18',
    deadline: '2027-03-20',
    mode: 'Online',
    location: 'Global',
    prize: 'Top 100 teams · Google mentorship',
    status: 'open',
    roles: ['Full-Stack AI Developer', 'ML Engineer'],
    tags: ['Google Cloud', 'SDGs', 'AI'],
    blurb:
      'Build against one of the 17 UN Sustainable Development Goals using Google Cloud and Gemini APIs.',
    link: 'https://developers.google.com/community/gdsc-solution-challenge',
  },
  {
    id: 'h3',
    name: 'AWS Cloud Club Cloudathon',
    org: 'AWS Cloud Clubs · India',
    date: '2027-05-09',
    deadline: '2027-04-25',
    mode: 'Online',
    location: 'Regional',
    prize: 'AWS credits + certification vouchers',
    status: 'open',
    roles: ['Cloud Solutions Architect'],
    tags: ['Serverless', 'Architecture', 'Cost'],
    blurb:
      'Design and deploy a cost-aware serverless workload on a fixed budget, then defend the architecture.',
    link: 'https://aws.amazon.com/developer/community/students/',
  },
  {
    id: 'h4',
    name: 'Kaggle Playground Series',
    org: 'Kaggle',
    date: '2027-02-01',
    deadline: '2027-02-28',
    mode: 'Online',
    location: 'Global',
    prize: 'Leaderboard medals + swag',
    status: 'open',
    roles: ['Data Scientist', 'ML Engineer'],
    tags: ['Tabular ML', 'Feature engineering', 'Leaderboard'],
    blurb:
      'A fresh synthetic tabular dataset every month. The fastest honest way to practise the full modelling loop.',
    link: 'https://kaggle.com/competitions',
  },
  {
    id: 'h5',
    name: 'Microsoft Imagine Cup',
    org: 'Microsoft',
    date: '2027-06-15',
    deadline: '2027-05-10',
    mode: 'Online → Finals',
    location: 'Global',
    prize: '$100,000 + Azure credits',
    status: 'upcoming',
    roles: ['Full-Stack AI Developer', 'ML Engineer'],
    tags: ['Azure', 'Startup', 'AI'],
    blurb:
      'Take an AI-first product from idea to a working Azure deployment with a clear business case.',
    link: 'https://imaginecup.microsoft.com',
  },
  {
    id: 'h6',
    name: 'TechnoVerse 24h Hack',
    org: 'Mohan Babu University · CSE (DS)',
    date: '2027-03-28',
    deadline: '2027-03-15',
    mode: 'On campus',
    location: 'Tirupati',
    prize: '₹25,000 pool + internship interviews',
    status: 'open',
    roles: ['Data Scientist', 'Cloud Solutions Architect', 'Full-Stack AI Developer'],
    tags: ['Campus', 'Beginner friendly', 'Mentored'],
    blurb:
      'A department hackathon with mentors on the floor. Great first event: smaller teams, shorter build, real feedback.',
    link: '#/projects',
  },
]

export const projects = [
  {
    id: 'p1',
    title: 'Customer Churn Prediction Service',
    domain: 'Machine Learning',
    level: 'Intermediate',
    status: 'Buildable now',
    stack: ['Python', 'scikit-learn', 'FastAPI', 'Docker'],
    summary:
      'Predict which subscribers are about to leave, explain the top drivers, and expose it as a JSON API.',
    deliverable:
      'A trained pipeline with a confusion matrix, SHAP summary plot and a containerised /predict endpoint.',
    roles: ['Data Scientist', 'ML Engineer'],
  },
  {
    id: 'p2',
    title: 'Retail Sales Intelligence Dashboard',
    domain: 'Analytics',
    level: 'Beginner',
    status: 'Buildable now',
    stack: ['Pandas', 'Plotly', 'Streamlit'],
    summary:
      'Turn four years of transactional rows into a store manager’s daily view: revenue, basket size, stockouts.',
    deliverable:
      'A deployed dashboard with filters for region, category and month, plus a written insight memo.',
    roles: ['Data Scientist'],
  },
  {
    id: 'p3',
    title: 'Resume ↔ Job Description Matcher',
    domain: 'NLP',
    level: 'Intermediate',
    status: 'Buildable now',
    stack: ['spaCy', 'Sentence Transformers', 'FAISS'],
    summary:
      'Embed resumes and job posts, rank candidates per role, and show which skills are missing.',
    deliverable:
      'A similarity search index, a shortlist UI and an evaluation set with precision@5.',
    roles: ['ML Engineer', 'Full-Stack AI Developer'],
  },
  {
    id: 'p4',
    title: 'Serverless Image Pipeline',
    domain: 'Cloud',
    level: 'Intermediate',
    status: 'Buildable now',
    stack: ['S3', 'Lambda', 'SQS', 'CloudFront'],
    summary:
      'On upload, generate three responsive sizes, store metadata and serve them through a CDN.',
    deliverable:
      'An infrastructure-as-code stack, an event-driven handler and a latency/cost table for 10k images.',
    roles: ['Cloud Solutions Architect'],
  },
  {
    id: 'p5',
    title: 'Kubernetes Observability Stack',
    domain: 'DevOps',
    level: 'Advanced',
    status: 'Stretch',
    stack: ['Kubernetes', 'Prometheus', 'Grafana', 'Loki'],
    summary:
      'Instrument a sample service, collect metrics and logs, and define SLOs with alerting rules.',
    deliverable:
      'A Helm-based deployment, three dashboards and an alert that fires on error-budget burn.',
    roles: ['Cloud Solutions Architect', 'ML Engineer'],
  },
  {
    id: 'p6',
    title: 'Crop Yield Recommender',
    domain: 'Data Science',
    level: 'Intermediate',
    status: 'Buildable now',
    stack: ['Pandas', 'XGBoost', 'GeoPandas', 'Streamlit'],
    summary:
      'Combine soil, rainfall and historic yield to recommend a crop per district with an uncertainty band.',
    deliverable:
      'A regional model, a district map and a short note on where the model should not be trusted.',
    roles: ['Data Scientist', 'ML Engineer'],
  },
  {
    id: 'p7',
    title: 'Multi-tenant SaaS on EKS',
    domain: 'Cloud',
    level: 'Advanced',
    status: 'Stretch',
    stack: ['EKS', 'Terraform', 'Postgres', 'ALB'],
    summary:
      'Provision a tenant-isolated deployment with per-tenant namespaces, quotas and backups.',
    deliverable:
      'Terraform modules, namespace quotas and a runbook for onboarding tenant number two.',
    roles: ['Cloud Solutions Architect'],
  },
  {
    id: 'p8',
    title: 'Streaming Clickstream Analytics',
    domain: 'Data Engineering',
    level: 'Advanced',
    status: 'Stretch',
    stack: ['Kafka', 'Spark Structured Streaming', 'ClickHouse'],
    summary:
      'Score live click events into session funnels with a five-second freshness target.',
    deliverable:
      'A producer, a windowed aggregation job and a freshness/lag dashboard.',
    roles: ['Data Scientist', 'ML Engineer'],
  },
]

export const languageTracks = [
  { name: 'Python', level: 42, solved: 5, total: 6, note: 'Core language for every lab' },
  { name: 'SQL', level: 28, solved: 2, total: 3, note: 'Window functions next' },
  { name: 'Java', level: 16, solved: 1, total: 2, note: 'OOP and collections' },
  { name: 'Go', level: 9, solved: 0, total: 1, note: 'Services and concurrency' },
]

export const challenges = [
  {
    id: 'c1',
    lang: 'Python',
    level: 'Easy',
    title: 'Second largest without sorting',
    prompt: 'Return the second largest distinct value in a list in a single pass.',
  },
  {
    id: 'c2',
    lang: 'Python',
    level: 'Easy',
    title: 'Normalise a list of scores',
    prompt: 'Min-max scale a list to 0–1, guarding against a zero range.',
  },
  {
    id: 'c3',
    lang: 'Python',
    level: 'Medium',
    title: 'Group rows without pandas',
    prompt: 'Aggregate a list of dicts by key and return mean per group.',
  },
  {
    id: 'c4',
    lang: 'Python',
    level: 'Medium',
    title: 'Fill missing values forward',
    prompt: 'Forward-fill Nones in a sequence, leaving leading gaps untouched.',
  },
  {
    id: 'c5',
    lang: 'Python',
    level: 'Hard',
    title: 'Streaming median',
    prompt: 'Maintain the median of a stream using two heaps in O(log n).',
  },
  {
    id: 'c6',
    lang: 'SQL',
    level: 'Easy',
    title: 'Top customer per city',
    prompt: 'Return the highest-spend customer in each city with a window function.',
  },
  {
    id: 'c7',
    lang: 'SQL',
    level: 'Easy',
    title: 'Consecutive login days',
    prompt: 'Find users with three or more consecutive daily logins.',
  },
  {
    id: 'c8',
    lang: 'SQL',
    level: 'Medium',
    title: 'Month-over-month growth',
    prompt: 'Compute percentage growth against the previous month, handling gaps.',
  },
  {
    id: 'c9',
    lang: 'SQL',
    level: 'Medium',
    title: 'Deduplicate an events table',
    prompt: 'Keep the latest event per user per day with a deterministic tie-break.',
  },
  {
    id: 'c10',
    lang: 'Java',
    level: 'Easy',
    title: 'Frequency map in one pass',
    prompt: 'Count word frequencies with a HashMap and print the top three.',
  },
  {
    id: 'c11',
    lang: 'Java',
    level: 'Medium',
    title: 'Immutable data class',
    prompt: 'Design a thread-safe value type with defensive copies and equals/hashCode.',
  },
  {
    id: 'c12',
    lang: 'Go',
    level: 'Medium',
    title: 'Worker pool with cancellation',
    prompt: 'Fan out jobs to N workers and stop early through context cancellation.',
  },
]

export const roadmapSkills = [
  { id: 'r1', name: 'Statistical inference', track: 'Core DS', state: 'learning' },
  { id: 'r2', name: 'Feature engineering', track: 'Core DS', state: 'learning' },
  { id: 'r3', name: 'Model evaluation', track: 'Core DS', state: 'learning' },
  { id: 'r4', name: 'SQL window functions', track: 'Data', state: 'learning' },
  { id: 'r5', name: 'Data modelling & warehouses', track: 'Data', state: 'next' },
  { id: 'r6', name: 'Airflow orchestration', track: 'Data', state: 'next' },
  { id: 'r7', name: 'Docker & registries', track: 'Cloud', state: 'learning' },
  { id: 'r8', name: 'Kubernetes basics', track: 'Cloud', state: 'next' },
  { id: 'r9', name: 'Terraform (IaC)', track: 'Cloud', state: 'next' },
  { id: 'r10', name: 'CI/CD pipelines', track: 'Cloud', state: 'next' },
  { id: 'r11', name: 'IAM & cloud security', track: 'Cloud', state: 'next' },
  { id: 'r12', name: 'Observability & SLOs', track: 'Cloud', state: 'next' },
  { id: 'r13', name: 'Prompt engineering', track: 'GenAI', state: 'learning' },
  { id: 'r14', name: 'RAG with vector stores', track: 'GenAI', state: 'next' },
  { id: 'r15', name: 'Fine-tuning & evaluation', track: 'GenAI', state: 'next' },
  { id: 'r16', name: 'MLflow & experiment tracking', track: 'MLOps', state: 'next' },
  { id: 'r17', name: 'Model serving & monitoring', track: 'MLOps', state: 'next' },
  { id: 'r18', name: 'Vector databases', track: 'GenAI', state: 'next' },
  { id: 'r19', name: 'Data privacy & governance', track: 'Core DS', state: 'next' },
  { id: 'r20', name: 'FinOps & cost control', track: 'Cloud', state: 'next' },
]

export const careers = [
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    tagline: 'Ask the question, then answer it with evidence.',
    what:
      'Frame business problems as analytical questions, build models, and translate the result into a decision someone can act on.',
    skills: ['Statistics & inference', 'Python (pandas, scikit-learn)', 'SQL', 'Experiment design', 'Visualisation'],
    tools: ['Jupyter', 'scikit-learn', 'PyTorch', 'dbt', 'Tableau'],
    salary: '₹8–18 LPA entry · ₹25 LPA+ senior',
    demand: 'High',
    sixMonth: 'Three end-to-end projects, one Kaggle medal, SQL fluency.',
    roadmap: [
      { phase: '0–2 months', items: ['Finish Modules 3–4 with notes', 'Complete Labs 5–8', 'Rebuild one project without a tutorial'] },
      { phase: '2–4 months', items: ['Ship a churn or pricing model with an API', 'Write two insight memos', 'Practise 30 SQL problems'] },
      { phase: '4–6 months', items: ['Kaggle Playground top 20%', 'Mock interviews on statistics', 'Publish a public case study'] },
    ],
  },
  {
    id: 'cloud-architect',
    title: 'Cloud Solutions Architect',
    tagline: 'Design systems that stay cheap, safe and boring.',
    what:
      'Turn requirements into a network, storage and compute design; own cost, reliability and security trade-offs.',
    skills: ['Networking & VPC design', 'IAM & security', 'Containers & Kubernetes', 'IaC (Terraform)', 'Cost modelling'],
    tools: ['AWS / Azure', 'Terraform', 'Kubernetes', 'Prometheus', 'Cloudflare'],
    salary: '₹9–20 LPA entry · ₹30 LPA+ principal',
    demand: 'Very high',
    sixMonth: 'One cloud associate certification, two IaC projects, a cost review write-up.',
    roadmap: [
      { phase: '0–2 months', items: ['Finish Modules 1–3', 'Complete Cloud Labs 1–3', 'Draw a reference architecture'] },
      { phase: '2–4 months', items: ['Deploy a serverless pipeline with IaC', 'Attempt AWS Cloud Practitioner / Associate', 'Read one post-mortem per week'] },
      { phase: '4–6 months', items: ['Ship a Kubernetes observability stack', 'Do a cost-optimisation teardown', 'Present at a cloud community meetup'] },
    ],
  },
  {
    id: 'ml-engineer',
    title: 'ML Engineer',
    tagline: 'Make models survive contact with production.',
    what:
      'Own the path from notebook to a served, monitored model: feature pipelines, training jobs, inference latency and drift.',
    skills: ['Python engineering', 'Model serving', 'MLOps pipelines', 'Distributed training', 'Monitoring'],
    tools: ['PyTorch', 'MLflow', 'Ray', 'Docker', 'Kubernetes'],
    salary: '₹10–22 LPA entry · ₹35 LPA+ staff',
    demand: 'Very high',
    sixMonth: 'One served model with tests, one training pipeline, one drift dashboard.',
    roadmap: [
      { phase: '0–2 months', items: ['Master Modules 2 and 4', 'Rewrite a lab as a tested Python package', 'Learn Docker properly'] },
      { phase: '2–4 months', items: ['Serve a model with FastAPI + Docker', 'Track experiments in MLflow', 'Add CI that runs model tests'] },
      { phase: '4–6 months', items: ['Ship a retraining pipeline', 'Add drift monitoring', 'Write a design doc for a serving layer'] },
    ],
  },
  {
    id: 'ai-fullstack',
    title: 'Full-Stack AI Developer',
    tagline: 'Ship the product, not just the model.',
    what:
      'Build the interface and the backend around a model — streaming responses, retrieval, auth, billing and evaluation.',
    skills: ['TypeScript & React', 'API design', 'RAG & embeddings', 'Auth & payments', 'Evaluation'],
    tools: ['Next.js', 'Postgres', 'pgvector', 'Vercel', 'OpenAI / Gemini APIs'],
    salary: '₹8–20 LPA entry · ₹28 LPA+ senior',
    demand: 'High',
    sixMonth: 'Two shipped AI products with real users and an eval set.',
    roadmap: [
      { phase: '0–2 months', items: ['Build the dashboard project end to end', 'Learn server routes and auth', 'Ship a small RAG demo'] },
      { phase: '2–4 months', items: ['Add streaming chat to a product', 'Set up an eval harness', 'Deploy on a real domain'] },
      { phase: '4–6 months', items: ['Enter the Solution Challenge', 'Add billing and usage limits', 'Write a launch post with metrics'] },
    ],
  },
]
