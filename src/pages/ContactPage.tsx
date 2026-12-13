import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Phone, Mail, MapPin, Send, CheckCircle2, Navigation } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1.5 bg-amber-100 text-gold-dark rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            We Are Here to Help
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-brand-darkest">
            Get in Touch With BS Nutri
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-4 font-medium leading-relaxed">
            Have questions about our traditional extraction, bulk restaurant orders, or delivery status? Reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          {/* Contact Details Left */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-card-lux space-y-6">
              <h3 className="font-heading font-extrabold text-xl text-brand-darkest pb-3 border-b border-gray-100">
                Direct Contact Channels
              </h3>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-xl shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-darkest">Customer Care / WhatsApp</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Available Mon-Sat (9:00 AM - 8:00 PM IST)</p>
                  <a href="https://wa.me/919079315049" className="text-xs font-bold text-brand hover:underline mt-1 block">
                    +91 90793 15049
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-gold-dark flex items-center justify-center text-xl shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-darkest">Email Inquiries</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Responses within 4 business hours</p>
                  <a href="mailto:info@bsnutri.in" className="text-xs font-bold text-brand hover:underline mt-1 block">
                    info@bsnutri.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-surface text-brand flex items-center justify-center text-xl shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-darkest">Registered Office &amp; Works</h4>
                  <p className="text-xs font-bold text-gray-800 mt-0.5">BANARASHI LAL SATYANARAYAN INDUSTRIES</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Pithola, Jhunjhunu (Rajasthan), 333516 🇮🇳
                  </p>
                  <p className="text-[11px] text-emerald-800 font-bold mt-1">
                    FSSAI Lic. No: 12222031000151
                  </p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Box */}
            <div className="bg-gradient-to-br from-emerald-700 to-teal-800 text-white rounded-3xl p-8 shadow-lg">
              <h3 className="font-heading font-extrabold text-xl mb-2">
                Need Instant Assistance?
              </h3>
              <p className="text-xs text-emerald-100 leading-relaxed mb-6">
                Skip filling out forms and connect directly with our support desk on WhatsApp.
              </p>
              <a
                href="https://wa.me/919079315049?text=Namaste%20BS%20Nutri,%20I%20have%20an%20inquiry!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <WhatsAppIcon size={18} />
                <span>Open WhatsApp Chat (+91 90793 15049)</span>
              </a>
            </div>
          </div>

          {/* Form Right */}
          <div className="lg:col-span-7 bg-white rounded-4xl p-8 sm:p-10 border border-gray-200 shadow-card-lux">
            <h3 className="font-heading font-extrabold text-2xl text-brand-darkest mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-8">
              Fill out the form below and our team will get back to you promptly.
            </p>

            {submitted ? (
              <div className="text-center py-12 bg-emerald-50 rounded-3xl border border-emerald-200 p-8">
                <CheckCircle2 size={48} className="text-emerald-700 mx-auto mb-3" />
                <h4 className="font-heading font-extrabold text-xl text-emerald-900 mb-2">
                  Thank You, {formData.name}!
                </h4>
                <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto">
                  Your message has been received. Our team will contact you on <strong>{formData.phone || formData.email}</strong> within 4 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 90793 15049"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. yourname@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    >
                      <option>General Inquiry</option>
                      <option>Order & Shipping Status</option>
                      <option>Bulk / Wholesale Purchase</option>
                      <option>Quality & Lab Certificate Query</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Your Message / Requirement *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-xs sm:text-sm bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* GOOGLE MAPS INTEGRATION SECTION */}
        <div className="bg-white rounded-4xl p-6 sm:p-10 border border-gray-200 shadow-card-lux overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-gold-dark uppercase tracking-wider block">
                Find Our Facility
              </span>
              <h3 className="font-heading font-black text-2xl text-brand-darkest mt-1 flex items-center gap-2">
                <MapPin className="text-brand shrink-0" size={24} />
                <span>Our Heritage Farm & Production Center</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Jaipur - Ajmer Highway, Rajasthan, India
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Jaipur+Rajasthan+India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-surface hover:bg-brand text-brand hover:text-white border border-brand/20 rounded-xl font-bold text-xs transition-all shadow-sm"
            >
              <Navigation size={15} />
              <span>Get Directions on Google Maps</span>
            </a>
          </div>

          {/* Interactive Google Map Embed */}
          <div className="w-full h-80 sm:h-96 rounded-3xl overflow-hidden border border-gray-200 shadow-inner relative">
            <iframe
              title="BS Nutri Heritage Farm Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.38256244795!2d75.65046970725357!3d26.88544791796718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce163dd0d59e66b0!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
