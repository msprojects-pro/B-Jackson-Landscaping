import { motion } from "motion/react";
import { useState } from "react";

export default function Gallery() {
  const comparisons = [
    {
      title: "Hedge Revitalisation",
      before: "https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=2670&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1558905619-173550428464?q=80&w=2670&auto=format&fit=crop",
      location: "Ossett, Wakefield"
    },
    {
      title: "Complete Lawn Makeover",
      before: "https://images.unsplash.com/photo-1592150621344-82841b99a3bc?q=80&w=2691&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2632&auto=format&fit=crop",
      location: "Sandal, Wakefield"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-earth-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-gold-500 h-[1px] w-8"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-forest-900/60">OUR PORTFOLIO</span>
            <div className="bg-gold-500 h-[1px] w-8"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif italic text-forest-900 mb-8 leading-tight">
            Latest <span className="text-gold-500">Transformations</span>
          </h2>
          <p className="text-gray-600 text-lg font-light leading-relaxed">
            Real projects, real results. We take pride in delivering professional work that breathes new life into tired gardens.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {comparisons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              <div className="flex flex-col md:flex-row gap-6 items-stretch h-full">
                <div className="relative flex-1 overflow-hidden rounded-[2.5rem] shadow-sm border border-earth-300 h-[450px]">
                  <img src={item.before} alt="Before" className="w-full h-full object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest shadow-sm">Before</div>
                </div>
                <div className="relative flex-1 overflow-hidden rounded-[2.5rem] shadow-xl border border-white h-[450px]">
                  <img src={item.after} alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-6 left-6 bg-forest-900 px-4 py-2 rounded-full text-white text-[10px] font-bold uppercase tracking-widest shadow-sm">After</div>
                </div>
              </div>
              <div className="mt-10 text-center md:text-left flex justify-between items-end border-b border-earth-300 pb-6">
                <div>
                  <p className="text-gold-500 text-[10px] font-bold uppercase tracking-widest mb-1">{item.location}</p>
                  <h3 className="text-3xl font-serif italic text-forest-900">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "https://images.unsplash.com/photo-1590483736622-39da8af75bba?q=80&w=2670&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1559828580-f00e95ca0217?q=80&w=2670&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2613&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1621941327179-66bf13695ce1?q=80&w=2574&auto=format&fit=crop"
          ].map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-2xl overflow-hidden shadow-lg"
            >
              <img src={img} alt="Project work" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
