// src/pages/Home.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Heart, ArrowRight, Phone, Mail, MapPin, Star, Send, Loader2, CheckCircle
} from "lucide-react";

// home banner images
import homebanner from "../assets/home banner/home banner.jpg"
import homebanner2 from "../assets/home banner/home banner2.jpg"
import homebanner3 from "../assets/home banner/home banner3.jpg"
import homebanner4 from "../assets/home banner/home banner4.jpg"
import homebanner5 from "../assets/home banner/home banner5.jpg"

// home about images
import homeabout from "../assets/home about/home about.jpg"
import homeabout2 from "../assets/home about/home about2.jpg"
import homeabout3 from "../assets/home about/home about3.jpg"
import homeabout4 from "../assets/home about/home about4.jpg"
import homeabout5 from "../assets/home about/home about5.jpg"

// home causes images
import homecauses from "../assets/home causes/home causes.jpg"
import homecauses1 from "../assets/home causes/home causes1.jpg"
import homecauses2 from "../assets/home causes/home causes2.jpg"
import homecauses3 from "../assets/home causes/home causes3.jpg"
import homecauses4 from "../assets/home causes/home causes4.jpg"

// home donate images
import homedonate from "../assets/home donate/home donate.jpg"
import homedonate2 from "../assets/home donate/home donate2.jpg"
import homedonate3 from "../assets/home donate/home donate3.jpg"
import homedonate4 from "../assets/home donate/home donate4.jpg"
import homedonate5 from "../assets/home donate/home donate5.jpg"


export default function Home() {
  // Form State for Contact Section
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSent(false), 5000);
    }, 2000);
  };

  const missions = [
    { img: homecauses,  title: "Education" },
    { img: homecauses1, title: "Health" },
    { img: homecauses2, title: "Safety" },
    { img: homecauses3, title: "Nutrition" },
    { img: homecauses4, title: "Voices" }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1a1a1a] font-sans selection:bg-amber-500">
      
      {/* --- 1. HERO --- */}
      <section className="relative h-[110vh] md:h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0 grid grid-cols-2 md:grid-cols-5 opacity-40">
          <img src={homebanner} className="h-full w-full object-cover border-r border-white/5" alt="H1" />
          <img src={homebanner2} className="h-full w-full object-cover border-r border-white/5 hidden md:block" alt="H2" />
          <img src={homebanner3} className="h-full w-full object-cover border-r border-white/5" alt="H3" />
          <img src={homebanner4} className="h-full w-full object-cover border-r border-white/5 hidden md:block" alt="H4" />
          <img src={homebanner5} className="h-full w-full object-cover" alt="H5" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#FDFCFB] via-transparent to-black/80"></div>

        <div className="relative z-10 w-full max-w-[1400px] px-6">
          <h1 className="text-[12vw] md:text-[9vw] font-serif leading-[0.8] tracking-tighter text-white">
            THE <span className="text-amber-500 italic">FUTURE</span> <br /> OF INDIA.
          </h1>
          <p className="text-xl md:text-3xl font-light text-white/80 mt-10 max-w-2xl leading-relaxed">
            Protecting the childhood of millions through elite systems of care.
          </p>
          <Link to="/donate" className="mt-12 inline-flex items-center gap-4 bg-amber-500 text-black px-12 py-6 rounded-full text-xl font-bold hover:scale-105 transition-all">
            ACT NOW <ArrowRight />
          </Link>
        </div>
      </section>

      {/* --- 2. ABOUT --- */}
      <section className="py-24 md:py-40 px-6">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-20">
          <div className="grid grid-cols-2 gap-4">
            <img src={homeabout} className="rounded-2xl h-60 w-full object-cover mt-20 shadow-xl" alt="A1" />
            <img src={homeabout2} className="rounded-2xl h-80 w-full object-cover shadow-xl" alt="A2" />
            <img src={homeabout3} className="rounded-2xl h-80 w-full object-cover -mt-20 shadow-xl" alt="A3" />
            <img src={homeabout4} className="rounded-2xl h-60 w-full object-cover shadow-xl" alt="A4" />
            <div className="col-span-2 relative">
                <img src={homeabout5} className="rounded-3xl h-64 w-full object-cover shadow-2xl" alt="A5" />
                <div className="absolute inset-0 bg-black/20 rounded-3xl"></div>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-sm uppercase tracking-[0.5em] font-bold text-amber-600 mb-6">4 Decades of Excellence</h2>
            <h3 className="text-6xl md:text-8xl font-serif mb-8 leading-none">Our Legacy.</h3>
            <p className="text-2xl text-slate-600 font-light leading-relaxed mb-10">
              Trishula Trust provides premium education and medical safety nets for children across 19 Indian states. We transform lives with surgical precision.
            </p>
            <Link to="/about" className="text-2xl font-bold border-b-4 border-amber-500 pb-2 w-fit hover:text-amber-600 transition-all">VIEW STORY</Link>
          </div>
        </div>
      </section>

      {/* --- 3. CAUSES --- */}
      <section className="py-24 bg-slate-950 text-white px-6">
        <div className="max-w-[1400px] mx-auto">
          <h3 className="text-5xl md:text-7xl font-serif mb-20 text-center">Critical Missions</h3>
          <div className="grid md:grid-cols-5 gap-4 h-[600px]">
            {missions.map((m, i) => (
              <div key={i} className="relative group overflow-hidden rounded-2xl cursor-pointer">
                {/* Fixed Image Source */}
                <img src={m.img} className="h-full w-full object-cover group-hover:scale-110 transition-all duration-700 opacity-50 group-hover:opacity-100" alt={m.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xl font-serif">{m.title}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/causes" className="text-amber-500 uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2">VIEW ALL INITIATIVES <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      {/* --- 4. DONATE PATRONAGE --- */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2 space-y-10">
              <h2 className="text-7xl font-serif">Impact is <br/><span className="italic text-amber-600">The Ultimate Luxury.</span></h2>
              <p className="text-xl text-slate-500 font-light leading-relaxed">Your patronage funds classrooms, medical bills, and safe-houses. Join us in making a difference.</p>
              <div className="flex gap-4">
                  {[1500, 3000, 5000].map(amt => (
                   <Link key={amt} to="/donate" className="flex-1 text-center py-6 border border-slate-200 rounded-2xl hover:border-amber-500 hover:bg-amber-50 transition-all">
                     <p className="text-xs uppercase tracking-widest text-slate-400">INR</p>
                     <p className="text-2xl font-bold">₹{amt}</p>
                   </Link>
                  ))}
              </div>
              <Link to="/donate" className="block text-center bg-slate-900 text-white py-6 rounded-2xl font-bold text-xl hover:bg-amber-600 transition-all shadow-xl">DONATE NOW</Link>
            </div>
            <div className="w-full md:w-1/2 relative h-[500px]">
                <img src={homedonate} className="absolute top-0 right-0 w-64 h-80 object-cover rounded-3xl shadow-2xl z-10 hover:scale-105 transition-all" alt="D1" />
                <img src={homedonate2} className="absolute top-20 right-40 w-64 h-80 object-cover rounded-3xl shadow-2xl z-20 hover:scale-105 transition-all hidden md:block" alt="D2" />
                <img src={homedonate3} className="absolute bottom-0 right-20 w-64 h-80 object-cover rounded-3xl shadow-2xl z-30 hover:scale-105 transition-all" alt="D3" />
                <img src={homedonate4} className="absolute top-10 left-0 w-48 h-64 object-cover rounded-3xl shadow-2xl z-0 opacity-40" alt="D4" />
                <img src={homedonate5} className="absolute bottom-10 left-20 w-48 h-64 object-cover rounded-3xl shadow-2xl z-0 opacity-40 hidden md:block" alt="D5" />
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. CONTACT --- */}
      <section className="py-24 px-6 bg-[#0a0a0a] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-[1300px] mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h3 className="text-6xl font-serif leading-tight">Get in <br/><span className="text-amber-500 italic">Touch.</span></h3>
                <p className="text-slate-400 mt-6 text-lg font-light leading-relaxed max-w-md">
                  Whether you want to volunteer, donate, or just say hello, our team is ready to assist you.
                </p>
              </div>
              <div className="space-y-4">
                <a href="tel:+917483664359" className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-[32px] hover:bg-white/[0.08] hover:border-amber-500/50 transition-all group">
                  <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-black">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-1">Call Support</p>
                    <p className="text-xl font-medium">+91 74836 64359</p>
                  </div>
                </a>
                <a href="mailto:trishulatrust@gmail.com" className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-[32px] hover:bg-white/[0.08] hover:border-amber-500/50 transition-all group">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-amber-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-1">Official Email</p>
                    <p className="text-xl font-medium">trishulatrust@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-[48px] p-8 md:p-14 shadow-2xl relative overflow-hidden">
                <div className="mb-10 text-center">
                  <h4 className="text-3xl font-serif text-black uppercase">Send a Message</h4>
                  <div className="h-1 w-12 bg-amber-500 mx-auto mt-4 rounded-full"></div>
                </div>

                {isSent ? (
                  <div className="py-12 text-center space-y-6">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle size={44} />
                    </div>
                    <h5 className="text-2xl font-bold text-black">Message Received!</h5>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <input 
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        type="text" 
                        placeholder="Your Name" 
                        className="w-full bg-slate-50 border-2 border-transparent focus:border-amber-500 py-5 px-8 rounded-3xl text-black" 
                      />
                      <input 
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        type="email" 
                        placeholder="your@email.com" 
                        className="w-full bg-slate-50 border-2 border-transparent focus:border-amber-500 py-5 px-8 rounded-3xl text-black" 
                      />
                    </div>
                    <textarea 
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      placeholder="How can we help?" 
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-amber-500 py-5 px-8 rounded-[32px] h-40 text-black resize-none"
                    ></textarea>
                    <button 
                      disabled={isSending}
                      type="submit" 
                      className="w-full py-6 bg-black text-white font-bold rounded-full flex items-center justify-center gap-3 hover:bg-amber-600 transition-all"
                    >
                      {isSending ? <>Sending... <Loader2 className="animate-spin" /></> : <>Dispatch Message <Send size={20} /></>}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 text-center bg-white border-t border-slate-100">
         <Star className="mx-auto mb-6 text-amber-500" fill="currentColor" />
         <p className="text-slate-400 text-xs tracking-[1em] uppercase">Trishula Trust • Foundation of Hope</p>
      </footer>
    </div>
  );
}