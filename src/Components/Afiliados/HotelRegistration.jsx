import { useState } from "react";
import { Building2, Mail, Lock, MapPin, BadgeCheck } from "lucide-react";
import HotelDashboard from "./Dashboard/HotelDashboard";

export default function HotelRegistration() {
  const [step, setStep] = useState("register");
  const [hotelData, setHotelData] = useState({
    hotelName: "",
    totalRooms: "",
    email: "",
    password: "",
    address: "",
    phone: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setHotelData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep("success");
    setTimeout(() => setStep("dashboard"), 2500);
  };

  if (step === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 text-center">
        <div className="p-12 bg-white rounded-[3rem] shadow-xl max-w-md border border-slate-100">
          <div className="h-20 w-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <BadgeCheck size={40} />
          </div>
          <h2 className="text-3xl font-black text-slate-900">Account Created!</h2>
          <p className="text-slate-500 mt-4 leading-relaxed">
            Credentials for **{hotelData.hotelName}** are ready. <br/>
            Entering your management panel...
          </p>
        </div>
      </div>
    );
  }

  if (step === "dashboard") {
    return <HotelDashboard hotelData={hotelData} onLogout={() => setStep("register")} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans">
      <div className="max-w-2xl mx-auto bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
        <div className="bg-blue-600 p-12 text-white text-center">
          <Building2 className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-4xl font-black italic tracking-tighter uppercase">Hotel Partner</h1>
          <p className="text-blue-100 mt-2 font-medium">Expand your accommodation's reach.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-10 grid gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 h-4 w-4" />
                <input required name="email" type="email" value={hotelData.email} onChange={handleInputChange} placeholder="manager@hotel.com" className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl pl-12 pr-5 py-4 outline-none transition-all" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 h-4 w-4" />
                <input required name="password" type="password" value={hotelData.password} onChange={handleInputChange} placeholder="••••••••" className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl pl-12 pr-5 py-4 outline-none transition-all" />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Hotel Name</label>
              <input required name="hotelName" type="text" value={hotelData.hotelName} onChange={handleInputChange} placeholder="Royal Hotel" className="bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl px-6 py-4 outline-none transition-all" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Capacity (Rooms)</label>
              <input required name="totalRooms" type="number" value={hotelData.totalRooms} onChange={handleInputChange} placeholder="20" className="bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl px-6 py-4 outline-none transition-all" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Full Address</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 h-4 w-4" />
              <input required name="address" type="text" value={hotelData.address} onChange={handleInputChange} placeholder="Street, City, Province" className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl pl-12 pr-5 py-4 outline-none transition-all" />
            </div>
          </div>

          <button type="submit" className="mt-4 bg-blue-600 hover:bg-slate-900 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-blue-100 uppercase tracking-widest text-sm">
            Create Partner Account
          </button>
        </form>
      </div>
    </div>
  );
}