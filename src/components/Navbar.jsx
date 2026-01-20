import React, { useState, useEffect } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Causes", path: "/causes" },
    { name: "Donate", path: "/donate" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 font-sans">
      {/* ================= TOP BAR ================= */}
      <div className="bg-gradient-to-r from-[#1a237e] to-[#283593] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
          <div className="flex gap-5">
            <a href="mailto:trishulatrust@gmail.com" className="flex items-center gap-2 hover:text-yellow-300">
              <FiMail className="text-yellow-300" />
              trishulatrust@gmail.com
            </a>
            <a href="tel:+917483664359" className="flex items-center gap-2 hover:text-yellow-300">
              <FiPhone className="text-yellow-300" />
              +91 74836 64359
            </a>
          </div>

          <div className="flex gap-4 text-lg">
            <FaFacebookF className="hover:text-yellow-300 cursor-pointer" />
            <FaTwitter className="hover:text-yellow-300 cursor-pointer" />
            <FaInstagram className="hover:text-yellow-300 cursor-pointer" />
            <FaLinkedinIn className="hover:text-yellow-300 cursor-pointer" />
            <FaYoutube className="hover:text-yellow-300 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}
      <nav
        className={`transition-all duration-300 backdrop-blur ${
          scrolled ? "bg-white/95 shadow-lg py-2" : "bg-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* LOGO */}
            <Link to="/" className="flex items-center gap-4">
              <img
                src={logo}
                alt="Trishula Trust"
                className={`transition-all duration-300 ${
                  scrolled ? "h-14" : "h-20"
                }`}
              />
              <div>
                <h1 className="text-xl md:text-2xl font-extrabold text-blue-900">
                  TRISHULA TRUST
                </h1>
                <p className="text-sm text-blue-700 font-semibold">
                  Educational & Charitable
                </p>
              </div>
            </Link>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-lg font-semibold transition ${
                    location.pathname === link.path
                      ? "text-blue-800"
                      : "text-gray-700 hover:text-blue-700"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all duration-300 ${
                      location.pathname === link.path
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}

          =
            </div>

            {/* MOBILE TOGGLE */}
            <button
              className="lg:hidden text-3xl font-bold text-gray-800"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* MOBILE SLIDE MENU */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              menuOpen ? "max-h-[500px] opacity-100 mt-4" : "max-h-0 opacity-0"
            }`}
          >
            <div className="bg-white rounded-xl shadow-lg border">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-6 py-4 text-lg font-semibold text-gray-800 hover:bg-blue-50"
                >
                  {link.name}
                </Link>
              ))}
              
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
