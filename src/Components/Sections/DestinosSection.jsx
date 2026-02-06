export default function DestinationsSection() {
  const destinations = [
    { 
      id: 1, 
      name: "Island of Mozambique", 
      description: "A World Heritage site blending colonial history and turquoise waters.", 
      tag: "Heritage",
      image: "https://images.unsplash.com/photo-1580133481439-012546f63e69?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 2, 
      name: "Maputo City", 
      description: "A vibrant capital known for its Mediterranean architecture and nightlife.", 
      tag: "Cultural",
      image: "https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 3, 
      name: "Gorongosa National Park", 
      description: "One of the world's most diverse parks with breathtaking wildlife safaris.", 
      tag: "Nature",
      image: "https://images.unsplash.com/photo-1516422317184-268a715c0e46?auto=format&fit=crop&w=800&q=80" 
    },
  ];

  return (
    <section id="destinations" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-3">
            Exploration
          </h2>
          <h3 className="text-4xl font-black text-slate-900 leading-tight">
            Popular Destinations
          </h3>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Discover the most iconic locations across the country, from historic islands to wild safaris.
          </p>
        </div>

        {/* Destination Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <div 
              key={dest.id} 
              className="group relative h-[450px] w-full rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 cursor-pointer"
            >
              {/* Background Image with Zoom */}
              <img 
                src={dest.image} 
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay for Text Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Content Over Image */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-blue-600 text-[10px] font-bold text-white uppercase tracking-widest mb-4">
                  {dest.tag}
                </span>
                
                <h4 className="text-2xl font-bold text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">
                  {dest.name}
                </h4>
                
                <p className="text-slate-200 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {dest.description}
                </p>

                <div className="mt-6 flex items-center text-white text-sm font-bold gap-2">
                  <span className="w-8 h-[2px] bg-blue-500" />
                  Explore Destination
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Link */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-sm">
            Not sure where to go? <button className="text-blue-600 font-bold hover:underline">Check our travel guide</button>
          </p>
        </div>
      </div>
    </section>
  );
}