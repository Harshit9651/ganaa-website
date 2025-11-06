import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import ConsultationForm from "./ConsultationForm";

export default function LetsTouch() {

  return (
    <>
      <section className="flex items-center justify-center bg-[#F8F0E2] pt-20 pb-20 py-12 px-4">
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Form Card */}
          <div className="bg-primary-skin2 rounded-[24px] rounded-tr-[100px] md:rounded-tr-[150px] shadow-lg px-8 py-10 w-full max-w-lg mx-auto min-h-fit flex flex-col justify-center">
            <h2 className="text-4xl md:text-6xl font-ElMessiri text-[#3B2A23] mb-6">
              Let's Get In Touch
            </h2>
            <ConsultationForm />

          </div>

          <div className="flex flex-col justify-center ml-0 md:ml-4">
            <h1 className="text-2xl md:text-5xl font-ElMessiri text-[#3B2A23] mb-6 leading-tight">
              The Sooner You Seek Help, <br /> The Better Are The Chances<br /> To Recovery
            </h1>
            <p className="text-base text-lg md:text-xl text-[#757575] font-normal max-w-xl">
              At Ganaa, we provide immediate care tailored to your needs, offering therapies and support to guide you towards healing. Take the first step — your path to a healthier, more fulfilling life begins here.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
