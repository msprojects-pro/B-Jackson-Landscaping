import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah Jenkins",
      work: "Hedge Trimming & Maintenance",
      text: "Billy and the team did an absolute amazing job on our character hedges. They were professional, tidy, and checked every inch for nests before starting. Couldn't recommend them enough!",
      rating: 5
    },
    {
      name: "Mark Thompson",
      work: "Landscaping & Fencing",
      text: "Transformed our tired back garden into a beautiful space. The new fence is rock solid and the finish on the lawn is perfect. Always on time and very reasonable price.",
      rating: 5
    },
    {
      name: "David Ellis",
      work: "Stump Grinding",
      text: "Quick, efficient, and left no mess at all. The big stump was gone in no time and the ground was perfectly leveled. Excellent service local to Wakefield.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-earth-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-gold-500 h-[1px] w-8"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-forest-900/60">CLIENT REVIEWS</span>
            <div className="bg-gold-500 h-[1px] w-8"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif italic text-forest-900 mb-8 leading-tight">
            Loved by the <span className="text-gold-500">Community</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-earth-300 p-12 rounded-[2.5rem] relative"
            >
              <div className="text- gold-500 text-6xl font-serif italic absolute top-6 right-10 opacity-10">"</div>
              <div className="flex gap-1 mb-8">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-gold-500 text-gold-500" />
                ))}
              </div>
              <p className="text-forest-900 text-lg font-serif italic leading-relaxed mb-10">
                "{review.text}"
              </p>
              <div className="pt-6 border-t border-earth-200">
                <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#1A1A1A]">{review.name}</h4>
                <p className="text-gold-500 text-[9px] font-bold uppercase tracking-widest mt-1">{review.work}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
