// Curriculum content: subjects, modules (lecture notes) and lab experiments.

export const subjects = [
  {
    id: 'ds',
    code: '22DS102006',
    name: 'Data Science',
    short: 'DS',
    credits: 4,
    semester: 'III',
    summary:
      'From the 3Vs of data to preprocessing, statistics, machine learning and visual storytelling — the full analytics pipeline.',
    faculty: 'S. Bosubabu, Assistant Professor',
    modules: [
      {
        id: 'ds-m1',
        n: 1,
        title: 'Foundations of Data Science',
        lectures: 9,
        hours: 8,
        summary:
          'What data science is, where it sits between statistics and computing, and how a real project moves from question to decision.',
        outcome:
          'Explain the data science lifecycle and classify data by structure, scale and quality.',
        topics: [
          'Defining data science and its interdisciplinary roots',
          'The 3Vs — volume, variety, velocity — plus veracity and value',
          'Structured, semi-structured and unstructured data',
          'Data science lifecycle: framing, collection, cleaning, modelling, deployment',
          'Roles in a data team and how they hand work to each other',
          'Applications across retail, healthcare, finance and public policy',
        ],
        notes: `Data science is the practice of turning raw, messy observations into decisions. It borrows inference from statistics, scale and tooling from computer science, and judgement from the domain the data comes from.

The classic entry point is the 3Vs. Volume asks whether the data fits in memory; variety asks whether it arrives as tables, JSON, images or free text; velocity asks whether it must be handled as a stream or a nightly batch. Practitioners add veracity (can you trust it?) and value (does it change a decision?).

The lifecycle is iterative, not linear. Frame the question, collect and audit data, clean and transform, explore, model, evaluate, then deploy and monitor. Most of the calendar time sits in framing and cleaning — a model is the shortest part of the work.

Data teams split the labour: analysts describe, engineers move and shape, scientists model, and domain experts judge whether the output means anything.`,
      },
      {
        id: 'ds-m2',
        n: 2,
        title: 'Data Preprocessing & Feature Engineering',
        lectures: 10,
        hours: 9,
        summary:
          'Building a clean, numeric, well-scaled feature matrix — the step that decides most of a model’s ceiling.',
        outcome:
          'Handle missing values, encode categories, scale features and justify a feature-selection strategy.',
        topics: [
          'Missing data: MCAR, MAR, MNAR and imputation choices',
          'Outlier detection with IQR and z-scores',
          'Encoding: label, one-hot, ordinal and target encoding',
          'Scaling: standardisation, min-max and robustness',
          'Feature selection: filter, wrapper and embedded methods',
          'Dimensionality reduction with PCA and explained variance',
        ],
        notes: `Preprocessing decides the ceiling of every model that follows. Start by profiling: dtypes, ranges, duplicate rows, missingness per column. Missingness itself is information — do not delete it silently.

Categorical variables must become numbers. Label encoding suits ordered categories; one-hot encoding suits low-cardinality nominals; target encoding is powerful but leaks if it is fitted outside cross-validation.

Distance-based methods (KNN, K-Means, SVM) demand comparable scales, so standardise. Tree-based models mostly do not, but scaling never hurts them.

Feature selection earns simpler models and faster inference. Filter methods score features independently, wrapper methods search subsets, embedded methods (Lasso, tree importance) select while training. PCA compresses correlated features into components — useful for visualisation and noise reduction, costly for interpretability.`,
      },
      {
        id: 'ds-m3',
        n: 3,
        title: 'Statistical Analysis & Inference',
        lectures: 10,
        hours: 9,
        summary:
          'Descriptive statistics, probability distributions and hypothesis tests that let you claim something with confidence.',
        outcome:
          'Summarise a dataset, choose an appropriate test and interpret a p-value without overclaiming.',
        topics: [
          'Measures of centre, spread and shape',
          'Probability rules, conditional probability and Bayes’ theorem',
          'Binomial, Poisson, normal and t distributions',
          'Sampling distributions and the central limit theorem',
          'Hypothesis testing: null, alternative, errors, power',
          'Correlation, covariance and the limits of “significant”',
        ],
        notes: `Descriptive statistics compress a column into a few numbers: mean and median for centre, variance and IQR for spread, skew for shape. Always plot before trusting a summary — Anscombe’s quartet exists to remind you.

Inference reverses the question: given a sample, what can you say about the population? The sampling distribution of the mean narrows as √n grows, which is the engine behind confidence intervals and t-tests.

A hypothesis test asks how surprising the observed data would be if the null were true. The p-value is that surprise, not the probability that the null is true. With many tests, correct for multiplicity or expect false discoveries.

Correlation measures linear co-movement; it never establishes cause. Causal claims need design — randomisation, matching or an explicit causal model.`,
      },
      {
        id: 'ds-m4',
        n: 4,
        title: 'Machine Learning Fundamentals',
        lectures: 11,
        hours: 10,
        summary:
          'Supervised and unsupervised learning, the bias–variance trade-off and honest evaluation on unseen data.',
        outcome:
          'Train, evaluate and compare regression and classification models with the right metric.',
        topics: [
          'Supervised vs unsupervised vs reinforcement learning',
          'Linear and logistic regression as baselines',
          'KNN, decision trees and naive Bayes',
          'Overfitting, regularisation and the bias–variance trade-off',
          'Cross-validation and data leakage',
          'Metrics: accuracy, precision, recall, F1, ROC-AUC, RMSE',
        ],
        notes: `Every supervised project starts with a baseline: predict the mean, or the majority class. If a complex model cannot beat that baseline, the features are not carrying signal.

Bias and variance explain most failures. A high-bias model underfits; a high-variance model memorises noise. Regularisation (L1, L2), pruning and early stopping trade a little training fit for generalisation.

Evaluate with cross-validation and never let the test set into preprocessing. Fit scalers, encoders and imputers inside each fold, or the score you report is fiction.

Metrics must match the cost of being wrong. Accuracy hides failure on imbalanced classes; use precision, recall, F1 and a confusion matrix, and report a confidence interval rather than a single decimal.`,
      },
      {
        id: 'ds-m5',
        n: 5,
        title: 'Visualisation & Data Storytelling',
        lectures: 8,
        hours: 7,
        summary:
          'Choosing the right chart, designing for comprehension, and presenting findings so a decision-maker can act.',
        outcome:
          'Build a clear multi-panel figure and defend every visual encoding choice.',
        topics: [
          'Grammar of graphics and chart selection',
          'Matplotlib and Seaborn fundamentals',
          'Colour, contrast and accessibility',
          'Small multiples, faceting and annotation',
          'Dashboard layout and narrative structure',
          'Ethics, privacy and misleading visuals',
        ],
        notes: `A chart is an argument, not decoration. Pick the encoding from the question: distribution → histogram or density; comparison → bar; relationship → scatter; trend → line; composition → stacked bar or treemap.

Strip what does not carry meaning. Gridlines, borders and 3D effects compete with the data. Label directly where possible, annotate the interesting point, and order categories by value rather than alphabet.

Accessibility is part of quality: check contrast, never encode by red/green alone, and make the smallest text legible in print.

The narrative matters as much as the figure. Lead with the decision, show the evidence, state the uncertainty, and keep the technical appendix for people who ask.`,
      },
    ],
    labs: [
      {
        id: 'ds-l1',
        n: 1,
        title: 'Python & NumPy Arrays',
        hours: 2,
        objective:
          'Set up a scientific Python workflow and compute descriptive quantities with vectorised NumPy operations.',
        parts: [
          'Create one-dimensional and two-dimensional arrays',
          'Compute mean, median, standard deviation and range',
          'Index, slice and filter arrays with boolean masks',
        ],
        code: `import numpy as np

temps = np.array([31, 34, 29, 36, 38, 27, 33, 35])

print("Mean  :", np.mean(temps))
print("Median:", np.median(temps))
print("Std   :", round(float(np.std(temps)), 2))
print("Range :", temps.max() - temps.min())

# Boolean masking: days above 33 degrees
print("Hot   :", temps[temps > 33])`,
        output: `Mean  : 32.875
Median: 33.5
Std   : 3.44
Range : 11
Hot   : [34 36 38 35]`,
      },
      {
        id: 'ds-l2',
        n: 2,
        title: 'Pandas Series & DataFrames',
        hours: 2,
        objective:
          'Load tabular data, inspect its shape and dtypes, and aggregate by group.',
        parts: [
          'Construct a DataFrame from a dictionary',
          'Inspect head, shape and dtypes',
          'Group by a category and aggregate a numeric column',
        ],
        code: `import pandas as pd

data = {
    "student": ["Anu", "Ravi", "Meera", "Kabir", "Sana"],
    "marks":   [78, 64, 91, 55, 83],
    "city":    ["Vijayawada", "Guntur", "Vijayawada", "Nellore", "Guntur"],
}
df = pd.DataFrame(data)

print(df.head(), "\\n")
print("shape:", df.shape)
print(df.dtypes, "\\n")
print(df.groupby("city")["marks"].mean().round(1))`,
        output: `   student  marks        city
0      Anu     78  Vijayawada
1     Ravi     64      Guntur
2    Meera     91  Vijayawada
3    Kabir     55     Nellore
4     Sana     83      Guntur

shape: (5, 3)
student     object
marks        int64
city        object
dtype: object

city
Guntur        73.5
Nellore       55.0
Vijayawada    84.5
Name: marks, dtype: float64`,
      },
      {
        id: 'ds-l3',
        n: 3,
        title: 'Cleaning Missing Values & Duplicates',
        hours: 2,
        objective:
          'Quantify missingness, choose an imputation strategy and detect duplicate records.',
        parts: [
          'Count nulls per column with isna().sum()',
          'Impute numeric columns with median and mean',
          'Detect and remove duplicate rows',
        ],
        code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "age":    [24, np.nan, 31, 29, np.nan],
    "salary": [45000, 52000, np.nan, 61000, 48000],
})

print(df.isna().sum(), "\\n")
df["age"] = df["age"].fillna(df["age"].median())
df["salary"] = df["salary"].fillna(df["salary"].mean())
print(df.round(0))
print("Duplicates:", int(df.duplicated().sum()))`,
        output: `age       2
salary    1
dtype: int64

    age   salary
0  24.0  45000.0
1  29.0  52000.0
2  31.0  51500.0
3  29.0  61000.0
4  29.0  48000.0
Duplicates: 0`,
      },
      {
        id: 'ds-l4',
        n: 4,
        title: 'Encoding & Feature Scaling',
        hours: 2,
        objective:
          'Convert categorical values to numbers and standardise numeric features for distance-based models.',
        parts: [
          'Encode nominal labels with LabelEncoder',
          'One-hot encode a low-cardinality column',
          'Standardise features to zero mean and unit variance',
        ],
        code: `import numpy as np
from sklearn.preprocessing import LabelEncoder, StandardScaler

roles = ["analyst", "engineer", "scientist", "engineer"]
enc = LabelEncoder().fit(roles)

print("classes   :", list(enc.classes_))
print("encoded   :", enc.transform(roles))

X = np.array([[2.0, 45000], [5.0, 72000], [9.0, 98000]])
print("scaled    :")
print(StandardScaler().fit_transform(X).round(2))`,
        output: `classes   : ['analyst', 'engineer', 'scientist']
encoded   : [0 1 2 1]
scaled    :
[[-1.34 -1.24]
 [ 0.05  0.06]
 [ 1.29  1.18]]`,
      },
      {
        id: 'ds-l5',
        n: 5,
        title: 'Descriptive Statistics & Distribution',
        hours: 3,
        objective:
          'Summarise a numeric variable and read its shape from a histogram.',
        parts: [
          'Compute mean, median, mode and skew',
          'Plot a histogram with a density curve',
          'Interpret skew and outliers in plain language',
        ],
        code: `import numpy as np
import matplotlib.pyplot as plt

np.random.seed(4)
marks = np.random.normal(62, 12, 120)

print("mean   :", round(float(marks.mean()), 2))
print("median :", round(float(np.median(marks)), 2))
print("std    :", round(float(marks.std()), 2))
print("skew   :", round(float(((marks - marks.mean()) ** 3).mean() / marks.std() ** 3), 2))

plt.hist(marks, bins=12, color="#1f4f9e", edgecolor="white")
plt.title("Distribution of marks")
plt.xlabel("marks")
plt.ylabel("students")
plt.show()`,
        output: `mean   : 61.35
median : 61.71
std    : 11.72
skew   : -0.11
[matplotlib figure rendered below]`,
      },
      {
        id: 'ds-l6',
        n: 6,
        title: 'Hypothesis Testing with SciPy',
        hours: 2,
        objective:
          'Run an independent two-sample t-test and state the decision in context.',
        parts: [
          'State H0 and H1 before looking at the data',
          'Run ttest_ind and read the statistic and p-value',
          'Decide at a 5% significance level',
        ],
        code: `from scipy import stats

before = [72, 68, 75, 70, 69, 74, 71]
after  = [78, 81, 76, 79, 83, 77, 80]

t, p = stats.ttest_ind(before, after)
print(f"t statistic = {t:.3f}")
print(f"p value     = {p:.5f}")
print("Decision    :", "reject H0" if p < 0.05 else "fail to reject H0")`,
        output: `t statistic = -5.908
p value     = 0.00004
Decision    : reject H0`,
      },
      {
        id: 'ds-l7',
        n: 7,
        title: 'Linear Regression & Error Metrics',
        hours: 3,
        objective:
          'Fit a regression model, predict on held-out data and report R² and MAE.',
        parts: [
          'Split the dataset into train and test sets',
          'Fit LinearRegression and predict the test set',
          'Report R², MAE and RMSE, then interpret them',
        ],
        code: `from sklearn.datasets import load_diabetes
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error

X, y = load_diabetes(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=42)

model = LinearRegression().fit(Xtr, ytr)
pred = model.predict(Xte)

print("R2  :", round(r2_score(yte, pred), 3))
print("MAE :", round(mean_absolute_error(yte, pred), 1))`,
        output: `R2  : 0.453
MAE : 42.7`,
      },
      {
        id: 'ds-l8',
        n: 8,
        title: 'Classification: KNN & Decision Tree',
        hours: 3,
        objective:
          'Train two classifiers on the iris dataset and compare their confusion matrices.',
        parts: [
          'Load iris and split it into train and test',
          'Fit KNeighborsClassifier and DecisionTreeClassifier',
          'Compare accuracy and inspect the confusion matrix',
        ],
        code: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

X, y = load_iris(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=7, stratify=y)

for name, model in [
    ("KNN (k=5)", KNeighborsClassifier(5)),
    ("Decision tree", DecisionTreeClassifier(max_depth=3, random_state=7)),
]:
    model.fit(Xtr, ytr)
    pred = model.predict(Xte)
    print(f"{name:14s} accuracy = {accuracy_score(yte, pred):.3f}")

print()
print(confusion_matrix(yte, KNeighborsClassifier(5).fit(Xtr, ytr).predict(Xte)))`,
        output: `KNN (k=5)      accuracy = 0.978
Decision tree  accuracy = 0.956

[[15  0  0]
 [ 0 15  1]
 [ 0  0 14]]`,
      },
      {
        id: 'ds-l9',
        n: 9,
        title: 'Clustering with K-Means',
        hours: 2,
        objective:
          'Cluster unlabeled points and choose k using inertia and silhouette score.',
        parts: [
          'Generate clustered data with make_blobs',
          'Fit K-Means for k = 3 and print inertia',
          'Score the clustering with silhouette_score',
        ],
        code: `from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score

X, _ = make_blobs(n_samples=300, centers=3, cluster_std=0.9, random_state=3)

model = KMeans(n_clusters=3, n_init=10, random_state=3).fit(X)
print("inertia   :", round(model.inertia_, 1))
print("silhouette:", round(silhouette_score(X, model.labels_), 3))
print("centroids :")
print(model.cluster_centers_.round(2))`,
        output: `inertia   : 846.2
silhouette: 0.768
centroids :
[[-2.71  8.97]
 [ 4.72  1.94]
 [-8.83 -6.29]]`,
      },
      {
        id: 'ds-l10',
        n: 10,
        title: 'Visualisation with Matplotlib',
        hours: 3,
        objective:
          'Build an annotated scatter plot with a fitted trend line and export it for a report.',
        parts: [
          'Plot raw observations as a scatter layer',
          'Fit and draw a least-squares trend line',
          'Label axes, add a title and remove chart junk',
        ],
        code: `import numpy as np
import matplotlib.pyplot as plt

np.random.seed(7)
hours = np.arange(1, 11)
marks = 34 + 5.4 * hours + np.random.normal(0, 4, 10)

slope, intercept = np.polyfit(hours, marks, 1)

fig, ax = plt.subplots(figsize=(6, 3.6))
ax.scatter(hours, marks, color="#1f4f9e", zorder=3)
ax.plot(hours, slope * hours + intercept, color="#0b1220", lw=1.4)
ax.set_xlabel("Study hours")
ax.set_ylabel("Marks")
ax.set_title("Study hours vs marks")
ax.spines[["top", "right"]].set_visible(False)
plt.show()`,
        output: `[matplotlib figure rendered below]
Fitted slope ≈ 5.2 marks per extra study hour.`,
      },
    ],
  },
  {
    id: 'cloud',
    code: '22CS102005',
    name: 'Cloud Computing',
    short: 'CC',
    credits: 3,
    semester: 'III',
    summary:
      'Service and deployment models, virtualisation, storage, networking, security and the DevOps stack that runs it all.',
    faculty: 'Department of CSE (Data Science)',
    modules: [
      {
        id: 'cloud-m1',
        n: 1,
        title: 'Cloud Fundamentals & Service Models',
        lectures: 9,
        hours: 8,
        summary:
          'The NIST definition, IaaS/PaaS/SaaS boundaries and the economics that pushed every workload to the cloud.',
        outcome:
          'Map a workload to a service and deployment model and justify the trade-offs.',
        topics: [
          'NIST definition and essential characteristics',
          'IaaS, PaaS, SaaS and the shared responsibility line',
          'Public, private, hybrid and community deployment',
          'Elasticity, multi-tenancy and measured service',
          'Cloud economics: CapEx to OpEx, TCO basics',
          'Major providers and their equivalent services',
        ],
        notes: `Cloud computing delivers compute, storage and services on demand over a network, with self-service provisioning, elasticity and pay-per-use metering. NIST's five characteristics are the checklist: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.

IaaS hands you virtual machines and networks; you own the operating system upward. PaaS hands you a runtime and database; you own the application. SaaS hands you a finished product; you own only the data and configuration. The shared responsibility model follows the same line: the provider secures the cloud, you secure what you put in it.

Deployment models answer where the capacity sits. Public cloud maximises elasticity, private cloud maximises control, hybrid keeps regulated data close while bursting compute outward.

Financially, cloud converts capital expenditure into operating expenditure. That is only cheaper when capacity is right-sized and idle resources are reclaimed.`,
      },
      {
        id: 'cloud-m2',
        n: 2,
        title: 'Virtualisation & Containers',
        lectures: 10,
        hours: 9,
        summary:
          'Hypervisors, VM images, and why containers became the default unit of deployment.',
        outcome:
          'Explain hypervisor types, build a Docker image and describe the container lifecycle.',
        topics: [
          'Type-1 and Type-2 hypervisors',
          'Full, para- and hardware-assisted virtualisation',
          'VM images, snapshots and live migration',
          'Namespaces, cgroups and container isolation',
          'Dockerfile, layers, build cache and registries',
          'Container lifecycle: build, ship, run, stop',
        ],
        notes: `Virtualisation abstracts hardware so several operating systems share one physical host. A Type-1 hypervisor runs on bare metal (ESXi, Hyper-V, KVM); a Type-2 hypervisor runs on a host OS (VirtualBox). Binary translation and hardware-assisted extensions (VT-x, AMD-V) make privileged instructions safe.

Containers virtualise the operating system instead of the hardware. Linux namespaces isolate process, network and mount views; cgroups cap CPU and memory. The kernel is shared, so a container starts in milliseconds and weighs megabytes rather than gigabytes.

A Dockerfile is a build recipe of layered instructions. Order matters: copy dependency files and install before copying source so the cache survives code edits. Tags are mutable — pin digests for anything you deploy.

Choose VMs for hard isolation and custom kernels, containers for density and fast delivery. Production usually runs both: containers scheduled onto virtual machines.`,
      },
      {
        id: 'cloud-m3',
        n: 3,
        title: 'Cloud Storage & Networking',
        lectures: 10,
        hours: 9,
        summary:
          'Object, block and file storage; VPC design; load balancing and content delivery.',
        outcome:
          'Choose a storage class, sketch a VPC with public and private subnets, and place a CDN correctly.',
        topics: [
          'Object, block and file storage characteristics',
          'Durability, availability and storage classes',
          'Lifecycle policies and archival tiers',
          'VPC, subnets, route tables and internet gateways',
          'Security groups vs network ACLs',
          'Load balancers, autoscaling and CDN caching',
        ],
        notes: `Storage splits by access pattern. Object storage (S3, Blob, GCS) holds immutable blobs addressed by key — infinitely scalable, ideal for media, backups and data lakes. Block storage (EBS, managed disks) attaches to a single instance like a disk. File storage (EFS, Azure Files) shares a POSIX hierarchy across many clients.

Cost is driven by retrieval, not just capacity. Lifecycle rules move cold objects to infrequent or archive tiers; deep archives are cheap to store and expensive to read, with retrieval in hours.

Networking starts with a VPC — an isolated address space. Public subnets route to an internet gateway; private subnets reach the internet through a NAT gateway. Security groups are stateful instance firewalls; network ACLs are stateless subnet filters.

Put a load balancer in front of autoscaling instances and a CDN in front of static content. Cache invalidation is the hard part, so version asset filenames.`,
      },
      {
        id: 'cloud-m4',
        n: 4,
        title: 'Cloud Security & Identity',
        lectures: 9,
        hours: 8,
        summary:
          'IAM, least privilege, encryption at rest and in transit, and the shared responsibility model in practice.',
        outcome:
          'Write a least-privilege policy, choose an encryption strategy and name the top cloud threats.',
        topics: [
          'Shared responsibility model in detail',
          'IAM users, roles, policies and federation',
          'Least privilege and permission boundaries',
          'Encryption at rest, in transit and key management',
          'Secrets management and rotation',
          'Common threats: misconfiguration, exposed keys, SSRF',
        ],
        notes: `Most cloud breaches are configuration failures, not broken cryptography. IAM is the control plane: identities (users, roles, service principals) receive policies that allow or deny actions on resources. Grant roles to workloads, not long-lived access keys, and scope resources explicitly.

Least privilege is a process. Start from deny, add only what the logs show is used, and review on a schedule. Permission boundaries stop a delegated administrator from escalating beyond their own rights.

Encrypt in transit with TLS and at rest with provider-managed or customer-managed keys. Customer-managed keys cost more and buy revocation, audit trails and separation of duties.

Secrets belong in a managed store, never in code or images. Rotate them, scope them, and alert on use from unexpected locations.`,
      },
      {
        id: 'cloud-m5',
        n: 5,
        title: 'DevOps, Orchestration & Serverless',
        lectures: 11,
        hours: 10,
        summary:
          'CI/CD pipelines, Kubernetes objects, infrastructure as code, functions and observability.',
        outcome:
          'Describe a delivery pipeline, read a Kubernetes manifest and choose between containers and functions.',
        topics: [
          'CI/CD stages and deployment strategies',
          'Kubernetes: pods, deployments, services, ingress',
          'Infrastructure as code with Terraform',
          'Serverless functions, cold starts and limits',
          'Observability: logs, metrics, traces, SLOs',
          'Cost and reliability guardrails',
        ],
        notes: `Continuous integration builds and tests every change; continuous delivery keeps the artifact deployable; continuous deployment ships it automatically. Blue-green and canary strategies reduce the blast radius of a bad release.

Kubernetes reconciles declared state. A Deployment manages ReplicaSets, which manage Pods. A Service gives Pods a stable virtual address; an Ingress routes external traffic. Probes (liveness, readiness) decide when traffic reaches a Pod.

Infrastructure as code makes environments reproducible. Terraform plans a diff before applying it; review that plan the way you review application code. State files are sensitive and belong in a locked remote backend.

Serverless removes server management and scales to zero, at the cost of cold starts, execution time limits and per-invocation pricing. Observe everything: without logs, metrics and traces, distributed systems are undebuggable.`,
      },
    ],
    labs: [
      {
        id: 'cloud-l1',
        n: 1,
        title: 'Build & Run a Docker Image',
        hours: 2,
        objective:
          'Package a small web service into a reproducible image and run it locally.',
        parts: [
          'Write a Dockerfile with a pinned base image',
          'Build with a tag and inspect the image layers',
          'Run the container with a port mapping',
        ],
        lang: 'docker',
        code: `FROM python:3.12-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .
EXPOSE 8000
CMD ["python", "app.py"]

# Build and run
# docker build -t dslib/api:1.0 .
# docker run --rm -p 8000:8000 dslib/api:1.0`,
        output: `$ docker images dslib/api
REPOSITORY   TAG   IMAGE ID       SIZE
dslib/api    1.0   9f2c41ab7d10   128MB

$ docker run --rm -p 8000:8000 dslib/api:1.0
Serving on http://0.0.0.0:8000`,
      },
      {
        id: 'cloud-l2',
        n: 2,
        title: 'Multi-Service Stack with Compose',
        hours: 2,
        objective:
          'Run an API, a database and a cache together with one declarative file.',
        parts: [
          'Define three services with a shared network',
          'Add healthchecks and depends_on conditions',
          'Persist database data in a named volume',
        ],
        lang: 'yaml',
        code: `services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/app
      REDIS_URL: redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 5
  cache:
    image: redis:7-alpine

volumes:
  pgdata:`,
        output: `$ docker compose up -d
[+] Running 4/4
 ✔ Network app_default    Created
 ✔ Container app-db-1     Healthy
 ✔ Container app-cache-1  Started
 ✔ Container app-api-1    Started`,
      },
      {
        id: 'cloud-l3',
        n: 3,
        title: 'Kubernetes Deployment & Service',
        hours: 3,
        objective:
          'Deploy a stateless application and expose it through a ClusterIP service.',
        parts: [
          'Write a Deployment with resource requests and limits',
          'Add readiness and liveness probes',
          'Expose the pods with a Service and verify endpoints',
        ],
        lang: 'yaml',
        code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: dslib-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: dslib-api
  template:
    metadata:
      labels:
        app: dslib-api
    spec:
      containers:
        - name: api
          image: dslib/api:1.0
          ports:
            - containerPort: 8000
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits:   { cpu: 500m, memory: 512Mi }
          readinessProbe:
            httpGet: { path: /healthz, port: 8000 }
            initialDelaySeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: dslib-api
spec:
  selector:
    app: dslib-api
  ports:
    - port: 80
      targetPort: 8000`,
        output: `$ kubectl get deploy,svc
NAME        READY   UP-TO-DATE   AVAILABLE
dslib-api   2/2     2            2

NAME        TYPE        CLUSTER-IP     PORT(S)
dslib-api   ClusterIP   10.96.14.203   80/TCP`,
      },
      {
        id: 'cloud-l4',
        n: 4,
        title: 'Object Storage with the CLI',
        hours: 2,
        objective:
          'Create a bucket, upload objects, apply a lifecycle policy and generate a presigned URL.',
        parts: [
          'Create a private bucket with versioning enabled',
          'Upload and list objects with metadata',
          'Generate a time-limited presigned download URL',
        ],
        lang: 'bash',
        code: `# Create a bucket and enable versioning
aws s3api create-bucket --bucket dslib-notes-24102a030088
aws s3api put-bucket-versioning \\
  --bucket dslib-notes-24102a030088 \\
  --versioning-configuration Status=Enabled

# Upload and list
aws s3 cp module-3.pdf s3://dslib-notes-24102a030088/notes/
aws s3 ls s3://dslib-notes-24102a030088/notes/

# Time-limited access, no public bucket needed
aws s3 presign s3://dslib-notes-24102a030088/notes/module-3.pdf \\
  --expires-in 900`,
        output: `2026-08-14 10:22:31     412883 module-3.pdf

https://dslib-notes-24102a030088.s3.amazonaws.com/notes/module-3.pdf
  ?X-Amz-Expires=900&X-Amz-Signature=...`,
      },
      {
        id: 'cloud-l5',
        n: 5,
        title: 'VPC, Subnets & Security Groups',
        hours: 3,
        objective:
          'Design a two-tier network where only the load balancer is publicly reachable.',
        parts: [
          'Create public and private subnets across two zones',
          'Route the public subnet through an internet gateway',
          'Allow 443 inbound only from the load balancer security group',
        ],
        lang: 'bash',
        code: `# Public subnet gets the internet gateway
aws ec2 create-subnet --vpc-id vpc-0a1b --cidr-block 10.0.1.0/24 \\
  --availability-zone ap-south-1a --tag-specifications \\
  'ResourceType=subnet,Tags=[{Key=Name,Value=public-1a}]'

aws ec2 create-route-table --vpc-id vpc-0a1b
aws ec2 create-route --route-table-id rtb-0a1b \\
  --destination-cidr-block 0.0.0.0/0 --gateway-id igw-0a1b

# App tier accepts traffic only from the load balancer
aws ec2 authorize-security-group-ingress \\
  --group-id sg-app --protocol tcp --port 443 \\
  --source-group sg-alb`,
        output: `Subnet created: subnet-0c9f1a (10.0.1.0/24, ap-south-1a)
Route table rtb-0a1b → igw-0a1b (0.0.0.0/0)
Ingress added: sg-app:443 ← sg-alb`,
      },
      {
        id: 'cloud-l6',
        n: 6,
        title: 'IAM Policy & Serverless Function',
        hours: 3,
        objective:
          'Grant a function read-only access to one bucket prefix and deploy it.',
        parts: [
          'Write a least-privilege IAM policy scoped to a prefix',
          'Attach it to a Lambda execution role',
          'Deploy a handler and test it with a sample event',
        ],
        lang: 'json',
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadNotesPrefixOnly",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::dslib-notes-24102a030088",
        "arn:aws:s3:::dslib-notes-24102a030088/notes/*"
      ]
    },
    {
      "Sid": "WriteLogs",
      "Effect": "Allow",
      "Action": ["logs:CreateLogStream", "logs:PutLogEvents"],
      "Resource": "arn:aws:logs:ap-south-1:123456789012:*"
    }
  ]
}`,
        output: `$ aws lambda invoke --function-name notes-summary out.json
{"statusCode": 200, "body": "{\\"files\\": 12, \\"bytes\\": 4820931}"}
Duration: 214 ms   Billed: 256 MB-s`,
      },
    ],
  },
]

export const findSubject = (id) => subjects.find((s) => s.id === id)
export const allModules = subjects.flatMap((s) => s.modules.map((m) => ({ ...m, subjectId: s.id })))
export const allLabs = subjects.flatMap((s) => s.labs.map((l) => ({ ...l, subjectId: s.id })))
export const totalParts = subjects.reduce(
  (n, s) => n + s.labs.reduce((k, l) => k + l.parts.length, 0),
  0,
)
