import React from 'react';
import { useRoutes } from 'react-router-dom';

import LenisProvider from '../ui-components/LenisProvider';

import Home from '../pages/Home';
import Works from '../pages/Works';
import Services from '../pages/Services';
import Contact from '../pages/Contact';
import About from '../pages/About';
import Blog from '../pages/Blog';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AppRoutes = () => {
  const routes = useRoutes([
    {
      path: '/',
      element: (
        <Home />
      ),
    },
    {
      path: '/works',
      element: (
        <Works />
      ),
    },
    {
      path: '/services',
      element: (
        <Services />
      ),
    },
    {
      path: '/about',
      element: (
        <About />
      ),
    },
    {
      path: '/contact',
      element: (
        <Contact />
      ),
    },
    {
      path: '/blog',
      element: (
        <Blog />
      ),
    },
  ]);

  return <LenisProvider>

    <Header />

    {routes}

    <Footer />

  </LenisProvider>;
};

export default AppRoutes;
