"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef, useState, FormEvent } from "react";
import { siteConfig, heroContent, trustBadges, benefits, steps, testimonials, plans, trustStats, partnerLogos, faqs, footerContent, ageRanges } from "@/config/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";


const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

function Nav() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-base/80 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald to-emerald-dark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white">{siteConfig.brand}</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#benefits" className="text-sm text-zinc-400 hover:text-white transition-colors">Benefits</a>
            <a href="#how-it-works" className="text-sm text-zinc-400 hover:text-white transition-colors">How It Works</a>
            <a href="#plans" className="text-sm text-zinc-400 hover:text-white transition-colors">Plans</a>
            <a href="#faq" className="text-sm text-zinc-400 hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <a href={`tel:${siteConfig.phone}`} className="hidden sm:flex items-center gap-2 text-sm text-zinc-300">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {siteConfig.phoneDisplay}
            </a>
            <a href="#hero-form" className="inline-flex items-center justify-center h-10 px-5 rounded-lg bg-emerald hover:bg-emerald-dark text-white font-semibold transition-colors">
              Get Quote
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

function HeroForm() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", zip: "", ageRange: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Valid email required";
    if (!formData.phone.trim() || !/^\d{10,}$/.test(formData.phone.replace(/\D/g, ""))) newErrors.phone = "Valid phone required";
    if (!formData.zip.trim() || !/^\d{5}$/.test(formData.zip)) newErrors.zip = "Valid 5-digit zip required";
    if (!formData.ageRange) newErrors.ageRange = "Please select age range";
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
        <div className="mx-auto w-16 h-16 rounded-full bg-emerald/20 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
        <p className="text-zinc-400">A licensed agent will contact you within 24 hours with your personalized quotes.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${errors.name ? "border-red-500" : "border-white/10"} text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald transition-colors`}
        />
        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
      </div>
      <div>
        <input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${errors.email ? "border-red-500" : "border-white/10"} text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald transition-colors`}
        />
        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
      </div>
      <div>
        <input
          type="tel"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${errors.phone ? "border-red-500" : "border-white/10"} text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald transition-colors`}
        />
        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
      </div>
      <div>
        <input
          type="text"
          placeholder="Zip Code"
          maxLength={5}
          value={formData.zip}
          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
          className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${errors.zip ? "border-red-500" : "border-white/10"} text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald transition-colors`}
        />
        {errors.zip && <p className="text-red-400 text-xs mt-1">{errors.zip}</p>}
      </div>
      <div>
        <select
          value={formData.ageRange}
          onChange={(e) => setFormData({ ...formData, ageRange: e.target.value })}
          className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${errors.ageRange ? "border-red-500" : "border-white/10"} text-white focus:outline-none focus:border-emerald transition-colors appearance-none cursor-pointer`}
        >
          <option value="" className="bg-base">Select Age Range</option>
          {ageRanges.map((range) => (
            <option key={range} value={range} className="bg-base">{range}</option>
          ))}
        </select>
        {errors.ageRange && <p className="text-red-400 text-xs mt-1">{errors.ageRange}</p>}
      </div>
      <button type="submit" className="btn-primary w-full text-lg">
        Get My Free Quote →
      </button>
      <p className="text-center text-xs text-zinc-500">{heroContent.formSubtitle}</p>
    </form>
  );
}

function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 gradient-mesh">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="space-y-8">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 border border-emerald/20">
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              <span className="text-sm text-emerald font-medium">Open Enrollment Now Active</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-white">{heroContent.headline}</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-xl">
              {heroContent.subtitle}
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-6 pt-4">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span className="text-sm text-zinc-300">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div id="hero-form" className="glass-card p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-1">{heroContent.formTitle}</h2>
                <p className="text-sm text-zinc-400">Takes less than 60 seconds</p>
              </div>
              <HeroForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BenefitIcon({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactElement> = {
    zero: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    eye: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>,
    pill: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
    "map-pin": <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    zap: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    users: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  };
  return icons[icon] || icons.zap;
}

function Benefits() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="benefits" className="relative py-24 sm:py-32 section-padding bg-base">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Everything You Need in One Place
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Comprehensive coverage designed around your health and your wallet.
          </motion.p>
        </motion.div>

        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              variants={fadeInUp}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="glass-card-light p-6 sm:p-8 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center mb-4 group-hover:bg-emerald/20 transition-colors">
                <div className="text-emerald">
                  <BenefitIcon icon={benefit.icon} />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 section-padding bg-base-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Get Covered in 3 Simple Steps
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg max-w-2xl mx-auto">
            From quote to coverage in under 5 minutes. No complicated paperwork.
          </motion.p>
        </motion.div>

        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald/30 to-transparent -translate-y-1/2" />
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div key={step.number} variants={fadeInUp} className="relative text-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald to-emerald-dark text-white text-2xl font-bold mb-6 glow-emerald"
                >
                  {step.number}
                </motion.div>
                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="relative py-24 sm:py-32 section-padding gradient-mesh">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Loved by 500,000+ Members
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg">
            Real stories from real people who found their perfect coverage.
          </motion.p>
        </motion.div>

        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={fadeInUp}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-card-light p-6 lg:p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald to-emerald-dark flex items-center justify-center text-white font-semibold text-sm">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{testimonial.name}</p>
                  <p className="text-zinc-500 text-xs">{testimonial.age} · {testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Plans() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="plans" className="relative py-24 sm:py-32 section-padding bg-base">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Choose Your Coverage
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Flexible plans for every budget and every stage of life.
          </motion.p>
        </motion.div>

        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeInUp}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`relative rounded-2xl p-6 lg:p-8 ${plan.highlighted ? "bg-gradient-to-b from-emerald/20 to-transparent border-2 border-emerald/40" : "glass-card-light"}`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-emerald rounded-full text-xs font-semibold text-white">
                  MOST POPULAR
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-zinc-400 text-sm">{plan.description}</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-white">{plan.priceRange}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                    <svg className="w-5 h-5 text-emerald flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#hero-form" className={`inline-flex items-center justify-center w-full h-12 ${plan.highlighted ? "bg-emerald hover:bg-emerald-dark text-white" : "bg-white/10 hover:bg-white/15 text-white"} font-semibold rounded-lg transition-colors`}>
                Get This Plan
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="relative py-24 sm:py-32 section-padding bg-base-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Trusted by Half a Million Americans
          </motion.h2>
        </motion.div>

        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {trustStats.map((stat) => (
            <motion.div key={stat.label} variants={fadeInUp} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-zinc-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="flex flex-wrap justify-center gap-8 lg:gap-12">
          {partnerLogos.map((partner) => (
            <motion.div key={partner} variants={fadeInUp} className="text-zinc-500 font-semibold text-lg tracking-wider">
              {partner.toUpperCase()}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative py-24 sm:py-32 section-padding bg-gradient-to-b from-base via-emerald/5 to-base">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="text-center mb-12">
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm text-red-400 font-medium">Open Enrollment Ends Soon</span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Don&apos;t Wait to Get Covered
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg">
            Lock in your rate before open enrollment closes. It takes less than 60 seconds.
          </motion.p>
        </motion.div>

        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}>
          <div className="glass-card p-6 sm:p-8 max-w-xl mx-auto">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald/20 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">You&apos;re All Set!</h3>
                <p className="text-zinc-400">Check your phone — a licensed agent will reach out shortly with your personalized quotes.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Full Name" required className="w-full h-12 px-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald transition-colors" />
                  <input type="email" placeholder="Email Address" required className="w-full h-12 px-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald transition-colors" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="tel" placeholder="Phone Number" required className="w-full h-12 px-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald transition-colors" />
                  <input type="text" placeholder="Zip Code" maxLength={5} required className="w-full h-12 px-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald transition-colors" />
                </div>
                <select required className="w-full h-12 px-4 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald transition-colors appearance-none cursor-pointer">
                  <option value="" className="bg-base">Select Age Range</option>
                  {ageRanges.map((range) => (
                    <option key={range} value={range} className="bg-base">{range}</option>
                  ))}
                </select>
                <button type="submit" className="btn-primary w-full text-lg">
                  Get My Free Quote →
                </button>
                <p className="text-center text-xs text-zinc-500">No obligation. No spam. Your info is secure.</p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="faq" className="relative py-24 sm:py-32 section-padding bg-base">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer} className="text-center mb-12">
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg">
            Everything you need to know about getting covered.
          </motion.p>
        </motion.div>

        <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={staggerContainer}>
          <Accordion className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <AccordionItem value={`item-${i}`} className="glass-card-light px-6 rounded-xl mb-4">
                  <AccordionTrigger className="text-white font-medium text-left hover:no-underline hover:text-emerald transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-400 text-sm leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative py-16 px-4 sm:px-6 lg:px-8 bg-base-light border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald to-emerald-dark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white">{siteConfig.brand}</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-zinc-400">
            <a href={footerContent.privacyUrl} className="hover:text-white transition-colors">Privacy Policy</a>
            <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors">{siteConfig.phoneDisplay}</a>
            <a href={`mailto:${footerContent.contactEmail}`} className="hover:text-white transition-colors">{footerContent.contactEmail}</a>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8">
          <p className="text-center text-xs text-zinc-500 leading-relaxed max-w-3xl mx-auto">
            {footerContent.disclaimer}
          </p>
          <p className="text-center text-xs text-zinc-600 mt-4">
            © {footerContent.copyrightYear} {siteConfig.brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <>
      <div className="grain-overlay" />
      <Nav />
      <main>
        <Hero />
        <Benefits />
        <HowItWorks />
        <SocialProof />
        <Plans />
        <TrustSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
