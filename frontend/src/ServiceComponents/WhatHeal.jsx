import React from "react";
import { FaPlay } from "react-icons/fa";
import healingIllustration from "../assets/Images/Service2.jpg";


export default function WhatWeHealSection() {
  const addictionDisorders = [
    "Alcohol addiction",
    "Drug addiction (cannabis, opioids, marijuana, nicotine, heroin, cocaine, hallucinogens, methamphetamines)",
    "Porn addiction",
    "Gambling addiction",
    "Screen addiction",
    "Tobacco addiction",
  ];

  const psychiatricDisorders = [
    "Depressive disorder",
    "Bipolar disorder",
    "Psychotic disorders (Schizophrenia)",
    "Anxiety disorders (GAD, OCD, Panic, Phobia)",
    "Attention deficit disorder (ADHD)",
    "Abuse and trauma",
    "Personality disorders",
    "Eating disorders",
    "Sleep disorders",
    "Psychosexual disorders (ED, PME)",
    "Neurocognitive disorders (Dementia, Alzheimer's)",
  ];

  return (
    <section className="bg-primary-skin1 py-16 px-2">
      <div className="max-w-7xl container mx-auto px-3">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-5xl md:text-7xl font-ElMessiri text-[#44312E] mb-12">
              What We Heal ?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-ElMessiri text-[#44312E] mb-6">
                  Addiction Disorders
                </h3>
                <ul className="space-y-3">
                  {addictionDisorders.map((disorder, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="bg-[#69704C] rounded-full p-1.5 mt-0.5 flex-shrink-0">
                        <FaPlay size={12} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="text-base text-lg md:text-xl text-[#44312E] leading-relaxed">
                        {disorder}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-ElMessiri text-[#44312E] mb-6">
                  Psychiatric Disorders
                </h3>
                <ul className="space-y-3">
                  {psychiatricDisorders.map((disorder, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="bg-[#69704C] rounded-full p-1.5 mt-0.5 flex-shrink-0">
                        <FaPlay size={12} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="text-base text-lg md:text-xl text-[#44312E] leading-relaxed">
                        {disorder}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 flex items-center justify-center">
            <img
              src={healingIllustration}
              alt="What We Heal Illustration"
              className="w-full h-auto object-cover"
              style={{
                minHeight: "600px",
                borderRadius: "32px 32px 32px 80px",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

