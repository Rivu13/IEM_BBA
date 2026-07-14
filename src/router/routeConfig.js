import nav from '../data/nav.json'
import about from '../data/about.json'
import admission from '../data/admission.json'
import program from '../data/program.json'
import placement from '../data/placement.json'
import studentZone from '../data/studentZone.json'
import bulletin from '../data/bulletin.json'

import InfoPage from '../components/templates/InfoPage'
import PeopleListPage from '../components/templates/PeopleListPage'
import DocumentListPage from '../components/templates/DocumentListPage'
import GalleryPage from '../components/templates/GalleryPage'
import ClubsGridPage from '../components/templates/ClubsGridPage'
import StatsPage from '../components/templates/StatsPage'
import AccordionPage from '../components/templates/AccordionPage'
import AboutGroupPage from '../components/templates/AboutGroupPage'
import AccreditationPage from '../components/templates/AccreditationPage'
import DepartmentPage from '../components/templates/DepartmentPage'
import HodMessagePage from '../components/templates/HodMessagePage'
import AchievementsPage from '../components/templates/AchievementsPage'
import MembersTablePage from '../components/templates/MembersTablePage'
import CommitteeGroupsPage from '../components/templates/CommitteeGroupsPage'
import ConsultancyTablePage from '../components/templates/ConsultancyTablePage'

// Maps a top-level nav basePath to its content JSON module.
const dataSources = {
  '/about': about,
  '/admission': admission,
  '/program': program,
  '/placement': placement,
  '/student-zone': studentZone,
  '/bulletin': bulletin,
}

// Maps a page's declared `template` field (in the JSON) to the component that renders it.
const templateRegistry = {
  info: InfoPage,
  people: PeopleListPage,
  documents: DocumentListPage,
  gallery: GalleryPage,
  clubs: ClubsGridPage,
  stats: StatsPage,
  accordion: AccordionPage,
  leaders: AboutGroupPage,
  accreditationZoom: AccreditationPage,
  departmentInfo: DepartmentPage,
  hodMessage: HodMessagePage,
  achievementsList: AchievementsPage,
  membersTable: MembersTablePage,
  committeeGroups: CommitteeGroupsPage,
  consultancyTable: ConsultancyTablePage,
}

function kebabToCamel(segment) {
  return segment.replace(/-([a-z])/g, (_, char) => char.toUpperCase())
}

// Finds the first navigable path in a node or its descendants, for items
// (like category headers) that only exist to group children and have no
// page of their own.
function firstLeafPath(node) {
  if (node.path) return node.path.split('#')[0]
  for (const child of node.children ?? []) {
    const found = firstLeafPath(child)
    if (found) return found
  }
  return null
}

// Recursively walks a dropdown item (and any nested `children`) collecting one
// route per unique clean path (hash fragments like "#2024" point at anchors
// within an already-registered page, not separate routes).
function collectRoutes(node, jsonModule, ancestorTrail, seenPaths, routes) {
  const cleanPath = node.path ? node.path.split('#')[0] : null
  const trail = [...ancestorTrail, { label: node.label, path: cleanPath }]

  if (cleanPath && !seenPaths.has(cleanPath)) {
    seenPaths.add(cleanPath)
    const lastSegment = cleanPath.split('/').pop()
    const dataKey = kebabToCamel(lastSegment)
    const data = jsonModule?.[dataKey]
    const Component = data ? templateRegistry[data.template] : null
    if (Component && data) {
      // Current page shouldn't be a breadcrumb link.
      const ownTrail = [...trail.slice(0, -1), { label: node.label }]
      routes.push({ path: cleanPath, Component, data, trail: ownTrail })
    }
  }

  node.children?.forEach((child) => collectRoutes(child, jsonModule, trail, seenPaths, routes))
}

// Flattens nav.json dropdowns (including nested `children`) into concrete
// routes: { path, Component, data, trail }. Adding a new page later only
// needs a nav.json entry + a matching data/*.json entry — no route wiring.
export const routeConfig = nav.items
  .filter((item) => item.dropdown)
  .flatMap((item) => {
    const jsonModule = dataSources[item.basePath]
    const seenPaths = new Set()
    const routes = []
    const topTrail = [{ label: item.label, path: firstLeafPath(item.dropdown[0]) }]
    item.dropdown.forEach((sub) => collectRoutes(sub, jsonModule, topTrail, seenPaths, routes))
    return routes
  })
