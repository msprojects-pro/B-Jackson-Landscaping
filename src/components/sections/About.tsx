import { motion } from "motion/react";
import { Trees, ShieldCheck, Heart } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Trees className="text-forest-800" size={32} />,
      title: "Wildlife-Friendly",
      description: "We meticulously check every hedge for nests during nesting season to protect local birds and wildlife.",
    },
    {
      icon: <ShieldCheck className="text-forest-800" size={32} />,
      title: "Trustworthy Service",
      description: "Reliable, professional, and fully insured. We treat every garden as if it were our own.",
    },
    {
      icon: <Heart className="text-forest-800" size={32} />,
      title: "Passionate Results",
      description: "From routine maintenance to full transformations, we are dedicated to tidy, healthy gardens.",
    },
  ];

  return (
    <section id="about" className="py-32 bg-earth-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-forest-900 h-[1px] w-6"></div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-forest-900/60">OUR PHILOSOPHY</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-serif italic text-forest-900 mb-8 leading-tight">
              A Professional Touch with a <span className="text-gold-500 italic">Respectful Heart</span>
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed font-light">
              At B Jackson Landscaping, we believe that a beautiful garden shouldn't come at the expense of our environment. Based in Wakefield, we've built our reputation on delivering stunning outdoor results while remaining dedicated to wildlife protection.
            </p>
            <p className="text-lg text-gray-700 mb-12 leading-relaxed font-light">
              Trusted by local residents with a 100% recommendation rating across 40+ reviews. We don't just cut grass; we nurture landscapes.
            </p>

            <div className="grid gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-earth-200 border border-earth-300 rounded-[2rem] p-8 flex gap-6 items-start">
                  <div className="bg-forest-900 text-white p-3 rounded-xl">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-forest-900 mb-2">{value.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed font-light">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1592150621344-82841b99a3bc?q=80&w=2691&auto=format&fit=crop"
                alt="Billy Jackson at work"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-8 -right-8 w-48 h-48 bg-sage-500/10 rounded-full blur-3xl z-0"></div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-forest-900/5 rounded-full blur-3xl z-0"></div>
            <div className="absolute top-1/2 -right-4 translate-y-[-50%] bg-forest-800 p-8 rounded-2xl shadow-xl z-20 hidden sm:block">
              <p className="text-4xl font-display font-bold text-white mb-1">10+</p>
              <p className="text-white/80 text-sm font-medium uppercase tracking-wider">Years Experience</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
