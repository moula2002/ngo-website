import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, MapPin, Phone, Mail, 
  CheckCircle, Loader2, ArrowDown
} from 'lucide-react';

export default function TrishulaContact() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    message: "How can we help you today?" 
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", message: "How can we help you today?" });
      setTimeout(() => setSent(false), 6000);
    }, 2000);
  };

  return (
    // Changed background from dark gradient to pure white
    <section className="relative bg-white py-20 px-4 md:px-8 font-sans overflow-hidden">
      
      {/* Subtle Decorative Glow Effects (Adjusted for white background) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50/50 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-slate-900" // Text changed to dark
          >
            <div className="mb-10">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Get in Touch<span className="text-blue-600">.</span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                Whether you want to volunteer, donate, or just say hello, our team is ready to assist you in making an impact.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-8 mt-12">
              <ContactDetail 
                icon={<Phone className="text-blue-600" size={24} />}
                title="CALL SUPPORT"
                value="+91 74836 64359"
              />
              <ContactDetail 
                icon={<Mail className="text-blue-600" size={24} />}
                title="OFFICIAL EMAIL"
                value="trishulatrust@gmail.com"
              />
              <ContactDetail 
                icon={<MapPin className="text-blue-600" size={24} />}
                title="HEADQUARTERS"
                value="#215, 4th Cross, Cubbonpete Main Road, Bangalore, India 560002"
              />
            </div>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            // Changed card style for white background
            className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-200 shadow-xl"
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-16"
                >
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-200">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">Message Sent</h3>
                  <p className="text-slate-600 max-w-sm mx-auto">
                    Thank you for contacting Trishula Trust. Our team will get back to you shortly.
                  </p>
                  <button 
                    onClick={() => setSent(false)}
                    className="mt-8 text-blue-600 font-bold hover:text-blue-700 underline underline-offset-4 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-slate-900 mb-10 text-center md:text-left">
                    SEND A MESSAGE
                  </h3>
                  
                  <form onSubmit={onSubmit} className="space-y-8">
                    {/* Full Name Field */}
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-slate-500 block">
                        FULL NAME
                      </label>
                      <input 
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        placeholder="Your Name"
                        className="w-full bg-white border border-slate-300 rounded-xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all text-slate-900 placeholder:text-slate-400"
                      />
                    </div>

                    {/* Email Field */}
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-slate-500 block">
                        EMAIL ADDRESS
                      </label>
                      <input 
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({...form, email: e.target.value})}
                        placeholder="your@email.com"
                        className="w-full bg-white border border-slate-300 rounded-xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all text-slate-900 placeholder:text-slate-400"
                      />
                    </div>

                    {/* Message Field */}
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-slate-500 block">
                        MESSAGE
                      </label>
                      <textarea 
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({...form, message: e.target.value})}
                        className="w-full bg-white border border-slate-300 rounded-xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none text-slate-900 placeholder:text-slate-400"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={sending}
                      className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-200 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="animate-spin" size={20} /> 
                          Sending...
                        </>
                      ) : (
                        <>
                          Dispatch Message
                          <ArrowDown size={18} className="mt-0.5" />
                        </>
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* Contact Detail Component (Updated for white background) */
function ContactDetail({ icon, title, value }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center shrink-0 border border-blue-100">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-1">
          {title}
        </p>
        <p className="text-lg font-medium text-slate-900">
          {value}
        </p>
      </div>
    </div>
  );
}