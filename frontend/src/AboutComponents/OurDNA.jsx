import React from "react";
import compassionateCareImg from "../assets/Images/calming.jpg";
import commitmentExcellenceImg from "../assets/Images/commitment.jpg";
import calmingEnvironmentsImg from "../assets/Images/compassionate.jpg";


export default function OurDNASection() {
  const dnaCards = [
    {
      id: 1,
      title: "Compassionate Care",
      description:
        "Our well-trained team provides empathetic and dignified care. With a dedicated 2:1 staff-to-patient ratio and strong family involvement, we focus on reintegrating patients into society while offering lifelong post-care support.",
      image: compassionateCareImg,
    },
    {
      id: 2,
      title: "Commitment To Excellence",
      description:
        "Our commitment to excellence shows in everything we do. With years of insight into what truly works, we handle complex mental health cases with calm confidence and clinical precision. And we keep evolving—always striving to make healing better.",
      image: commitmentExcellenceImg,
    },
    {
      id: 3,
      title: "Creating Calming Environment",
      description:
        "Our centers offer a serene retreat where tranquil luxury meets thoughtful care. Every detail—from the soothing ambiance & supportive staff to the seamless systems behind the scenes—is designed to support healing. We provide a safe, comforting space to unwind, reflect, work & focus on well-being.",
      image: calmingEnvironmentsImg,
    },
  ];

  return (
    <section className="bg-primary-green2 py-16 px-2">
      <div className="max-w-7xl container mx-auto px-3">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-ElMessiri text-white mb-6">
            Our DNA
          </h2>
          <p className="text-white text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
            DNA is the set of guiding principles that define what truly matters to an organization — non-negotiables that shape identity and guide decisions, especially in moments of uncertainty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dnaCards.map((card) => (
            <div key={card.id} className="flex flex-col">
              <div className="rounded-[24px] overflow-hidden mb-6 h-[280px] md:h-[320px]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl md:text-3xl font-ElMessiri text-[#2B2B2B] mb-4 text-center">
                {card.title}
              </h3>
              <p className="text-white text-base text-lg md:text-xl leading-relaxed text-center">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
