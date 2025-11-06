import React from "react";
import contactHero from "../assets/Images/contactHero.jpg";

export default function AboutUsHeroSection() {
  return (
    <section className="bg-primary-skin1 py-5 px-2 pt-5">
      <div className=" container mx-auto px-3">
        <div
          className="relative w-full rounded-[24px] rounded-tr-[100px] md:rounded-tr-[200px] overflow-hidden shadow-xl"
          style={{
            backgroundImage: `url(${contactHero})`,
            backgroundSize: "cover",
            backgroundPosition: "center bottom",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            minHeight: "400px",
            height: "50vh",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20" />

          <div className="relative z-10 flex flex-col justify-start h-full px-8 md:px-16 py-12 md:py-16">
            <h1 className="text-5xl md:text-7xl font-ElMessiri text-white">
              Got Questions?
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
