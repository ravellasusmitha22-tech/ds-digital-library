// Each route group gets its own visual theme.
// space   - the virtual space homepage (and the personal pages)
// library - the digital library / textbook theme for subjects, modules and labs
// code    - the futuristic coding theme for the hackathon tools
// skills  - the green skill tracker theme for the skills page
// id      - the maroon and gold student identity theme for the ID card
export const THEMES = {
  space: { id: 'space', label: 'Virtual Space' },
  library: { id: 'library', label: 'Digital Library' },
  code: { id: 'code', label: 'Futuristic Coding' },
  skills: { id: 'skills', label: 'Skill Tracker' },
  id: { id: 'id', label: 'Student Identity' },
}

const LIBRARY_PATHS = ['/subjects', '/modules', '/labs']
const CODE_PATHS = ['/playground', '/projects', '/hackathons']
const SKILLS_PATHS = ['/skills']
const ID_PATHS = ['/id']

export function themeForPath(pathname = '/') {
  const path = pathname || '/'
  if (LIBRARY_PATHS.some((base) => path === base || path.startsWith(`${base}/`))) return 'library'
  if (CODE_PATHS.some((base) => path === base || path.startsWith(`${base}/`))) return 'code'
  if (SKILLS_PATHS.some((base) => path === base || path.startsWith(`${base}/`))) return 'skills'
  if (ID_PATHS.some((base) => path === base || path.startsWith(`${base}/`))) return 'id'
  return 'space'
}
