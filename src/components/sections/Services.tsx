import { motion } from "motion/react";
import { 
  Scissors, 
  Map, 
  Home, 
  Fence, 
  TreePine, 
  Shovel, 
  Zap, 
  Construction 
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Hedge Trimming",
      description: "Precision cutting for stunning, architectural lines. We specialize in large character hedges.",
      icon: <Scissors size={32} />,
      image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "Garden Maintenance",
      description: "Comprehensive care including lawn mowing, weeding, and seasonal pruning for all garden sizes.",
      icon: <Home size={32} />,
      image: "https://images.unsplash.com/photo-1558905619-173550428464?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "Landscaping",
      description: "Complete design and build services, from leveling to planting schemes and turf installation.",
      icon: <Map size={32} />,
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2632&auto=format&fit=crop"
    },
    {
      title: "Driveways & Patios",
      description: "Professional cleaning, sanding, and installation of durable, beautiful outdoor surfaces.",
      icon: <Shovel size={32} />,
      image: "https://images.unsplash.com/photo-1590483736622-39da8af75bba?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "Fencing",
      description: "High-quality, secure fencing solutions installed to withstand the elements and look great.",
      icon: <Fence size={32} />,
      image: "https://images.unsplash.com/photo-1559828580-f00e95ca0217?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "Tree Services",
      description: "Safe pruning, crown lifting, and complete removals handled by professional arborists.",
      icon: <TreePine size={32} />,
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2613&auto=format&fit=crop"
    },
    {
      title: "Stump Grinding",
      description: "Removing unwanted stumps efficiently to leave your ground level and ready for planting.",
      icon: <Zap size={32} />,
      image: "https://images.unsplash.com/photo-1621941327179-66bf13695ce1?q=80&w=2574&auto=format&fit=crop"
    },
    {
      title: "Commercial Contracts",
      description: "Reliable maintenance for business premises, schools, and public spaces in Wakefield.",
      icon: <Construction size={32} />,
      image: "https://images.unsplash.com/photo-1621941325178-013ba0416999?q=80&w=2574&auto=format&fit=crop"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-gold-500 h-[1px] w-8"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-forest-900/60">OUR SPECIALITIES</span>
            <div className="bg-gold-500 h-[1px] w-8"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif italic text-forest-900 mb-8 leading-tight">
            Complete Outdoor <span className="text-gold-500">Solutions</span>
          </h2>
          <p className="text-gray-600 text-lg font-light">
            From meticulous trimming to professional construction, we provide every service needed to keep your outdoor space thriving.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white border border-earth-300 rounded-[2.5rem] p-8 hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center"
            >
              <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest-900 mb-4">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light mb-8">
                {service.description}
              </p>
              <div className="mt-auto w-full pt-4 border-t border-earth-200">
                <a 
                  href="#contact" 
                  className="text-[10px] font-bold uppercase tracking-widest text-forest-900 hover:text-gold-500 transition-colors"
                >
                  Book Service
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
