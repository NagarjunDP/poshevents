import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Calendar, Wallet, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function Enquiry({ navigate }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full bg-[#FFF9F0] text-[#3D0A14]">
      <PageHero
        image="/media/heroes/contact-hero.webp"
        title="PLAN YOUR"
        script="Celebration"
        subtitle="SHARE YOUR DETAILS AND WE'LL CRAFT AN UNFORGETTABLE EVENT"
        alt="Luxury Event Enquiry"
        navigate={navigate}
      />

      <section className="py-16 lg:py-24 bg-white border-t border-[#EEDDC8]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-dark">
              EVENT ENQUIRY
            </span>
            <h2 className="font-display text-3xl sm:text-4xl mt-2">
              Tell us about your event
            </h2>
            <p className="text-sm text-[#5A2A27] mt-3 font-light">
              Fill in the details below and we'll get back to you within 24 hours.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <CheckCircle2 className="w-16 h-16 mx-auto text-gold mb-4" />
              <h3 className="font-display text-2xl">Thank you!</h3>
              <p className="text-[#5A2A27] mt-2 font-light">
                Your enquiry has been sent. We'll be in touch soon.
              </p>
            </motion.div>
          ) : (
            <form
              action="https://formsubmit.co/nagarjundp5@gmail.com"
              method="POST"
              onSubmit={() => setSubmitted(true)}
              className="space-y-6"
            >
              <input type="hidden" name="_subject" value="New Event Enquiry - Posh Events" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field icon={<User className="w-4 h-4" />} label="Full Name" name="name" type="text" required />
                <Field icon={<Mail className="w-4 h-4" />} label="Email" name="email" type="email" required />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field icon={<Phone className="w-4 h-4" />} label="Phone Number" name="phone" type="tel" required />
                <Field icon={<Calendar className="w-4 h-4" />} label="Event Date" name="event_date" type="date" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field icon={<Wallet className="w-4 h-4" />} label="Budget" name="budget" type="text" placeholder="e.g. ₹15-30 Lakhs" />
                <Field icon={<MapPin className="w-4 h-4" />} label="Location / City" name="location" type="text" placeholder="e.g. Bengaluru" />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#3D0A14]">
                  Event Type
                </label>
                <select
                  name="event_type"
                  className="w-full px-4 py-3 rounded-xl border border-[#EEDDC8] bg-[#FFF9F0] text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                >
                  <option>Royal South Indian Wedding</option>
                  <option>Destination Wedding</option>
                  <option>Corporate Event</option>
                  <option>Birthday / Private Party</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#3D0A14]">
                  Vision / Notes
                </label>
                <textarea
                  name="vision"
                  rows={4}
                  placeholder="Tell us about your dream event..."
                  className="w-full px-4 py-3 rounded-xl border border-[#EEDDC8] bg-[#FFF9F0] text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#3D0A14] text-white font-semibold tracking-wide hover:bg-gold-dark transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Send Enquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function Field({ icon, label, name, type, required, placeholder }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider font-semibold mb-2 text-[#3D0A14]">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-dark">{icon}</span>
        <input
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#EEDDC8] bg-[#FFF9F0] text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
        />
      </div>
    </div>
  );
}
