import { useEffect, useState } from "react";
import { 
  Building2, LayoutDashboard, BedDouble, 
  Users, LogOut, PlusCircle, TrendingUp, MapPin, Menu, X 
} from "lucide-react";

export default function HotelDashboard({ hotelData, onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 1. Bloqueia o scroll e limpa ao sair
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  // 2. Segurança: Se hotelData for undefined, mostra um carregamento simples
  if (!hotelData) {
    return (
      <div className="fixed inset-0 z-[200] bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="fixed inset-0 z-[100] min-h-screen bg-slate-50 flex overflow-hidden font-sans">
      
      {/* OVERLAY MOBILE */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 z-[110] md:hidden backdrop-blur-sm transition-opacity"
          onClick={closeMenu}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`
        fixed inset-y-0 left-0 z-[120] w-72 bg-white border-r border-slate-200 p-8 
        transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        flex flex-col h-full
      `}>
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl text-white">
              <Building2 size={24} />
            </div>
            <span className="font-black text-xl text-slate-900 tracking-tight">HOTEL.PRO</span>
          </div>
          <button onClick={closeMenu} className="md:hidden p-2 hover:bg-slate-100 rounded-full">
            <X size={24} className="text-slate-400" />
          </button>
        </div>
        
        <nav className="flex-1 space-y-2">
          <button onClick={closeMenu} className="flex items-center gap-4 w-full p-4 bg-blue-50 rounded-2xl font-bold text-blue-600 text-left">
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button onClick={closeMenu} className="flex items-center gap-4 w-full p-4 text-slate-400 hover:bg-slate-50 rounded-2xl transition-all font-semibold text-left">
            <BedDouble size={20} /> My Rooms
          </button>
          <button onClick={closeMenu} className="flex items-center gap-4 w-full p-4 text-slate-400 hover:bg-slate-50 rounded-2xl transition-all font-semibold text-left">
            <Users size={20} /> Bookings
          </button>
        </nav>

        <button 
          onClick={onLogout} 
          className="flex items-center gap-4 text-slate-400 p-4 hover:text-red-500 transition-all mt-auto font-bold border-t border-slate-50 pt-4"
        >
           <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto h-full pt-20 md:pt-10">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* BOTÃO HAMBURGER (Visível apenas no Mobile) */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-3 bg-white border border-slate-200 rounded-2xl text-slate-600 shadow-sm active:scale-95 transition-transform"
            >
              <Menu size={24} />
            </button>
            
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                Welcome, {hotelData.hotelName || "Partner"}
              </h1>
              <p className="hidden md:flex text-slate-500 font-medium items-center gap-2 mt-1">
                <MapPin size={14} className="text-blue-600" /> {hotelData.address}
              </p>
            </div>
          </div>

          {/* PERFIL (Canto superior direito) */}
          <div className="flex items-center gap-3 bg-white p-2 pr-4 rounded-2xl shadow-sm border border-slate-100 ml-auto md:ml-0">
            <div className="h-10 w-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-black">
              {hotelData.hotelName ? hotelData.hotelName[0].toUpperCase() : "H"}
            </div>
            <div className="hidden sm:block text-left text-nowrap">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Admin</p>
              <p className="text-xs font-bold text-slate-700">{hotelData.email}</p>
            </div>
          </div>
        </header>

        {/* CARDS DE ESTATÍSTICAS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
            <TrendingUp className="absolute right-6 bottom-6 h-20 w-20 text-blue-50 opacity-20 group-hover:scale-110 transition-transform" />
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2 relative">Capacity</p>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 relative">
              {hotelData.totalRooms || 0} Rooms
            </h3>
          </div>
          
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Bookings</p>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900">0</h3>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sm:col-span-2 lg:col-span-1">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Revenue</p>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900">$0.00</h3>
          </div>
        </div>

        {/* CTA SECTION */}
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-slate-100 text-center shadow-sm">
          <div className="max-w-md mx-auto">
            <PlusCircle className="h-12 w-12 md:h-16 md:w-16 text-blue-100 mx-auto mb-6" />
            <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 tracking-tight">Ready to list your rooms?</h3>
            <p className="text-slate-400 font-medium mb-8 text-sm md:text-base leading-relaxed">
              Your account for <span className="text-slate-900 font-bold">{hotelData.hotelName}</span> is active. 
              Start adding your room types to receive bookings.
            </p>
            <button className="w-full bg-slate-900 text-white px-10 py-4 md:py-5 rounded-2xl font-black hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 uppercase tracking-widest text-xs">
              Create First Listing
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}