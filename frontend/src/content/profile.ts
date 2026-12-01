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
  { label: "Timezone", value: "IST · GMT+5:30" },
  { label: "Replies", value: "Within 24 hours" },
];

/* What I work on, in short phrases. The card tunnel uses them as headlines on its
   wall cards. */
export const FOCUS = [
  "Spark pipelines",
  "Agentic AI",
  "CI/CD pipelines",
  "Delta Lake",
  "Kubernetes on AWS",
  "Terraform",
  "release engineering",
];

export const HERO_STACK = [
  "Python",
  "PySpark",
  "Databricks",
  "Amazon Bedrock",
  "LangGraph",
  "Kubernetes",
  "Terraform",
  "AWS",
  "GitLab CI",
];

/* Every figure here is lifted from the Deloitte bullets below. A stat card with
   a number that is not backed by the CV is the fastest way to lose a reader. */
export const STATS: Array<{ value: string; label: string }> = [
  { value: "< 2 min", label: "Deploy time, down from 25–30 minutes" },
  { value: "20+", label: "Staging and production releases led" },
  { value: "80–90%", label: "Fewer merge-conflict issues" },
  { value: "100+", label: "Exposed-credential findings fixed" },
  { value: "2.6B rows", label: "In the workloads where I fixed out-of-memory failures" },
  { value: "80%+", label: "Test coverage, enforced as a CI gate" },
];

export const JOB = {
  company: "Deloitte USI — AI & Data",
  /* The formal title is "AI and Data Engineer I". The tunnel card shows the
     shorter "AI and Data Engineer · deployment lead" (see tunnel.ts). */
  role: "AI and Data Engineer I · deployment lead",
  dates: "Oct 2024 — present",
  points: [
    "Migrated legacy ETL to Apache Spark and PySpark on Databricks and Delta Lake using a medallion architecture, and re-architected a monolithic system into parameterized, metadata-driven PySpark components across nine healthcare file types.",
    "Fixed recurring out-of-memory failures on workloads scanning 2.6 billion rows by moving client-side loading to distributed Spark, with partitioning, caching and join tuning.",
    "Maintained Python ETL pipelines processing 100–300 GB of healthcare data per month, with transformation logic in Python and SQL.",
    "Built an agentic AI platform on Amazon Bedrock with Claude and LangGraph, exposed through FastAPI, with tool-calling agents, stateful workflows, retries, human-in-the-loop approval and retrieval-augmented generation (RAG).",
    "Built data validation and reconciliation, with Pytest unit and integration tests above 80% coverage, enforced as CI gates.",
    "Built and maintained GitLab CI pipelines automating build, test and deployment, cutting deployment time from 25–30 minutes to under two minutes.",
    "Designed and enforced the Git branching strategy and repository structure, leading 20+ staging and production releases across a 5–8 person team and reducing merge-conflict issues by 80–90%.",
    "Designed CI/CD with GitHub Actions for an internal platform product, deploying containers to AWS ECS Fargate with SonarQube quality gates and GitHub Advanced Security scanning.",
    "Identified and remediated 100+ exposed-credential findings and resolved the corresponding SAST pipeline failures.",
    "Secured PHI and PII data with least-privilege IAM, encryption, access controls and lineage.",
    "Set up observability: structured logging, metrics and anomaly alerts into Slack and Teams, plus on-call incident response and root-cause analysis.",
    "Maintained and troubleshot cloud-native applications on Microsoft Azure and Azure Kubernetes Service (2 years), and administered Windows Server and Linux servers for production workloads (2 years).",
    "Worked with AWS S3 and Secrets Manager for credential and data handling across pipeline-integrated systems.",
  ],
  stack: [
    "Python",
    "SQL",
    "PySpark",
    "Databricks",
    "Delta Lake",
    "Airflow",
    "Snowflake",
    "AWS",
    "Azure",
    "AKS",
    "Amazon Bedrock",
    "LangGraph",
    "GitLab CI",
    "GitHub Actions",
    "SAST",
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
      "Apache Kafka",
      "Apache Flink",
    ],
  },
  {
    title: "AI and ML",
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
      "MLflow",
      "Model Registry",
      "Model Serving",
      "SageMaker",
      "Azure ML",
      "PyTorch",
      "Transformers",
      "scikit-learn",
      "XGBoost",
      "SHAP",
      "OpenCV",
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
    title: "Cloud",
    items: [
      "AWS",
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
    text: "Started on the data side, looking after Python ETL pipelines for healthcare data. Moved them to PySpark on Databricks, and handled workloads of up to 2.6 billion rows.",
    stat: { value: "100–300 GB", label: "of data a month" },
    tags: ["Python", "SQL", "PySpark", "Databricks", "AWS S3"],
    icon: "briefcase",
  },
  {
    when: "At Deloitte",
    title: "Took over the releases",
    place: "Deployment lead",
    text: "Got curious about why releases kept breaking. Ended up owning the pipeline, the branching strategy and the release process for the team.",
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
    text: "Open to data engineering, AI engineering, DevOps, platform and SRE roles. I reply within a day.",
    icon: "flag",
    now: true,
  },
];
