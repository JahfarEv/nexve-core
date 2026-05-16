// src/pages/Home.jsx
import React from 'react';
import { Layout } from '../components/layout/Layout';
import { Hero, TechStrip, Services, Benefits, Testimonials, Work, Contact } from '../components/sections';

const Home = () => {
  return (
    <Layout>
      <Hero />
      <TechStrip />
      <Services />
      <Benefits />
      {/* <Work /> */}
      <Testimonials />
      <Contact />
    </Layout>
  );
};

export default Home;