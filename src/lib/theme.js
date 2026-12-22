// Each route group gets its own visual theme.
// space   - the virtual space homepage (and the personal pages)
// library - the digital library / textbook theme for subjects, modules and labs
// code    - the futuristic coding theme for the hackathon tools
export const THEMES = {
  space: { id: 'space', label: 'Virtual Space' },
  library: { id: 'library', label: 'Digital Library' },
  code: { id: 'code', label: 'Futuristic Coding' },
}

const LIBRARY_PATHS = ['/subjects', '/modules', '/labs']
const CODE_PATHS = ['/playground', '/projects', '/hackathons']

export function themeForPath(pathname = '/') {
  const path = pathname || '/'
  if (LIBRARY_PATHS.some((base) => path === base || path.startsWith(`${base}/`))) return 'library'
  if (CODE_PATHS.some((base) => path === base || path.startsWith(`${base}/`))) return 'code'
  return 'space'
}
