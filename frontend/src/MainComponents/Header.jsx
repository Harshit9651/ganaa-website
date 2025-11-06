import { useState } from "react";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { BiSolidPhoneCall } from "react-icons/bi";
import { Link } from "react-router-dom";
import Logo from '../assets/Images/GanaaLogo.png';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [centersOpen, setCentersOpen] = useState(false);

  return (
    <nav className=" w-full bg-primary-skin1 shadow-md z-50">
      <div className="max-w-7xl container mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex-shrink-0">
          <Link to="/">
            <img 
              src={Logo} 
              alt="Ganaa" 
              className="h-20 w-auto"
            />
          </Link>
        </div>

        <ul className="hidden lg:flex space-x-4 xl:space-x-6 font-medium items-center justify-center flex-1 mx-2 whitespace-nowrap text-sm xl:text-base">
          <li>
            <Link to="/" className="text-gray-700 hover:text-primary-green1 transition-colors">
              HOME
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-gray-700 hover:text-primary-green1 transition-colors">
              ABOUT US
            </Link>
          </li>
          <li>
            <Link to="/services" className="text-gray-700 hover:text-primary-green1 transition-colors">
              SERVICES
            </Link>
          </li>
          <li className="relative group">
            <button 
              className="flex items-center text-gray-700 hover:text-primary-green1 transition-colors"
              onClick={() => setCentersOpen(!centersOpen)}
            >
              <Link to="/centers" className="hover:text-primary-green1">
                CENTERS
              </Link>
            </button>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-48 bg-primary-skin1 shadow-lg rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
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
            <Link to="/blog" className="text-gray-700 hover:text-primary-green1 transition-colors">
              BLOG
            </Link>
          </li>
          <li>
            <Link to="/contact-us" className="text-gray-700 hover:text-primary-green1 transition-colors">
              GOT QUESTIONS?
            </Link>
          </li>
        </ul>

        <div className="flex-shrink-0 flex justify-end">
          <a 
            href="tel:+918750075006" 
            className="hidden lg:flex items-center bg-primary-green3 hover:bg-primary-brown2 text-white px-4 xl:px-6 py-3 rounded-lg  transition-colors text-sm xl:text-base whitespace-nowrap"
          >
            <BiSolidPhoneCall size={20} className="mr-2" />
            <span>+91 8750075006</span>
          </a>
        </div>

        <button
          className="lg:hidden text-green-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white shadow-md">
          <ul className="flex flex-col space-y-2 px-6 py-4 font-medium">
            <li>
              <Link to="/" className="block py-3 text-gray-700 hover:text-primary-green1" onClick={() => setOpen(false)}>
                HOME
              </Link>
            </li>
            <li>
              <Link to="/about" className="block py-3 text-gray-700 hover:text-primary-green1" onClick={() => setOpen(false)}>
                ABOUT US
              </Link>
            </li>
            <li>
              <Link to="/services" className="block py-3 text-gray-700 hover:text-primary-green1" onClick={() => setOpen(false)}>
                SERVICES
              </Link>
            </li>
            <li>
              <button 
                className="flex items-center py-3 text-gray-700 hover:text-primary-green1 w-full"
                onClick={() => setCentersOpen(!centersOpen)}
              >
                <Link to="/centers" className="block text-gray-700 hover:text-primary-green1" onClick={() => setOpen(false)}>
                  CENTERS
                </Link>
              </button>
              {centersOpen && (
                <div className="pl-4 mt-1">
                  <Link to="/centers#nature" className="block py-2 text-gray-600 hover:text-primary-green1" onClick={() => setOpen(false)}>
                    Nature
                  </Link>
                  <Link to="/centers#xanadu" className="block py-2 text-gray-600 hover:text-primary-green1" onClick={() => setOpen(false)}>
                    Xanadu
                  </Link>
                  <Link to="/centers#doorofhope" className="block py-2 text-gray-600 hover:text-primary-green1" onClick={() => setOpen(false)}>
                    Door of Hope
                  </Link>
                  <Link to="/centers#ganaagoa" className="block py-2 text-gray-600 hover:text-primary-green1" onClick={() => setOpen(false)}>
                    Ganaa Goa
                  </Link>
                </div>
              )}
            </li>
            <li>
              <Link to="/blog" className="block py-3 text-gray-700 hover:text-primary-green1" onClick={() => setOpen(false)}>
                BLOG
              </Link>
            </li>
            <li>
              <Link to="/contact-us" className="block py-3 text-gray-700 hover:text-primary-green1" onClick={() => setOpen(false)}>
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
  );
}