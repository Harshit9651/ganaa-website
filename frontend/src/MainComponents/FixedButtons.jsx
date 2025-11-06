import React from 'react';
import { FaWhatsapp } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";

const FixedButtons = () => {
  const phoneNumber = "tel:+918750075006";
  const whatsappUrl = "http://wa.me/+918750075006?text=Hi";

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center space-y-4">
      <a href={phoneNumber} onClick={() => gtag_report_conversion(`tel:${phoneNumber}`)} aria-label="Call us" className="block md:hidden">
        <div className="bg-primary-green1 text-white p-3 rounded-full shadow-lg hover:bg-secondary-green transition duration-300">
          <BiSolidPhoneCall className="text-4xl" />
        </div>
      </a>
      
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <div className="bg-[#25D366] text-white p-2 rounded-full shadow-lg hover:bg-[#1DA851] transition duration-300">
          <FaWhatsapp className="text-5xl" />
        </div>
      </a>
    </div>
  );
};

export default FixedButtons;