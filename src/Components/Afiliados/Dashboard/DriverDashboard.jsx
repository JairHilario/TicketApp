import { useEffect, useState } from "react";
import { 
  Truck, LayoutDashboard, Calendar, LogOut, 
  UserCircle, BarChart3, TrendingUp, Menu, X, 
  Ticket, Map, Wallet, History, Settings, CheckCircle2
} from "lucide-react";

export default function DriverDashboard({ driverData, onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard'); // Estado que controla o que aparece na tela

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  if (!driverData) return null;

  const closeMenu = () => setIsMobileMenuOpen(false);

  // Itens da Sidebar
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sell', label: 'Vender Bilhete', icon: Ticket, color: 'text-green-500' },
    { id: 'trips', label: 'Minhas Viagens', icon: Map },
    { id: 'earnings', label: 'Ganhos e Carteira', icon: Wallet },
  ];

  // --- SUB-COMPONENTES PARA CADA TELA ---

  const RenderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Saldo Hoje" value="0.00 MT" color="text-green-600" />
        <StatCard title="Bilhetes" value="0" />
        <StatCard title="Semana" value="0.00 MT" color="text-blue-600" />
        <StatCard title="Rating" value="5.0 ★" color="text-orange-500" />
      </div>
      
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm text-center py-20">
        <BarChart3 className="mx-auto h-12 w-12 text-slate-200 mb-4" />
        <p className="text-slate-400 font-bold">Nenhuma atividade recente encontrada.</p>
      </div>
    </div>
  );

  const RenderSellTicket = () => (
    <div className="max-w-2xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl">
        <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
          <Ticket className="text-green-500" /> Emitir Passagem
        </h2>
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-black uppercase text-slate-400 ml-4">Tipo de Tarifa</label>
            <div className="grid grid-cols-2 gap-4 mt-1">
              <button className="p-6 rounded-3xl border-2 border-blue-600 bg-blue-50 text-blue-600 font-black">Normal (50MT)</button>
              <button className="p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-200 font-black text-slate-600">Estudante (25MT)</button>
            </div>
          </div>
          <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-green-600 transition-all">
            Confirmar Pagamento
          </button>
        </div>
      </div>
    </div>
  );

  const RenderEarnings = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-slate-900 p-10 rounded-[3rem] text-white">
        <p className="text-white/50 font-bold uppercase text-xs">Total acumulado para saque</p>
        <h2 className="text-5xl font-black mt-2">0.00 <span className="text-lg text-blue-400">MT</span></h2>
        <button className="mt-8 px-8 py-3 bg-blue-500 rounded-xl font-black uppercase text-xs hover:bg-blue-400 transition-all">
          Levantar Dinheiro (M-Pesa)
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] min-h-screen bg-slate-50 flex overflow-hidden font-sans">
      
      {/* MOBILE TOP BAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-slate-900 px-4 flex items-center justify-between z-[110]">
        <div className="flex items-center gap-2 text-white"><Truck size={20} /><span className="font-black italic">MOVIT</span></div>
        <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 bg-white/10 rounded-xl text-white"><Menu size={24} /></button>
      </div>

      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-[130] w-72 bg-slate-900 text-white p-6 transition-transform duration-300 md:relative md:translate-x-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} flex flex-col h-full`}>
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex items-center gap-3"><Truck className="text-blue-500" /><span className="font-black italic text-2xl">MOVIT</span></div>
          <button onClick={closeMenu} className="md:hidden text-slate-400"><X size={24} /></button>
        </div>
        
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); closeMenu(); }}
              className={`flex items-center gap-4 w-full p-4 rounded-2xl font-bold transition-all ${activeTab === item.id ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:bg-white/5"}`}
            >
              <item.icon size={20} /> {item.label}
            </button>
          ))}
        </nav>

        <button onClick={onLogout} className="flex items-center gap-4 text-red-400 p-4 font-bold border-t border-white/10 mt-auto"><LogOut size={20} /> Sair</button>
      </aside>

      {/* CONTEÚDO DINÂMICO */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto pt-20 md:pt-10">
        <header className="mb-10">
          <h1 className="text-3xl font-black text-slate-900 capitalize">{activeTab.replace('dashboard', 'Início')}</h1>
          <p className="text-slate-500">Viatura: <span className="font-bold text-slate-700">{driverData.licensePlate}</span></p>
        </header>

        {/* Lógica de Troca de Telas */}
        {activeTab === 'dashboard' && <RenderDashboard />}
        {activeTab === 'sell' && <RenderSellTicket />}
        {activeTab === 'earnings' && <RenderEarnings />}
        {activeTab === 'trips' && (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <Map className="mx-auto h-12 w-12 text-slate-200 mb-4" />
            <p className="text-slate-400 font-bold">Nenhuma rota ativa no momento.</p>
          </div>
        )}
      </main>
    </div>
  );
}

// Componente auxiliar para os cards pequenos
function StatCard({ title, value, color = "text-slate-900" }) {
  return (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
      <p className="text-slate-400 text-[10px] font-black uppercase mb-1">{title}</p>
      <h3 className={`text-2xl font-black ${color}`}>{value}</h3>
    </div>
  );
}