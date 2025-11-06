import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { BiSolidPhoneCall } from "react-icons/bi";
import Logo from '../assets/Images/GanaaLogo.png';
import Counter1 from '../assets/Images/counter1.png';
import Counter2 from '../assets/Images/counter2.png';
import Counter3 from '../assets/Images/counter3.png';



export default function HeroSection() {
  const [open, setOpen] = useState(false);
  const [centersOpen, setCentersOpen] = useState(false);
  const [counterValues, setCounterValues] = useState({
    livesTouched: 0,
    expertCare: 24,
    privateSecure: 100
  });


  useEffect(() => {
    const interval = setInterval(() => {
      if (counterValues.livesTouched < 210000) {
        setCounterValues(prev => ({
          ...prev,
          livesTouched: prev.livesTouched + 1000
        }));
      }
    }, 50);



    return () => clearInterval(interval);
  }, [counterValues.livesTouched]);



  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="https://ganaa.in/wp-content/uploads/2024/11/Home-Page-Updated-H.mp4" type="video/mp4" />
      </video>


      <div className="absolute inset-0 bg-black bg-opacity-50 z-10"></div>


      <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
        <div className="max-w-7xl container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex-shrink-0">
            <Link to="/">
              <img 
                src={Logo} 
                alt="Ganaa" 
                className="h-20 md:h-20 w-auto" 
              />
            </Link>
          </div>



          {/* Desktop Navigation */}
           <ul className="hidden lg:flex space-x-4 xl:space-x-6 font-medium items-center justify-center flex-1 mx-2 whitespace-nowrap text-sm xl:text-base">
          <li>
            <Link to="/" className="text-white hover:text-primary-green1 transition-colors">
              HOME
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-white hover:text-primary-green1 transition-colors">
              ABOUT US
            </Link>
          </li>
          <li>
            <Link to="/services" className="text-white hover:text-primary-green1 transition-colors">
              SERVICES
            </Link>
          </li>
          <li className="relative group">
            <button 
              className="flex items-center text-white hover:text-primary-green1 transition-colors"
              onClick={() => setCentersOpen(!centersOpen)}
            >
              <Link to="/centers" className="hover:text-primary-green1">
                CENTERS
              </Link>
            </button>
            <div className="absolute text-white border top-full left-1/2 transform -translate-x-1/2 mt-2 w-48 shadow-lg rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <Link to="/centers#nature" className="block px-4 py-2 hover:bg-primary-skin1 hover:text-primary-green1">
                Nature
              </Link>
              <Link to="/centers#xanadu" className="block px-4 py-2 hover:bg-primary-skin1 hover:text-primary-green1">
                Xanadu
              </Link>
              <Link to="/centers#doorofhope" className="block px-4 py-2 hover:bg-primary-skin1 hover:text-primary-green1">
                Door of Hope
              </Link>
              <Link to="/centers#ganaagoa" className="block px-4 py-2 hover:bg-primary-skin1 hover:text-primary-green1">
                Ganaa Goa
              </Link>
            </div>
          </li>
          <li>
            <Link to="/blog" className="text-white hover:text-primary-green1 transition-colors">
              BLOG
            </Link>
          </li>
          <li>
            <Link to="/contact-us" className="text-white hover:text-primary-green1 transition-colors">
              GOT QUESTIONS?
            </Link>
          </li>
        </ul>



          {/* Phone Number Button */}
          <div className="flex-shrink-0 flex justify-end">
            <a 
              href="tel:+918750075006" 
              className="hidden lg:flex items-center bg-primary-green3 hover:bg-primary-brown2 text-white px-4 xl:px-6 py-3 rounded-lg transition-colors text-xl xl:text-base whitespace-nowrap"
            >
              <BiSolidPhoneCall size={16} className="mr-2" />
              <span>+91 8750075006</span>
            </a>
          </div>



          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>



        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden bg-white/95 backdrop-blur-sm shadow-md">
            <ul className="flex flex-col space-y-2 px-6 py-4 font-medium">
              <li>
                <Link to="/" className="block py-3 text-gray-700 hover:text-green-600" onClick={() => setOpen(false)}>
                  HOME
                </Link>
              </li>
              <li>
                <Link to="/about" className="block py-3 text-gray-700 hover:text-green-600" onClick={() => setOpen(false)}>
                  ABOUT US
                </Link>
              </li>
              <li>
                <Link to="/services" className="block py-3 text-gray-700 hover:text-green-600" onClick={() => setOpen(false)}>
                  SERVICES
                </Link>
              </li>
              <li>
                <button 
                  className="flex items-center py-3 text-gray-700 hover:text-green-600 w-full"
                  onClick={() => setCentersOpen(!centersOpen)}
                >
                  CENTERS
                </button>
                {centersOpen && (
                  <div className="pl-4 mt-1">
                    <Link to="/centers#nature" className="block py-2 text-gray-600 hover:text-green-700" onClick={() => setOpen(false)}>
                      Nature
                    </Link>
                    <Link to="/centers#xanadu" className="block py-2 text-gray-600 hover:text-green-700" onClick={() => setOpen(false)}>
                      Xanadu
                    </Link>
                    <Link to="/centers#doorofhope" className="block py-2 text-gray-600 hover:text-green-700" onClick={() => setOpen(false)}>
                      Door of Hope
                    </Link>
                    <Link to="/centers#ganaagoa" className="block py-2 text-gray-600 hover:text-green-700" onClick={() => setOpen(false)}>
                      Ganaa Goa
                    </Link>
                  </div>
                )}
              </li>
              <li>
                <Link to="/blog" className="block py-3 text-gray-700 hover:text-green-600" onClick={() => setOpen(false)}>
                  BLOG
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="block py-3 text-gray-700 hover:text-green-600" onClick={() => setOpen(false)}>
                  GOT QUESTIONS?
                </Link>
              </li>
              <li className="pt-4 border-t border-gray-100 mt-2">
                <a 
                  href="tel:+918750075006" 
                  className="flex items-center justify-center bg-primary-green3 hover:bg-primary-brown2 text-white px-4 py-3 rounded-lg transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <Phone size={16} className="mr-2" />
                  <span>+91 8750075006</span>
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>


      <div className="absolute inset-0 z-20 flex items-center">
        <div className="max-w-7xl container mx-auto px-6 w-full">
          <div className="flex items-center justify-between">
            <div className="text-white max-w-xl">
              <p className="text-sm md:text-lg mb-2 md:mb-4 tracking-wide uppercase font-ElMessiri">
                WELCOME TO GANAA REHAB AND WELLNESS CENTERS
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-ElMessiri leading-tight mb-4">
                Healing Minds<br />with Heart
              </h1>
              <p className="text-base md:text-lg text-gray-200">SINCE 2012</p>
            </div>
            <div className="hidden md:block"></div>
          </div>
        </div>
      </div>


      <div className="absolute bottom-8 md:bottom-12 left-0 right-0 z-20">
        <div className="max-w-7xl container mx-auto px-6">
          <div className="flex justify-start md:justify-end">
            <div className="grid grid-cols-3 gap-4 md:gap-6 lg:gap-8 w-full md:w-auto md:max-w-2xl lg:max-w-3xl">


              <div className="text-center text-white">
                <div className="mb-2 md:mb-4 flex justify-center">
                  <img 
                    src={Counter1}
                    alt="Lives Touched" 
                    className="mx-auto h-16 md:h-20 lg:h-24 w-16 md:w-20 lg:w-24 object-contain"
                  />
                </div>
                <h3 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-ElMessiri mb-1 md:mb-2 tabular-nums" style={{ minWidth: '140px' }}>
                  {counterValues.livesTouched.toLocaleString()}+
                </h3>
                <p className="text-xs md:text-sm lg:text-base text-gray-200">Lives Touched</p>
              </div>


              <div className="text-center text-white border-x border-white/30 px-2">
                <div className="mb-2 md:mb-4 flex justify-center">
                  <img 
                    src={Counter2}
                    alt="Expert Care" 
                    className="mx-auto h-16 md:h-20 lg:h-24 w-16 md:w-20 lg:w-24 object-contain"
                  />
                </div>
                <h3 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-ElMessiri mb-1 md:mb-2 tabular-nums">
                  {counterValues.expertCare}/7
                </h3>
                <p className="text-xs md:text-sm lg:text-base text-gray-200">Expert Care</p>
              </div>


              <div className="text-center text-white">
                <div className="mb-2 md:mb-4 flex justify-center">
                  <img 
                    src={Counter3}
                    alt="Private & Secure" 
                    className="mx-auto h-16 md:h-20 lg:h-24 w-16 md:w-20 lg:w-24 object-contain"
                  />
                </div>
                <h3 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-ElMessiri mb-1 md:mb-2 tabular-nums">
                  {counterValues.privateSecure}%
                </h3>
                <p className="text-xs md:text-sm lg:text-base text-gray-200">Private & Secure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}