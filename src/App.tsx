import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Users, Rocket, ChevronRight, ChevronLeft, CheckCircle2, AlertCircle, Loader2, Clock, ShieldCheck, CalendarDays, ChevronDown, HelpCircle, Ban, Handshake, CheckSquare, Camera, Maximize2 } from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-orange-600 transition-colors group"
      >
        <span className="text-lg font-bold pr-8">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-400 group-hover:text-orange-600"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LoewensteinApp = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: '',
    idNumber: '',
    email: '',
    currentPhase: 'Phase 3',
    mentorName: '',
    motivation: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      nextStep();
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/submit-application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to submit application');
      }

      setSubmitStatus('success');
    } catch (err: any) {
      setSubmitStatus('error');
      setErrorMessage(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStep1Valid = formData.fullName.trim() !== '' && formData.idNumber.trim() !== '';
  const isStep2Valid = formData.mentorName.trim() !== '';
  const isStep3Valid = formData.motivation.length >= 50;

  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-md w-full border border-slate-100"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Application Sent!</h2>
          <p className="text-slate-600 mb-8">
            Thank you, {formData.fullName.split(' ')[0]}. Your application for Loewenstein House has been received. Our housing manager will review it and get back to you soon.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold hover:bg-orange-700 transition shadow-lg shadow-orange-200"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-orange-100">
      {/* Header */}
      <header className="sticky top-0 z-50 p-6 bg-white/80 backdrop-blur-md border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">U</div>
          <h1 className="text-lg font-bold text-slate-900 uppercase tracking-tight">
            Loewenstein <span className="text-orange-600">House</span>
          </h1>
        </div>
        <div className="hidden sm:block text-xs font-semibold text-slate-400 uppercase tracking-widest">
          A U-turn Ministry Initiative
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-orange-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider mb-6">
              Transitional Housing
            </span>
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
              Welcome Home to Your <span className="text-orange-600">Next Chapter.</span>
            </h2>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Loewenstein House is more than just a residence; it is a launchpad for your independence. A safe, sober environment for Phase 3 U-turn champions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-orange-600 text-white px-10 py-5 rounded-2xl font-bold shadow-2xl shadow-orange-200 hover:bg-orange-700 hover:-translate-y-1 transition-all duration-300"
              >
                Start My Application
              </button>
              <button className="bg-white text-slate-900 border border-slate-200 px-10 py-5 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <Home className="w-6 h-6" />, title: "Safe Environment", desc: "Secure housing at 20 Deodar St, Cape Town, dedicated to sobriety." },
            { icon: <Users className="w-6 h-6" />, title: "Graduate Support", desc: "Peer mentorship and community support from those who've walked the path." },
            { icon: <Rocket className="w-6 h-6" />, title: "Path to Independence", desc: "Focused on bridging the gap between rehab and self-sustained future." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sober Living & Community Guidelines Section */}
      <section className="py-24 px-6 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-sm font-bold mb-4">
              <ShieldCheck className="w-4 h-4" />
              Resident Agreement
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6">Sober Living & Community Guidelines</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Loewenstein House is a community built on mutual respect, accountability, and a shared commitment to a sober lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Sobriety & Safety */}
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-orange-200 transition-colors">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6">
                <Ban className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Sobriety & Safety</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Zero Tolerance:</strong> 100% drug and alcohol-free environment at all times.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Random Testing:</strong> Residents agree to random breathalyzer and drug screenings.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>No Violence:</strong> Any form of physical or verbal aggression is grounds for removal.</span>
                </li>
              </ul>
            </div>

            {/* Curfews & Accountability */}
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-orange-200 transition-colors">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Curfews</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Weekdays:</strong> 10:00 PM curfew (Sunday through Thursday).</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Weekends:</strong> 11:00 PM curfew (Friday and Saturday).</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Late Passes:</strong> Must be requested and approved 24 hours in advance.</span>
                </li>
              </ul>
            </div>

            {/* Guest Policies */}
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-orange-200 transition-colors">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Guest Policies</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>No Overnights:</strong> Overnight guests are strictly prohibited.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Visiting Hours:</strong> Guests allowed in common areas until 8:00 PM.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Sign-In:</strong> All visitors must be signed in and out at the front desk.</span>
                </li>
              </ul>
            </div>

            {/* House Participation */}
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-orange-200 transition-colors">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <CalendarDays className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">House Meetings</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Weekly Meeting:</strong> Mandatory house meeting every Monday at 6:00 PM.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Mentor Sessions:</strong> Bi-weekly check-ins with your assigned mentor.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Program Progress:</strong> Continued active participation in U-turn Phase 3/4.</span>
                </li>
              </ul>
            </div>

            {/* Chores & Upkeep */}
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-orange-200 transition-colors">
              <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mb-6">
                <Handshake className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Community Contribution</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Daily Chores:</strong> Participation in the rotating house chore schedule.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Kitchen Etiquette:</strong> Clean up immediately after using shared facilities.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Garden Work:</strong> Occasional community garden maintenance on Saturdays.</span>
                </li>
              </ul>
            </div>

            {/* Financial Responsibility */}
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-orange-200 transition-colors">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Responsibility</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Rent:</strong> Subsidized rent must be paid by the 1st of every month.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Savings:</strong> Residents are encouraged to maintain a personal savings plan.</span>
                </li>
                <li className="flex gap-3 text-slate-600">
                  <CheckSquare className="w-5 h-5 text-orange-500 shrink-0" />
                  <span><strong>Employment:</strong> Active job searching or employment is required.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 p-8 bg-orange-600 rounded-[2.5rem] text-white text-center shadow-2xl shadow-orange-200">
            <h4 className="text-2xl font-bold mb-4">Our Commitment to You</h4>
            <p className="max-w-3xl mx-auto text-orange-50 leading-relaxed">
              By following these guidelines, you are helping to create a sanctuary for yourself and your peers. 
              Loewenstein House is committed to providing the structure and support you need to succeed in your recovery and transition to a self-sustained future.
            </p>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-bold mb-4">
              <Camera className="w-4 h-4" />
              Inside Loewenstein House
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6">Our Facilities & Community</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Take a look at the environment we've created to support your journey toward independence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { url: "https://picsum.photos/seed/livingroom/800/600", title: "Communal Living Area", desc: "A space for relaxation and house meetings." },
              { url: "https://picsum.photos/seed/kitchen/800/600", title: "Shared Kitchen", desc: "Fully equipped for residents to prepare meals." },
              { url: "https://picsum.photos/seed/bedroom/800/600", title: "Resident Bedrooms", desc: "Clean, comfortable, and shared living spaces." },
              { url: "https://picsum.photos/seed/garden/800/600", title: "Community Garden", desc: "Outdoor space for reflection and teamwork." },
              { url: "https://picsum.photos/seed/study/800/600", title: "Quiet Study Area", desc: "Dedicated space for job searching and learning." },
              { url: "https://picsum.photos/seed/community/800/600", title: "Peer Support", desc: "Building bonds that last a lifetime." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-[2rem] bg-white shadow-lg shadow-slate-200/50 border border-slate-100"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h4 className="text-white font-bold text-xl mb-1">{item.title}</h4>
                  <p className="text-slate-200 text-sm">{item.desc}</p>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
              <HelpCircle className="w-6 h-6" />
            </div>
            <span className="text-orange-700 text-xs font-bold uppercase tracking-wider">Common Questions</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-center mb-16">Frequently Asked Questions</h2>

          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12">
            <FAQItem 
              question="Who is eligible to live at Loewenstein House?"
              answer="Eligibility is primarily for U-turn champions who are currently in Phase 3 or Phase 4 of the program. Applicants must have maintained sobriety for at least 6 months and be actively committed to their personal growth and transition to independence."
            />
            <FAQItem 
              question="How long does the application process take?"
              answer="Once you submit your application, our housing manager typically reviews it within 5-7 business days. If you meet the initial criteria, we will schedule an in-person interview to discuss your goals and fit for the community."
            />
            <FAQItem 
              question="What is provided for residents?"
              answer="Residents are provided with a safe, clean bed in a shared room, access to a fully equipped communal kitchen, laundry facilities, and common living areas. Most importantly, you receive ongoing peer support and regular sessions with a dedicated mentor."
            />
            <FAQItem 
              question="Is there a cost to live at Loewenstein House?"
              answer="Yes, there is a subsidized monthly rental fee. We believe this is an essential part of the transition process, helping residents practice financial responsibility and budgeting as they prepare for full independence."
            />
            <FAQItem 
              question="What are the expectations for residents?"
              answer="Beyond following the house rules (curfews, guest policy, sobriety), residents are expected to participate in weekly house meetings, contribute to communal chores, and remain active in their U-turn program requirements or employment."
            />
          </div>
        </div>
      </section>

      {/* Multi-Step Form */}
      <section id="form" className="py-24 px-6 max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Application Form</h2>
          <p className="text-slate-500">Please complete all steps to submit your application.</p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100">
            <motion.div 
              className="h-full bg-orange-500"
              initial={{ width: '33.33%' }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ type: 'spring', stiffness: 50, damping: 15 }}
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">1</div>
                    <h3 className="text-2xl font-bold">Basic Information</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Full Legal Name</label>
                      <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name" 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 ring-orange-200 focus:border-orange-500 outline-none transition-all" 
                        required 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">ID or Passport Number</label>
                      <input 
                        type="text" 
                        name="idNumber"
                        value={formData.idNumber}
                        onChange={handleChange}
                        placeholder="ID / Passport Number" 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 ring-orange-200 focus:border-orange-500 outline-none transition-all" 
                        required 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address (Optional)</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com" 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 ring-orange-200 focus:border-orange-500 outline-none transition-all" 
                      />
                    </div>
                  </div>

                  <button 
                    type="button"
                    onClick={nextStep} 
                    disabled={!isStep1Valid}
                    className="w-full bg-slate-900 text-white p-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">2</div>
                    <h3 className="text-2xl font-bold">U-turn Progress</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Current Program Phase</label>
                      <select 
                        name="currentPhase"
                        value={formData.currentPhase}
                        onChange={handleChange}
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 ring-orange-200 outline-none appearance-none"
                      >
                        <option value="Phase 3">Phase 3 (Active)</option>
                        <option value="Phase 4">Phase 4 (Graduate)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Mentor or OT Name</label>
                      <input 
                        type="text" 
                        name="mentorName"
                        value={formData.mentorName}
                        onChange={handleChange}
                        placeholder="Who is your current mentor?" 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 ring-orange-200 outline-none transition-all" 
                        required
                      />
                    </div>
                    <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
                      <AlertCircle className="w-5 h-5 text-blue-600 shrink-0" />
                      <p className="text-sm text-blue-800">Loewenstein House requires active participation in U-turn Phase 3 or 4 and maintained sobriety.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button 
                      type="button"
                      onClick={prevStep} 
                      className="w-1/3 bg-slate-100 text-slate-600 p-5 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                    >
                      <ChevronLeft className="w-5 h-5" /> Back
                    </button>
                    <button 
                      type="button"
                      onClick={nextStep} 
                      disabled={!isStep2Valid}
                      className="w-2/3 bg-slate-900 text-white p-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50"
                    >
                      Continue <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">3</div>
                    <h3 className="text-2xl font-bold">Your Motivation</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Why are you ready for Loewenstein House?</label>
                      <textarea 
                        name="motivation"
                        value={formData.motivation}
                        onChange={handleChange}
                        placeholder="Tell us about your journey and why you want to join this community..." 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl h-48 focus:ring-2 ring-orange-200 outline-none transition-all resize-none" 
                        minLength={50}
                        required
                      ></textarea>
                      <div className="flex justify-between mt-2">
                        <p className={`text-xs font-medium ${formData.motivation.length < 50 ? 'text-slate-400' : 'text-green-600'}`}>
                          {formData.motivation.length} / 50 characters minimum
                        </p>
                      </div>
                    </div>
                  </div>

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex gap-3 text-red-800 text-sm">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {errorMessage}
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button 
                      type="button"
                      onClick={prevStep} 
                      disabled={isSubmitting}
                      className="w-1/3 bg-slate-100 text-slate-600 p-5 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <ChevronLeft className="w-5 h-5" /> Back
                    </button>
                    <button 
                      type="submit"
                      disabled={!isStep3Valid || isSubmitting}
                      className="w-2/3 bg-orange-600 text-white p-5 rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-xl shadow-orange-200 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
                        </>
                      ) : (
                        'Submit Application'
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
        
        <div className="mt-12 text-center space-y-4">
          <p className="text-slate-400 text-sm">
            Tech issues? Contact <a href="tel:+27216746119" className="text-slate-600 font-bold hover:text-orange-600">+27 21 674 6119</a> or email <a href="mailto:info@homeless.org.za" className="text-slate-600 font-bold hover:text-orange-600">info@homeless.org.za</a>
          </p>
          <div className="flex justify-center gap-6 opacity-30 grayscale">
            <img src="https://picsum.photos/seed/uturn/100/40" alt="U-turn Logo" className="h-8" />
            <img src="https://picsum.photos/seed/loewenstein/100/40" alt="Loewenstein Logo" className="h-8" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold mb-2">U-turn Homeless Ministries</h4>
            <p className="text-sm">Rehabilitating and reintegrating people living on the streets.</p>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Contact Us</a>
          </div>
          <p className="text-xs">© 2026 U-turn. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LoewensteinApp;
