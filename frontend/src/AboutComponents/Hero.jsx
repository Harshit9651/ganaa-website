import React from "react";
import aboutUsHeroImg from "../assets/Images/Aboutus.jpg";

export default function AboutUsHeroSection() {
  return (
    <section className="bg-primary-skin1 py-16 px-2 pt-10">
      <div className=" container mx-auto px-3">
        <div
          className="relative w-full rounded-[24px] rounded-tr-[100px] xl:rounded-tr-[200px] overflow-hidden shadow-xl"
          style={{
            backgroundImage: `url(${aboutUsHeroImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center top 70%",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            minHeight: "500px",
            height: "60vh",
          }}
          >
          <div className="absolute inset-0 bg-black bg-opacity-20" />


          <div className="relative z-10 flex flex-col justify-start h-full px-8 md:px-16 py-12 md:py-16">

            <h1 className="text-5xl md:text-7xl font-ElMessiri text-white">
              About Us
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto pt-10 px-4 max-w-5xl">
        <p className="text-lg md:text-xl">
          Ganaa is a chain of mental health rehabilitation centers treating addiction and psychiatric disorders, for both voluntary and involuntary patients.
          </p><p className="text-lg md:text-xl">
            Serving since 2012 and built on the pioneering foundations of Door of Hope Rehabs and Xanadu Healthcare Rehabs, Ganaa now stands as a trusted name in rehabilitation, with clients across the globe and countless testimonials.
          </p><p className="text-lg md:text-xl">
            Guided by the principles of compliance, safety, and confidentiality, our treatment team of psychiatrists, psychologists, and holistic therapists combines their professional expertise with lived experience of many having overcome mental health or addiction challenges themselves.
          </p><p className="text-lg md:text-xl">
          We offer a holistic model of care that blends ancient wisdom with modern science, tailored to each individual’s needs.
        </p>
      </div>
    </section>
  );
}
