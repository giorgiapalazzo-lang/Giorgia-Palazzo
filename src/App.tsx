/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  Send, 
  ArrowRight, 
  Menu, 
  X, 
  Sparkles, 
  Activity, 
  Users,
  Instagram,
  Facebook,
  Check,
  Star,
  MapPin,
  Calendar,
  ChevronRight,
  Plus
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Chi Siamo', href: '#about' },
    { name: 'Servizi', href: '#services' },
    { name: 'Blog', href: '#blog' },
    { name: 'Prezzi', href: '#pricing' },
    { name: 'Contatti', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-cream/90 backdrop-blur-md px-6 py-4 border-b border-brand-primary/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center rotate-3">
            <Activity className="text-brand-cream" size={20} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-brand-primary">Studio Pilates</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-bold">Melegnano</span>
          </div>
        </div>
        
        <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-[0.15em] text-brand-primary/60">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="hover:text-brand-accent transition-colors">{link.name}</a>
          ))}
        </div>

        <button className="hidden md:block bg-brand-primary text-brand-cream px-8 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-brand-accent transition-all duration-300">
          Prenota una Prova
        </button>

        <button className="md:hidden text-brand-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-brand-cream border-t border-brand-primary/5 p-8 flex flex-col gap-6 md:hidden overflow-hidden"
          >
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-2xl font-serif italic text-brand-primary">
                {link.name}
              </a>
            ))}
            <button className="bg-brand-primary text-brand-cream px-6 py-4 rounded-2xl font-bold uppercase tracking-widest text-xs mt-4">
              Prenota Ora
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [service, setService] = useState('');

  const handleStartChat = () => {
    window.open(`https://wa.me/391234567890?text=Buongiorno, vorrei informazioni su ${service} a Melegnano.`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-80 bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-brand-primary/10 shadow-brand-primary/10"
          >
            <div className="bg-brand-primary p-6 text-white">
              <h3 className="text-xl font-serif italic">Ciao! Serve aiuto?</h3>
              <p className="text-xs opacity-70 mt-2">Siamo pronti ad accoglierti nel nostro studio a Melegnano.</p>
            </div>
            <div className="p-6">
              {step === 1 ? (
                <div className="space-y-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand-primary/40">Scegli un servizio:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {['Pilates Reformer', 'Matwork (Corpo Libero)', 'Posturale', 'Lezioni Private'].map((opt) => (
                      <button 
                        key={opt}
                        onClick={() => { setService(opt); setStep(2); }}
                        className="text-left px-5 py-4 bg-brand-cream rounded-2xl text-sm font-medium hover:bg-brand-accent hover:text-white transition-all group flex justify-between items-center"
                      >
                        {opt}
                        <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-brand-primary/70 leading-relaxed">Ottimo! Ti collego subito su WhatsApp per darti tutti i dettagli su <strong>{service}</strong>.</p>
                  <button 
                    onClick={handleStartChat}
                    className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-2xl font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-[#25D366]/20"
                  >
                    <MessageCircle size={20} />
                    Inizia Chat WhatsApp
                  </button>
                  <button onClick={() => setStep(1)} className="w-full text-[10px] text-brand-primary/30 uppercase tracking-[0.2em] font-bold hover:text-brand-primary transition-colors">
                    Torna Indietro
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-500 hover:scale-110 ${isOpen ? 'bg-brand-primary rotate-45' : 'bg-brand-accent animate-float shadow-brand-accent/30'}`}
      >
        {isOpen ? <Plus size={32} /> : <MessageCircle size={32} />}
      </button>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-accent/20">
      <Navbar />
      
      {/* Hero Section - Redesigned for visual impact and reference match */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden bg-brand-cream lg:min-h-[90vh] flex items-center">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-accent/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-[1px] bg-brand-accent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent">Studio Pilates Melegnano</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-[6.5vw] font-serif leading-[0.85] tracking-tighter text-brand-primary mb-10">
              Corpo <span className="italic font-light">&</span> <br />
              <span className="text-brand-accent italic">Equilibrio.</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-primary/60 leading-relaxed max-w-md mb-10">
              Centro specializzato in <span className="text-brand-primary font-medium">Pilates Reformer</span> a Melegnano. Trasforma la tua postura con il metodo che unisce forza e controllo.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-primary text-brand-cream px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-brand-accent transition-all duration-500 shadow-xl shadow-brand-primary/20 group">
                Prenota una Prova
                <ArrowRight size={16} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[11px] border border-brand-primary/10 hover:border-brand-accent transition-all">
                I nostri Corsi
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-brand-accent/10 rounded-[4rem] overflow-hidden rotate-2 shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2000&auto=format&fit=crop" 
                alt="Pilates Reformer Practice Melegnano" 
                className="w-full h-full object-cover grayscale-[5%] hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Abstract shapes matching the premium vibe */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border border-brand-accent/20 rounded-full animate-float opacity-50" />
            <div className="absolute -bottom-10 -left-10 bg-brand-accent text-brand-cream p-8 rounded-full shadow-2xl z-20">
              <div className="text-sm font-serif italic text-center leading-tight">
                Trova il tuo<br />flusso.
              </div>
            </div>
            {/* Experience badge */}
            <div className="absolute top-1/2 -right-12 -translate-y-1/2 bg-white p-6 rounded-3xl shadow-xl z-20 border border-brand-primary/5 hidden md:block">
              <div className="text-3xl font-serif italic text-brand-primary">500+</div>
              <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">Clienti soddisfatti</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Servizi Section */}
      <section id="services" className="py-32 px-6 bg-brand-primary/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent mb-4 block">Specialismi & Metodo</span>
              <h2 className="text-5xl md:text-6xl font-serif italic text-brand-primary">I nostri Servizi</h2>
            </div>
            <p className="max-w-md text-brand-primary/50 text-sm leading-relaxed">
              Dalle macchine classiche al lavoro a corpo libero, ogni programma è studiato per le tue esigenze posturali e di performance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Pilates Reformer', 
                desc: 'Allenamento su macchine per tonificare, allungare e migliorare la postura con resistenza elastica.',
                icon: <Sparkles />,
                tag: 'Popolare'
              },
              { 
                title: 'Matwork & Props', 
                desc: 'Pilates a corpo libero con piccoli attrezzi per sfidare la stabilità del core e la flessibilità.',
                icon: <Activity />,
                tag: 'Classico'
              },
              { 
                title: 'Correzione Posturale', 
                desc: 'Sessioni dedicate alla salute della colonna vertebrale e alla prevenzione del dolore.',
                icon: <Calendar />,
                tag: 'Salute'
              }
            ].map((s, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[2.5rem] border border-brand-primary/5 card-hover relative group"
              >
                {s.tag && <span className="absolute top-8 right-10 text-[9px] font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/10 px-3 py-1 rounded-full">{s.tag}</span>}
                <div className="w-14 h-14 bg-brand-primary/5 rounded-2xl flex items-center justify-center text-brand-accent mb-8 group-hover:bg-brand-primary group-hover:text-brand-cream transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-2xl font-serif italic text-brand-primary mb-4">{s.title}</h3>
                <p className="text-sm text-brand-primary/50 leading-relaxed mb-8">{s.desc}</p>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-primary group-hover:text-brand-accent transition-colors">
                  Dettagli <ArrowRight size={12} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher Section */}
      <section id="about" className="py-32 px-6 bg-[#F9F7F2]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
          <div className="w-full md:w-1/2">
             <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent mb-4 block">La Visione</span>
             <h2 className="text-5xl md:text-6xl font-serif italic text-brand-primary leading-tight mb-10">
               Il movimento è <br />
               <span className="text-brand-accent">cura.</span>
             </h2>
             <div className="w-20 h-px bg-brand-primary/10 mb-10" />
             <p className="text-brand-primary/60 leading-relaxed mb-10 text-lg">
               Benvenuti nello studio di Melegnano. Il nostro approccio combina la precisione del metodo Pilates con le più moderne tecniche di rieducazione posturale. Ogni lezione è un viaggio verso la consapevolezza del proprio corpo.
             </p>
             <div className="flex gap-4">
              <Instagram className="cursor-pointer hover:text-brand-accent transition-all text-brand-primary/40" size={20} />
              <Facebook className="cursor-pointer hover:text-brand-accent transition-all text-brand-primary/40" size={20} />
             </div>
          </div>
          <div className="w-full md:w-1/2 relative">
             <div className="aspect-[4/5] bg-white p-6 shadow-2xl rounded-[3rem] rotate-2 card-hover">
                <img 
                  src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop" 
                  alt="Istruttrice Studio Pilates Melegnano" 
                  className="w-full h-full object-cover rounded-[2rem]"
                  referrerPolicy="no-referrer"
                />
             </div>
             <div className="absolute -top-10 -right-6 bg-brand-primary text-brand-cream p-10 rounded-full shadow-2xl shadow-brand-primary/30">
               <div className="text-4xl font-serif italic italic leading-none mb-1">10+</div>
               <div className="text-[9px] uppercase tracking-widest font-bold opacity-60">Anni di Metodo</div>
             </div>
          </div>
        </div>
      </section>

      {/* Blog Section - SEO Content */}
      <section id="blog" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent mb-4 block">Approfondimenti</span>
            <h2 className="text-5xl font-serif italic text-brand-primary">Dal nostro Blog</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { title: 'Pilates e Mal di Schiena: Perché funziona?', date: '12 Maggio 2026', img: 'https://images.unsplash.com/photo-1518611012118-2960f994689b?q=80&w=1000&auto=format&fit=crop' },
              { title: 'Reformer vs Matwork: Quale scegliere?', date: '05 Maggio 2026', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop' }
            ].map((post, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[16/9] rounded-[2.5rem] overflow-hidden mb-6 relative">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">{post.date}</span>
                  <div className="h-px flex-1 bg-brand-primary/5" />
                </div>
                <h3 className="text-3xl font-serif italic text-brand-primary group-hover:text-brand-accent transition-colors mb-4">{post.title}</h3>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-primary">
                  Leggi l'articolo <ChevronRight size={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-serif italic text-brand-primary mb-4">Piani & Abbonamenti</h2>
            <div className="w-20 h-px bg-brand-accent mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Open Mat', price: '15', features: ['Matwork di Gruppo', 'Piccoli attrezzi inclusi', 'Accesso ad app prenotazioni'] },
              { name: 'Reformer Intro', price: '45', features: ['Interamente su macchine', 'Max 4 persone', 'Assistenza personalizzata', 'Monitoraggio posturale'], highlight: true },
              { name: 'Personal 1:1', price: '60', features: ['Lezione individuale', 'Analisi posturale completa', 'Programma su misura', 'Orari flessibili'] }
            ].map((p, i) => (
              <div key={i} className={`p-10 rounded-[3rem] border transition-all ${p.highlight ? 'bg-brand-primary text-brand-cream border-brand-primary shadow-2xl scale-105' : 'bg-white text-brand-primary border-brand-primary/5'}`}>
                <div className="text-xs font-bold uppercase tracking-[0.4em] mb-4 opacity-50">{p.name}</div>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-serif">€{p.price}</span>
                  <span className="text-xs opacity-50 italic">/sessione</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm opacity-80">
                      <Check size={14} className="text-brand-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all ${p.highlight ? 'bg-brand-accent text-white hover:bg-white hover:text-brand-primary' : 'bg-brand-primary/5 text-brand-primary hover:bg-brand-primary hover:text-white'}`}>
                  Inizia ora
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-brand-accent/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex justify-center gap-1 mb-4 text-brand-accent">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
            </div>
            <h2 className="text-4xl font-serif italic text-brand-primary">Cosa dicono di noi</h2>
          </div>

          <div className="bg-white/80 backdrop-blur-md p-12 rounded-[3.5rem] shadow-xl border border-white/50">
             <p className="text-2xl font-serif text-brand-primary leading-relaxed text-center italic">
               "Ho frequentato diversi studi a Milano, ma lo Studio Pilates Melegnano ha un'attenzione al dettaglio e alla postura che non ho trovato altrove. Dopo 3 mesi il mio mal di schiena è solo un ricordo."
             </p>
             <div className="mt-8 flex flex-col items-center">
                <div className="font-bold text-brand-primary uppercase tracking-widest text-xs">Elena G.</div>
                <div className="text-[10px] text-brand-accent font-bold uppercase tracking-tighter">Residente a Melegnano</div>
             </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Lead Form Section (Brevo Integrated Style) */}
      <section id="contact" className="py-32 px-6 bg-brand-primary text-brand-cream">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-serif italic mb-8">Rimani in movimento.</h2>
            <p className="text-brand-cream/60 leading-relaxed mb-8">
              Iscriviti alla nostra newsletter per ricevere consigli posturali mensili e un'offerta esclusiva per la tua prima lezione individuale a Melegnano.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-brand-accent"><MapPin size={20} /></div>
                <span className="text-sm">Via Roma 45, 20077 Melegnano (MI)</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-brand-accent"><Calendar size={20} /></div>
                <span className="text-sm">Lun - Ven: 08:00 - 21:00</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-12 rounded-[3rem] border border-white/10 backdrop-blur-sm">
            <h3 className="text-xl font-serif italic mb-8">Richiedi la tua Prova</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Nome" className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-brand-accent outline-none transition-all" />
                <input type="text" placeholder="Cognome" className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-brand-accent outline-none transition-all" />
              </div>
              <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-brand-accent outline-none transition-all" />
              <select className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-brand-accent outline-none transition-all text-white/50">
                <option value="" className="text-brand-primary">Interesse principale...</option>
                <option value="reformer" className="text-brand-primary">Reformer</option>
                <option value="matwork" className="text-brand-primary">Matwork</option>
                <option value="individual" className="text-brand-primary">Individuale</option>
              </select>
              <button className="w-full bg-brand-accent py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-white hover:text-brand-primary transition-all shadow-xl shadow-brand-accent/20 flex items-center justify-center gap-2">
                Invia Richiesta <Send size={14} />
              </button>
              <p className="text-[10px] opacity-30 text-center uppercase tracking-widest leading-loose">
                Inviando il form acconsenti al trattamento dati. <br /> Sistema collegato a Brevo Marketing Cloud.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* SEO Strategy & Mapping (For Client View) */}
      <section className="py-24 px-6 bg-white border-y border-brand-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="w-full md:w-1/3">
              <h2 className="text-3xl font-serif italic text-brand-primary mb-4">Mappatura SEO & Strategia</h2>
              <p className="text-sm text-brand-primary/40 leading-relaxed">
                Struttura ottimizzata per scalare i risultati di ricerca locali a Melegnano e zone limitrofe.
              </p>
            </div>
            <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-brand-cream p-8 rounded-3xl">
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-accent mb-4">Keyword Principali</div>
                <ul className="text-sm text-brand-primary space-y-2 font-medium">
                  <li>• Pilates Melegnano</li>
                  <li>• Pilates Reformer Melegnano</li>
                  <li>• Corso Pilates Melegnano</li>
                  <li>• Ginnastica Posturale Melegnano</li>
                </ul>
              </div>
              <div className="bg-brand-cream p-8 rounded-3xl">
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-accent mb-4">Ottimizzazione Tecnica</div>
                <div className="text-sm text-brand-primary space-y-2">
                  <p>• Dati strutturati JSON-LD attivi</p>
                  <p>• Pagine SEO locali pianificate</p>
                  <p>• Blog strutturato per cluster Topic</p>
                  <p>• Speed performance & Mobile First</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 px-6 bg-brand-cream border-t border-brand-primary/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center rotate-3">
                <Activity className="text-brand-cream" size={14} />
              </div>
              <span className="text-lg font-bold tracking-tight text-brand-primary">Studio Pilates</span>
            </div>
            <p className="text-xs text-brand-primary/40 leading-relaxed mb-6">
              Eccellenza nel movimento a Melegnano. Specialisti in Pilates Reformer, Matwork e benessere posturale.
            </p>
            <div className="flex gap-4">
              <Instagram className="text-brand-primary hover:text-brand-accent cursor-pointer transition-colors" size={18} />
              <Facebook className="text-brand-primary hover:text-brand-accent cursor-pointer transition-colors" size={18} />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6 text-brand-primary/30">Studio</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-brand-primary/60">
                <li><a href="#about" className="hover:text-brand-accent">Chi Siamo</a></li>
                <li><a href="#services" className="hover:text-brand-accent">Servizi</a></li>
                <li><a href="#pricing" className="hover:text-brand-accent">Prezzi</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6 text-brand-primary/30">Risorse</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-brand-primary/60">
                <li><a href="#blog" className="hover:text-brand-accent">Blog</a></li>
                <li><a href="#" className="hover:text-brand-accent">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-accent">SEO Landing</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6 text-brand-primary/30">Posizione</h4>
              <p className="text-xs font-bold text-brand-primary/60 uppercase tracking-widest">
                Via Roma 45, Melegnano <br />
                Milano, Italia
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-brand-primary/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-bold uppercase tracking-[0.4em] text-brand-primary/30">
          <div>© 2026 Studio Pilates Melegnano • P.IVA 01234567890</div>
          <div>Made with ❤️ for Melegnano Wellness</div>
        </div>
      </footer>

      <WhatsAppWidget />
    </div>
  );
}

