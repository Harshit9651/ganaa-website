import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'Understanding your needs and goals.',
    image: 'https://placehold.co/200x200/5A6B53/EAE7E0?text=Consultation'
  },
  {
    number: '02',
    title: 'Personalized Treatment Plan',
    description: 'Crafting a plan tailored to you.',
    image: 'https://placehold.co/200x200/5A6B53/EAE7E0?text=Treatment+Plan'
  },
  {
    number: '03',
    title: 'Therapeutic Sessions',
    description: 'Engaging in regular therapy sessions.',
    image: 'https://placehold.co/200x200/5A6B53/EAE7E0?text=Therapy'
  },
  {
    number: '04',
    title: 'Progress Review',
    description: 'Regularly assessing and adjusting your plan.',
    image: 'https://placehold.co/200x200/5A6B53/EAE7E0?text=Review'
  },
  {
    number: '05',
    title: 'Ongoing Support',
    description: 'Providing continuous support and resources.',
    image: 'https://placehold.co/200x200/5A6B53/EAE7E0?text=Support'
  },
];

const App = () => {
  return (
    <div className="bg-gray-100 text-gray-800 py-20 px-4 sm:px-6 lg:px-8 font-[Inter]">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-base font-semibold text-[#5A6B53] uppercase tracking-wide">Work Process</h2>
        <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">Our Healing Approach</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          At Wellthy, we believe in a holistic and personalized approach to mental health care, guiding you through a seamless and supportive process.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className={`flex flex-col md:flex-row items-center py-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="md:w-1/2 p-4 flex justify-center mb-8 md:mb-0">
              <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg rounded-xl overflow-hidden shadow-xl transform transition-transform duration-500 hover:scale-105">
                <img src={step.image} alt={step.title} className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>

            <div className="md:w-1/2 p-4 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-4">
                <span className="text-3xl font-extrabold text-[#5A6B53] mr-4">{step.number}</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">{step.title}</h3>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;