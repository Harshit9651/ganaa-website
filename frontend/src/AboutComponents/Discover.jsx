import React from "react";
import { Link } from "react-router-dom";

export default function CTABannerSection() {
  return (
    <section className="bg-primary-skin3 py-12 md:py-16 px-2">
      <div className="max-w-7xl container mx-auto px-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="flex-1 text-center md:text-left">
            <p className="text-xl md:text-2xl font-ElMessiri lg:text-3xl text-[#44312E] leading-relaxed">
              Experience unparalleled care at Ganaa—where our dedication to your well-being sets a new standard in holistic wellness.
            </p>
          </div>

          <div className="flex-shrink-0">
            <Link
              to="/about"
              className="inline-block bg-[#69704C] hover:bg-[#5A5F40] text-white font-semibold text-lg px-10 py-4 rounded-2xl transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              Discover More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
