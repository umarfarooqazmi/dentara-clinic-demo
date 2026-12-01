import { LazyMotion } from 'framer-motion'
import { lazy } from 'react'
import { createBrowserRouter, RouterProvider, type RouteObject } from 'react-router-dom'
import { Layout } from './components/Layout'
import { isOn } from './lib/site'
import Home from './pages/Home'

const Treatments = lazy(() => import('./pages/Treatments'))
const TreatmentDetail = lazy(() => import('./pages/TreatmentDetail'))
const Doctors = lazy(() => import('./pages/Doctors'))
const About = lazy(() => import('./pages/About'))
const Technology = lazy(() => import('./pages/Technology'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Insurance = lazy(() => import('./pages/Insurance'))
const Testimonials = lazy(() => import('./pages/Testimonials'))
const Education = lazy(() => import('./pages/Education'))
const Article = lazy(() => import('./pages/Article'))
const Branches = lazy(() => import('./pages/Branches'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

/* Routes for toggled features are only registered when the feature is on,
 * so a disabled page shows the 404 page. */
const children: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'treatments', element: <Treatments /> },
  { path: 'treatments/:slug', element: <TreatmentDetail /> },
  { path: 'doctors', element: <Doctors /> },
  { path: 'about', element: <About /> },
  { path: 'technology', element: <Technology /> },
  ...(isOn('showPrices') ? [{ path: 'pricing', element: <Pricing /> }] : []),
  ...(isOn('showInsurance') ? [{ path: 'insurance', element: <Insurance /> }] : []),
  ...(isOn('showTestimonials') ? [{ path: 'testimonials', element: <Testimonials /> }] : []),
  ...(isOn('showPatientEducation')
    ? [
        { path: 'education', element: <Education /> },
        { path: 'education/:slug', element: <Article /> },
      ]
    : []),
  ...(isOn('showBranches') ? [{ path: 'branches', element: <Branches /> }] : []),
  { path: 'contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
]

const loadFeatures = () => import('./lib/motion-features').then((r) => r.default)

const router = createBrowserRouter([{ path: '/', element: <Layout />, children }])

export default function App() {
  return (
    <LazyMotion features={loadFeatures}>
      <RouterProvider router={router} />
    </LazyMotion>
  )
}
