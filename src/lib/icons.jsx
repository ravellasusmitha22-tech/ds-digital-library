import {
  Activity,
  Boxes,
  Brain,
  ChartColumn,
  ChartPie,
  ChartScatter,
  Cloud,
  Code,
  Container,
  Database,
  Eraser,
  Filter,
  FlaskConical,
  HardDrive,
  Layers,
  LineChart,
  MessagesSquare,
  Network,
  ShieldCheck,
  Sigma,
  SlidersHorizontal,
  Split,
  Sprout,
  Table,
  TrendingUp,
  Workflow,
  Zap,
} from 'lucide-react'

// One icon per module, chosen from what the module teaches.
const MODULE_ICONS = {
  'ds-m1': Database, // Foundations of Data Science
  'ds-m2': Filter, // Data Preprocessing & Feature Engineering
  'ds-m3': ChartColumn, // Statistical Analysis & Inference
  'ds-m4': Brain, // Machine Learning Fundamentals
  'ds-m5': ChartPie, // Visualisation & Data Storytelling
  'cloud-m1': Cloud, // Cloud Fundamentals & Service Models
  'cloud-m2': Container, // Virtualisation & Containers
  'cloud-m3': Network, // Cloud Storage & Networking
  'cloud-m4': ShieldCheck, // Cloud Security & Identity
  'cloud-m5': Workflow, // DevOps, Orchestration & Serverless
}

// One icon per lab experiment, chosen from what the experiment does.
const LAB_ICONS = {
  'ds-l1': Code, // Python & NumPy Arrays
  'ds-l2': Table, // Pandas Series & DataFrames
  'ds-l3': Eraser, // Cleaning Missing Values & Duplicates
  'ds-l4': SlidersHorizontal, // Encoding & Feature Scaling
  'ds-l5': Sigma, // Descriptive Statistics & Distribution
  'ds-l6': FlaskConical, // Hypothesis Testing with SciPy
  'ds-l7': TrendingUp, // Linear Regression & Error Metrics
  'ds-l8': Split, // Classification: KNN & Decision Tree
  'ds-l9': ChartScatter, // Clustering with K-Means
  'ds-l10': LineChart, // Visualisation with Matplotlib
  'cloud-l1': Container, // Build & Run a Docker Image
  'cloud-l2': Boxes, // Multi-Service Stack with Compose
  'cloud-l3': Layers, // Kubernetes Deployment & Service
  'cloud-l4': HardDrive, // Object Storage with the CLI
  'cloud-l5': Network, // VPC, Subnets & Security Groups
  'cloud-l6': Zap, // IAM Policy & Serverless Function
}

// One icon per project, chosen from its domain.
const PROJECT_ICONS = {
  p1: Brain, // Customer Churn Prediction Service
  p2: ChartColumn, // Retail Sales Intelligence Dashboard
  p3: MessagesSquare, // Resume ↔ Job Description Matcher
  p4: Cloud, // Serverless Image Pipeline
  p5: Container, // Kubernetes Observability Stack
  p6: Sprout, // Crop Yield Recommender
  p7: Boxes, // Multi-tenant SaaS on EKS
  p8: Activity, // Streaming Clickstream Analytics
}

export function ModuleIcon({ id, className = 'h-[18px] w-[18px]' }) {
  const Icon = MODULE_ICONS[id] || Brain
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />
}

export function LabIcon({ id, className = 'h-[18px] w-[18px]' }) {
  const Icon = LAB_ICONS[id] || FlaskConical
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />
}

export function ProjectIcon({ id, className = 'h-[18px] w-[18px]' }) {
  const Icon = PROJECT_ICONS[id] || Code
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />
}
