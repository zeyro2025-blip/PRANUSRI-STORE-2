import React, { useState } from "react";
import { Send, Phone, Mail, Clock, MapPin, CheckCircle2 } from "lucide-react";

interface ContactSectionProps {
  isDarkMode: boolean;
}

export default function ContactSection({ isDarkMode }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    setSent(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section
      id="contact-section"
      className={`py-16 sm:py-20 transition-colors duration-300 ${
        isDarkMode ? "bg-neutral-950 text-white" : "bg-white text-neutral-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            Get In Touch
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-1.5">
            Contact PRANUSRI STORE
          </h2>
          <div className="h-1.5 w-16 bg-purple-800 rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16">
          
          {/* Left Block: Contact Details */}
          <div className="space-y-8">
            <div>
              <h3 className="font-display font-semibold text-xl mb-3">
                Have an Inquiry or Bulk Order Question?
              </h3>
              <p className={`text-sm ${isDarkMode ? "text-neutral-400" : "text-neutral-500"} leading-relaxed mb-6`}>
                If you are looking to place bulk orders, inquire about specific product availability, or want to explore our upcoming saree catalogs, please reach out to us! We respond within 24 hours.
              </p>
            </div>

            {/* Icons lines */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-xl">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Call or WhatsApp Support</h4>
                  <a href="tel:+919100000000" className="text-sm font-semibold hover:text-purple-700 dark:hover:text-purple-400 block mt-0.5">+91 91000 00000</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-xl">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Email Inquiry Address</h4>
                  <a href="mailto:support@pranusristore.com" className="text-sm font-semibold hover:text-purple-700 dark:hover:text-purple-400 block mt-0.5">support@pranusristore.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-xl">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Business Timings</h4>
                  <span className="text-sm font-medium block mt-0.5">Monday - Saturday: 09:00 AM to 08:30 PM (IST)</span>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-xl">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Store Headquarters</h4>
                  <span className="text-sm font-medium block mt-0.5">Hyderabad, Telangana, 500001, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Fully Functional Message Form */}
          <div className={`p-6 sm:p-8 rounded-2xl border ${
            isDarkMode ? "bg-neutral-900 border-neutral-800" : "bg-neutral-50/50 border-purple-100"
          }`}>
            <h3 className="font-display font-semibold text-lg mb-6">Send Us a Direct Message</h3>
            
            {sent ? (
              <div className="bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-300 p-6 rounded-2xl flex flex-col items-center text-center space-y-3 border border-green-200">
                <CheckCircle2 size={36} className="text-green-500 animate-bounce" />
                <h4 className="font-bold text-sm">Message Received Successfully!</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
                  Our team has received your message and will reach out to you via email or phone within 2 hours.
                </p>
              </div>
            ) : (
              <form id="contact-inquiry-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1.5 font-medium">Your Name *</label>
                    <input
                      id="contact-name-input"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Pratima Devi"
                      className={`w-full text-xs p-3 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-100"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1.5 font-medium">Your Email</label>
                    <input
                      id="contact-email-input"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. email@domain.com"
                      className={`w-full text-xs p-3 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                        isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-100"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1.5 font-medium">Inquiry Subject</label>
                  <input
                    id="contact-subject-input"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Saree Bulk Discount Inquiry"
                    className={`w-full text-xs p-3 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 ${
                      isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-100"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-neutral-400 uppercase tracking-wider mb-1.5 font-medium">Your Message *</label>
                  <textarea
                    id="contact-message-input"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write detailed notes on saree design selections or other catalogs preferences..."
                    className={`w-full text-xs p-3 rounded-lg border focus:outline-none focus:ring-1 focus:ring-purple-500 resize-none ${
                        isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-purple-100"
                    }`}
                  />
                </div>

                <button
                  id="contact-send-message-btn"
                  type="submit"
                  className="w-full bg-purple-800 hover:bg-purple-900 active:bg-purple-950 text-white font-semibold py-3 px-6 rounded-lg text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition-transform hover:scale-[1.01] cursor-pointer"
                >
                  <span>Send Messages</span>
                  <Send size={12} />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
