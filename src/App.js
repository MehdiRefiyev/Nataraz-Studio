import React from 'react'
import './App.css';
import Header from './components/Header';
import { Routes, Route, Link, NavLink } from 'react-router-dom';

import Home from './pages/Home';
import Works from './pages/Works';
import Services from './pages/Services';
import Contac from './pages/Contact';
import About from './pages/About';

function App() {

  const getdata = () => {
    fetch('/api/v1/blog/', {
      method: 'GET',
      headers: {
        'Authorization': 'Basic ' + btoa('shinataraz:12345shi')
      }
    })
    .then(response => response.json())
    .then(data => {
      console.log(data);
    })
    .catch(error => console.error('Error fetching data:', error));
  }

  getdata();

  return (
    <div className='appContainer'>

      <Header />

      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/works' element={<Works />} />
        <Route path='/services' element={<Services />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contac />} />

      </Routes>
    </div>
  );
}

export default App;
