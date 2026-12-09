/* Profile content.
 *
 * Everything the home page says about me, kept apart from the layout so a CV
 * update is an edit to this file and nothing else. Same idea as posts.ts.
 */

export const GITHUB = "https://github.com/animesh-samal";
export const LINKEDIN = "https://www.linkedin.com/in/animesh-samal-a63366b9/";
export const EMAIL = "animesh7667@gmail.com";
/* The CV link goes through the API, which serves the latest upload from the admin
   panel and falls back to the PDF that ships with the site (public/Animesh_Samal_CV.pdf)
   until one has been uploaded. */
export const CV = "/api/cv";

export const CONTACT_LINKS: Array<{ label: string; text: string; href: string; icon: "mail" | "linkedin" | "github" }> = [
  { label: "Email", text: EMAIL, href: `mailto:${EMAIL}`, icon: "mail" },
  { label: "LinkedIn", text: "linkedin.com/in/animesh-samal-a63366b9", href: LINKEDIN, icon: "linkedin" },
  { label: "GitHub", text: "github.com/animesh-samal", href: GITHUB, icon: "github" },
];

export const AVAILABILITY: Array<{ label: string; value: string; ok?: boolean }> = [
  { label: "Status", value: "Available for work", ok: true },
  { label: "Based in", value: "Hyderabad · remote or hybrid" },
  { label: "Relocation", value: "Open, anywhere in India" },
  { label: "Timezone", value: "IST · GMT+5:30" },
  { label: "Replies", value: "Within 24 hours" },
];

/* What I work on, in short phrases. The card tunnel uses them as headlines on its
   wall cards. */
export const FOCUS = [
  "Machine learning in production",
  "MLOps",
  "Airflow pipelines",
  "Model monitoring",
  "CI/CD pipelines",
  "Data quality",
  "release engineering",
];

export const HERO_STACK = [
  "Python",
  "XGBoost",
  "scikit-learn",
  "MLflow",
  "SHAP",
  "PySpark",
  "Snowflake",
  "Airflow",
  "AWS",
];

/* Every figure here is lifted from the Deloitte bullets below. A stat card with
   a number that is not backed by the CV is the fastest way to lose a reader. */
export const STATS: Array<{ value: string; label: string }> = [
  { value: "2.4M+", label: "Members scored monthly" },
  { value: "0.77 AUROC", label: "Beat the 0.75 clinical standard" },
  { value: "12%", label: "Drop in avoidable readmissions" },
  { value: "68%", label: "Faster pipelines" },
  { value: "< 2 min", label: "Deploy time, down from 25–30 minutes" },
  { value: "400+", label: "Care managers using my scores" },
];

export interface JobGroup {
  title: string;
  points: string[];
}

export const JOB = {
  company: "Deloitte USI — AI & Data",
  /* The formal title, exactly. What follows the dot is what I lead. */
  role: "Analyst, AI and Data · ML and deployment lead",
  dates: "Oct 2024 — present",
  groups: [
    {
      title: "Machine learning",
      points: [
        "Led the ML workstream on a multi-tenant care-management risk platform for 6 US states, building and deploying the models and owning the data, feature pipelines and MLOps. It scores 2.4M+ members monthly so care teams can prioritize the top 5% highest-risk members, and the program saw a 12% drop in avoidable readmissions.",
        "Built XGBoost models for 30-day readmission, 90-day admission, 90-day ER visits and 12-month cost. Readmission reached 0.77 AUROC against 0.75 for the LACE clinical standard. The top 5% of cost predictions captured 27% of total spend, steering $10M+ in care-management outreach.",
        "Built Isolation Forest anomaly detection flagging 1.8% of members for payment-integrity review, and member segmentation with UMAP and HDBSCAN.",
        "Built a leakage-safe, point-in-time cohort framework, removing look-ahead bias that had inflated legacy baseline scores by 8 to 10 AUROC points.",
        "Ran champion and challenger evaluation of gradient-boosted models against deep-learning tabular models, with SHAP explainability and subgroup fairness checks.",
        "Built an agentic AI platform on Amazon Bedrock with Claude and LangGraph, exposed through FastAPI, with tool-calling agents, stateful workflows, retries, human-in-the-loop approval and retrieval-augmented generation (RAG).",
      ],
    },
    {
      title: "MLOps",
      points: [
        "Built the MLflow MLOps layer: experiment tracking, model registry with versioned aliases and one-command rollback, REST serving under 50 ms p95, and batch scoring of 2.4M members in under 15 minutes.",
        "Automated drift and fairness monitoring with alerting, moving model refreshes from quarterly to monthly, and shipped models through automated CI/CD so every release is versioned, tested and reproducible.",
        "Built the scoring and explanation data layer behind the care-manager risk dashboard: ranked worklists, member drill-down data and per-member SHAP explanations used by 400+ care managers.",
      ],
    },
    {
      title: "Data platform",
      points: [
        "Re-architected a monolithic Python and Snowflake batch system (about 90 modules, 200 SQL and DDL objects), migrating strangler-fig style: legacy and modern pipelines ran in parallel and output was reconciled row by row through dual writes before cutover.",
        "Cut pipeline runtime by 68% with Airflow DAGs using dependency-aware scheduling, retries, backfills and parallel execution.",
        "Introduced automated data-quality testing to an untested platform (schema, uniqueness, referential-integrity and value-set checks) with Pytest coverage above 80% in CI gates, plus structured logging, pipeline metrics, and freshness and volume-anomaly detection.",
        "Migrated the feature pipeline to a medallion lakehouse with a Feature Store, matching legacy features 100% and cutting processing time by 60%.",
        "Fixed out-of-memory failures on workloads scanning 2.6 billion rows by moving them to distributed Spark.",
      ],
    },
    {
      title: "Delivery and security",
      points: [
        "Built CI/CD in GitLab CI/CD and GitHub Actions with JFrog Artifactory, SonarQube, Snyk and Doppler, cutting deployment time from 25 to 30 minutes to under 2. Provisioned AWS infrastructure with Terraform and containerised workloads with Docker.",
        "As deployment lead and merge-request reviewer for the whole 5 to 8 person team, designed the Git branching strategy, reviewed every merge request, onboarded new joiners and led 20+ staging and production releases, cutting merge-conflict issues by 80 to 90%.",
        "Remediated 100+ exposed-credential findings from SAST scanning and enforced least-privilege AWS IAM, Secrets Manager, encryption and access controls to protect PHI and PII.",
      ],
    },
  ] as JobGroup[],
  stack: [
    "Python",
    "XGBoost",
    "scikit-learn",
    "MLflow",
    "SHAP",
    "PySpark",
    "Snowflake",
    "Airflow",
    "AWS",
    "Terraform",
    "Docker",
    "GitLab CI",
    "GitHub Actions",
  ],
};

export const EDUCATION = {
  degree: "B.Tech, Electronics and Telecommunication Engineering",
  school: "Indira Gandhi Institute of Technology, Sarang, Odisha",
  detail: "CGPA 8.73/10",
  years: "2020–2024",
};

export const SKILL_GROUPS: Array<{ title: string; items: string[] }> = [
  {
    title: "Machine learning",
    items: [
      "Python",
      "SQL",
      "XGBoost",
      "scikit-learn",
      "PyTorch",
      "Deep learning",
      "Supervised learning",
      "SHAP",
      "UMAP",
      "HDBSCAN",
      "Isolation Forest",
      "Anomaly detection",
      "Feature engineering",
      "OpenCV",
    ],
  },
  {
    title: "MLOps",
    items: [
      "MLflow tracking",
      "Model Registry",
      "Model aliases",
      "Model serving",
      "Batch inference",
      "Real-time inference",
      "Model versioning and rollback",
      "Drift and fairness monitoring",
      "Champion and challenger evaluation",
      "Feature Store",
      "CI/CD for ML",
      "Docker",
    ],
  },
  {
    title: "Data engineering",
    items: [
      "PySpark",
      "Apache Spark",
      "Databricks",
      "Unity Catalog",
      "Delta Lake",
      "Databricks Workflows",
      "Databricks SQL",
      "Medallion architecture",
      "Apache Airflow",
      "Snowflake",
      "AWS Glue",
      "ETL and ELT",
      "Data modelling",
      "Data validation and reconciliation",
      "Pytest and data-quality testing",
      "Strangler-fig migration",
      "Apache Kafka",
      "Apache Flink",
    ],
  },
  {
    title: "Cloud",
    items: [
      "AWS",
      "Terraform",
      "EC2",
      "VPC",
      "IAM",
      "OIDC",
      "S3",
      "Secrets Manager",
      "CloudWatch",
      "ECR",
      "DynamoDB",
      "Cost Explorer",
      "Lambda",
      "EKS",
      "ECS Fargate",
      "Glue",
      "Bedrock",
      "SageMaker",
      "Windows Server",
      "Linux administration",
    ],
  },
  {
    title: "CI/CD & release",
    items: [
      "GitLab CI",
      "GitHub Actions",
      "ArgoCD",
      "SonarQube",
      "GitHub Advanced Security",
      "Pipeline design",
      "Semantic versioning",
      "Tag-triggered deploys",
      "Merge request workflows",
      "Rollback",
    ],
  },
  {
    title: "AI and LLMs",
    items: [
      "Amazon Bedrock",
      "Claude",
      "LangGraph",
      "LangChain",
      "DSPy",
      "RAG",
      "Embeddings",
      "Vector search (pgvector)",
      "Text-to-SQL",
      "Multi-agent systems",
      "Prompt orchestration",
      "Azure OpenAI",
      "Transformers",
    ],
  },
  {
    title: "Containers",
    items: ["Docker", "Multi-stage builds", "Non-root images", "Amazon ECR", "Trivy scanning"],
  },
  {
    title: "Orchestration",
    items: [
      "Kubernetes",
      "k3s",
      "Deployments",
      "Services",
      "Ingress",
      "Probes",
      "RBAC",
      "HPA",
      "Rolling updates",
    ],
  },
  {
    title: "Infrastructure as code",
    items: ["Terraform", "Remote state", "State locking", "Reusable modules", "Plan and apply in CI"],
  },
  {
    title: "Microsoft Azure",
    items: ["AKS", "Azure DevOps", "Azure Blob Storage", "Azure ML", "Synapse", "Microsoft Fabric"],
  },
  {
    title: "Backend",
    items: ["FastAPI", "AsyncIO", "WebSockets", "REST APIs", "Microservices"],
  },
  {
    title: "Languages",
    items: ["Python", "SQL", "Bash", "TypeScript", "Java", "C++", "YAML"],
  },
  {
    title: "Practice",
    items: [
      "Observability",
      "Cost engineering",
      "Incident debugging",
      "SAST remediation",
      "Code review",
      "Runbooks",
      "Pytest and test automation",
      "On-call incident response",
      "Root-cause analysis",
    ],
  },
];

/* Certifications and recognition. These are not part of the content the admin
   panel edits, so changing them is an edit to this file.

   TODO: add the verification link for each certification as `url` once I have
   them. A card with no `url` is shown without a link. */
export interface Certification {
  issuer: string;
  name: string;
  /* The exam code, where there is one. */
  code?: string;
  url?: string;
}

export const CERTIFICATIONS: Certification[] = [
  { issuer: "Microsoft Certified", name: "DevOps Engineer Expert", code: "AZ-400" },
  { issuer: "Microsoft Certified", name: "Azure Administrator Associate", code: "AZ-104" },
  { issuer: "Google Cloud", name: "Professional Machine Learning Engineer" },
  { issuer: "Informatica", name: "IDMC Associate" },
];

export const RECOGNITION = {
  title: "Applause Award",
  by: "Deloitte",
  theme: "Collaborate for Measurable Impact",
  reason: "For significantly elevating the team's DevOps capabilities by building a robust CI/CD pipeline.",
};

export interface Project {
  tag: string;
  title: string;
  blurb: string;
  /* A one-line picture of how the thing works, shown in monospace. */
  flow: string;
  extra?: string;
  stack: string[];
  source?: string;
  live?: string;
}

export const PROJECTS: Project[] = [
  {
    tag: "01 · This site",
    title: "Circuit Breaker",
    blurb:
      "A React and FastAPI application on Kubernetes, provisioned with Terraform and shipped by a tag-triggered pipeline. It reports its own pod status, deploy history, response times and running cost, and exposes a control that deletes a container so you can watch it recover.",
    flow: "git tag → GitHub Actions (build · scan · push) → ECR → SSM → k3s on EC2",
    extra:
      "The infrastructure page reads live from the Kubernetes API and CloudWatch. Nothing on it is a screenshot.",
    stack: ["Terraform", "Kubernetes", "Docker", "GitHub Actions", "AWS", "FastAPI", "React"],
    source: `${GITHUB}/circuit-breaker`,
    live: "/infrastructure",
  },
  {
    tag: "02 · DataOps copilot",
    title: "PipelineOps AI",
    blurb:
      "A retrieval-augmented DataOps copilot. A RAG application on Amazon Bedrock over pipeline logs, runbooks and past incidents, using Titan embeddings and PostgreSQL pgvector for semantic search. It returns grounded root-cause analysis with citations, through FastAPI services and a React dashboard shipped through GitHub Actions.",
    flow: "pipeline logs + runbooks → Titan embeddings → pgvector → Bedrock (Claude) → cited root cause",
    stack: ["Python", "Amazon Bedrock", "pgvector", "FastAPI", "React", "GitHub Actions"],
    // TODO: add `source` with the repository link once I have one. Without it
    // the card has no Source button.
  },
  {
    tag: "03 · Thesis",
    title: "SolarOptimate",
    blurb:
      "Undergraduate thesis. Predicting the optimal tilt angle for solar panels from meteorological data using gradient-boosted trees, to raise collected irradiance over a fixed-angle baseline.",
    flow: "meteorological data → gradient-boosted trees → optimal tilt angle",
    stack: ["Python", "XGBoost", "scikit-learn"],
  },
];

export type JourneyIcon = "cap" | "chart" | "briefcase" | "branch" | "server" | "flag";

export interface JourneyStop {
  when: string;
  title: string;
  place: string;
  text: string;
  stat?: { value: string; label: string };
  tags?: string[];
  icon: JourneyIcon;
  /* The stop I am at now. Gets the pulse and the contact link. */
  now?: boolean;
}

/* The journey diagram, in order. Same rule as STATS: every line here is backed
   by the CV or the about text. A recruiter who checks one claim and finds it
   inflated stops believing the rest. */
export const JOURNEY: JourneyStop[] = [
  {
    when: "2020",
    title: "Started engineering",
    place: "IGIT Sarang, Odisha",
    text: "B.Tech in Electronics and Telecommunication. Mostly signals and circuits, a long way from servers.",
    stat: { value: "8.73", label: "CGPA out of 10" },
    icon: "cap",
  },
  {
    when: "Final year",
    title: "First taste of machine learning",
    place: "SolarOptimate, my thesis",
    text: "Used gradient-boosted trees to predict the best tilt angle for solar panels from weather data.",
    tags: ["Python", "XGBoost", "scikit-learn"],
    icon: "chart",
  },
  {
    when: "Oct 2024",
    title: "Joined Deloitte",
    place: "Deloitte USI · AI & Data",
    text: "Started on the data side, on a Python and Snowflake batch system for healthcare data and on Spark workloads of up to 2.6 billion rows.",
    stat: { value: "2.6B rows", label: "in the workloads I moved to Spark" },
    tags: ["Python", "Snowflake", "PySpark"],
    icon: "briefcase",
  },
  {
    when: "At Deloitte",
    title: "Modernised the data platform",
    place: "Data platform",
    text: "Rebuilt a monolithic Python and Snowflake system strangler-fig style: legacy and modern pipelines ran side by side until the output matched. Pipelines got 68% faster, with 80%+ test coverage.",
    stat: { value: "68%", label: "faster pipelines" },
    tags: ["Airflow", "Snowflake", "Pytest"],
    icon: "server",
  },
  {
    when: "At Deloitte",
    title: "Shipped ML to production",
    place: "ML workstream lead",
    text: "Led the ML workstream on a care-management risk platform for 6 US states: XGBoost models, MLflow serving, and monthly scoring that care teams use to prioritise outreach.",
    stat: { value: "2.4M+", label: "members scored monthly" },
    tags: ["XGBoost", "MLflow", "SHAP"],
    icon: "chart",
  },
  {
    when: "At Deloitte",
    title: "Took over the releases",
    place: "Deployment lead",
    text: "Got curious about why releases kept breaking. Became deployment lead and merge-request reviewer for the whole team, owning the pipeline, the branching strategy and the release process, and onboarding new joiners.",
    stat: { value: "< 2 min", label: "deploys, down from 25–30" },
    tags: ["GitLab CI", "Git", "SAST"],
    icon: "branch",
  },
  {
    when: "At Deloitte",
    title: "Built agentic AI at work",
    place: "Agentic AI platform",
    text: "Built an agentic AI platform on Amazon Bedrock with LangGraph and retrieval-augmented generation, exposed through FastAPI.",
    tags: ["Bedrock", "LangGraph", "RAG", "FastAPI"],
    icon: "chart",
  },
  {
    when: "Along the way",
    title: "Certified",
    place: "Microsoft and Google Cloud",
    text: "Earned the Microsoft Azure Administrator and DevOps Engineer Expert certifications, and the Google Cloud Professional Machine Learning Engineer certification.",
    tags: ["AZ-104", "AZ-400", "Google Cloud Professional ML Engineer"],
    icon: "cap",
  },
  {
    when: "2026",
    title: "Built this site",
    place: "Circuit Breaker",
    text: "Running Terraform and Kubernetes in production on AWS by building and operating this site myself, end to end.",
    tags: ["Terraform", "Kubernetes", "AWS", "Docker"],
    icon: "server",
  },
  {
    when: "Now",
    title: "Looking for what's next",
    place: "Hyderabad · remote or hybrid",
    text: "Open to ML engineering, MLOps, data engineering and platform roles. Open to relocating anywhere in India. I reply within a day.",
    icon: "flag",
    now: true,
  },
];
