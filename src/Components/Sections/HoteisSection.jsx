import { useState } from "react";

export default function HotelsSection() {
  // Mock data in English
  const hotels = [
    { 
      id: 1, 
      name: "Maputo Palace Hotel", 
      location: "Maputo City", 
      price: "$120", 
      rating: 4.8, 
      reviews: 124,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 2, 
      name: "Beira Beach Resort", 
      location: "Beira Coast", 
      price: "$85", 
      rating: 4.2, 
      reviews: 89,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 3, 
      name: "Nampula Luxury Suites", 
      location: "Nampula Business District", 
      price: "$150", 
      rating: 5.0, 
      reviews: 45,
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80" 
    },
  ];

  return (
    <section id="hotels" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Featured Hotels</h2>
            <p className="text-slate-600 mt-2">Discover hand-picked stays for your trip.</p>
          </div>
          <button className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-1">
            View All Properties <span>→</span>
          </button>
        </div>

        {/* Hotel Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel) => (
            <div 
              key={hotel.id} 
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={hotel.image} 
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-slate-900 shadow-sm">
                  ⭐ {hotel.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
                    {hotel.name}
                  </h3>
                </div>
                
                <p className="text-slate-500 text-sm flex items-center gap-1 mb-4">
                  <span className="text-blue-500">📍</span> {hotel.location}
                </p>

                <div className="flex items-center gap-2 mb-6">
                   <span className="text-xs font-medium text-slate-400">({hotel.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                  <div>
                    <span className="text-2xl font-black text-slate-900">{hotel.price}</span>
                    <span className="text-slate-400 text-xs font-medium"> / night</span>
                  </div>
                  <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-200">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}