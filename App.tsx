
import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Code, 
  Cpu, 
  Layers, 
  Send,
  Sparkles,
  Menu,
  X,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { TECH_STACK } from './constants';
import { AIChat } from './components/AIChat';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const SOCIAL_LINKS = {
    github: "https://github.com/dhawdenilesh30-ux",
    linkedin: "https://www.linkedin.com/in/nayan-dhawde-712a143aa?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    facebook: "https://www.facebook.com/share/18FfiUEW7a/"
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate API call for transmission
    setTimeout(() => {
      setFormStatus('success');
      // Reset after 5 seconds
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-900/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-900/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#about" className="flex items-center space-x-2 group cursor-pointer">
            <div className="w-8 h-8 bg-sky-500 flex items-center justify-center rounded-lg neon-glow transition-transform group-hover:scale-105">
              <Code className="w-5 h-5 text-slate-900" />
            </div>
            <span className="text-xl font-extrabold tracking-tighter text-sky-400 group-hover:text-sky-300 transition-colors uppercase">N. DHAVDE</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {['About', 'Skills'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-slate-400 hover:text-sky-400 text-sm font-medium transition-colors tracking-wide"
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact" 
              className="px-5 py-2 rounded-full border border-sky-500/30 text-sky-400 text-sm font-medium hover:bg-sky-500/10 hover:border-sky-500 transition-all neon-glow"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center md:text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-900/20 border border-sky-500/20 text-sky-400 text-xs font-mono mb-6 animate-subtle-pulse">
            <Sparkles className="w-3 h-3" />
            <span>AVAILABLE FOR INNOVATION</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-slate-100 tracking-tight leading-[0.9] mb-8">
            NILESH <span className="text-sky-400 neon-text">DHAVDE</span><br />
            ENGINEERING.
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed mb-10">
            A software specialist focused on robust systems and efficient code. 
            Proficient in low-level programming and modern web technologies.
          </p>
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            <a href="#skills" className="w-full md:w-auto px-8 py-4 bg-sky-500 text-slate-950 text-center font-bold rounded-xl hover:bg-sky-400 transition-all neon-glow transform hover:-translate-y-1">
              View Skills
            </a>
            <div className="flex items-center space-x-4">
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-400/30 transition-all" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-400/30 transition-all" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-400/30 transition-all" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-950/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-mono text-sky-500 uppercase tracking-widest mb-4 flex items-center">
              <div className="w-8 h-[1px] bg-sky-500 mr-3"></div>
              Technology stack
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-100 mb-8 uppercase">CORE PROFICIENCIES</h3>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              I specialize in high-performance programming and structured data management. 
              My technical foundation is built on a deep understanding of system architecture and efficient algorithmic logic.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <Cpu className="w-8 h-8 text-sky-400 mb-4" />
                <h4 className="font-bold text-slate-100 mb-2">Systems Logic</h4>
                <p className="text-sm text-slate-500 italic leading-snug">Deep expertise in C/C++ and Object-Oriented paradigms.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <Layers className="w-8 h-8 text-sky-400 mb-4" />
                <h4 className="font-bold text-slate-100 mb-2">Data & Web</h4>
                <p className="text-sm text-slate-500 italic leading-snug">Structured database management and responsive interfaces.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {TECH_STACK.map((group) => (
              <div key={group.category} className="p-8 rounded-3xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm">
                <h4 className="text-sky-400 font-mono text-xs uppercase tracking-widest mb-6">{group.category}</h4>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span key={skill} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium border border-slate-700/50 hover:border-sky-500/50 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="pt-20 pb-10 px-6 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            <div>
              <h3 className="text-5xl font-black text-slate-100 mb-8 leading-tight">LET'S BUILD THE <br /><span className="text-sky-400 uppercase">NEXT GENERATION.</span></h3>
              <p className="text-slate-400 text-lg mb-8 max-w-md">
                Always open for new opportunities, collaborations, and architectural challenges.
              </p>
              <div className="flex space-x-6">
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-400 transition-colors font-medium">Github</a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-400 transition-colors font-medium">LinkedIn</a>
                <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-400 transition-colors font-medium">Facebook</a>
              </div>
            </div>
            
            <div className="glass-panel p-8 rounded-3xl">
              <form className="space-y-6" onSubmit={handleFormSubmit}>
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Your Identity</label>
                  <input required type="text" placeholder="Full Name" className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Comms Address</label>
                  <input required type="email" placeholder="email@example.com" className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Transmission Data</label>
                  <textarea required placeholder="Tell me about your project or vision..." rows={4} className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-sky-500 transition-colors resize-none"></textarea>
                </div>
                <button 
                  type="submit"
                  disabled={formStatus !== 'idle'}
                  className={`w-full py-4 font-bold rounded-xl transition-all flex items-center justify-center space-x-2 neon-glow ${
                    formStatus === 'success' ? 'bg-emerald-500 text-slate-950' : 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                  }`}
                >
                  {formStatus === 'idle' && (
                    <>
                      <span>SEND TRANSMISSION</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                  {formStatus === 'sending' && (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>INITIALIZING UPLINK...</span>
                    </>
                  )}
                  {formStatus === 'success' && (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>TRANSMISSION COMPLETE</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-slate-900 text-slate-500 text-sm">
            <p>© 2024 Nilesh Dhavde. All Rights Reserved.</p>
            <p className="mt-4 md:mt-0 font-mono tracking-tighter uppercase">N.DHAVDE // SYSTEMS</p>
          </div>
        </div>
      </footer>

      {/* AI Assistant Chat Component */}
      <AIChat />

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-300">
           <button className="absolute top-8 right-8 text-slate-400" onClick={() => setIsMenuOpen(false)}>
             <X className="w-8 h-8" />
           </button>
           {['About', 'Skills'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-4xl font-black text-slate-100 hover:text-sky-400 transition-colors uppercase"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact" 
              className="text-2xl text-sky-400 font-bold px-8 py-3 rounded-full border border-sky-500/30 neon-glow uppercase"
              onClick={() => setIsMenuOpen(false)}
            >
              Get in Touch
            </a>
        </div>
      )}
    </div>
  );
};

export default App;
