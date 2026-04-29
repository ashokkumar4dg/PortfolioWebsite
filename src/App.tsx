import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Instagram, 
  Linkedin, 
  Twitter, 
  Mail, 
  Globe, 
  MessageCircle,
  ExternalLink,
  MapPin,
  GraduationCap,
  Heart,
  Plus,
  Box,
  Code,
  LogOut,
  LogIn,
  Save,
  Loader2,
  Star
} from 'lucide-react';
import { PERSONAL_INFO, SKILLS, PROJECTS, REVIEWS, SOCIAL_POSTS, CATEGORIES } from './data';
import { cn } from './lib/utils';
import { auth, signIn, signOut } from './firebase';
import { portfolioService, PersonalInfo, Project } from './services/portfolioService';
import { onAuthStateChanged, User } from 'firebase/auth';

// --- Components ---

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/95 backdrop-blur-md rounded-xl px-4 md:px-8 py-3 md:py-4 border border-border-subtle shadow-lg">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center font-black text-white text-xl shadow-lg shadow-brand-orange/20">
            A
          </div>
        </div>
        <div className="flex items-center gap-4 md:gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal">
          <a href="#about" className="hover:text-brand-orange transition-colors hidden sm:block">About</a>
          <a href="#projects" className="hover:text-brand-orange transition-colors">Projects</a>
          <a href="#contact" className="px-4 py-2 bg-charcoal text-white rounded-md hover:bg-brand-orange transition-colors whitespace-nowrap">Message</a>
        </div>
      </div>
    </nav>
  );
};

const SectionHeader = ({ title, subtitle, label }: { title: string; subtitle?: string; label?: string }) => (
  <div className="mb-12">
    {label && <span className="section-label">{label}</span>}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="header-bold mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-text-secondary max-w-2xl text-sm leading-relaxed"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const ReviewsSection = () => (
  <section className="py-24 md:py-32 px-6 bg-slate-gray/20 overflow-hidden">
    <div className="max-w-7xl mx-auto mb-16 px-4 md:px-0">
      <SectionHeader title="Testimonials" label="CLIENT FEEDBACK" subtitle="Verified reviews from satisfied clients." />
    </div>
    
    <div className="relative group cursor-grab active:cursor-grabbing">
      <motion.div 
        animate={{ x: [0, -2000] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex gap-6 md:gap-8 whitespace-nowrap"
      >
        {[...REVIEWS, ...REVIEWS, ...REVIEWS].map((review, idx) => (
          <div 
            key={idx}
            className="w-[280px] sm:w-[320px] md:w-[400px] bg-white p-6 sm:p-8 md:p-10 rounded-2xl border border-border-subtle shadow-sm flex-shrink-0"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="font-black text-sm md:text-lg text-charcoal uppercase tracking-tight">{review.name}</h4>
                <p className="text-brand-orange text-[9px] uppercase font-black tracking-widest mt-1">{review.role}</p>
              </div>
              <div className="flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={12} className="fill-brand-orange text-brand-orange" />
                ))}
              </div>
            </div>
            <p className="text-text-secondary italic text-xs md:text-sm whitespace-normal leading-relaxed">"{review.text}"</p>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

const HeroSection = ({ info }: { info: PersonalInfo }) => (
  <section className="relative pt-32 md:pt-48 pb-20 px-6 min-h-screen flex flex-col justify-center overflow-hidden bg-white">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-gray/30 -z-10 hidden lg:block" />
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="lg:col-span-7 z-10">
        <div className="inline-flex items-center gap-3 mb-8">
           <div className="px-4 py-2 bg-charcoal text-white rounded-md text-[10px] font-black uppercase tracking-widest shadow-lg">Portfolio</div>
           <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-100 rounded-md">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-green-600 font-bold text-[10px] uppercase tracking-widest">Available</span>
           </div>
        </div>
        <div className="mb-10">
          <h1 className="text-5xl sm:text-7xl md:text-[120px] font-black text-charcoal leading-[0.85] tracking-[-0.08em] uppercase relative">
            {info.name.split(' ')[0]} <br />
            <span className="text-slate-gray outline-text block mt-2">{info.name.split(' ')[1]}</span>
          </h1>
        </div>
        <p className="text-lg md:text-2xl text-text-secondary font-black mb-12 max-w-lg leading-relaxed uppercase tracking-tighter">Graphic Designer</p>
        <div className="flex flex-wrap gap-4 md:gap-6 items-center">
          <a href="#projects" className="px-8 md:px-10 py-5 bg-charcoal text-white rounded-md font-black uppercase text-[10px] tracking-widest hover:bg-brand-orange transition-all shadow-xl shadow-charcoal/10 hover:scale-105">Recent Work</a>
          <a href={info.behance} target="_blank" className="flex items-center gap-3 px-8 md:px-10 py-5 border-2 border-charcoal/10 rounded-md font-black uppercase text-[10px] tracking-widest hover:border-brand-orange hover:bg-brand-orange/5 transition-all text-charcoal">Behance <Globe size={14} /></a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="lg:col-span-5 relative">
        <div className="relative w-full aspect-square max-w-lg mx-auto bg-slate-gray p-4 md:p-6 rounded-2xl shadow-2xl">
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-brand-orange/20 overflow-hidden rounded-full">
            <div className="w-full h-24 bg-brand-orange animate-shuttle" />
          </div>
          <div className="w-full h-full bg-white rounded-xl overflow-hidden relative border border-border-subtle group">
             <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" alt="Ashok" className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
             <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-charcoal/80 to-transparent">
                <div className="flex items-end justify-between">
                   <div>
                     <p className="text-white font-black text-3xl leading-none">08</p>
                     <p className="text-white/60 text-[9px] font-black uppercase tracking-widest mt-1">Months Exp.</p>
                   </div>
                   <div className="w-12 h-12 bg-brand-orange rounded-md flex items-center justify-center text-white">
                      <Code size={20} />
                   </div>
                </div>
             </div>
          </div>
          <div className="absolute -top-4 -left-4 w-20 h-20 border border-charcoal/5 rounded-xl -z-10 transform -rotate-12" />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-orange/5 rounded-xl -z-10 transform rotate-12" />
        </div>
      </motion.div>
    </div>
  </section>
);

const SocialActivitySection = () => (
  <section className="py-32 px-6 border-b border-border-subtle overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <SectionHeader title="Recent Activity" label="SOCIAL FEED" subtitle="Stay updated with my latest thoughts and design explorations." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SOCIAL_POSTS.map((post, idx) => (
          <motion.div key={post.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-white p-8 rounded-xl border border-border-subtle shadow-sm hover:border-brand-orange transition-colors">
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-orange">{post.platform}</span>
              <span className="text-[10px] font-mono text-text-secondary">{post.date}</span>
            </div>
            <p className="text-sm font-medium mb-6 leading-relaxed">"{post.content}"</p>
            <div className="flex items-center gap-2 text-text-secondary">
              <Heart size={14} className="text-pink-500" />
              <span className="text-xs">{post.likes} likes</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const AdminPanel = ({ isOpen, onClose, user }: { isOpen: boolean; onClose: () => void; user: User | null }) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'reviews'>('profile');
  const [formData, setFormData] = useState({
    name: PERSONAL_INFO.name,
    role: PERSONAL_INFO.role,
    bio: PERSONAL_INFO.bio
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      await portfolioService.updatePersonalInfo(formData);
      alert("Changes saved to Firestore!");
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} className="fixed inset-y-0 right-0 w-full max-w-lg bg-charcoal border-l border-white/10 z-[60] shadow-2xl p-8 overflow-y-auto text-white">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black uppercase tracking-tighter">Admin Panel</h2>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-white"><Plus className="rotate-45" size={24} /></button>
          </div>
          {!user ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <LogIn size={48} className="text-brand-orange mb-6" />
              <h3 className="text-xl font-bold mb-4">Auth Required</h3>
              <button onClick={signIn} className="px-8 py-3 bg-white text-charcoal font-black uppercase tracking-widest text-xs rounded-full hover:bg-brand-orange transition-colors">Sign In</button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center font-bold text-white">{user.email?.[0].toUpperCase()}</div>
                  <p className="text-xs font-bold truncate max-w-[150px]">{user.email}</p>
                </div>
                <button onClick={signOut} className="p-2 text-gray-500 hover:text-white transition-colors"><LogOut size={18} /></button>
              </div>
              <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
                {(['profile', 'projects', 'reviews'] as const).map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={cn("flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all", activeTab === tab ? "bg-brand-orange text-charcoal" : "text-gray-400 hover:text-white")}>{tab}</button>
                ))}
              </div>
              {activeTab === 'profile' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Full Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Role</label>
                    <input type="text" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Bio</label>
                    <textarea value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm h-32 outline-none resize-none" />
                  </div>
                  <button onClick={handleSave} disabled={loading} className="w-full py-4 bg-brand-orange text-charcoal font-black uppercase text-xs rounded-xl flex items-center justify-center gap-2">
                    {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} Save Changes
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const SkillIcon = ({ name }: { name: string }) => {
  const icons: Record<string, React.ReactNode> = {
    "Adobe Photoshop": <div className="text-blue-400 font-bold">Ps</div>,
    "Adobe Illustrator": <div className="text-orange-400 font-bold">Ai</div>,
    "Adobe InDesign": <div className="text-pink-400 font-bold">Id</div>,
    "Figma": <div className="text-purple-400 font-bold">Fg</div>,
    "Affinity by Canva": <div className="text-cyan-400 font-bold">Af</div>,
    "AI Automation": <div className="text-emerald-400 font-bold">AI</div>,
  };
  return icons[name] || <Box size={20} />;
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [dynamicInfo, setDynamicInfo] = useState<PersonalInfo | null>(null);
  const [dynamicProjects, setDynamicProjects] = useState<Project[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    const fetchData = async () => {
      const [info, projs] = await Promise.all([
        portfolioService.getPersonalInfo(),
        portfolioService.getProjects()
      ]);
      if (info) setDynamicInfo(info);
      if (projs.length > 0) setDynamicProjects(projs);
    };
    fetchData();
    return () => unsub();
  }, []);

  const info = dynamicInfo || PERSONAL_INFO;
  const projects = dynamicProjects.length > 0 ? dynamicProjects : PROJECTS;
  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.type === activeCategory);

  return (
    <div className="bg-white text-charcoal selection:bg-brand-orange selection:text-white max-w-full overflow-x-hidden">
      <Navbar />
      <HeroSection info={info} />

      <section id="about" className="py-24 md:py-32 px-6 flex flex-col items-center bg-white">
        <div className="max-w-4xl w-full">
          <SectionHeader title="Progression" label="JOURNEY" subtitle="A professional growth journey from foundation to expertise." />
          <div className="space-y-16 relative">
             <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-border-subtle md:-translate-x-1/2" />
             {[...info.experience].reverse().map((exp, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={cn("relative flex flex-col md:flex-row items-center gap-8 w-full", idx % 2 === 0 ? "md:flex-row-reverse" : "")}>
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand-orange border-4 border-white z-10" />
                  <div className={cn("w-full md:w-1/2 pl-12 md:pl-0", idx % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12")}>
                     <span className="text-[10px] font-black text-brand-orange uppercase tracking-widest">{exp.period}</span>
                     <h3 className="text-xl font-black uppercase text-charcoal tracking-tighter mt-1">{exp.role}</h3>
                     <p className="text-text-secondary text-xs uppercase font-black mb-3">{exp.company}</p>
                     <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-sm md:ml-auto md:mr-0">{exp.description}</p>
                  </div>
                </motion.div>
             ))}
             {[...info.education].reverse().map((edu, idx) => (
                <motion.div key={`edu-${idx}`} initial={{ opacity: 0, x: (info.experience.length + idx) % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={cn("relative flex flex-col md:flex-row items-center gap-8 w-full", (info.experience.length + idx) % 2 === 0 ? "md:flex-row-reverse" : "")}>
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-gray border-4 border-white z-10" />
                  <div className={cn("w-full md:w-1/2 pl-12 md:pl-0", (info.experience.length + idx) % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12")}>
                     <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest">{edu.period}</span>
                     <h3 className="text-lg font-black uppercase text-charcoal tracking-tighter mt-1">{edu.degree}</h3>
                     <p className="text-text-secondary text-[10px] uppercase font-black mb-3">{edu.institution}</p>
                  </div>
                </motion.div>
             ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 md:py-32 px-6 bg-slate-gray/10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Toolbox" label="SKILLS" subtitle="Proficiency across visual design and AI automation tools." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-8">
              {SKILLS.map((skill, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }} className="p-6 md:p-8 bg-white border border-border-subtle rounded-xl flex flex-col items-center justify-center text-center group hover:border-brand-orange transition-all">
                  <div className="w-10 h-10 mb-4 flex items-center justify-center transition-transform group-hover:scale-110 text-charcoal">
                    <SkillIcon name={skill.name} />
                  </div>
                  <h4 className="text-[9px] font-black uppercase tracking-widest text-charcoal">{skill.name}</h4>
                </motion.div>
              ))}
            </div>
            <div className="space-y-12">
               {[
                 { label: "Visual Identity", desc: "Crafting unique brand stories through typography and color." },
                 { label: "AI Integration", desc: "Automating design workflows for 10x faster delivery." },
                 { label: "Modern Graphics", desc: "Creating high-impact social and marketing assets." },
               ].map((item, i) => (
                 <div key={i} className="group">
                    <h4 className="text-lg font-black uppercase tracking-tight text-charcoal group-hover:text-brand-orange transition-colors">{item.label}</h4>
                    <p className="text-text-secondary text-[10px] uppercase font-black mt-2 leading-relaxed">{item.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
            <SectionHeader title="Recent Work" label="PORTFOLIO" subtitle="Curated selection of my latest design projects." />
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={cn("px-4 py-2 text-[9px] font-black uppercase tracking-widest rounded-md border border-border-subtle transition-all", activeCategory === cat ? "bg-brand-orange text-white border-brand-orange" : "text-text-secondary hover:border-charcoal hover:text-charcoal")}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
            <AnimatePresence mode='popLayout'>
              {filteredProjects.map((project) => (
                <motion.div layout key={project.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="group relative aspect-square overflow-hidden rounded-xl bg-slate-gray border border-border-subtle">
                  <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent p-4 md:p-8 flex flex-col justify-end">
                    <div className="flex gap-2 transform translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300">
                      {project.tags.map(tag => <span key={tag} className="text-[7px] md:text-[8px] uppercase font-black tracking-widest px-2 py-1 bg-white/10 rounded-sm border border-white/20 text-white">{tag}</span>)}
                    </div>
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-tight mt-2 text-white">{project.title}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <ReviewsSection />
      <SocialActivitySection />

      <footer id="contact" className="py-24 md:py-32 px-6 bg-white overflow-x-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-7xl font-black mb-12 uppercase tracking-tighter max-w-full">LET'S WORK <span className="text-slate-gray outline-text">TOGETHER</span></h2>
          <div className="grid grid-cols-5 gap-4 md:gap-8 w-full max-w-xl mx-auto py-16 border-y border-border-subtle mb-16">
            <a href={info.linkedin} target="_blank" className="flex flex-col items-center gap-3 group transition-transform hover:scale-110">
              <Linkedin size={28} className="text-text-secondary group-hover:text-brand-orange transition-colors" />
              <span className="text-[9px] font-black uppercase tracking-widest hidden sm:block">LinkedIn</span>
            </a>
            <a href={info.instagram} target="_blank" className="flex flex-col items-center gap-3 group transition-transform hover:scale-110">
              <Instagram size={28} className="text-text-secondary group-hover:text-brand-orange transition-colors" />
              <span className="text-[9px] font-black uppercase tracking-widest hidden sm:block">Insta</span>
            </a>
            <a href={info.behance} target="_blank" className="flex flex-col items-center gap-3 group transition-transform hover:scale-110">
              <Globe size={28} className="text-text-secondary group-hover:text-brand-orange transition-colors" />
              <span className="text-[9px] font-black uppercase tracking-widest hidden sm:block">Behance</span>
            </a>
            <a href={`https://wa.me/${info.whatsapp.replace('+', '')}`} target="_blank" className="flex flex-col items-center gap-3 group transition-transform hover:scale-110">
              <MessageCircle size={28} className="text-text-secondary group-hover:text-brand-orange transition-colors" />
              <span className="text-[9px] font-black uppercase tracking-widest hidden sm:block">WhatsApp</span>
            </a>
            <a href={`mailto:${info.email}`} className="flex flex-col items-center gap-3 group transition-transform hover:scale-110">
              <Mail size={28} className="text-text-secondary group-hover:text-brand-orange transition-colors" />
              <span className="text-[9px] font-black uppercase tracking-widest hidden sm:block">Email</span>
            </a>
          </div>
          <p className="text-gray-400 text-[10px] font-mono uppercase tracking-[0.5em] mt-12">Designed by ASHO Andrew 2020-2026</p>
        </div>
      </footer>

      <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} user={user} />
      <button onClick={() => setIsAdminOpen(!isAdminOpen)} className="fixed bottom-6 right-6 w-12 h-12 bg-charcoal/10 hover:bg-brand-orange text-charcoal border border-charcoal/10 rounded-full flex items-center justify-center transition-all z-50 group shadow-lg backdrop-blur-sm">
        <Plus className={cn("transition-transform", isAdminOpen && "rotate-45")} size={20} />
      </button>
    </div>
  );
}
