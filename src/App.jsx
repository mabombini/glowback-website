import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom"
import AboutUs from './components/AboutUs'
import Services from './components/Services'
import ContactUs from './components/ContactUs'
import GetQuote from './components/GetQuote'

function App() {

  return (
    <BrowserRouter>
      
      <section className="header">
        <Header />
      </section>
      
      <section className="content">
        
        <Routes>
          <Route
          path="/"
          element={<Home />}
          />
          <Route
          path="/aboutus"
          element={<AboutUs />}
          />
          <Route
          path="/services"
          element={<Services />}
          />
          <Route
          path="/contact"
          element={<ContactUs />}
          />
          <Route
          path="/quote"
          element={<GetQuote />}
          />
          <Route
          path="/getquote"
          element={<Navigate to="/quote" replace />}
          />
          <Route
          path="/getquote.html"
          element={<Navigate to="/quote" replace />}
          />
        </Routes>
      
      </section>

    </BrowserRouter>
    
  )
}

export default App
