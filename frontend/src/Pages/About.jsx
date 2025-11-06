import React, { useState } from 'react';
import OurCulture from '../AboutComponents/OurCulture';
import OurMission from '../AboutComponents/OurMission';
import OurDNA from '../AboutComponents/OurDNA';
import Hero from '../AboutComponents/Hero';
import DrProfiles from '../AboutComponents/DoctorProfiles';
import Discover from '../AboutComponents/Discover';

const AboutUs = () => {

  return (
    <div className="relative overflow-hidden">
      <Hero />
      <OurMission />
      <OurDNA />
      <OurCulture />
      <DrProfiles />
      <Discover />
    </div>
  );
};

export default AboutUs;