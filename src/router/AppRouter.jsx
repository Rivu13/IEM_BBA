import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import ContactPage from '../components/templates/ContactPage'
import { routeConfig } from './routeConfig'

// Single source of truth for every route in the app.
// Generated dropdown pages come from routeConfig.js — to add a new page,
// add an entry to nav.json + the matching data/*.json file, no route wiring needed here.
export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/contact" element={<ContactPage />} />

      {routeConfig.map(({ path, Component, data, trail }) => (
        <Route key={path} path={path} element={<Component data={data} trail={trail} />} />
      ))}

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
