import React, { useState, useEffect, useRef } from "react";
import {
  Shield, Loader2, QrCode, Lock, Award, User, Mail, Phone, MapPin, Globe,
  MessageSquare, Heart, IndianRupee, Gift, Star, CheckCircle
} from "lucide-react";
import logo from "../assets/logo.png"

export default function DonateForm() {
  const [formData, setFormData] = useState({
    amount: "5000",
    name: "",
    email: "",
    phone: ""
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeAmount, setActiveAmount] = useState("5000");

  const amountOptions = [
    { value: "1000", label: "₹1,000" },
    { value: "2500", label: "₹2,500" },
    { value: "5000", label: "₹5,000", },
    { value: "10000", label: "₹10,000" },
    { value: "25000", label: "₹25,000" }
  ];

  // Razorpay Live Key ID
  const RZP_KEY_ID = "rzp_live_S2AKXydeqCgpQh";

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmountClick = (amount) => {
    setActiveAmount(amount);
    setFormData({ ...formData, amount });
  };

  const handlePayment = () => {
    const { amount, name, email, phone } = formData;

    if (!amount || amount <= 0) {
      alert("Please enter a valid amount!");
      return;
    }
    if (!name || !email || !phone) {
      alert("Please fill all the details!");
      return;
    }

    setIsProcessing(true);

    const options = {
      key: RZP_KEY_ID,
      amount: parseInt(amount) * 100,
      currency: "INR",
      name: "Trishula Trust",
      description: "Direct Donation for Child Education",
      image: "https://i.imgur.com/your-logo-here.png",
      handler: function (response) {
        // Show success message
        const successIcon = document.createElement('div');
        successIcon.innerHTML = `
          <div class="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
            <div class="bg-white rounded-3xl p-8 max-w-md mx-4 shadow-2xl">
              <div class="flex flex-col items-center">
                <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <svg class="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 class="text-2xl font-bold text-gray-900 mb-2">Donation Successful!</h3>
                <p class="text-gray-600 text-center mb-6">Thank you for your generous contribution.</p>
                <div class="bg-gray-50 rounded-xl p-4 w-full mb-6">
                  <p class="text-sm text-gray-500">Transaction ID</p>
                  <p class="font-mono text-gray-900">${response.razorpay_payment_id}</p>
                </div>
                <button 
                  onclick="this.parentElement.parentElement.parentElement.remove()"
                  class="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        `;
        document.body.appendChild(successIcon);
        setIsProcessing(false);
      },
      prefill: {
        name: name,
        email: email,
        contact: phone,
      },
      theme: {
        color: "#2563eb",
        backdrop_color: "#111827"
      },
      modal: {
        ondismiss: function () {
          setIsProcessing(false);
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans flex flex-col items-center justify-center p-4 md:p-8">
      {/* Header */}
      <div className="relative z-10 mb-8 md:mb-12 text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <img
            src={logo}
            alt="Trishula Trust Logo"
            className="h-20 w-40 object-contain"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase mb-2">
          Trishula <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Trust</span>
        </h1>
        <div className="flex items-center justify-center gap-2">
          <p className="text-blue-600 font-bold text-sm tracking-[0.3em] uppercase">
            Educational & Charitable
          </p>
          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
        </div>
      </div>

      {/* Main Card */}
      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-12 bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
        {/* Left Side: Contact & Info */}
        <div className="md:col-span-5 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-8 md:p-12 text-white">
          <div>
            <h2 className="text-2xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300 italic">
                Join Our Mission
              </span>
              <Gift className="inline-block ml-3 w-6 h-6 text-yellow-400" />
            </h2>
            <p className="text-slate-300 leading-relaxed mb-10 text-lg">
              Your contribution directly supports child education and social welfare programs in Hyderabad and surrounding regions. Every rupee makes a difference.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3 rounded-xl text-blue-300">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">Address</p>
                  <p className="text-sm text-slate-200">#215, 4th Cross, Cubbonpete Main Road, Bangalore, India 560002</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3 rounded-xl text-blue-300">
                  <MessageSquare size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">Contact</p>
                  <p className="text-sm text-slate-200">+91 74836 64359</p>
                  <p className="text-sm text-slate-200 underline">trishulatrust@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3 rounded-xl text-blue-300">
                  <Globe size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">Website</p>
                  <p className="text-sm text-slate-200">www.trishulatrust.org</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex justify-between items-center">
              <div className="text-center">
                <Shield className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <span className="text-xs text-slate-400">Secure</span>
              </div>
              <div className="text-center">
                <Award className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <span className="text-xs text-slate-400">Trusted</span>
              </div>
              <div className="text-center">
                <Lock className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <span className="text-xs text-slate-400">Encrypted</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="md:col-span-7 p-8 md:p-12 bg-gradient-to-br from-white to-blue-50">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl font-bold text-slate-900">Payment Details</h2>

            </div>
            <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mt-2 rounded-full"></div>
          </div>

          <div className="space-y-8">
            {/* Quick Amount Selection */}
            <div className="space-y-4">
              <label className="text-slate-700 font-semibold flex items-center gap-2">
                <IndianRupee className="w-4 h-4" />
                Quick Select Amount
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {amountOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAmountClick(option.value)}
                    className={`relative py-3 rounded-xl font-semibold transition-colors duration-200 ${activeAmount === option.value
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                  >
                    {option.popular && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-[10px] px-2 py-1 rounded-full whitespace-nowrap">
                          <Star className="w-2 h-2 inline mr-1" />
                          Popular
                        </div>
                      </div>
                    )}
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount Input */}
            <div className="grid grid-cols-3 items-center gap-4">
              <label className="text-slate-700 font-semibold flex items-center gap-2">
                Custom Amount
              </label>
              <div className="col-span-2 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-900 font-bold">
                  <IndianRupee className="w-5 h-5" />
                </span>
                <input
                  name="amount"
                  type="number"
                  value={formData.amount}
                  onChange={handleChange}
                  className="w-full border-2 border-slate-200 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-slate-700 font-semibold text-lg bg-white"
                  placeholder="Enter Amount"
                  min="1"
                />
              </div>
            </div>

            {/* Personal Details */}
            <div className="space-y-6">
              <div className="grid grid-cols-3 items-center gap-4">
                <label className="text-slate-700 font-semibold flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name
                </label>
                <div className="col-span-2">
                  <input
                    name="name"
                    type="text"
                    onChange={handleChange}
                    className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-slate-700 bg-white"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 items-center gap-4">
                <label className="text-slate-700 font-semibold flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address
                </label>
                <div className="col-span-2">
                  <input
                    name="email"
                    type="email"
                    onChange={handleChange}
                    className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-slate-700 bg-white"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 items-center gap-4">
                <label className="text-slate-700 font-semibold flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number
                </label>
                <div className="col-span-2">
                  <input
                    name="phone"
                    type="tel"
                    onChange={handleChange}
                    className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-slate-700 bg-white"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-8">
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="relative w-full bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 text-white py-5 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-colors flex items-center justify-center gap-3 shadow-xl shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    Processing...
                  </>
                ) : (
                  <>
                    <Heart className="w-6 h-6 fill-white" />
                    Donate Now
                    <QrCode size={20} />
                  </>
                )}
              </button>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 mt-6">
                <Lock className="w-4 h-4 text-green-600" />
                <p className="text-xs text-slate-500 font-semibold tracking-wider">
                  Secured by Razorpay • 256-bit SSL Encryption
                </p>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-slate-600">Live Connection</span>
              </div>
              <div className="text-xs text-slate-500 text-right">
                <span className="font-semibold">No fees</span> for donors
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}