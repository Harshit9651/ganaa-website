import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate, useLocation } from "react-router-dom";

const customStyles = `
  /* Responsive reCAPTCHA scaling */
  @media (max-width: 500px) {
    .recaptcha-wrapper {
      transform: scale(0.85);
      transform-origin: 0 0;
      width: 117.6%;
      margin-left: 40px;
    }
    .recaptcha-container {
      overflow: hidden;
    }
  }

  /* Phone Input Styling */
  .react-tel-input .form-control {
    width: 100% !important;
    border-radius: 0.5rem;
    border: 1.5px solid #d1d5db;
    height: 2.75rem !important;
    font-size: 1rem;
    padding-left: 3.5rem !important;
    transition: border-color 0.3s, box-shadow 0.3s;
  }

  .react-tel-input .form-control:focus {
    border-color: #22c55e; /* primary-green */
    box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.3);
    outline: none;
  }
`;

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  mobile: yup.string().required("Mobile is required").test(
    "is-india-phone",
    "Indian number must be exactly 10 digits",
    function (val) {
      const code = this.parent.countryCode;
      const digits = val.replace(/\D/g, "");
      const tenDigits = digits.startsWith("91") ? digits.slice(2) : digits;
      return code === "91" ? tenDigits.length === 10 : true;
    }
  ),
  countryCode: yup.string().required(),
  email: yup.string().email("Invalid email").optional().nullable(),
  message: yup.string().optional().nullable(),
  recaptcha: yup.string().required("reCAPTCHA is required")
});

export default function ConsultationForm() {
  const [formMessage, setFormMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      mobile: "",
      countryCode: "91",
      email: "",
      message: "",
      recaptcha: ""
    }
  });

  const onRecaptcha = (token) => setValue("recaptcha", token);

  const onSubmit = async (data) => {
  setIsSubmitting(true);
  setFormMessage("");
  setMessageType("");

  const API_BASE = import.meta.env.VITE_API_URL;

  const pageUrl = window.location.href;

  console.log('Sending data:', {
    name: data.name,
    mobile: data.mobile,
    countryCode: data.countryCode,
    email: data.email,
    message: data.message,
    recaptcha: data.recaptcha,
    pageUrl: pageUrl,
    pagePath: location.pathname
  });

  try {
  const response = await fetch(`${API_BASE}/api/consultations`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: data.name,
      mobile: data.mobile,
      countryCode: data.countryCode,
      email: data.email,
      message: data.message,
      pageUrl: pageUrl,
      "g-recaptcha-response": data.recaptcha,
    }),
  });

  // Only parse JSON if response.ok and content-length > 0
  // let result = null;
  // if (response.ok) {
  //   const text = await response.text();
  //   result = text ? JSON.parse(text) : {};
  // } else {
  //   // Handle HTTP errors (like 405)
  //   const errorText = await response.text();
  //   let errorMsg = response.statusText;
  //   try {
  //     const errorJson = errorText ? JSON.parse(errorText) : null;
  //     if (errorJson && errorJson.message) errorMsg = errorJson.message;
  //   } catch (e) {}
  //   throw new Error(errorMsg);
  // }

  // console.log('Response:', result);

  const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send");
      }
  setFormMessage("Form submitted successfully! Redirecting...");
  setMessageType("success");
  setTimeout(() => {
    navigate("/confirmation");
  }, 500);
} catch (err) {
  console.error('Error:', err);
  setFormMessage(err.message || "Could not send. Please try again.");
  setMessageType("error");
} finally {
  setIsSubmitting(false);
}

};


  return (
    <>
      <style>{customStyles}</style>
      <form
      id="Consultation"
        className="w-full max-w-xs sm:max-w-sm md:max-w-xl rounded-2xl mx-auto space-y-2 p- sm:p-"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-2">Book Your Appointment</h2> */}
        {formMessage && (
          <div
            className={`p-2 rounded-lg font-semibold text-white text-center ${messageType === "success" ? "bg-green-600" : "bg-red-600"
              }`}
          >
            {formMessage}
          </div>
        )}

        <div>
          {/* <label className="block font-semibold mb- text-gray-800">Name</label> */}
          <input
            {...register("name")}
            placeholder="Enter your name"
            className={`w-full px-4 py-3 rounded-xl border-2 ${errors.name ? "border-red-500" : "border-gray-300"
              } focus:border-primary-green focus:ring-4 focus:ring-green-300 transition`}
            type="text"
          />
          <p className="text-red-500 mt-1 text-sm">{errors.name?.message}</p>
        </div>

        <div>
          {/* <label className="block font-semibold mb- text-gray-800">Mobile Number</label> */}
          <Controller
            name="mobile"
            placeholder="Enter your mobile number"
            control={control}
            render={({ field: { onChange, value } }) => (
              <PhoneInput
                country={"in"}
                value={value}
                onChange={(phone, country) => {
                  onChange(phone);
                  setValue("countryCode", country.dialCode);
                }}
                countryCodeEditable={false}
                inputClass={`form-control ${errors.mobile ? "border-red-500" : ""}`}
                containerClass="react-tel-input"
                enableSearch
              />
            )}
          />
          <input type="hidden" {...register("countryCode")} />
          <p className="text-red-500 mt-1 text-sm">{errors.mobile?.message}</p>
        </div>

        <div>
          {/* <label className="block font-semibold mb- text-gray-800">Email</label> */}
          <input
            {...register("email")}
            placeholder="Enter your email"
            className={`w-full px-4 py-3 rounded-xl border-2 ${errors.email ? "border-red-500" : "border-gray-300"
              } focus:border-primary-green focus:ring-4 focus:ring-green-300 transition`}
            type="email"
          />
          <p className="text-red-500 mt-1 text-sm">{errors.email?.message}</p>
        </div>

        <div>
          {/* <label className="block font-semibold mb- text-gray-800">Message</label> */}
          <textarea
            {...register("message")}
            placeholder="Your message or query"
            rows={2}
            className={`w-full px-4 py-3 rounded-xl border-2 ${errors.message ? "border-red-500" : "border-gray-300"
              } focus:border-primary-green focus:ring-4 focus:ring-green-300 transition resize-none`}
          />
          <p className="text-red-500 mt-1 text-sm">{errors.message?.message}</p>
        </div>

        <div className="mt-6 ml- recaptcha-container mb-6 flex">
          <div className="recaptcha-wrapper inline-block ">
            <ReCAPTCHA sitekey="6LfebQQsAAAAAFRI_n_JZ8pj6GuCfcMM0UlCKYKg" onChange={onRecaptcha} />
          </div>
          <p className="text-red-500 mt- text-sm">{errors.recaptcha?.message}</p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary-brown2 hover:bg-primary-brown1 text-white font-bold py-4 rounded-xl transition ease-in-out shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting..." : "BOOK APPOINTMENT"}
        </button>
      </form>
    </>
  );
}