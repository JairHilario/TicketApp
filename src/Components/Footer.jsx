import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Use this for smoother navigation
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon, 
  UserPlusIcon, 
  XMarkIcon, 
  BuildingOfficeIcon, 
  UserIcon 
} from "@heroicons/react/24/outline";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate(); // Hook for internal navigation
  
  const [showAffiliateModal, setShowAffiliateModal] = useState(false);

  // Updated function to use internal routing
const handleAffiliateChoice = (type) => {
  setShowAffiliateModal(false);
  if (type === "hotel") {
    navigate("/hotel-registration"); // ✅ rota correta
  } else {
    navigate("/driver-registration"); // ✅ rota correta
  }
  window.scrollTo(0, 0);
};

  return (
    <footer className="bg-slate-950 text-slate-300 mt-auto border-t border-slate-900 relative">
      <div className="container mx-auto px-6 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-black text-white">W</div>
            <span className="text-xl font-black text-white tracking-tight">WebPlatform<span className="text-blue-500 text-sm italic">Tickets</span></span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Revolutionizing travel and ticketing across Mozambique. We bridge the gap between unique experiences and seamless digital bookings.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer text-white">f</div>
            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer text-white">𝕏</div>
            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer text-white">in</div>
          </div>
        </div>

        {/* Partners */}
        <div>
          <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Our Partners</h3>
          <ul className="space-y-3 text-sm">
            {["MozBus Express", "Beira Shuttle", "Maputo Hotels Group", "Nampula Tourism"].map((partner) => (
              <li key={partner} className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">
                <span className="w-1 h-1 bg-blue-600 rounded-full"></span>
                {partner}
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Navigation</h3>
          <ul className="space-y-3 text-sm">
            {["Home", "Hotels", "Destinations", "About", "Contact"].map((link) => (
              <li key={link}>
                <a href={link === "Home" ? "/" : `#${link.toLowerCase()}`} className="text-slate-400 hover:text-white hover:translate-x-1 transition-all inline-block">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & CTA */}
        <div className="flex flex-col gap-6">
          <h3 className="text-white font-bold uppercase text-xs tracking-[0.2em]">Get in Touch</h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3 group cursor-pointer">
              <PhoneIcon className="h-5 w-5 text-blue-500 group-hover:scale-110 transition-transform" />
              <span className="text-slate-400 group-hover:text-white">+258 84 123 4567</span>
            </div>
            <div className="flex items-center gap-3 group cursor-pointer">
              <EnvelopeIcon className="h-5 w-5 text-blue-500 group-hover:scale-110 transition-transform" />
              <span className="text-slate-400 group-hover:text-white">support@wpt.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPinIcon className="h-5 w-5 text-blue-500" />
              <span className="text-slate-400">Maputo, Mozambique</span>
            </div>
          </div>

          <button 
            onClick={() => setShowAffiliateModal(true)}
            className="mt-2 group flex items-center justify-center gap-2 bg-slate-900 hover:bg-blue-600 border border-slate-800 hover:border-blue-500 text-white py-3 px-4 rounded-xl transition-all shadow-lg"
          >
            <UserPlusIcon className="h-5 w-5 text-blue-400 group-hover:text-white" />
            <span className="text-sm font-bold tracking-tight">Join as Affiliate</span>
          </button>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-900 py-8">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500 font-medium">
            &copy; {currentYear} WebPlatformTickets. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>

      {/* --- AFFILIATE CHOICE MODAL --- */}
      {showAffiliateModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-8 relative overflow-hidden text-slate-900">
            
            <button onClick={() => setShowAffiliateModal(false)} className="absolute top-6 right-6 p-1 hover:bg-slate-100 rounded-full transition-colors">
              <XMarkIcon className="h-6 w-6 text-slate-400" />
            </button>

            <div className="text-center mb-8">
              <h3 className="text-2xl font-black">Become a Partner</h3>
              <p className="text-slate-500 text-sm mt-2">Choose how you want to affiliate with our platform.</p>
            </div>

            <div className="grid gap-4">
              <button 
                onClick={() => handleAffiliateChoice("hotel")}
                className="group flex items-center gap-4 p-6 bg-slate-50 hover:bg-blue-600 rounded-3xl transition-all duration-300 border border-slate-100 text-left"
              >
                <div className="p-3 bg-white group-hover:bg-blue-500 rounded-2xl shadow-sm transition-colors">
                  <BuildingOfficeIcon className="h-8 w-8 text-blue-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="font-black group-hover:text-white text-lg leading-tight">I am a Hotel</p>
                  <p className="text-xs text-slate-500 group-hover:text-blue-100 mt-1">Offer stays and packages.</p>
                </div>
              </button>

              <button 
                onClick={() => handleAffiliateChoice("motorista")}
                className="group flex items-center gap-4 p-6 bg-slate-50 hover:bg-slate-900 rounded-3xl transition-all duration-300 border border-slate-100 text-left"
              >
                <div className="p-3 bg-white group-hover:bg-slate-700 rounded-2xl shadow-sm transition-colors">
                  <UserIcon className="h-8 w-8 text-blue-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="font-black group-hover:text-white text-lg leading-tight">I am a Driver</p>
                  <p className="text-xs text-slate-500 group-hover:text-slate-400 mt-1">Provide transport services.</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}