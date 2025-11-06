import React from "react";

const ConsultationBanner = () => {
  return (
    <section className="bg-primary-green2 w-full flex justify-center items-center py-16 px-4">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-3/4 w-full mb-8 md:mb-0">
          <h2 className="text-5xl md:text-6xl font-ElMessiri text-[#44312E] mb-6">
            Take the first step today
          </h2>
          <p className="text-lg md:text-xl text-[#fff] font-light">
            The journey to recovery starts with a single step. At Ganaa, we’re here to walk that path with you, offering hope, healing, and a brighter future.
            Don’t wait another day to start your healing journey.
            <span className="font-bold text-[#fff]"> Contact us now for a confidential consultation.</span>
          </p>
        </div>
        <div className="md:w-1/4 flex justify-center md:justify-end w-full">
          <button
            className="bg-primary-brown2 hover:bg-primary-brown1 text-white text-lg md:text-xl font-semibold rounded-2xl px-8 py-4 transition-colors duration-200 shadow-md"
          >
            Book A Consult Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default ConsultationBanner;
