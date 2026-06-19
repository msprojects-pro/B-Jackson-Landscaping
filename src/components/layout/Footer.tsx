import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-earth-100 text-[#1A1A1A] pt-24 pb-12 border-t border-earth-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full border-2 border-forest-900 flex items-center justify-center bg-forest-900 text-white">
                <span className="font-serif italic text-xl">BJ</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-none uppercase tracking-tight">B JACKSON</span>
                <span className="text-[9px] tracking-[0.2em] font-bold leading-none mt-1 text-forest-900/60 uppercase">Landscaping</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 font-light">
              Wakefield's premier garden maintenance and landscaping experts. Professional results that respect our local wildlife.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-earth-300 rounded-lg flex items-center justify-center text-forest-900 hover:bg-forest-900 hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-earth-300 rounded-lg flex items-center justify-center text-forest-900 hover:bg-forest-900 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold mb-8 uppercase tracking-[0.3em] text-forest-900/60">Sitemap</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-sm font-light text-gray-600 hover:text-forest-900 transition-colors">Introduction</a></li>
              <li><a href="#about" className="text-sm font-light text-gray-600 hover:text-forest-900 transition-colors">Our Story</a></li>
              <li><a href="#services" className="text-sm font-light text-gray-600 hover:text-forest-900 transition-colors">Services</a></li>
              <li><a href="#gallery" className="text-sm font-light text-gray-600 hover:text-forest-900 transition-colors">Portfolio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold mb-8 uppercase tracking-[0.3em] text-forest-900/60">Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-sm font-light text-gray-600 hover:text-forest-900 transition-colors">Hedge Trimming</a></li>
              <li><a href="#services" className="text-sm font-light text-gray-600 hover:text-forest-900 transition-colors">Maintenance</a></li>
              <li><a href="#services" className="text-sm font-light text-gray-600 hover:text-forest-900 transition-colors">Landscaping</a></li>
              <li><a href="#services" className="text-sm font-light text-gray-600 hover:text-forest-900 transition-colors">Tree Surgery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold mb-8 uppercase tracking-[0.3em] text-forest-900/60">Direct Contact</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <a href="tel:07598829360" className="text-sm font-bold text-forest-900 hover:text-[#1A1A1A] transition-colors">07598 829360</a>
              </li>
              <li className="flex gap-4">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <a href="mailto:Bjacksonlandscaping@gmail.com" className="text-sm font-bold text-forest-900 hover:text-[#1A1A1A] transition-colors break-all">Bjacksonlandscaping@gmail.com</a>
              </li>
              <li className="flex gap-4">
                <MapPin size={18} className="text-gold-500 shrink-0" />
                <span className="text-sm font-light text-gray-600">Wakefield, UK</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-earth-300 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400">
            © {new Date().getFullYear()} B Jackson Landscaping — Professional Results
          </p>
          <div className="flex gap-6">
            <span className="text-[9px] uppercase font-bold px-4 py-1.5 bg-white rounded-full border border-earth-300 text-forest-900">Wildlife Friendly</span>
            <span className="text-[9px] uppercase font-bold px-4 py-1.5 bg-forest-900 rounded-full text-white">Local Experts</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
