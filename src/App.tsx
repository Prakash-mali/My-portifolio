import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ChevronDown, 
  Terminal, 
  Database, 
  BrainCircuit, 
  BarChart, 
  Lightbulb,
  Search,
  Code2,
  GraduationCap,
  Briefcase,
  MapPin,
  ExternalLink,
  ChevronRight,
  Activity
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // Smooth scroll handler
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
      let current = '';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3) {
            current = section;
          }
        }
      }
      
      if (current && current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Edu/Exp' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(147,51,234,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm">
              PM
            </div>
            <span>Prakash<span className="text-indigo-400">Mali</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeSection === link.id 
                    ? 'bg-white/10 text-white' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <button className="md:hidden p-2 text-slate-400 hover:text-white">
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </motion.nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pb-24 space-y-32">
        
        {/* HERO SECTION */}
        <section id="home" className="min-h-screen flex items-center pt-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-6">
                <BrainCircuit className="w-4 h-4" />
                <span>Tech Enthusiast</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white tracking-tight mb-4 leading-tight">
                Building the future with <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
                  Data & AI.
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 font-light mb-2">
                I'm <strong className="text-slate-200 font-medium">Prakash Mali</strong>
              </p>
              <p className="text-lg text-slate-400 max-w-lg mb-8 leading-relaxed">
                An IT undergraduate and aspiring AI & Data Science enthusiast. Passionate about using technology, meaningful data, and intelligent algorithms to solve real-world problems.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <button onClick={() => scrollTo('projects')} className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                  View Projects <ChevronRight className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-3 ml-2">
                  <a href="https://github.com/Prakash-mali" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors border border-white/5">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="https://www.linkedin.com/in/prakash-mali-394268300/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors border border-white/5">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="mailto:maliprakash554444@gmail.com" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors border border-white/5">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative hidden md:block"
            >
              <div className="aspect-square max-w-md mx-auto relative">
                {/* Abstract shape backdrop */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 blur-3xl animate-pulse" />
                
                {/* Simulated Avatar / Code Window */}
                <div className="relative h-full w-full rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm overflow-hidden flex flex-col shadow-2xl">
                  <div className="h-10 border-b border-white/10 flex items-center px-4 gap-2 bg-slate-950/50">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-xs font-mono text-slate-500">~/prakash/profile.py</span>
                  </div>
                  <div className="p-6 font-mono text-sm leading-relaxed overflow-hidden text-slate-400">
                    <p><span className="text-pink-500">class</span> <span className="text-amber-300">Developer</span>:</p>
                    <p className="ml-4"><span className="text-pink-500">def</span> <span className="text-blue-400">__init__</span>(<span className="text-orange-400">self</span>):</p>
                    <p className="ml-8"><span className="text-orange-400">self</span>.name <span className="text-pink-500">=</span> <span className="text-emerald-400">"Prakash Mali"</span></p>
                    <p className="ml-8"><span className="text-orange-400">self</span>.role <span className="text-pink-500">=</span> <span className="text-emerald-400">"IT Undergraduate"</span></p>
                    <p className="ml-8"><span className="text-orange-400">self</span>.interests <span className="text-pink-500">=</span> [<span className="text-emerald-400">"AI"</span>, <span className="text-emerald-400">"Data Science"</span>]</p>
                    <br/>
                    <p className="ml-4"><span className="text-pink-500">def</span> <span className="text-blue-400">get_status</span>(<span className="text-orange-400">self</span>):</p>
                    <p className="ml-8"><span className="text-pink-500">return</span> <span className="text-emerald-400">"Building innovative solutions & learning new tech!"</span></p>
                    <br/>
                    <p><span className="text-slate-500"># Compiling future...</span></p>
                    <p className="mt-2 text-indigo-400 animate-pulse">{">>> Ready."}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div style={{ opacity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-500">
            <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </motion.div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="scroll-mt-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col md:flex-row gap-12 items-center bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
            
            <div className="md:w-1/3 flex justify-center">
              <div className="relative">
                <div className="w-48 h-48 rounded-2xl overflow-hidden transition-all duration-500 bg-slate-800 border-2 border-white/10">
                  <img src="/profile.png" alt="Prakash Mali" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = 'https://github.com/Prakash-mali.png'; e.currentTarget.onerror = null; }} />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-slate-900 border border-white/10 px-4 py-2 rounded-xl shadow-xl flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span className="text-sm font-medium">India</span>
                </div>
              </div>
            </div>
            
            <div className="md:w-2/3 space-y-6">
              <div>
                <h2 className="font-display text-3xl font-bold text-white mb-2">About Me</h2>
                <div className="w-12 h-1 bg-indigo-500 rounded-full"></div>
              </div>
              
              <div className="space-y-4 text-slate-300 text-lg leading-relaxed font-light">
                <p>
                  Hello! I'm an IT undergraduate with a deep-rooted interest in Artificial Intelligence and Data Science. I believe that data has the power to tell stories, and AI provides the tools to understand those stories and build predictive solutions.
                </p>
                <p>
                  As a curious learner, I constantly push myself to bridge the gap between theoretical concepts and practical execution. I enjoy turning complex data structures into actionable insights and developing intelligent models that mimic cognitive processes.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mt-8 pt-4 border-t border-white/5">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 mt-1">
                      <Search className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-200">Problem Solver</h4>
                      <p className="text-sm text-slate-400 mt-1">Approaching challenges with logical and analytical thinking.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 mt-1">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-200">Curious Learner</h4>
                      <p className="text-sm text-slate-400 mt-1">Continuously expanding my knowledge in the fast-paced tech world.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="scroll-mt-24 space-y-12">
          <div className="flex flex-col items-center text-center">
             <h2 className="font-display text-3xl font-bold text-white mb-2">Technical Arsenal</h2>
             <div className="w-12 h-1 bg-indigo-500 rounded-full mb-6"></div>
             <p className="text-slate-400 max-w-2xl">A snapshot of the languages, tools, and concepts I use to bring ideas to life.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard 
              icon={<Terminal className="w-6 h-6" />}
              title="Programming"
              skills={['Python', 'C/C++', 'Java', 'Basic DSA']}
              color="text-emerald-400"
              bg="bg-emerald-400/10"
            />
            <SkillCard 
              icon={<Database className="w-6 h-6" />}
              title="Data Tools"
              skills={['Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Excel']}
              color="text-blue-400"
              bg="bg-blue-400/10"
            />
            <SkillCard 
              icon={<BrainCircuit className="w-6 h-6" />}
              title="Concepts"
              skills={['Data Analysis', 'Machine Learning basics', 'NLP basics', 'Data Visualization']}
              color="text-purple-400"
              bg="bg-purple-400/10"
            />
            <SkillCard 
              icon={<Activity className="w-6 h-6" />}
              title="Soft Skills"
              skills={['Logical Thinking', 'Problem Solving', 'Adaptability', 'Team Collaboration']}
              color="text-orange-400"
              bg="bg-orange-400/10"
            />
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24 space-y-12">
          <div className="flex flex-col items-center text-center">
             <h2 className="font-display text-3xl font-bold text-white mb-2">Selected Projects</h2>
             <div className="w-12 h-1 bg-indigo-500 rounded-full mb-6"></div>
             <p className="text-slate-400 max-w-2xl">A showcase of systems and analyses I've built to apply my learnings.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <ProjectCard 
              title="Back2u (Lost and Found Portal)"
              description="A web-based platform designed for college campuses to help users report and easily locate lost items using structured databases and a clean UI."
              tags={['Python', 'Web Framework', 'Database', 'UI']}
              icon={<Search className="w-8 h-8 text-indigo-300" />}
              repoUrl="https://github.com/Prakash-mali/Back2u"
              demoUrl="https://github.com/Prakash-mali/Back2u"
            />
            <ProjectCard 
              title="Visualizing Complex Datasets"
              description="An analytical notebook showcasing advanced data visualization techniques, transforming raw CSV data into meaningful, styled plots for exploratory analysis."
              tags={['Pandas', 'Matplotlib', 'Seaborn', 'Jupyter']}
              icon={<BarChart className="w-8 h-8 text-emerald-300" />}
            />
          </div>
        </section>

        {/* EDUCATION & EXPERIENCE */}
        <section id="education" className="scroll-mt-24">
           <div className="grid md:grid-cols-2 gap-12">
              
              {/* Education */}
              <div className="space-y-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">Education</h3>
                </div>

                <div className="relative pl-8 border-l border-white/10 space-y-8">
                  <div className="relative">
                    <div className="absolute -left-[41px] w-5 h-5 rounded-full border-4 border-slate-950 bg-indigo-500" />
                    <span className="text-sm font-medium text-indigo-400 mb-1 block">Current</span>
                    <h4 className="text-xl font-medium text-slate-200">Bachelor's in Information Technology</h4>
                    <p className="text-slate-400 mt-2">3rd Year Undergraduate Student. Focusing on core computing concepts, algorithms, and exploring specialized tracks in AI and Data Science.</p>
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">Experience & Goals</h3>
                </div>

                <div className="relative pl-8 border-l border-white/10 space-y-8">
                  <div className="relative">
                    <div className="absolute -left-[41px] w-5 h-5 rounded-full border-4 border-slate-950 bg-purple-500" />
                    <span className="text-sm font-medium text-purple-400 mb-1 block">Present</span>
                    <h4 className="text-xl font-medium text-slate-200">Academic Projects & Research</h4>
                    <p className="text-slate-400 mt-2">Actively building side projects and analyzing datasets to strengthen practical knowledge. Currently participating in tech communities and workshops.</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[41px] w-5 h-5 rounded-full border-4 border-slate-950 bg-slate-700" />
                    <span className="text-sm font-medium text-slate-500 mb-1 block">Past Experience</span>
                    <h4 className="text-xl font-medium text-slate-200">Virtual Web Development Internship</h4>
                    <p className="text-slate-400 mt-2">Completed a 2-month virtual internship with Ediglobe. Built dynamic web applications and functional projects like a student management system.</p>
                  </div>
                </div>
              </div>

           </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24">
           <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-indigo-900/40 to-purple-900/20 border border-indigo-500/20 rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-2xl bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.1),transparent_70%)] pointer-events-none" />
            
            <h2 className="font-display text-4xl font-bold text-white mb-6 relative z-10">Let's Connect</h2>
            <p className="text-lg text-indigo-200/70 max-w-2xl mx-auto mb-10 relative z-10 font-light">
              I'm always open to discussing tech, internship opportunities, or collaborating on data-driven projects. Feel free to reach out!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <a href="mailto:maliprakash554444@gmail.com" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all shadow-xl shadow-indigo-900/50 flex items-center justify-center gap-3">
                <Mail className="w-5 h-5" />
                Say Hello
              </a>
              <div className="flex gap-4 w-full sm:w-auto justify-center">
                <a href="https://www.linkedin.com/in/prakash-mali-394268300/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-slate-900/50 hover:bg-slate-800 text-slate-300 transition-colors border border-white/10 flex items-center justify-center gap-3 group">
                  <Linkedin className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
                </a>
                <a href="https://github.com/Prakash-mali" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-slate-900/50 hover:bg-slate-800 text-slate-300 transition-colors border border-white/10 flex items-center justify-center gap-3 group">
                  <Github className="w-5 h-5 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-slate-950 px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 rounded bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white">
               PM
             </div>
             <span className="text-sm font-medium text-slate-300">Prakash Mali</span>
          </div>
          <p className="text-sm text-slate-500 font-light text-center md:text-left">
            &copy; {new Date().getFullYear()} Designed & Built. All rights reserved.
          </p>
          <div className="text-sm text-slate-500 flex items-center gap-1">
            Built with <span className="text-indigo-400">React</span> & <span className="text-cyan-400">Tailwind</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function SkillCard({ title, skills, icon, color, bg }: { title: string, skills: string[], icon: React.ReactNode, color: string, bg: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.04] transition-colors"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${bg} ${color}`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <ul className="space-y-2">
        {skills.map((skill, idx) => (
          <li key={idx} className="text-sm text-slate-400 flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full bg-current ${color}`} />
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ProjectCard({ title, description, tags, icon, repoUrl, demoUrl }: { title: string, description: string, tags: string[], icon: React.ReactNode, repoUrl?: string, demoUrl?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group flex flex-col bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all duration-300"
    >
      <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 border-b border-white/5 relative p-6 flex flex-col items-center justify-center overflow-hidden">
        {/* Abstract bg element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full blur-2xl transition-transform group-hover:scale-150 duration-500" />
        
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] shadow-2xl relative z-10 group-hover:-translate-y-2 transition-transform duration-300">
           {icon}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-indigo-300 transition-colors">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-1">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto mb-6">
          {tags.map((tag, idx) => (
            <span key={idx} className="text-[10px] uppercase tracking-wider font-medium px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/5">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-3 pt-4 border-t border-white/5">
           <a href={demoUrl || "#"} target={demoUrl ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
             <ExternalLink className="w-4 h-4" /> View Details
           </a>
           <a href={repoUrl || "#"} target={repoUrl ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors ml-auto">
             <Github className="w-4 h-4" /> Code
           </a>
        </div>
      </div>
    </motion.div>
  );
}
