import { useState } from "react";
import { Truck, Mail, Lock, BadgeCheck, Phone, User, Calendar } from "lucide-react";
import DriverDashboard from "./Dashboard/DriverDashboard"; // Vamos criar este a seguir

export default function DriverRegistration() {
  const [step, setStep] = useState("register");
  const [driverData, setDriverData] = useState({
    fullName: "",
    email: "",
    password: "",
    licensePlate: "",
    vehicleType: "Minivan (15 seats)",
    phone: "",
    experience: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDriverData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setStep("success");
    setTimeout(() => setStep("dashboard"), 2500);
  };

  if (step === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 text-center">
        <div className="p-12 bg-white rounded-[3rem] shadow-xl max-w-md border border-slate-100">
          <BadgeCheck className="h-20 w-20 text-blue-500 mx-auto mb-6 animate-bounce" />
          <h2 className="text-3xl font-black text-slate-900">Profile Created!</h2>
          <p className="text-slate-500 mt-4 leading-relaxed">
            Welcome to the team, **{driverData.fullName.split(' ')[0]}**. <br/>
            Redirecting to your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (step === "dashboard") {
    return <DriverDashboard driverData={driverData} onLogout={() => setStep("register")} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans">
      <div className="max-w-2xl mx-auto bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
        <div className="bg-slate-900 p-12 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
            <Truck size={200} />
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter mb-2 relative">MOVIT PARTNER</h1>
          <p className="text-slate-400 font-medium relative uppercase tracking-widest text-xs">Drive with us. Earn with us.</p>
        </div>

        <form onSubmit={handleRegister} className="p-10 grid gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Access Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 h-4 w-4" />
                <input required name="email" type="email" value={driverData.email} onChange={handleInputChange} placeholder="driver@example.com" className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl pl-12 pr-5 py-4 outline-none transition-all" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 h-4 w-4" />
                <input required name="password" type="password" value={driverData.password} onChange={handleInputChange} placeholder="••••••••" className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl pl-12 pr-5 py-4 outline-none transition-all" />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
              <input required name="fullName" type="text" value={driverData.fullName} onChange={handleInputChange} placeholder="John Doe" className="bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl px-6 py-4 outline-none transition-all" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">License Plate</label>
              <input required name="licensePlate" type="text" value={driverData.licensePlate} onChange={handleInputChange} placeholder="ABC-123-MC" className="bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl px-6 py-4 outline-none transition-all" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Contact Phone</label>
              <input required name="phone" type="tel" value={driverData.phone} onChange={handleInputChange} placeholder="+258..." className="bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl px-6 py-4 outline-none transition-all" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Experience (Years)</label>
              <input required name="experience" type="number" value={driverData.experience} onChange={handleInputChange} placeholder="5" className="bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl px-6 py-4 outline-none transition-all" />
            </div>
          </div>

          <button type="submit" className="mt-4 bg-slate-900 hover:bg-blue-600 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-slate-200 uppercase tracking-widest text-sm">
            Create Driver Account
          </button>
        </form>
      </div>
    </div>
  );
}