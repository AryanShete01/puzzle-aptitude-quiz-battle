
import React from 'react';
import HeroSection from '../landing/HeroSection';
import FeaturesSection from '../landing/FeaturesSection';
import HowItWorksSection from '../landing/HowItWorksSection';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center w-full">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
    </div>
  );
};

export default HomePage;
