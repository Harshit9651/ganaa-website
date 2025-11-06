import React, { useState } from "react";
import cardBg from "../assets/Images/rehab-center.png";
import illustration from "../assets/Images/indians-laughing.jpg";
import ConsultationForm from "../MainComponents/ConsultationForm";

export default function ConsultationSection() {

  return (
    <section className="bg-primary-skin1 flex justify-center items-center min-h-screen py-10 px-2 pr- sm:pr- pl- sm:pl-">
      <div
        className="relative w-full max-w-7xl rounded-[24px] rounded-tr-[180px] overflow-hidden shadow-2xl flex justify-center items-stretch"
        style={{
          backgroundImage: `url(${cardBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="absolute inset-0 bg-primary-green3 opacity-80 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row w-full md:min-h-[520px]">
          <div className="flex-1 flex items-stretch justify-center py-10 md:py-14 px-4 md:px-8">
            <div className="flex flex-col justify-center w-full h-full">
              <img
                src={illustration}
                alt="Happy group"
                className="object-cover rounded-[24px] rounded-tr-[200px] w-full h-full max-h-[520px] min-h-[320px]"
                style={{ minHeight: "420px", maxHeight: "720px", aspectRatio: "4/5" }}
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center py-10 md:py-14 px-4 md:px-8">
            <p className="text-white text-base text-lg md:text-xl max-w-lg mb-6 leading-relaxed">
              At Ganaa, you're never alone – your healing journey starts with a team that genuinely cares.
              With years of experience and the trust of patients, Ganaa's mental health rehabilitation centers support you every step of the way.
            </p>
            <div className="bg-[#CEB997] p-7 md:p-8 rounded-[24px] rounded-tr-[100px] shadow-md">
              <h3 className="text-2xl md:text-3xl font-ElMessiri text-[#45311B] mb-6">Request a Callback</h3>
              <ConsultationForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
