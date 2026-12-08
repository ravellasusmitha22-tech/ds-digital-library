// Runs Python fully in the browser through Pyodide (WebAssembly).
// Loaded lazily on the first run so the rest of the site stays instant.

const CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'

let pyodidePromise = null

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`)
    if (existing) {
      if (window.loadPyodide) resolve()
      else {
        existing.addEventListener('load', () => resolve())
        existing.addEventListener('error', () => reject(new Error('Pyodide failed to load.')))
      }
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.onload = () => resolve()
    script.onerror = () =>
      reject(new Error('Pyodide could not be downloaded. Check your connection and try again.'))
    document.head.appendChild(script)
  })
}

export function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      if (!window.loadPyodide) await loadScript(`${CDN}pyodide.js`)
      const py = await window.loadPyodide({ indexURL: CDN })
      await py.runPythonAsync("import os\nos.environ['MPLBACKEND'] = 'Agg'")
      return py
    })().catch((error) => {
      pyodidePromise = null
      throw error
    })
  }
  return pyodidePromise
}

const PACKAGE_HINTS = [
  ['numpy', /\bnumpy\b|\bnp\./],
  ['pandas', /\bpandas\b|\bpd\./],
  ['matplotlib', /matplotlib|\bplt\./],
  ['scikit-learn', /sklearn/],
  ['scipy', /\bscipy\b|from scipy/],
]

const FIGURE_SCRIPT = `
import json, io, base64
_figs = []
try:
    import matplotlib.pyplot as plt
    for num in plt.get_fignums():
        fig = plt.figure(num)
        buf = io.BytesIO()
        fig.savefig(buf, format="png", dpi=110, bbox_inches="tight", facecolor="white")
        _figs.append(base64.b64encode(buf.getvalue()).decode("ascii"))
    plt.close("all")
except Exception:
    pass
_figs_json = json.dumps(_figs)
`

export function detectPackages(code) {
  return [...new Set(PACKAGE_HINTS.filter(([, pattern]) => pattern.test(code)).map(([name]) => name))]
}

export async function runPython(code, { onOutput, onError, onFigures, onStatus }) {
  const py = await getPyodide()

  const packages = detectPackages(code)
  if (packages.length) {
    onStatus?.(`Loading ${packages.join(', ')} — first run only…`)
    await py.loadPackage(packages)
  }

  onStatus?.('Running…')
  py.setStdout({ batched: (text) => onOutput?.(text) })
  py.setStderr({ batched: (text) => onError?.(text) })

  try {
    await py.runPythonAsync(code)
    const payload = await py.runPythonAsync(FIGURE_SCRIPT)
    onFigures?.(JSON.parse(payload || '[]'))
    return { ok: true }
  } catch (error) {
    onError?.(error?.message || String(error))
    return { ok: false }
  } finally {
    py.setStdout({ batched: () => {} })
    py.setStderr({ batched: () => {} })
  }
}
