import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, ChefHat, Clock, Scale, Smartphone, CheckCircle2, 
  Play, Star, ChevronDown, ArrowRight, Volume2, Utensils,
  Flame, Heart, Zap, ShieldCheck, Menu, X
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white">
              <Mic size={20} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-gray-900">Sous</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">How it Works</a>
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#demo" className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors">Try Demo</a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Log in</button>
            <button className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              Get Started Free
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-4 space-y-1">
          <a href="#how-it-works" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">How it Works</a>
          <a href="#features" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Features</a>
          <a href="#pricing" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Pricing</a>
          <button className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-brand-600 hover:bg-brand-50">Try Demo</button>
        </div>
      )}
    </nav>
  );
};

const HeroVariations = () => {
  const [activeHero, setActiveHero] = useState(0);

  const heroes = [
    {
      id: "outcome-focused",
      name: "Variation 1: Outcome-Focused",
      headline: "Keep Your Hands in the Dough, Not on Your Phone.",
      subhead: "The voice-first AI cooking assistant that guides you step-by-step, adjusts recipes on the fly, and answers questions—completely hands-free.",
      primaryCta: "Try Sous for Free",
      secondaryCta: "See How It Works",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=2070",
      badge: "Loved by 50,000+ Home Cooks"
    },
    {
      id: "speed-convenience",
      name: "Variation 2: Speed & Convenience",
      headline: "Cook Perfect Meals Without Looking at a Screen.",
      subhead: "Stop washing your hands just to check the next step. Sous talks you through any recipe, sets timers, and scales ingredients instantly.",
      primaryCta: "Start Cooking Hands-Free",
      secondaryCta: "Watch the Video",
      image: "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&q=80&w=2000",
      badge: "Rated 4.9/5 on App Store"
    },
    {
      id: "beginner-confidence",
      name: "Variation 3: Beginner Confidence",
      headline: "Your Personal Sous-Chef, Right in Your Kitchen.",
      subhead: "Never ruin a meal again. Sous guides you through every step, answers your cooking questions in real-time, and ensures everything finishes together.",
      primaryCta: "Meet Your AI Chef",
      secondaryCta: "Explore Recipes",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=2070",
      badge: "100% Free to Start"
    }
  ];

  const hero = heroes[activeHero];

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Hero Selector (For Demo Purposes) */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-40 bg-white/90 backdrop-blur rounded-full shadow-sm border border-gray-200 p-1 flex gap-1 text-xs">
        {heroes.map((h, i) => (
          <button
            key={h.id}
            onClick={() => setActiveHero(i)}
            className={cn(
              "px-3 py-1.5 rounded-full font-medium transition-all",
              activeHero === i ? "bg-gray-900 text-white" : "text-gray-500 hover:text-gray-900"
            )}
          >
            {h.name}
          </button>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            key={`text-${activeHero}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-medium mb-6 border border-brand-100">
              <Star size={14} className="fill-brand-500 text-brand-500" />
              {hero.badge}
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight text-gray-900 leading-[1.1] mb-6">
              {hero.headline}
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed">
              {hero.subhead}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-500 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-brand-600 transition-all shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 group">
                {hero.primaryCta}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full text-base font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                <Play size={18} className="text-gray-400" />
                {hero.secondaryCta}
              </button>
            </div>
            <p className="mt-4 text-sm text-gray-500 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-green-500" /> No credit card required. Cancel anytime.
            </p>
          </motion.div>

          <motion.div 
            key={`img-${activeHero}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
              <img src={hero.image} alt="Cooking hands-free" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Floating UI Element */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/20 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center shrink-0">
                  <Mic className="text-brand-600" size={24} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-600 uppercase tracking-wider mb-0.5">Sous is listening...</p>
                  <p className="text-sm font-medium text-gray-900">"Add 2 cups of flour. Let me know when you're ready for the next step."</p>
                </div>
                <div className="ml-auto flex gap-1">
                  <div className="w-1 h-4 bg-brand-500 rounded-full animate-pulse" />
                  <div className="w-1 h-6 bg-brand-500 rounded-full animate-pulse delay-75" />
                  <div className="w-1 h-3 bg-brand-500 rounded-full animate-pulse delay-150" />
                </div>
              </motion.div>
            </div>
            
            {/* Decorative background blob */}
            <div className="absolute -inset-4 bg-brand-200/30 blur-3xl -z-10 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-10 border-y border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">Featured in & Trusted By</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
          {/* Mock Logos */}
          <div className="flex items-center gap-2 font-display font-bold text-xl"><Utensils /> BonAppétit</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl"><Flame /> Epicurious</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl"><Heart /> Healthline</div>
          <div className="flex items-center gap-2 font-display font-bold text-xl"><Zap /> TechCrunch</div>
        </div>
      </div>
    </section>
  );
};

const ProblemAgitation = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
          Following a recipe shouldn't be the hardest part of cooking.
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          You're covered in flour, the pan is sizzling, and your phone screen just went black. 
          You wash your hands, unlock your phone, lose your place in the recipe, and suddenly the garlic is burning.
        </p>
        
        <div className="grid sm:grid-cols-3 gap-6 text-left">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center mb-4">
              <Smartphone size={20} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Messy Screens</h3>
            <p className="text-sm text-gray-500">Constantly touching your phone with dirty hands is frustrating and unhygienic.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-lg flex items-center justify-center mb-4">
              <Clock size={20} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Timing Anxiety</h3>
            <p className="text-sm text-gray-500">Juggling multiple timers and trying to get everything to finish at once.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center mb-4">
              <Scale size={20} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Mental Math</h3>
            <p className="text-sm text-gray-500">Trying to halve a recipe on the fly while the stove is on high heat.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Solution = () => {
  return (
    <section className="py-24 bg-brand-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-100 text-sm font-medium mb-6 backdrop-blur-sm">
          <ChefHat size={16} /> The Future of Cooking
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
          Meet Sous. Just talk to your kitchen.
        </h2>
        <p className="text-xl text-brand-100 mb-10 max-w-2xl mx-auto leading-relaxed">
          Sous is the first AI cooking assistant built specifically for voice. 
          It reads steps at your pace, answers questions, and adapts recipes instantly—so you can focus on the food.
        </p>
        <button className="bg-white text-brand-900 px-8 py-4 rounded-full text-base font-semibold hover:bg-brand-50 transition-all shadow-xl flex items-center justify-center gap-2 mx-auto">
          Try Sous Free Today <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "Pick or create a recipe",
      desc: "Choose from our library, import a link, or just tell Sous what ingredients you have in your fridge."
    },
    {
      num: "02",
      title: "Start cooking hands-free",
      desc: "Say 'Sous, let's cook.' It reads the first step and waits. Say 'Next' when you're ready to move on."
    },
    {
      num: "03",
      title: "Ask questions anytime",
      desc: "Need to substitute an egg? Forgot how much salt? Just ask. Sous answers instantly without losing your place."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600">Three simple steps to stress-free, perfectly timed meals.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-100 -z-10" />
          
          {steps.map((step, i) => (
            <div key={i} className="relative text-center">
              <div className="w-24 h-24 mx-auto bg-white border-4 border-gray-50 rounded-full flex items-center justify-center shadow-sm mb-6 relative z-10">
                <span className="text-3xl font-display font-bold text-brand-500">{step.num}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Volume2 className="text-brand-500" size={24} />,
      title: "Never lose your place again.",
      subtitle: "Voice-Guided Cooking",
      desc: "Sous reads one step at a time and waits for you. No more scrolling with messy hands or re-reading paragraphs of text."
    },
    {
      icon: <Scale className="text-blue-500" size={24} />,
      title: "Scale recipes instantly.",
      subtitle: "Real-Time Adjustments",
      desc: "Cooking for 3 instead of 4? Just tell Sous. It recalculates all ingredient amounts on the fly, so you don't have to do the math."
    },
    {
      icon: <ShieldCheck className="text-green-500" size={24} />,
      title: "Cook for any diet without the math.",
      subtitle: "Dietary Customization",
      desc: "Need it gluten-free? Out of butter? Sous suggests perfect substitutions in real-time based on food science, not guesswork."
    },
    {
      icon: <Clock className="text-orange-500" size={24} />,
      title: "Everything finishes at the exact same time.",
      subtitle: "Smart Timing Coordination",
      desc: "Sous automatically manages multiple timers and tells you exactly when to start the sides so they finish right as the main course is done."
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Features built for the real kitchen.</h2>
          <p className="text-lg text-gray-600">We didn't just build a recipe app. We built a sous-chef that actually helps you cook better.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-6">
                {f.icon}
              </div>
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">{f.subtitle}</p>
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InteractiveDemo = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const conversation = [
    { role: 'user', text: "Sous, help me cook chicken pasta." },
    { role: 'ai', text: "Great! I have a 20-minute creamy garlic chicken pasta. Should we start with boiling the water or prepping the chicken?" },
    { role: 'user', text: "Let's prep the chicken." },
    { role: 'ai', text: "Got it. Cut 2 chicken breasts into bite-sized pieces. Let me know when you're ready for the seasoning." },
    { role: 'user', text: "Wait, how much salt did you say?" },
    { role: 'ai', text: "You'll need 1 teaspoon of kosher salt for the chicken. Ready to move on?" }
  ];

  const handlePlay = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setStep(0);
    
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep >= conversation.length) {
        clearInterval(interval);
        setIsPlaying(false);
      } else {
        setStep(currentStep);
      }
    }, 2500);
  };

  return (
    <section id="demo" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Experience hands-free cooking.
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              See how natural it feels to talk to Sous. It understands context, remembers where you are in the recipe, and answers questions instantly.
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-brand-500 shrink-0 mt-0.5" size={20} />
                <span className="text-gray-700"><strong>Natural Language:</strong> Speak normally, no weird commands needed.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-brand-500 shrink-0 mt-0.5" size={20} />
                <span className="text-gray-700"><strong>Context Aware:</strong> It knows what recipe you're on and what step you're doing.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-brand-500 shrink-0 mt-0.5" size={20} />
                <span className="text-gray-700"><strong>Always Listening:</strong> Just say "Sous" to wake it up, even over sizzling pans.</span>
              </li>
            </ul>

            <button 
              onClick={handlePlay}
              disabled={isPlaying}
              className="bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPlaying ? "Simulating..." : "Try the Demo"} <Play size={16} />
            </button>
          </div>

          <div className="relative">
            {/* Phone Mockup */}
            <div className="w-full max-w-sm mx-auto bg-gray-50 rounded-[2.5rem] border-[8px] border-gray-900 shadow-2xl overflow-hidden relative aspect-[9/19]">
              {/* Notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-gray-900 rounded-b-3xl w-1/2 mx-auto z-20" />
              
              <div className="absolute inset-0 bg-white flex flex-col">
                <div className="p-6 pt-12 pb-4 border-b border-gray-100 bg-white z-10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-lg">Creamy Garlic Chicken</h3>
                    <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                      <Mic size={16} className="text-brand-600" />
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-brand-500 w-1/3 h-full rounded-full" />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col justify-end pb-8">
                  <AnimatePresence>
                    {conversation.slice(0, step + 1).map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className={cn(
                          "max-w-[85%] rounded-2xl p-3 text-sm",
                          msg.role === 'user' 
                            ? "bg-gray-100 text-gray-900 self-end rounded-br-sm" 
                            : "bg-brand-50 text-brand-900 self-start rounded-bl-sm border border-brand-100"
                        )}
                      >
                        {msg.text}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {isPlaying && step < conversation.length - 1 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="self-start text-xs text-gray-400 flex gap-1 items-center ml-2"
                    >
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75" />
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150" />
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-1/2 -right-12 w-24 h-24 bg-brand-400/20 rounded-full blur-2xl -z-10" />
            <div className="absolute bottom-12 -left-12 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

const UseCases = () => {
  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Who is Sous for?</h2>
          <p className="text-lg text-gray-400">Designed to adapt to how you cook, no matter your skill level.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
            <h3 className="text-xl font-display font-bold mb-3 text-white">Busy Professionals</h3>
            <p className="text-gray-400 mb-6">"I don't have time to read a food blog. I just want to know what to do next while I chop."</p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-500" /> 30-minute quick meals</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-500" /> "What's in my fridge" recipes</li>
            </ul>
          </div>
          <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
            <h3 className="text-xl font-display font-bold mb-3 text-white">Fitness Focused</h3>
            <p className="text-gray-400 mb-6">"I need to hit my macros, but scaling recipes manually is a pain."</p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-500" /> Instant macro recalculation</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-500" /> Healthy substitution ideas</li>
            </ul>
          </div>
          <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
            <h3 className="text-xl font-display font-bold mb-3 text-white">Beginner Cooks</h3>
            <p className="text-gray-400 mb-6">"I don't know what 'simmer' means or how to tell when chicken is done."</p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-500" /> Step-by-step handholding</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-500" /> Ask any cooking question</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Don't just take our word for it.</h2>
          <p className="text-lg text-gray-600">Join thousands of home cooks who have upgraded their kitchen.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-100">
            <div className="flex gap-1 text-brand-500 mb-4">
              <Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" />
            </div>
            <p className="text-gray-700 mb-6 font-medium">"It's like having a chef standing next to me. I asked it how to substitute buttermilk, and it just told me what to do without losing my place in the recipe. Incredible."</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                <img src="https://i.pravatar.cc/150?u=1" alt="Sarah J." />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Sarah J.</p>
                <p className="text-xs text-gray-500">Home Cook</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-100">
            <div className="flex gap-1 text-brand-500 mb-4">
              <Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" />
            </div>
            <p className="text-gray-700 mb-6 font-medium">"I used to get my phone screen covered in raw chicken juice trying to scroll to the next step. Sous completely solved this. I use it every single night."</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                <img src="https://i.pravatar.cc/150?u=2" alt="Mark T." />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Mark T.</p>
                <p className="text-xs text-gray-500">Meal Prepper</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-100">
            <div className="flex gap-1 text-brand-500 mb-4">
              <Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" /><Star size={18} className="fill-current" />
            </div>
            <p className="text-gray-700 mb-6 font-medium">"The smart timing feature is magic. It told me exactly when to put the asparagus in so it finished right when the steak was done resting. Perfect meal."</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                <img src="https://i.pravatar.cc/150?u=3" alt="Elena R." />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Elena R.</p>
                <p className="text-xs text-gray-500">Dinner Party Host</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Simple, transparent pricing.</h2>
          <p className="text-lg text-gray-600">Start for free, upgrade when you need more power.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm flex flex-col">
            <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">Basic</h3>
            <p className="text-gray-500 mb-6">Perfect for occasional home cooks.</p>
            <div className="mb-8">
              <span className="text-5xl font-bold text-gray-900">$0</span>
              <span className="text-gray-500">/forever</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle2 size={20} className="text-gray-400" /> 10 voice-guided recipes per month</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle2 size={20} className="text-gray-400" /> Basic recipe scaling</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle2 size={20} className="text-gray-400" /> Standard voice models</li>
            </ul>
            <button className="w-full py-4 rounded-full border-2 border-gray-200 text-gray-900 font-semibold hover:border-gray-900 transition-colors">
              Get Started Free
            </button>
          </div>

          {/* Pro Tier */}
          <div className="bg-gray-900 p-8 rounded-3xl border border-gray-800 shadow-xl flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">Sous Pro</h3>
            <p className="text-gray-400 mb-6">For those who cook multiple times a week.</p>
            <div className="mb-8">
              <span className="text-5xl font-bold text-white">$8</span>
              <span className="text-gray-400">/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-gray-300"><CheckCircle2 size={20} className="text-brand-500" /> Unlimited voice-guided recipes</li>
              <li className="flex items-center gap-3 text-gray-300"><CheckCircle2 size={20} className="text-brand-500" /> Smart timing & multi-timers</li>
              <li className="flex items-center gap-3 text-gray-300"><CheckCircle2 size={20} className="text-brand-500" /> Advanced dietary substitutions</li>
              <li className="flex items-center gap-3 text-gray-300"><CheckCircle2 size={20} className="text-brand-500" /> Import recipes from any website</li>
            </ul>
            <button className="w-full py-4 rounded-full bg-brand-500 text-white font-semibold hover:bg-brand-600 transition-colors shadow-lg shadow-brand-500/25">
              Start 14-Day Free Trial
            </button>
            <p className="text-center text-xs text-gray-500 mt-4">Cancel anytime. No commitment.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "Do I need a smart speaker to use Sous?",
      a: "No! Sous works perfectly on your smartphone or tablet. Just open the app, set your phone on the counter, and start talking. It also integrates with Alexa and Google Home if you prefer."
    },
    {
      q: "Can I use my own family recipes?",
      a: "Yes. You can easily paste text, import a URL from any recipe blog, or type in your own family recipes. Sous will automatically format them for voice guidance."
    },
    {
      q: "What if my kitchen is loud?",
      a: "Sous uses advanced noise-cancellation models designed specifically for kitchen environments. It can hear you over sizzling pans, running water, and exhaust fans."
    },
    {
      q: "Is there a free trial for Pro?",
      a: "Yes, every new user gets a 14-day free trial of Sous Pro to experience unlimited recipes and smart timing. No credit card required to start the free tier."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-semibold text-gray-900">{faq.q}</span>
                <ChevronDown className={cn("text-gray-400 transition-transform", openIndex === i && "rotate-180")} size={20} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-24 bg-brand-500 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-10 mix-blend-overlay" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
          Ready to upgrade your kitchen?
        </h2>
        <p className="text-xl text-brand-100 mb-10 max-w-2xl mx-auto">
          Join 50,000+ home cooks who have stopped washing their hands just to check their phones.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-white text-brand-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-all shadow-xl">
            Get Started for Free
          </button>
        </div>
        <p className="mt-6 text-brand-100 text-sm">Takes 30 seconds to sign up. No credit card required.</p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4 text-white">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <Mic size={20} />
              </div>
              <span className="font-display font-bold text-xl">Sous</span>
            </div>
            <p className="text-sm">The voice-first AI cooking assistant.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Supported Devices</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Recipe Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-800 text-sm text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Sous AI Inc. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {/* Social icons would go here */}
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-brand-200 selection:text-brand-900">
      <Navbar />
      <main>
        <HeroVariations />
        <SocialProof />
        <ProblemAgitation />
        <Solution />
        <HowItWorks />
        <Features />
        <InteractiveDemo />
        <UseCases />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
