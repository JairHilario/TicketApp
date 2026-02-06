import { Target, Globe, Handshake, Users, Map, ShieldCheck } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Intro Header Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[2px] bg-blue-600"></span>
              <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">
                Our Identity
              </span>
            </div>
            
            <h3 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-6">
              Empowering your travels through <span className="text-blue-600">digital trust</span>.
            </h3>
            
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              <span className="font-bold text-slate-900">WebPlatformTickets</span> was established with a clear goal: 
              to transform how people experience travel and entertainment in Mozambique. We combine 
              cutting-edge technology with local expertise to offer a seamless booking platform.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="mt-1 p-1 bg-blue-100 rounded-md text-blue-600">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Secure Payments</p>
                  <p className="text-xs text-slate-500">Certified global standards</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 p-1 bg-blue-100 rounded-md text-blue-600">
                  <Users size={18} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">24/7 Support</p>
                  <p className="text-xs text-slate-500">Dedicated local team</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Visual Statistics Cards */}
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-6 relative z-10">
              <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-100 border border-slate-50 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
                  <Users size={28} />
                </div>
                <p className="text-3xl font-black text-slate-900">10k+</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Users</p>
              </div>
              
              <div className="bg-blue-600 p-8 rounded-[2rem] shadow-xl shadow-blue-200 flex flex-col items-center text-center mt-12">
                <div className="w-12 h-12 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-4">
                  <Map size={28} />
                </div>
                <p className="text-3xl font-black text-white">50+</p>
                <p className="text-xs font-bold text-blue-100 uppercase tracking-widest mt-1">Routes</p>
              </div>
            </div>
            {/* Background Decorative Element */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 -z-0"></div>
          </div>
        </div>

        {/* Mission, Vision, Values Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Mission Card */}
          <div className="group p-10 rounded-[2.5rem] bg-slate-50 border border-transparent hover:bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-100/40 transition-all duration-500">
            <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
              <Target size={30} strokeWidth={1.5} />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h4>
            <p className="text-slate-500 leading-relaxed">
              To simplify access to travel and events by providing a secure, intuitive digital platform that connects people to their next great adventure.
            </p>
          </div>

          {/* Vision Card */}
          <div className="group p-10 rounded-[2.5rem] bg-slate-50 border border-transparent hover:bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-100/40 transition-all duration-500">
            <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
              <Globe size={30} strokeWidth={1.5} />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h4>
            <p className="text-slate-500 leading-relaxed">
              To become the leading digital ecosystem for tourism and entertainment in Mozambique and across the African continent.
            </p>
          </div>

          {/* Values Card */}
          <div className="group p-10 rounded-[2.5rem] bg-slate-50 border border-transparent hover:bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-100/40 transition-all duration-500">
            <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
              <Handshake size={30} strokeWidth={1.5} />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4">Our Values</h4>
            <p className="text-slate-500 leading-relaxed">
              Integrity, innovation, and customer-centricity. We believe in transparency and building long-lasting trust with every booking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}