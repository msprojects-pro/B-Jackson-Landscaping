import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/garden_hero_landscape_1781842068641.jpg"
          alt="Manicured Garden Hero"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/90 via-forest-900/40 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gold-500 h-[1px] w-8"></div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/80">
                WAKEFIELD & SURROUNDS
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-serif italic text-white leading-[1.1] mb-8">
              Expert Garden Care <br/>That Respects <span className="text-gold-500">Nature</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-12 leading-relaxed max-w-xl font-light">
              Professional hedge trimming, premium landscaping & complete garden maintenance for domestic and commercial clients throughout Wakefield.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <a
                href="#contact"
                className="editorial-btn-primary bg-white text-forest-900 hover:bg-earth-200 shadow-xl"
              >
                Get a Free Quote
              </a>
              <a
                href="#gallery"
                className="editorial-btn-secondary border-white/60 !text-white hover:bg-white/10 backdrop-blur-sm"
              >
                View Our Work
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-forest-900 bg-forest-800 flex items-center justify-center overflow-hidden">
                    <img 
                      src={`https://i.pravatar.cc/150?u=${i}`} 
                      alt="Reviewer" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-forest-800 font-bold uppercase tracking-[0.2em] text-[10px]">100% Recommended</p>
                <p className="text-forest-800/80 text-[9px] uppercase tracking-[0.2em] font-bold">40+ Positive Local Reviews</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-0"></div>
    </section>
  );
}
