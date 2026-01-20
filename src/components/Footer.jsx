import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { Phone, Mail, Globe, MapPin, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ================= FOOTER ================= */}
      {/* Background color updated to match the image gradient */}
      <footer className="relative overflow-hidden bg-gradient-to-r from-[#0a1e5e] to-[#122c85] text-white border-t border-white/10">

        {/* GLOW EFFECTS - Enhanced for better contrast with the new blue */}
        <div className="pointer-events-none absolute -top-32 left-0 h-[24rem] w-[24rem] sm:h-[32rem] sm:w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.1),transparent)]" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-[22rem] w-[22rem] sm:h-[30rem] sm:w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(0,183,255,.12),transparent)]" />

        {/* CONTAINER */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-10 sm:py-14">

          {/* GRID */}
          <div className="grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">

            {/* BRAND */}
            <div>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <img
                  src={logo}
                  alt="Trishula Trust Logo"
                  className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover ring-2 ring-blue-300 shadow-xl"
                />
                <div className="text-center sm:text-left">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    TRISHULA TRUST
                  </h2>
                  <p className="text-sm sm:text-base text-blue-100 font-semibold opacity-90">
                    Educational & Charitable
                  </p>
                </div>
              </div>

              <p className="mt-4 text-base sm:text-lg text-blue-50 leading-relaxed text-center sm:text-left opacity-80">
                Empowering underprivileged children through education, nutrition
                and safety for a brighter future.
              </p>

              <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-2">
                {["80G Certified", "12A Registered", "CSR-1 Approved"].map((b) => (
                  <span
                    key={b}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/20"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-6 text-white border-b border-white/20 pb-2 inline-block">
                Quick Links
              </h3>
              <ul className="space-y-3 text-base sm:text-lg text-blue-50 text-center sm:text-left">
                {[
                  { name: "Home", path: "/" },
                  { name: "About Us", path: "/about" },
                  { name: "Causes", path: "/causes" },
                  { name: "Donate", path: "/donate" },
                  { name: "Contact", path: "/contact" },
                ].map((l) => (
                  <li key={l.name}>
                    <Link
                      to={l.path}
                      onClick={() => window.scrollTo(0, 0)}
                      className="hover:text-yellow-300 transition-colors duration-300 flex items-center justify-center sm:justify-start gap-2 group"
                    >
                      <span className="h-1 w-0 bg-yellow-300 transition-all duration-300 group-hover:w-2" />
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* LOCATION */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-6 text-white flex justify-center sm:justify-start items-center gap-2">
                <MapPin size={22} className="text-yellow-400" /> Our Location
              </h3>

              <p className="text-base sm:text-lg text-blue-50 mb-4 text-center sm:text-left leading-snug">
                Trishula Trust <br />
                #215, 4th Cross, Cubbonpete Main Road, Bangalore, India 560002<br />
              </p>

              <div className="overflow-hidden rounded-xl border border-white/20 shadow-2xl">
             <iframe
  title="Trishula Trust Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.192216012267!2d77.5586352!3d12.9609102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15e1e3b8f1c7%3A0x7d5f3c9c9c8f9e9a!2sCubbonpet%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1700000000000"
  width="100%"
  height="160"
  style={{ border: 0, filter: "grayscale(0.2) contrast(1.1)" }}
  allowFullScreen
  loading="lazy"
/>

              </div>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-6 text-white text-center sm:text-left">
                Contact Us
              </h3>

              <ul className="space-y-4 text-base sm:text-lg text-blue-50">
                <li className="flex justify-center sm:justify-start items-center gap-3 group">
                  <div className="p-2 bg-white/10 rounded-lg group-hover:bg-yellow-400/20 transition-colors">
                    <Phone size={20} className="text-yellow-400" />
                  </div>
                  <span className="hover:text-yellow-300 transition-colors">+91 74836 64359</span>
                </li>
                <li className="flex justify-center sm:justify-start items-center gap-3 group">
                  <div className="p-2 bg-white/10 rounded-lg group-hover:bg-yellow-400/20 transition-colors">
                    <Mail size={20} className="text-yellow-400" />
                  </div>
                  <span className="hover:text-yellow-300 transition-colors">trishulatrust@gmail.com</span>
                </li>
                <li className="flex justify-center sm:justify-start items-center gap-3 group">
                  <div className="p-2 bg-white/10 rounded-lg group-hover:bg-yellow-400/20 transition-colors">
                    <Globe size={20} className="text-yellow-400" />
                  </div>
                  <span className="hover:text-yellow-300 transition-colors">www.trishulatrust.org</span>
                </li>
              </ul>

              <div className="mt-6 p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm text-center sm:text-left shadow-inner">
                <p className="font-bold text-lg text-white flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-xl">🧾</span> 80G Tax Benefit
                </p>
                <p className="text-sm mt-1 text-blue-100 opacity-80 italic">
                  Donations are eligible for tax exemption under Section 80G.
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/20 pt-6 text-sm sm:text-base text-blue-200">
            <p>© {new Date().getFullYear()} Trishula Trust. All rights reserved.</p>
            <div className="flex items-center gap-2">
               <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
               <span className="px-4 py-1.5 rounded-full bg-black/20 text-white font-medium ring-1 ring-white/10 backdrop-blur-md">
                 Powered by Innometrics Tech
               </span>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= SCROLL TO TOP ================= */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-10 right-5 z-50 bg-yellow-400 hover:bg-yellow-500 text-[#0a1e5e] p-3 rounded-full shadow-[0_0_20px_rgba(253,224,71,0.3)] transition-all duration-300 hover:scale-110 active:scale-95"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} strokeWidth={3} />
        </button>
      )}
    </>
  );
}