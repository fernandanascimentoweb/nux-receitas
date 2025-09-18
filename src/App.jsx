import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Receitas from './components/Receitas'
import ReceitaDetalhe from './components/ReceitaDetalhe';
import Footer from './components/Footer';



const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* inicio */}
        <Route path='/' element={
          <>
            <Hero />
            <Receitas />
            <Footer />    
          </>
        } />

        {/* detalhes */}
        <Route path="/receita/:id" element={<ReceitaDetalhe />} />
      </Routes>
    </Router>
  )
}

export default App