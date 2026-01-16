import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './components/Home'
import Media from './pages/Media'
import Career from './pages/Career'
import Collaborations from './pages/Collaboration'
import Investors from './pages/Investor'
import Education from './pages/Education'
import Empanelments from './pages/Emplantment'

import FindSpecialist from './pages/FindSpecialist'
import Blog from './pages/Blog'
import About from './pages/Aboutus'
import LocateCentre from './pages/LocateCentre'
import Specialities from './pages/Specialities'
import BookAppointment from './pages/BookAppointment'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/media" element={<Media />} />
        <Route path="/career" element={<Career/>} />
        <Route path="/empanelments" element={<Empanelments/>} />
        <Route path="/collaborations" element={<Collaborations/>} />
        <Route path="/investors" element={<Investors/>} />
        <Route path="/education" element={<Education />} />

        <Route path="/findeye" element={<FindSpecialist/>} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/locate" element={<LocateCentre />} />
        <Route path="/special" element={<Specialities />} />
        <Route path="/book" element={<BookAppointment />} />
      </Routes>
    </>
  )
}

export default App
