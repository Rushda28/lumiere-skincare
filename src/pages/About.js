import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const About = () => {
  return (
    <div className="flex min-h-screen bg-[#fcfaf7]">
      <Sidebar />
      
      {/* Split layout: Text content + Image container */}
      <main className="flex-1 flex flex-col md:flex-row">
        {/* Text Section */}
        <div className="flex-1 p-16 flex items-center">
          <div className="max-w-md">
            <h2 className="font-serif text-5xl mb-8 text-stone-800">Our Philosophy</h2>
            <div className="space-y-6 text-stone-600 font-light leading-relaxed">
              <p>
    At LUMIÈRE, we believe skincare is not a mere chore, but a daily ritual of light and clarity. 
    We invite you to slow down and reconnect with yourself, turning your routine into a moment of pure, intentional calm.
  </p>
  <p>
    Our collections are thoughtfully curated, merging the potency of high-performance science with the 
    gentleness of botanical wisdom. Every formula is designed to respect your skin’s natural 
    microbiome, delivering visible, transformative results without ever compromising on integrity.
  </p>
  <p>
    We believe that true beauty radiates from a place of health and balance. At LUMIÈRE, 
    your journey to a brighter, more luminous complexion is our life’s work.
  </p>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex-1 bg-stone-200">
          <img 
           src="/images/about-hero-image.png"
            alt="Skincare routine" 
            className="w-full h-full object-cover"
          />
        </div>
      </main>
    </div>
  );
};

export default About;