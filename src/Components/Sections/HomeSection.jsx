import { useState } from "react";

export default function HomeSection() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState(1);
  const [ac, setAc] = useState("yes");
  const [classType, setClassType] = useState("regular");
  const [vehicle, setVehicle] = useState("bus");
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    const mockResults = [
      {
        id: 1,
        company: "MozBus Express",
        from: from || "Maputo",
        to: to || "Beira",
        date: date || "2024-12-20",
        duration: "08h 30m",
        price: "$45.00",
        vehicle,
        ac: "Yes",
        classType: "Executive",
        departure: "08:00 AM",
        arrival: "04:30 PM",
      },
      {
        id: 2,
        company: "Beira Shuttle",
        from: from || "Maputo",
        to: to || "Beira",
        date: date || "2024-12-20",
        duration: "09h 00m",
        price: "$35.00",
        vehicle: "Minivan",
        ac: "No",
        classType: "Standard",
        departure: "09:30 AM",
        arrival: "06:30 PM",
      },
    ];
    setResults(mockResults);
  };

  return (
    <section id="home" className="min-h-screen py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Travel with <span className="text-blue-600">Comfort</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Find the best ground transport routes with personalized options for your next journey.
          </p>
        </div>

        {/* Search Bar Card */}
        <div className="bg-white p-2 rounded-2xl shadow-xl shadow-blue-100/50 mb-16">
          <form onSubmit={handleSearch} className="grid gap-4 p-4 md:grid-cols-2 lg:grid-cols-4">
            
            {/* Input Group: Origin */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-blue-600 ml-1 mb-1 uppercase tracking-wider">Origin</label>
              <input
                type="text"
                placeholder="e.g. Maputo"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              />
            </div>

            {/* Input Group: Destination */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-blue-600 ml-1 mb-1 uppercase tracking-wider">Destination</label>
              <input
                type="text"
                placeholder="e.g. Beira"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              />
            </div>

            {/* Input Group: Date */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-blue-600 ml-1 mb-1 uppercase tracking-wider">Departure Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              />
            </div>

            {/* Search Button */}
            <div className="flex flex-col justify-end">
              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
              >
                <span>Search Trips</span>
              </button>
            </div>
          </form>
          
          {/* Quick Filters */}
          <div className="px-5 pb-4 flex flex-wrap gap-6 border-t border-slate-100 pt-4 mt-2">
             <div className="flex items-center gap-2">
               <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Climate:</span>
               <select value={ac} onChange={(e) => setAc(e.target.value)} className="text-sm text-slate-600 bg-transparent border-none focus:ring-0 cursor-pointer font-medium">
                 <option value="yes">Air Conditioned</option>
                 <option value="no">Non-AC</option>
               </select>
             </div>
             <div className="flex items-center gap-2">
               <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Class:</span>
               <select value={classType} onChange={(e) => setClassType(e.target.value)} className="text-sm text-slate-600 bg-transparent border-none focus:ring-0 cursor-pointer font-medium">
                 <option value="regular">Standard Class</option>
                 <option value="executive">Executive Class</option>
               </select>
             </div>
          </div>
        </div>

        {/* Results Section */}
        {results.length > 0 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-end">
              <h3 className="text-2xl font-bold text-slate-800">
                Available Options 
                <span className="ml-3 text-sm font-normal bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{results.length} found</span>
              </h3>
            </div>
            
            <div className="grid gap-4">
              {results.map(r => (
                <div key={r.id} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center gap-6 hover:border-blue-300 hover:shadow-md transition-all">
                  
                  {/* Company and Route Info */}
                  <div className="flex-1 w-full md:w-auto">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-bold text-xl">
                        {r.company[0]}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">{r.company}</h4>
                        <span className="text-xs text-slate-400 uppercase font-bold tracking-widest">ID: #{r.id}024</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-6">
                      <div className="text-center min-w-[80px]">
                        <p className="text-xl font-bold text-slate-900">{r.departure}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{r.from}</p>
                      </div>
                      
                      <div className="flex-1 border-t-2 border-dashed border-slate-200 relative px-2">
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-3 text-[10px] text-blue-500 font-bold uppercase tracking-tighter border border-blue-100 rounded-full">
                          {r.duration}
                        </span>
                      </div>
                      
                      <div className="text-center min-w-[80px]">
                        <p className="text-xl font-bold text-slate-900">{r.arrival}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{r.to}</p>
                      </div>
                    </div>
                  </div>

                  {/* Amenities Badges */}
                  <div className="flex flex-wrap gap-2 md:flex-col items-center md:items-start justify-center">
                    <span className="px-3 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-bold uppercase tracking-tight">
                        🚌 {r.vehicle}
                    </span>
                    <span className={`px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-tight ${r.ac === 'Yes' ? 'bg-cyan-50 text-cyan-700' : 'bg-orange-50 text-orange-700'}`}>
                        ❄️ AC: {r.ac}
                    </span>
                    <span className="px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-[11px] font-bold uppercase tracking-tight">
                        ⭐ {r.classType}
                    </span>
                  </div>

                  {/* Price and CTA */}
                  <div className="text-right w-full md:w-auto border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-8">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Per Traveller</p>
                    <p className="text-3xl font-black text-blue-600">{r.price}</p>
                    <button className="mt-3 w-full md:w-36 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-200">
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}