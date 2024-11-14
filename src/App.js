import React from 'react'
import './App.css';
import Header from './components/Header';
import { Routes, Route } from 'react-router-dom';

import { DataProvider } from './api-context/DataContext';

import Home from './pages/Home';
import Works from './pages/Works';
import Services from './pages/Services';
import Contac from './pages/Contact';
import About from './pages/About';
import Blog from './pages/Blog';
import Footer from './components/Footer';

function App() {

  return (
    <DataProvider>
      <div className='appContainer'>

        <Header />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/works' element={<Works />} />
          <Route path='/services' element={<Services />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contac />} />
          <Route path='/blog' element={<Blog />}/>
          <Route path='/services' element={<Services />}/>
        </Routes>

        <Footer />

      </div>
    </DataProvider>

  );
}

export default App;
