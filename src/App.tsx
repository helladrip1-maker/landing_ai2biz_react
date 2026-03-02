import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ScrollToTop from "./components/ScrollToTop"
import { SvgFilters } from "./components/SvgFilters"
import { BackgroundAnimation } from "./components/BackgroundAnimation"
import { Ticker } from "./components/Ticker"

const MainPage = React.lazy(() => import('./pages/MainPage').then(module => ({ default: module.MainPage })))
const PartnersPage = React.lazy(() => import('./pages/PartnersPage').then(module => ({ default: module.PartnersPage })))

function App() {
  return (
    <Router>
      <ScrollToTop />
      <BackgroundAnimation />
      <SvgFilters />
      <Suspense fallback={<div className="min-h-screen bg-bg-dark flex items-center justify-center"><div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin"></div></div>}>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/partners" element={<PartnersPage />} />
        </Routes>
      </Suspense>
      <Ticker />
    </Router>
  )
}

export default App
