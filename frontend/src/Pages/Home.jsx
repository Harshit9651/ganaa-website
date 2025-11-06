import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Footer from '../MainComponents/Footer';
import Hero from '../HomeComponents/Hero';
import Whyus from '../HomeComponents/Whyus';
import Testimonials from '../HomeComponents/Testimonials';
import TaketheStep from '../HomeComponents/TaketheStep';
import LetsTouch from '../MainComponents/LetsTouch';
import Whatweoffer from '../HomeComponents/Whatweoffer';
import Request from '../HomeComponents/RequestCall';
import SocialVidoes from '../HomeComponents/SocialVideos';
import FixedButtons from "../MainComponents/FixedButtons";

const Home = () => {
  return (
    <div className="relative overflow-hidden"> 
    <HelmetProvider>
        <title>Ganaa | Luxury Mental Health & Rehab Centers in India | Wellness Center</title>
        <meta
          name="description"
          content="Discover Ganaa’s holistic mental health & de-addiction rehab centers across India—expert care, serene surroundings, transformative recovery | Rehabilitation and Wellness Center"
        />
        <meta
          name="keywords"
          content="Rehabilitation Centers in India, Best Rehab Centers, Mental Wellness Services, Mental health treatment for bipolar disorder in India, Alcohol de-addiction centers in Delhi"
        />
        <link rel="icon" type="image/png" href="/Logo.png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/Logo.png" />
        <meta property="og:title" content="Mind Vriksha | Best Psychiatry & Mental Health Clinic" />
        <meta property="og:description" content="Expert psychiatric care and therapy in Delhi NCR with top doctors." />
        <meta property="og:image" content="/Logo.png" />
        <meta property="og:type" content="website" />
      </HelmetProvider>
      <Hero />
      <Request />
      <Whyus />
      <Whatweoffer />
      <Testimonials />
      <SocialVidoes />
      <LetsTouch />
      <TaketheStep />
      <FixedButtons />
      <Footer />
    </div>

  );
};

export default Home;