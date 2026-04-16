import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import VideoCarousel from '../components/sections/VideoCarousel';
import Process from '../components/sections/Process';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';
import FAQ from '../components/sections/FAQ';
import Footer from '../components/layout/Footer';

const Home = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <VideoCarousel />
      <Process />
      <Testimonials />
      <Contact />
      <FAQ />
    </main>
    <Footer />
  </>
);

export default Home;
