import React from "react";
import holistic1 from "../assets/Images/holistic1.jpg";
import holistic2 from "../assets/Images/holistic2.jpg";
import holistic3 from "../assets/Images/holistic3.jpg";
import holistic4 from "../assets/Images/holistic4.jpg";

const images = [holistic1, holistic2, holistic3, holistic4];

const subtitle =
  "We provide care across all age groups—from children to the elderly—treating both addiction (such as alcohol, drugs, gambling, screen use) and psychiatric disorders (such as bipolar disorder, schizophrenia, OCD, anxiety, depression, dementia, ADHD).";

export default function HolisticTreatmentsSection() {
  const youtubeVideoId = "N03Ai9b15u8";
  const youtubeEmbedUrl = `https://www.youtube.com/embed/${youtubeVideoId}`;

  return (
    <section className="bg-primary-skin3 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <span className="text-[#7D8664] text-lg font-ElMessiri tracking-wide uppercase mb-3">
          What We Offer
        </span>
        <h2 className="text-4xl md:text-6xl font-ElMessiri text-[#44312E] font-normal mb-6">
          Unearth Our Holistic Treatments
        </h2>
        <p className="text-md md:text-2xl font-Quicksand font-normal mb-10 max-w-7xl">
          {subtitle}
        </p>
        <div className="mt-4 w-full hidden md:flex items-center justify-center gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden shadow-sm"
              style={{ width: '290px', height: '220px', background: '#fff' }}
            >
              <img
                src={img}
                alt={`treatment type ${i + 1}`}
                className="object-cover w-full h-full"
                draggable={false}
              />
            </div>
          ))}
        </div>
        <div className="relative w-full rounded-[24px] overflow-hidden shadow-2xl mt-10 bg-black">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={youtubeEmbedUrl}
              title="Why Us - Healing in Nature"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
