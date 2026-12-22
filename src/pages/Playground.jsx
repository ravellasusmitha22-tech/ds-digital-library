import { useEffect, useRef, useState } from 'react'
import yaml from 'js-yaml'
import { useSearchParams } from 'react-router-dom'
import { FileCode2, Gamepad2, Play, Trash2 } from 'lucide-react'
import { Page, Tabs } from '../components/ui'
import CodeEditor from '../components/CodeEditor'
import { detectPackages, runPython } from '../lib/pyodide'

const PY_SAMPLES = {
  numpy: {
    label: 'NumPy · array statistics',
    code: `import numpy as np

temps = np.array([31, 34, 29, 36, 38, 27, 33, 35])
print("mean  :", np.mean(temps))
print("median:", np.median(temps))
print("std   :", round(float(np.std(temps)), 2))
print("hot days:", temps[temps > 33])
`,
  },
  pandas: {
    label: 'pandas · group and aggregate',
    code: `import pandas as pd

df = pd.DataFrame({
    "student": ["Anu", "Ravi", "Meera", "Kabir", "Sana"],
    "marks": [78, 64, 91, 55, 83],
    "city": ["Vijayawada", "Guntur", "Vijayawada", "Nellore", "Guntur"],
})

print(df.groupby("city")["marks"].agg(["count", "mean"]).round(1))
`,
  },
  cleaning: {
    label: 'pandas · missing values',
    code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "age": [24, np.nan, 31, 29, np.nan],
    "salary": [45000, 52000, np.nan, 61000, 48000],
})

print("missing per column")
print(df.isna().sum())

df["age"] = df["age"].fillna(df["age"].median())
df["salary"] = df["salary"].fillna(df["salary"].mean())
print()
print(df.round(0))
`,
  },
  plot: {
    label: 'matplotlib · scatter and trend',
    code: `import numpy as np
import matplotlib.pyplot as plt

np.random.seed(7)
hours = np.arange(1, 11)
marks = 34 + 5.4 * hours + np.random.normal(0, 4, 10)

slope, intercept = np.polyfit(hours, marks, 1)

fig, ax = plt.subplots(figsize=(6, 3.6))
ax.scatter(hours, marks, color="#1f4f9e", zorder=3)
ax.plot(hours, slope * hours + intercept, color="#0d1730", lw=1.4)
ax.set_xlabel("Study hours")
ax.set_ylabel("Marks")
ax.set_title("Hours vs marks")
ax.spines[["top", "right"]].set_visible(False)
plt.show()
`,
  },
  sklearn: {
    label: 'scikit-learn · iris classification',
    code: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

X, y = load_iris(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=7, stratify=y)

model = KNeighborsClassifier(5).fit(Xtr, ytr)
pred = model.predict(Xte)

print("accuracy:", round(accuracy_score(yte, pred), 3))
print(confusion_matrix(yte, pred))
`,
  },
}

const YAML_SAMPLES = {
  k8s: {
    label: 'Kubernetes · Deployment + Service',
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: dslib-api
  labels:
    app: dslib-api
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
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              cpu: 500m
              memory: 512Mi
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
      targetPort: 8000
`,
  },
  compose: {
    label: 'Docker Compose · API + Postgres',
    code: `services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/app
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

volumes:
  pgdata:
`,
  },
  actions: {
    label: 'GitHub Actions · build and push',
    code: `name: build
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt
      - run: pytest -q

  image:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t dslib/api:\${{ github.sha }} .
`,
  },
}

function PythonPanel() {
  const [code, setCode] = useState(() => sessionStorage.getItem('dslib.code') || PY_SAMPLES.numpy.code)
  const [sample, setSample] = useState('numpy')
  const [lines, setLines] = useState([])
  const [figures, setFigures] = useState([])
  const [status, setStatus] = useState('idle')
  const [busy, setBusy] = useState(false)
  const outputRef = useRef(null)

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight
  }, [lines])

  const append = (type, text) => setLines((prev) => [...prev, { type, text }])

  const run = async () => {
    if (busy) return
    setBusy(true)
    setLines([])
    setFigures([])
    setStatus('Starting Python…')
    try {
      await runPython(code, {
        onOutput: (text) => append('out', text),
        onError: (text) => append('err', text),
        onFigures: (found) => setFigures(found),
        onStatus: (text) => setStatus(text),
      })
      setStatus('Finished')
    } catch (error) {
      append('err', error?.message || String(error))
      setStatus('Failed')
    } finally {
      setBusy(false)
    }
  }

  const pickSample = (key) => {
    setSample(key)
    setCode(PY_SAMPLES[key].code)
    setLines([])
    setFigures([])
    setStatus('idle')
  }

  const packages = detectPackages(code)

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={run} disabled={busy} className="btn btn-solid btn-sm disabled:opacity-50">
            <Play className="h-4 w-4" aria-hidden="true" />
            {busy ? 'Running…' : 'Run code'}
          </button>
          <span className="label">⌘ / Ctrl + Enter</span>
          <button
            type="button"
            onClick={() => {
              setLines([])
              setFigures([])
              setStatus('idle')
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[16.5px] font-medium text-muted transition-colors hover:text-ink"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Clear output
          </button>
        </div>
        <label className="flex max-w-full flex-wrap items-center gap-2">
          <span className="label">Sample</span>
          <select
            value={sample}
            onChange={(event) => pickSample(event.target.value)}
            className="field w-auto min-w-0 max-w-full rounded-xl py-2 text-[18px]"
          >
            {Object.entries(PY_SAMPLES).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="label">main.py</span>
            <span className="label">{code.split('\n').length} lines</span>
          </div>
          <CodeEditor value={code} onChange={setCode} onRun={run} rows={20} ariaLabel="Python code" />
        </div>

        <div className="panel flex min-h-[320px] flex-col overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-line px-3 py-2">
            <span className="label">Output</span>
            <span className="flex items-center gap-2 font-mono text-[17px] uppercase tracking-[0.1em] text-muted">
              <span
                className={`h-1.5 w-1.5 ${
                  busy ? 'animate-pulse bg-accent' : status === 'Finished' ? 'bg-ink' : 'bg-line-strong'
                }`}
              />
              {status}
            </span>
          </div>
          <div ref={outputRef} className="max-h-[420px] flex-1 overflow-auto p-4">
            {lines.length === 0 && figures.length === 0 ? (
              <p className="font-mono text-[18px] leading-relaxed text-muted">
                {busy ? 'Loading the Python runtime…' : 'Run the code to see stdout, errors and plots.'}
              </p>
            ) : (
              <div className="space-y-1">
                {lines.map((line, index) => (
                  <pre
                    key={index}
                    className={`whitespace-pre-wrap font-mono text-[18px] leading-[1.65] ${
                      line.type === 'err' ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    {line.text.replace(/\n$/, '')}
                  </pre>
                ))}
              </div>
            )}
            {figures.length > 0 && (
              <div className="mt-4 space-y-3">
                {figures.map((figure, index) => (
                  <img
                    key={index}
                    src={`data:image/png;base64,${figure}`}
                    alt={`Plot ${index + 1} produced by the Python code`}
                    className="w-full border border-line bg-paper"
                  />
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2">
            <span className="label">
              {packages.length ? `loads ${packages.join(', ')}` : 'stdlib only'}
            </span>
            <span className="label">runs locally in wasm</span>
          </div>
        </div>
      </div>

      <p className="mt-4 max-w-3xl text-[18px] leading-relaxed text-muted">
        The first run downloads the Python runtime and any libraries your code imports, so it can take
        ten to thirty seconds on a slow connection. After that the session stays warm. Your code never
        leaves this browser.
      </p>
    </div>
  )
}

function YamlPanel() {
  const [text, setText] = useState(
    () => sessionStorage.getItem('dslib.yaml') || YAML_SAMPLES.k8s.code,
  )
  const [preset, setPreset] = useState(() => (sessionStorage.getItem('dslib.yaml') ? 'custom' : 'k8s'))
  const [result, setResult] = useState(null)

  const validate = (source = text) => {
    try {
      const docs = []
      yaml.loadAll(source, (doc) => docs.push(doc))
      setResult({ ok: true, docs })
    } catch (error) {
      setResult({
        ok: false,
        message: error.reason || error.message,
        line: error.mark ? error.mark.line + 1 : null,
        column: error.mark ? error.mark.column + 1 : null,
      })
    }
  }

  useEffect(() => {
    validate(text)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pickPreset = (key) => {
    setPreset(key)
    setText(YAML_SAMPLES[key].code)
    validate(YAML_SAMPLES[key].code)
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => validate()} className="btn btn-solid btn-sm">
            <FileCode2 className="h-4 w-4" aria-hidden="true" />
            Validate &amp; convert
          </button>
          <span className="label">
            {result?.ok
              ? `${result.docs.length} document${result.docs.length === 1 ? '' : 's'} parsed`
              : 'waiting for input'}
          </span>
        </div>
        <label className="flex max-w-full flex-wrap items-center gap-2">
          <span className="label">Preset</span>
          <select
            value={preset}
            onChange={(event) => pickPreset(event.target.value)}
            className="field w-auto min-w-0 max-w-full rounded-xl py-2 text-[18px]"
          >
            {preset === 'custom' && <option value="custom">From lab</option>}
            {Object.entries(YAML_SAMPLES).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="label">manifest.yaml</span>
            <span className="label">{text.split('\n').length} lines</span>
          </div>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            spellCheck={false}
            aria-label="YAML manifest"
            className="min-h-[420px] w-full resize-y rounded-2xl border border-line bg-card p-4 font-mono text-[17px] leading-[1.7] outline-none focus:border-accent"
          />
        </div>
        <div className="panel flex min-h-[320px] flex-col overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-line px-3 py-2">
            <span className="label">Parsed document</span>
            <span className={`label ${result?.ok ? '' : 'text-accent'}`}>
              {result?.ok ? 'valid' : 'invalid'}
            </span>
          </div>
          <div className="max-h-[460px] overflow-auto p-4">
            {!result ? (
              <p className="font-mono text-[18px] text-muted">Validate to see the parsed output.</p>
            ) : result.ok ? (
              <pre className="font-mono text-[18px] leading-[1.65]">
                {JSON.stringify(result.docs.length === 1 ? result.docs[0] : result.docs, null, 2)}
              </pre>
            ) : (
              <div className="border-l-2 border-accent pl-3">
                <p className="font-mono text-[18px] uppercase tracking-[0.1em] text-accent">
                  {result.line ? `Line ${result.line}, column ${result.column}` : 'Parse error'}
                </p>
                <p className="mt-2 font-mono text-[18px] leading-relaxed">{result.message}</p>
              </div>
            )}
          </div>
          <div className="border-t border-line px-3 py-2">
            <span className="label">YAML 1.2 · parsed in the browser</span>
          </div>
        </div>
      </div>

      <p className="mt-4 max-w-3xl text-[18px] leading-relaxed text-muted">
        Structural validation only — this catches indentation, tabs and duplicate-key mistakes, not a
        cluster’s schema. Paste a manifest from the Cloud Computing labs to check it quickly.
      </p>
    </div>
  )
}

export default function Playground() {
  const [params, setParams] = useSearchParams()
  const [tab, setTab] = useState(params.get('tab') === 'yaml' ? 'yaml' : 'python')

  const changeTab = (id) => {
    setTab(id)
    const next = new URLSearchParams(params)
    if (id === 'yaml') next.set('tab', 'yaml')
    else next.delete('tab')
    setParams(next, { replace: true })
  }

  return (
    <Page
      icon={Gamepad2}
      eyebrow="Tools"
      title="Playground"
      intro="Two sandboxes that run entirely in this tab: a real Python runtime compiled to WebAssembly, and a YAML validator for the cloud experiments."
      aside={
        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="chip">Pyodide 0.26</span>
          <span className="chip">NumPy</span>
          <span className="chip">pandas</span>
          <span className="chip">scikit-learn</span>
          <span className="chip">YAML 1.2</span>
        </div>
      }
    >
      <Tabs
        tabs={[
          { id: 'python', label: 'Python · Pyodide' },
          { id: 'yaml', label: 'Cloud · YAML sandbox' },
        ]}
        value={tab}
        onChange={changeTab}
      />
      {tab === 'python' ? <PythonPanel /> : <YamlPanel />}
    </Page>
  )
}
