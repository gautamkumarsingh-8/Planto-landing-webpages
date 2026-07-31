import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import Trendyplants from './components/Trendyplants/Trendyplants';
import Fresh from './components/Fresh/Fresh';
import Topselling from './components/Topselling/Topselling';
import CustomerReview from './components/CustomerReview/CustomerReview';
import Lenis from "lenis";
import { useEffect } from "react";

function App() {
    useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });
        function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);
  return (
    <div className=' min-h-screen bg-[#0f1a12] text-white'>
     <Navbar/>
     <Hero/>
     <Trendyplants/>
     <Fresh/>
     <Topselling/>
     <CustomerReview/>
     <Footer/>
    </div>
  )
}

export default App