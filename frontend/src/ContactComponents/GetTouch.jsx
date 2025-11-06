import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import GetTouch from "../assets/Images/getTouch.jpg";
import ConsultationForm from "../MainComponents/consultationForm";

export default function GetInTouchSection() {

  return (
    <>
      <section className="bg-[#F9F5ED] py-16 px-1">
        <div className="max-w-7xl container mx-auto px-2">
          <div className="bg-primary-brown3 rounded-[24px] rounded-tr-[100px] md:rounded-tr-[200px] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="order-2 lg:order-1 p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-8">
                  <p className="text-sm text-[#E8DCC8] font-ElMessiri uppercase tracking-wide mb-2">CONTACT US</p>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-ElMessiri text-white leading-tight mb-4">
                    Get in Touch with Us Today
                  </h2>
                </div>

                {/* Form Container */}
                <div className="bg-[#F5F5F0] rounded-[24px] rounded-tr-[100px] md:rounded-tr-[100px] p-6 md:p-8 shadow-xl">
                  <ConsultationForm />
                </div>
              </div>

              <div className="order-1 lg:order-2 p-6 lg:p-8 flex items-center justify-center">
                <div className="w-full h-full rounded-[24px] rounded-tr-[100px] md:rounded-tr-[200px] overflow-hidden">
                  <img
                    src={GetTouch}
                    alt="Contact Illustration"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
