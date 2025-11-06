import React from 'react';
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io5";
import { FaSquareXTwitter } from "react-icons/fa6";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaFacebookSquare } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import Logo from '../assets/Images/GanaaLogo.png';
import Footer1 from '../assets/Images/footer1.png';
import Footer2 from '../assets/Images/footer2.png';
import Footer3 from '../assets/Images/footer3.png';
import Footer4 from '../assets/Images/footer4.png';

const Footer = () => {
  return (
    <footer className="bg-primary-green1 text-[#F7F5E8] py-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.5fr] gap-6 mb-12">
          <a 
            href="tel:+918750075006"
            className="flex gap-4 hover:opacity-80 transition-opacity"
          >
            <img 
              src={Footer1}
              alt="Call Us" 
              className="h-12 w-12 object-contain flex-shrink-0"
            />
            <div className="text-left">
              <p className="text-sm mb-1">Call Us</p>
              <p className="text-2xl font-ElMessiri">+91 8750075006</p>
            </div>
          </a>

          <a 
            href="mailto:info@ganaa.in"
            className="flex gap-4 hover:opacity-80 transition-opacity"
          >
            <img 
              src={Footer2}
              alt="Mail Us" 
              className="h-12 w-12 object-contain flex-shrink-0"
            />
            <div className="text-left">
              <p className="text-sm mb-1">Mail Us</p>
              <p className="text-2xl font-ElMessiri">info@ganaa.in</p>
            </div>
          </a>

          <a 
            href="mailto:hr@ganaa.in"
            className="flex gap-4 hover:opacity-80 transition-opacity"
          >
            <img 
              src={Footer3}
              alt="Career Opportunities" 
              className="h-12 w-12 object-contain flex-shrink-0"
            />
            <div className="text-left">
              <p className="text-sm mb-1">Career Opportunities</p>
              <p className="text-2xl font-ElMessiri">hr@ganaa.in</p>
            </div>
          </a>

          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=Dr+Rohit+Garg%E2%80%99s+Mind+Vriksha+(Garg+Psychiatry+Clinic),+Inder+Mohan+Bhardwaj+Marg,+Block+E,+Greater+Kailash+II,+Greater+Kailash,+New+Delhi,+Delhi/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-4 hover:opacity-80 transition-opacity"
          >
            <img 
              src={Footer4}
              alt="Visit Our Head Office" 
              className="h-12 w-12 object-contain flex-shrink-0"
            />
            <div className="text-left">
              <p className="text-sm mb-1">Visit Our Head Office</p>
              <p className="text-2xl font-ElMessiri leading-relaxed">
                J-1922, Basement, Chittaranjan <br />
                Park, New Delhi, Delhi-110019
              </p>
            </div>
          </a>
        </div>

        <div className="text-center mb-10">
          <div className="flex items-center justify-center space-x-3 mb-4">
            {Logo && (
              <img
                src={Logo}
                alt="Ganaa Logo"
                className="h-20 object-contain"
              />
            )}
          </div>
          <p className="text-base max-w-2xl mx-auto">
            We offer a sanctuary for healing and transformation, 
            <br></br>providing holistic therapies amidst serene natural surroundings.
          </p>
        </div>

        <div className="text-center mb-8">
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="/about" className="hover:opacity-70 transition-opacity">
              About
            </a>
            <a href="/services" className="hover:opacity-70 transition-opacity">
              Services
            </a>
            <a href="/centers" className="hover:opacity-70 transition-opacity">
              Centers
            </a>
            <a href="/contact-us" className="hover:opacity-70 transition-opacity">
              FAQ
            </a>
            <a href="/privacy" className="hover:opacity-70 transition-opacity">
              Privacy Policy
            </a>
          </nav>
        </div>

        <div className="flex justify-center gap-6 mb-8">
          <a href="https://instagram.com/ganaa" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="w-6 h-6 hover:opacity-70 transition-opacity" />
          </a>
          <a href="https://www.youtube.com/@ganaamentalhealth" target="_blank" rel="noopener noreferrer">
            <IoLogoYoutube className="w-6 h-6 hover:opacity-70 transition-opacity" />
          </a>
          <a href="https://x.com/Ganaahealth" target="_blank" rel="noopener noreferrer">
            <FaSquareXTwitter className="w-6 h-6 hover:opacity-70 transition-opacity" />
          </a>
          <a
            href="https://www.linkedin.com/company/ganaa-lifesciences-pvt-ltd/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IoLogoLinkedin className="w-6 h-6 hover:opacity-70 transition-opacity" />
          </a>
          <a href="https://www.facebook.com/share/1Km3n6Wo2L/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
            <FaFacebookSquare className="w-6 h-6 hover:opacity-70 transition-opacity" />
          </a>
          <a href="https://wa.me/918750075006" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp className="w-6 h-6 hover:opacity-70 transition-opacity" />
          </a>
          <a href="tel:+918750075006">
            <BiSolidPhoneCall className="w-6 h-6 hover:opacity-70 transition-opacity" />
          </a>
        </div>

        <div className="text-center pt-6 border-t border-white/20">
          <p className="text-sm opacity-75">
            © {new Date().getFullYear()} Ganaa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

