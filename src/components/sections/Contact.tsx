import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, Loader2 } from "lucide-react";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate sending
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-earth-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-earth-300 rounded-[3rem] overflow-hidden shadow-sm relative">
          <div className="grid lg:grid-cols-12 min-h-[600px]">
            {/* Contact Info */}
            <div className="lg:col-span-5 p-12 lg:p-20 bg-forest-900 text-white flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-gold-500 h-[1px] w-8"></div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60">REQUEST QUOTE</span>
              </div>
              
              <h2 className="text-5xl font-serif italic mb-8 leading-tight">
                Request Your <br /><span className="text-gold-500 italic">Free Quote</span>
              </h2>
              <p className="text-white/70 text-lg mb-12 max-w-md font-light leading-relaxed">
                We're ready to help with your next garden project. Reach out to our local experts in Wakefield.
              </p>

              <div className="space-y-10">
                <div className="flex gap-6 items-center group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-forest-900 transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-white/50 mb-1">Billy Jackson</p>
                    <a href="tel:07598829360" className="text-xl font-bold transition-colors">07598 829360</a>
                  </div>
                </div>
                <div className="flex gap-6 items-center group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-forest-900 transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-white/50 mb-1">Email Enquiry</p>
                    <a href="mailto:Bjacksonlandscaping@gmail.com" className="text-lg font-bold transition-colors truncate block max-w-[200px] sm:max-w-none">Bjacksonlandscaping@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 p-12 lg:p-20 bg-[#F9F8F4] flex flex-col justify-center">
              {isSent ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-forest-900 text-gold-500 rounded-full flex items-center justify-center mb-8 mx-auto">
                    <Send size={32} />
                  </div>
                  <h3 className="text-3xl font-serif italic text-forest-900 mb-4">Message Sent</h3>
                  <p className="text-gray-600 font-light">Thank you. We will contact you shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full bg-white border border-earth-300 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-forest-900 transition-all font-light" 
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        required 
                        className="w-full bg-white border border-earth-300 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-forest-900 transition-all font-light" 
                        placeholder="07598 000000"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest ml-1">Service Required</label>
                    <select className="w-full bg-white border border-earth-300 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-forest-900 transition-all font-light appearance-none">
                      <option>Hedge Trimming</option>
                      <option>Garden Maintenance</option>
                      <option>Landscaping</option>
                      <option>Fencing</option>
                      <option>Other Service</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest ml-1">Your Message</label>
                    <textarea 
                      required 
                      rows={4}
                      className="w-full bg-white border border-earth-300 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-forest-900 transition-all font-light resize-none" 
                      placeholder="Tell us about your garden project..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-forest-900 text-white font-bold py-5 rounded-xl transition-all shadow-lg hover:bg-forest-800 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 uppercase tracking-widest text-[11px]"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                    {isSubmitting ? "Processing..." : "Send Inquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
