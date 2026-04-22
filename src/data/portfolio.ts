export type LogoAsset = {
  label: string;
  src?: string;
};

export type Project = {
  title: string;
  mark: string;
  markLogo?: LogoAsset;
  source: string;
  tags: string[];
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  caseStudyLabel?: string;
};

export type Experience = {
  company: string;
  mark: string;
  markLogo?: LogoAsset;
  domain: string;
  role: string;
  period: string;
  overview: string;
  methods: string[];
  impact: string[];
  tools: string[];
};

export type SkillGroup = {
  label: string;
  skills: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  issuerMark: string;
  markLogo?: LogoAsset;
  date: string;
  credentialUrl: string;
  previewUrl: string;
};

export type HeroMetric = {
  value: number;
  label: string;
  prefix?: string;
  suffix: string;
};

export const profile = {
  name: "Pierre Mora",
  location: "New York, NY",
  email: "pierremoraerazo@outlook.com",
  github: "https://github.com/pierremoranyc",
  linkedin: "https://www.linkedin.com/in/pierremoraerazo",
  resume: "/Pierre_Mora_Resume.pdf",
  portrait: "/pierre-mora-portrait.webp",
};

export const projects: Project[] = [
  {
    title: "CryptoGuard AI: AML Risk Detection",
    mark: "CG",
    markLogo: { label: "Coinbase", src: "/logos/coinbase-mono.png" },
    source: "Risk ML",
    tags: ["Machine Learning", "Blockchain Analytics", "Risk Detection"],
    description:
      "Built a machine learning system to detect illicit Bitcoin transactions with a temporal train/test split that better reflects concept drift in financial networks.",
    highlights: [
      "200K+ Bitcoin transaction records",
      "Voting Ensemble with Random Forest + XGBoost",
      "Recall-focused evaluation for high-risk detection",
      "Temporal validation strategy for drift awareness",
    ],
    tech: ["Python", "scikit-learn", "XGBoost", "Pandas", "Elliptic dataset"],
    githubUrl: "https://github.com/pierremoranyc/Crypto-Forensics-AML",
    caseStudyLabel: "Discuss Project",
  },
  {
    title: "NASA Turbofan Predictive Maintenance",
    mark: "NASA",
    markLogo: { label: "NASA", src: "/logos/nasa-mono.png" },
    source: "C-MAPSS",
    tags: ["Machine Learning", "Predictive Maintenance", "Engineering Analytics"],
    description:
      "Modeled failure-risk classification using NASA C-MAPSS turbofan sensor data, treating predictive maintenance as both a modeling and operating decision problem.",
    highlights: [
      "Temporal lags, deltas, and rolling sensor statistics",
      "Precision, recall, PR-AUC, and ROC-AUC evaluation",
      "Class-imbalance-aware model comparison",
      "Cost-sensitive thresholding for missed-failure tradeoffs",
    ],
    tech: ["Python", "Pandas", "NumPy", "scikit-learn", "Matplotlib"],
    githubUrl:
      "https://github.com/pierremoranyc/nasa-predictive-maintenance-classification",
    caseStudyLabel: "Discuss Project",
  },
  {
    title: "Instacart Market & Customer Analytics",
    mark: "IC",
    markLogo: { label: "Instacart", src: "/logos/instacart-mono.png" },
    source: "Retail Analytics",
    tags: ["Data Analytics", "Customer Segmentation", "Market Insights"],
    description:
      "Analyzed purchasing behavior and order patterns to support segmentation, campaign timing, and retail product strategy decisions.",
    highlights: [
      "Customer behavior and basket-pattern analysis",
      "Segmentation-ready exploratory workflows",
      "Data cleaning, feature creation, and visual storytelling",
      "Business-facing recommendations for retail strategy",
    ],
    tech: ["Python", "Pandas", "Seaborn", "Matplotlib", "Jupyter"],
    githubUrl: "https://github.com/pierremoranyc/Instacart_python",
    caseStudyLabel: "Discuss Project",
  },
];

export const experiences: Experience[] = [
  {
    company: "LATAM Airlines",
    mark: "LATAM",
    markLogo: { label: "LATAM", src: "/logos/latam-mono.svg" },
    domain: "Airline Revenue Analytics",
    role: "Data Operations Analyst",
    period: "Data Analytics / Operations",
    overview:
      "Built Python and SQL workflows across booking, route, and customer datasets, using PostgreSQL and SQLAlchemy to make high-volume operational analysis repeatable.",
    methods: [
      "Classification workflows in scikit-learn using Logistic Regression and Random Forest baselines",
      "Anomaly detection and behavioral analysis across demand, pricing, and booking patterns",
      "Feature preparation and validation over 5M+ operational rows",
      "Tableau and Excel reporting for pricing, demand, and consumer-behavior stakeholders",
    ],
    impact: [
      "Analyzed 5M+ rows across booking, route, and customer data",
      "Identified more than $2M in revenue leakage opportunities",
      "Improved visibility into anomalous revenue and route-performance patterns",
      "Supported pricing and demand review with reusable analytical reporting",
    ],
    tools: [
      "Python",
      "SQL",
      "PostgreSQL",
      "SQLAlchemy",
      "scikit-learn",
      "Logistic Regression",
      "Random Forest",
      "Tableau",
      "Excel",
    ],
  },
  {
    company: "Seearth Consulting Group",
    mark: "SE",
    markLogo: { label: "Seearth", src: "/logos/seearth-mono.png" },
    domain: "Snowflake Data Engineering",
    role: "Junior Data Engineer",
    period: "Data Engineering / Analytics Support",
    overview:
      "Developed Python pipelines and Snowflake-centered workflows for transformation, validation, and reporting support across large analytical datasets.",
    methods: [
      "Validation and transformation testing across 2.5M+ records",
      "SQL optimization for faster analytical retrieval and reporting paths",
      "Analytical data structures designed for repeatable downstream reporting",
      "Pipeline checks focused on data reliability before business-facing analysis",
    ],
    impact: [
      "Processed 2.5M+ records through transformation and validation workflows",
      "Improved retrieval efficiency by more than 35%",
      "Strengthened data reliability for downstream reporting and analysis",
      "Supported project work tied to roughly $800K in value",
    ],
    tools: ["Python", "SQL", "Snowflake", "Data validation", "ETL testing", "Reporting"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["Python", "SQL", "R", "C++"],
  },
  {
    label: "Machine Learning",
    skills: ["Pandas", "NumPy", "scikit-learn", "Logistic Regression", "Random Forest"],
  },
  {
    label: "AI / Deep Learning",
    skills: ["PyTorch", "TensorFlow", "Keras", "Model Evaluation", "Thresholding"],
  },
  {
    label: "Data Engineering",
    skills: ["SQLAlchemy", "Apache Airflow", "Snowflake", "PostgreSQL", "Docker"],
  },
  {
    label: "Cloud / Platforms",
    skills: ["AWS EC2", "SageMaker", "Amazon Glue", "GitHub", "Jupyter"],
  },
  {
    label: "Visualization / BI",
    skills: ["Tableau", "Excel", "Plotly", "Matplotlib", "Seaborn"],
  },
  {
    label: "Applied Domains",
    skills: ["Risk Detection", "Fraud Analytics", "Predictive Maintenance", "Customer Segmentation"],
  },
];

export const certifications: Certification[] = [
  {
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI / Stanford Online (Coursera)",
    issuerMark: "DLAI",
    markLogo: { label: "DeepLearning.AI", src: "/logos/deeplearning-mono.png" },
    date: "Sep 25, 2025",
    credentialUrl: "/certificates/MachineLearningAI.pdf",
    previewUrl: "/certificates/MachineLearningAI.png",
  },
  {
    title: "Source Systems, Data Ingestion, and Pipelines",
    issuer: "DeepLearning.AI + AWS (Coursera)",
    issuerMark: "AWS",
    markLogo: { label: "AWS", src: "/logos/aws-mono.png" },
    date: "Dec 15, 2025",
    credentialUrl: "/certificates/DataEngineeringAWS.pdf",
    previewUrl: "/certificates/DataEngineeringAWS.png",
  },
  {
    title: "Engineering Probability and Statistics Part 1",
    issuer: "Northeastern University (Coursera)",
    issuerMark: "NEU",
    markLogo: { label: "Northeastern University", src: "/logos/northeastern-mono.png" },
    date: "Feb 11, 2026",
    credentialUrl: "/certificates/engineeringStatisticsNortheastern.pdf",
    previewUrl: "/certificates/engineeringStatisticsNortheastern.png",
  },
];

export const heroMetrics: HeroMetric[] = [
  {
    value: 200,
    label: "Bitcoin tx",
    suffix: "K+",
  },
  {
    value: 5,
    label: "Rows analyzed",
    suffix: "M+",
  },
  {
    value: 2,
    label: "Revenue leakage",
    prefix: "$",
    suffix: "M+",
  },
];
