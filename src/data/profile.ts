// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Ruchitha Reddy",
  firstName: "Ruchitha",
  title: "Data Engineer",
  roles: [
    "Azure Data Engineer",
    "Metadata-Driven ETL Builder",
    "Databricks & PySpark Engineer",
    "AWS Data Engineer",
  ],
  tagline:
    "I build metadata-driven pipelines and lakehouse platforms on Azure and AWS that move healthcare-scale data reliably, every day.",
  summary:
    "Data Engineer with 4+ years of experience designing, building, and running ETL/ELT pipelines on Microsoft Azure and AWS, most recently on healthcare claims and policy data at Cigna. My primary stack is Azure Data Factory, Azure Databricks (PySpark, Delta Lake), Azure Synapse Analytics, and ADLS Gen2, with AWS Glue, EMR, Redshift, and S3 alongside it. I like turning one-off pipelines into config-driven frameworks, so a new source becomes a row in a control table instead of a new pipeline.",
  email: "ruchithareddy907@gmail.com",
  phone: "+1 302-613-1569",
  linkedin: "https://www.linkedin.com/in/ruchitha-g-94b361429/",
  github: "https://github.com/ruchithareddyg27",
};

export const stats = [
  { value: 4, suffix: "+", label: "Years in data engineering" },
  { value: 400, suffix: "GB+", label: "Processed every day" },
  { value: 40, suffix: "%", label: "Faster source onboarding" },
  { value: 35, suffix: "%", label: "Faster Spark batch jobs" },
];

export type StackGroup = {
  id: string;
  label: string;
  primary?: boolean;
  blurb: string;
  services: string[];
  usedFor: string[];
};

export const stack: StackGroup[] = [
  {
    id: "azure",
    label: "Microsoft Azure",
    primary: true,
    blurb: "My primary cloud. Ingestion, lakehouse, warehousing, and CI/CD all run here.",
    services: [
      "Azure Data Factory", "Azure Databricks", "ADLS Gen2", "Azure Synapse Analytics",
      "Azure SQL Database", "Azure Functions", "Event Hubs", "HDInsight",
      "Key Vault", "Azure Monitor", "Log Analytics", "Azure DevOps",
    ],
    usedFor: [
      "Metadata-driven ADF framework with control tables, Lookup + ForEach, and parameterized linked services",
      "PySpark on Databricks writing bronze/silver/gold Delta tables to ADLS Gen2",
      "Synapse distribution and indexing tuning for faster Power BI reports",
      "CI/CD for ADF and Databricks through Azure DevOps and Git",
    ],
  },
  {
    id: "aws",
    label: "Amazon Web Services",
    blurb: "Second cloud. Glue and EMR pipelines feeding S3 and Redshift analytics.",
    services: [
      "Amazon S3", "AWS Glue", "Glue Data Catalog", "Amazon EMR", "Amazon Redshift",
      "AWS Lambda", "Amazon Athena", "Step Functions", "CloudWatch",
    ],
    usedFor: [
      "Reusable, parameterized Glue job templates for new sources",
      "PySpark on EMR tuned for 400GB+ of daily data",
      "REST API ingestion with Lambda and Glue workflows",
      "Redshift sort key, distribution key, and WLM tuning",
    ],
  },
  {
    id: "lakehouse",
    label: "Lakehouse & Spark",
    blurb: "Where the heavy lifting happens: distributed processing on open table formats.",
    services: [
      "Apache Spark", "PySpark", "Spark SQL", "Delta Lake", "Medallion Architecture",
      "Hadoop", "HDFS", "Hive", "Kafka",
    ],
    usedFor: [
      "Partitioning, Z-ordering, and join tuning for about 30% faster Spark SQL",
      "Hive partitioning and bucketing on large historical tables",
      "Moving on-prem Hadoop workloads to Databricks and EMR",
    ],
  },
  {
    id: "platform",
    label: "Data & Orchestration",
    blurb: "Modeling, warehousing, and keeping thousands of scheduled runs healthy.",
    services: [
      "Apache Airflow", "ADF Triggers", "Snowflake", "SQL Server", "Oracle", "MySQL",
      "DB2", "Dimensional Modeling", "Star / Snowflake Schema",
    ],
    usedFor: [
      "Airflow DAGs with dependencies, retries, and monitoring",
      "Watermark-based incremental loads from Oracle and SQL Server",
      "Star-schema models that feed reporting and analytics",
    ],
  },
  {
    id: "quality",
    label: "Quality, DevOps & BI",
    blurb: "Data people can trust, shipped the same way every time.",
    services: [
      "Python", "Advanced SQL", "T-SQL", "Data Validation", "Reconciliation",
      "Schema Enforcement", "Git", "GitHub Actions", "Docker", "Kubernetes",
      "Terraform", "Power BI", "Tableau",
    ],
    usedFor: [
      "Python + SQL audit and reconciliation frameworks between source and target",
      "Schema enforcement and data-quality checks before data reaches reports",
      "Standardized Dev, QA, and Prod deployments",
    ],
  },
];

export type Job = {
  company: string;
  role: string;
  location: string;
  dates: string;
  current?: boolean;
  focus: string[];
  points: string[];
};

export const experience: Job[] = [
  {
    company: "Cigna Healthcare",
    role: "Data Engineer",
    location: "USA",
    dates: "Oct 2024 – Present",
    current: true,
    focus: ["Azure Data Factory", "Databricks", "Delta Lake", "Synapse", "AWS Glue", "EMR", "Redshift"],
    points: [
      "Build PySpark pipelines on Azure Databricks that process healthcare policy and claims data and write curated Delta Lake tables to ADLS Gen2 in a bronze/silver/gold layout.",
      "Designed a metadata-driven ingestion framework in Azure Data Factory with control tables, Lookup and ForEach activities, and parameterized linked services, cutting new source onboarding effort by 40%.",
      "Set up watermark-based incremental ADF loads from Oracle and SQL Server into ADLS Gen2, reducing daily ETL time by 30%.",
      "Tuned Azure Synapse and Amazon Redshift workloads, improving dashboard and report performance by up to 40%.",
      "Reworked Spark configurations and partitioning for PySpark jobs on AWS EMR, improving batch performance by 35% on 400GB+ of daily data.",
      "Maintain AWS Glue jobs and reusable Glue templates, and pull REST API data into the lake with Lambda for near real-time reporting.",
      "Wrote Python and SQL audit, reconciliation, and schema enforcement checks that catch mismatches before they reach reports.",
      "Set up CI/CD for ADF and Databricks with Azure DevOps, and monitor production in Azure Monitor, Log Analytics, and CloudWatch within SLA.",
    ],
  },
  {
    company: "Green Touch Technologies",
    role: "Data Engineer",
    location: "India",
    dates: "Feb 2021 – Aug 2023",
    focus: ["Azure Data Factory", "Databricks", "HDInsight", "Hive", "Airflow", "Hadoop"],
    points: [
      "Developed ETL pipelines in Python, SQL, PySpark, and Azure Databricks for high-volume transactional data.",
      "Built batch pipelines in Azure Data Factory combining multiple sources with PySpark, Hive, and SQL, reducing ingestion issues by 30%.",
      "Replaced hard-coded source-to-target mappings with metadata-driven ADF workflows built on configuration tables.",
      "Partitioned and bucketed Hive tables on Azure HDInsight, cutting query time on large historical data by about 30%.",
      "Wrote SQL and Hive reconciliation processes that improved detection of data issues by 40% during monthly loads.",
      "Maintained Airflow DAGs with retries and monitoring, raising pipeline success rates by 35%.",
      "Helped migrate on-prem Hadoop workloads to Azure Databricks / ADLS Gen2 and AWS EMR / S3.",
    ],
  },
];

export type CaseStudy = {
  title: string;
  where: string;
  problem: string;
  built: string;
  result: string;
  metric: string;
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Metadata-driven ingestion framework",
    where: "Cigna Healthcare",
    problem: "Every new source meant a new hand-built pipeline, with mappings hard-coded in each one.",
    built: "One ADF framework driven by control tables: Lookup reads the config, ForEach fans out, and parameterized datasets handle any source.",
    result: "New sources are onboarded by adding a config row.",
    metric: "40% less onboarding effort",
    tags: ["Azure Data Factory", "Control Tables", "Parameterization"],
  },
  {
    title: "Healthcare claims lakehouse",
    where: "Cigna Healthcare",
    problem: "Policy and claims data needed cleaning, validation, and history before analysts could use it.",
    built: "PySpark on Azure Databricks landing bronze, cleaning to silver, and publishing gold Delta tables on ADLS Gen2.",
    result: "Curated, analytics-ready tables feeding Synapse and Power BI.",
    metric: "400GB+ processed daily",
    tags: ["Databricks", "Delta Lake", "ADLS Gen2", "Medallion"],
  },
  {
    title: "Audit & reconciliation framework",
    where: "Cigna + Green Touch",
    problem: "Row-count and value mismatches between source and target were found by report users, not engineers.",
    built: "Reusable Python and SQL checks comparing source and target records, with schema enforcement and audit logging.",
    result: "Mismatches are flagged before data reaches reports.",
    metric: "40% better issue detection",
    tags: ["Python", "SQL", "Data Quality"],
  },
  {
    title: "Warehouse performance tuning",
    where: "Cigna Healthcare",
    problem: "Dashboards on Synapse and Redshift were slow during peak reporting hours.",
    built: "Reworked distribution, indexing, sort keys, and workload management after reading execution plans.",
    result: "Faster dashboards without adding compute.",
    metric: "Up to 40% faster reports",
    tags: ["Synapse", "Redshift", "Query Tuning"],
  },
  {
    title: "Spark at scale on EMR",
    where: "Cigna Healthcare",
    problem: "Nightly PySpark batches were running close to their SLA window.",
    built: "Tuned executor sizing, shuffle partitions, and partitioning strategy for skewed claims data.",
    result: "Batches finish well inside the window.",
    metric: "35% faster batch runs",
    tags: ["AWS EMR", "PySpark", "Spark Tuning"],
  },
  {
    title: "Hadoop to cloud migration",
    where: "Green Touch Technologies",
    problem: "On-prem Hadoop and Hive workloads were costly to run and hard to scale.",
    built: "Helped move workloads to Azure Databricks / ADLS Gen2 and AWS EMR / S3, validating results after each move.",
    result: "Workloads running on managed cloud platforms.",
    metric: "Multi-cloud migration",
    tags: ["Hadoop", "HDInsight", "Databricks", "EMR"],
  },
];

export const education = {
  degree: "Master of Science in Information Systems",
  school: "Pace University, New York, NY",
  dates: "Sep 2023 – May 2025",
  gpa: "3.5",
  coursework: [
    "Data Engineering", "Big Data Analytics", "Distributed Systems", "Cloud Computing",
    "Database Management Systems", "Data Warehousing", "Data Modeling",
    "Advanced Python Programming", "Hadoop & Spark",
  ],
};
