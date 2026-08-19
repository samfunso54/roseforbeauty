import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setStatusMessage('Please fill in all required fields.');
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setStatusMessage('Thank you. Your message has been received.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setStatusMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C5A059] text-xs uppercase tracking-[0.25em] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Private Concierge</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] font-light uppercase tracking-tight">
            LET&apos;S <span className="italic font-light text-[#C5A059]">CONNECT.</span>
          </h2>
          <p className="text-white/60 text-sm font-light">
            Whether for bespoke creations, private viewing appointments, or bridal consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left: Contact Info & Boutique Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#111111] rounded-3xl p-8 border border-white/10 shadow-xl space-y-6">
              <h3 className="font-serif text-2xl text-[#F5F5F0] font-light">
                Accessories by Rose Atelier Concierge
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed font-light">
                Our high jewelry specialists are at your disposal to guide your selection, arrange private viewings, or craft custom one-of-a-kind heirlooms.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 text-xs text-stone-300">
                  <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#C5A059]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-stone-500 uppercase tracking-widest">Email Concierge</p>
                    <a href="mailto:iyanuoluwa@gmail.com" className="font-medium text-stone-200 hover:text-[#C5A059] transition-colors">
                      iyanuoluwa@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-xs text-stone-300">
                  <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#C5A059]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-stone-500 uppercase tracking-widest">Direct Line & Showroom</p>
                    <a href="tel:08067978367" className="font-medium text-stone-200 hover:text-[#C5A059] transition-colors">
                      08067978367
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-xs text-stone-300">
                  <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#C5A059]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-stone-500 uppercase tracking-widest">Flagship Boutique</p>
                    <p className="font-medium text-stone-200">Victoria Island, Lagos, Nigeria</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-xs text-stone-300">
                  <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-stone-500 uppercase tracking-widest">Instant WhatsApp VIP</p>
                    <a 
                      href="https://wa.me/2348067978367" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="font-medium text-stone-200 hover:text-[#25D366] transition-colors"
                    >
                      +234 806 797 8367 (Chat Now)
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Atelier Hours Card */}
            <div className="p-6 rounded-2xl bg-[#141414] text-[#F5F5F0] border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">Working Hours</p>
                <p className="text-xs text-stone-400 mt-1">Monday – Saturday: 9:00 AM – 7:00 PM</p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#111111] rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl">
              
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-medium uppercase tracking-wider text-stone-300">
                      Full Name <span className="text-[#C5A059]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Lady Vivienne"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-[#C5A059] bg-[#161616] text-[#F5F5F0] placeholder-stone-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-medium uppercase tracking-wider text-stone-300">
                      Email Address <span className="text-[#C5A059]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="e.g. vivienne@luxury.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-[#C5A059] bg-[#161616] text-[#F5F5F0] placeholder-stone-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="text-xs font-medium uppercase tracking-wider text-stone-300">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+234 XXX XXX XXXX"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-[#C5A059] bg-[#161616] text-[#F5F5F0] placeholder-stone-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-medium uppercase tracking-wider text-stone-300">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="e.g. Custom Bridal Inquiry"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-[#C5A059] bg-[#161616] text-[#F5F5F0] placeholder-stone-600"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium uppercase tracking-wider text-stone-300">
                    Message <span className="text-[#C5A059]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about the piece you desire or your inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-[#C5A059] bg-[#161616] text-[#F5F5F0] placeholder-stone-600 resize-none"
                  />
                </div>

                {/* Status Banners */}
                {status === 'success' && (
                  <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <button
                  id="contact-send-message-btn"
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <span>TRANSMITTING TO CONCIERGE...</span>
                  ) : (
                    <>
                      <span>SEND MESSAGE</span>
                      <Send className="w-3.5 h-3.5 text-black" />
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
