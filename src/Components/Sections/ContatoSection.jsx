import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Left Column: Get in Touch Info */}
          <div className="lg:col-span-1">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
              Contact Us
            </h2>
            <h3 className="text-4xl font-black text-slate-900 leading-tight mb-6">
              How can we <span className="text-blue-600">help you?</span>
            </h3>
            <p className="text-slate-600 mb-10 leading-relaxed">
              Have questions about your booking or need travel advice? Our team is here to help 24/7.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <PhoneIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Call Support</p>
                  <p className="text-lg font-bold text-slate-900">+258 84 000 0000</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <EnvelopeIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Email Us</p>
                  <p className="text-lg font-bold text-slate-900">support@webplatform.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <MapPinIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Our Office</p>
                  <p className="text-lg font-bold text-slate-900">Maputo, Mozambique</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-slate-200/60 border border-slate-100">
              <form className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 transition-all outline-none text-slate-900 placeholder:text-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 transition-all outline-none text-slate-900 placeholder:text-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Subject</label>
                  <select className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 transition-all outline-none text-slate-900 appearance-none">
                    <option>Booking Inquiry</option>
                    <option>Technical Support</option>
                    <option>Refund Request</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Message</label>
                  <textarea
                    rows="4"
                    placeholder="Tell us how we can assist you..."
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-blue-500 transition-all outline-none text-slate-900 placeholder:text-slate-300 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-slate-900 transition-all transform active:scale-95 shadow-lg shadow-blue-200 uppercase tracking-widest text-sm"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}