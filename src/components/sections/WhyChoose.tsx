import { motion } from "motion/react";
import { Star, ShieldCheck, Users, Clock } from "lucide-react";

export default function WhyChoose() {
  const benefits = [
    {
      icon: <Users className="text-forest-800" />,
      title: "Local Specialists",
      description: "Born and bred in Wakefield, we know the local land and the community."
    },
    {
      icon: <ShieldCheck className="text-forest-800" />,
      title: "Trusted Reputation",
      description: "100% recommended rating with over 40 five-star reviews on social media."
    },
    {
      icon: <Star className="text-forest-800" />,
      title: "Wildlife Friendly",
      description: "We take extra care to protect nesting birds and local ecosystems while we work."
    },
    {
      icon: <Clock className="text-forest-800" />,
      title: "Reliable Results",
      description: "We show up when we say we will and leave your garden looking pristine."
    }
  ];

  return (
    <section className="py-24 bg-forest-900 overflow-hidden relative">
      {/* Decorative leaf/nature pattern overlay could go here */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center lg:text-left"
            >
              <div className="text-gold-500 mb-6 flex justify-center lg:justify-start">
                {benefit.icon}
              </div>
              <h3 className="text-3xl font-serif italic text-gold-500 mb-4">{benefit.title}</h3>
              <p className="text-white/70 leading-relaxed font-light text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
