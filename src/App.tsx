import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { 
  Briefcase, Code2, Globe, Sparkles, TrendingUp, Search, 
  MapPin, CheckCircle2, FileText, ChevronRight, Download,
  Terminal, MonitorSmartphone, Database, Layout, Languages,
  MessageSquare, X
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Content Data & Translations ---
const translations = {
  EN: {
    identity: {
      role: "Software Engineer",
      specialty: "specialized in iOS & Full-Stack",
      status: "Actively seeking opportunities",
      connect: "Connect",
      hire: "Hire Me"
    },
    jobs: {
      title: "AI Job Intelligence",
      match: "AI Match",
      apply: "Easy Apply"
    },
    projects: {
      title: "Project Showcase",
      muras: "Muras: Cultural Heritage Digitization",
      murasDesc: "Spearheading digital transformation of ancient manuscripts with AI-driven OCR.",
      travel: "Tourism AI Travel Agent",
      travelDesc: "Architecting a scalable multi-agent system for personalized travel itineraries.",
      payment: "Offline Payment Systems",
      paymentDesc: "Engineering robust offline-first synchronization protocols for remote areas."
    },
    analytics: {
      title: "Analytics & Impact",
      views: "Profile Views",
      search: "Search Appearances",
      growth: "Skill Growth"
    },
    tech: {
      title: "Tech Stack Radar",
      experience: "Years Exp."
    },
    testimonials: {
      title: "Endorsements",
      t1: "Exceptional ability to architect scalable solutions under tight deadlines.",
      t2: "A true visionary in UI/UX and solid backend implementation.",
      t3: "Consistently delivers high-quality, maintainable code."
    }
  },
  DE: {
    identity: {
      role: "Softwareentwickler",
      specialty: "spezialisiert auf iOS & Full-Stack",
      status: "Aktiv auf der Suche nach Möglichkeiten",
      connect: "Vernetzen",
      hire: "Mich einstellen"
    },
    jobs: {
      title: "KI-Job-Intelligenz",
      match: "KI-Übereinstimmung",
      apply: "Einfach bewerben"
    },
    projects: {
      title: "Projekt-Showcase",
      muras: "Muras: Digitalisierung des Kulturerbes",
      murasDesc: "Leitung der digitalen Transformation antiker Manuskripte mit KI-gestützter OCR.",
      travel: "KI-Reisebüro",
      travelDesc: "Entwicklung eines skalierbaren Multi-Agenten-Systems für personalisierte Reiserouten.",
      payment: "Offline-Zahlungssysteme",
      paymentDesc: "Entwicklung robuster Offline-First-Synchronisationsprotokolle für abgelegene Gebiete."
    },
    analytics: {
      title: "Analysen & Wirkung",
      views: "Profilaufrufe",
      search: "Sucherscheinungen",
      growth: "Fähigkeitswachstum"
    },
    tech: {
      title: "Technologie-Radar",
      experience: "Jahre Erf."
    },
    testimonials: {
      title: "Empfehlungen",
      t1: "Außergewöhnliche Fähigkeit, skalierbare Lösungen unter engen Fristen zu entwerfen.",
      t2: "Ein wahrer Visionär in UI/UX und solider Backend-Implementierung.",
      t3: "Liefert konstant qualitativ hochwertigen, wartbaren Code."
    }
  },
  ZH: {
    identity: {
      role: "软件工程师",
      specialty: "专注于 iOS 和全栈开发",
      status: "正在积极寻找机会",
      connect: "建立联系",
      hire: "雇佣我"
    },
    jobs: {
      title: "AI 职位智能匹配",
      match: "AI 匹配",
      apply: "一键申请"
    },
    projects: {
      title: "项目展示",
      muras: "Muras: 文化遗产数字化",
      murasDesc: "利用 AI 驱动的 OCR 引领古代手稿的数字化转型。",
      travel: "旅游 AI 旅行社",
      travelDesc: "构建用于个性化旅行路线的可扩展多代理系统。",
      payment: "离线支付系统",
      paymentDesc: "为偏远地区开发强大的离线优先同步协议。"
    },
    analytics: {
      title: "分析与影响",
      views: "主页浏览量",
      search: "搜索展现",
      growth: "技能成长"
    },
    tech: {
      title: "技术栈雷达",
      experience: "年经验"
    },
    testimonials: {
      title: "推荐",
      t1: "在紧迫期限内构建可扩展解决方案的卓越能力。",
      t2: "UI/UX 设计和可靠后端实现方面的真正远见者。",
      t3: "持续交付高质量、可维护的代码。"
    }
  }
};

type Language = 'EN' | 'DE' | 'ZH';

// --- Toast Context ---
interface Toast {
  id: number;
  message: string;
  icon?: React.ReactNode;
}
let toastIdCount = 0;

// --- Sub-components ---

// 1. Toast Container
const ToastContainer = ({ toasts, removeToast }: { toasts: Toast[], removeToast: (id: number) => void }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="bg-slate-800/90 backdrop-blur-md border border-white/10 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 min-w-[280px]"
          >
            {toast.icon && <div className="text-blue-400">{toast.icon}</div>}
            <span className="text-sm font-medium flex-1">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="text-slate-400 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// 2. Command Palette
const CommandPalette = ({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (v: boolean) => void }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-50 glass-panel border border-white/20 p-2"
          >
            <div className="flex items-center gap-3 px-3 py-2 border-b border-white/10">
              <Search className="w-5 h-5 text-slate-400" />
              <input 
                autoFocus
                placeholder="Search projects, jobs, skills..." 
                className="bg-transparent border-none outline-none text-white w-full placeholder:text-slate-500"
              />
              <div className="text-xs text-slate-500 flex gap-1 items-center">
                <kbd className="bg-slate-800 px-1.5 py-0.5 rounded border border-white/10">ESC</kbd> to close
              </div>
            </div>
            <div className="p-2">
              <div className="text-xs font-semibold text-slate-500 mb-2 px-2">Suggestions</div>
              <div className="flex flex-col gap-1">
                {['Go to Projects', 'View Resume', 'Contact Me'].map((item, i) => (
                  <button key={i} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 text-left text-sm text-slate-300 transition-colors w-full">
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// 3. Resume Builder Preview Modal
const ResumeModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 lg:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="glass-panel w-full max-w-4xl max-h-[90vh] flex flex-col"
            >
              <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-900/50">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span className="font-semibold">Interactive Resume Preview</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 transition-colors text-sm font-medium">
                    <Download className="w-4 h-4" /> Export PDF
                  </button>
                  <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-8 bg-slate-200 text-slate-900">
                 {/* Fake PDF Resume Document */}
                 <div className="max-w-2xl mx-auto bg-white min-h-full shadow-lg p-8 rounded-sm">
                    <h1 className="text-3xl font-bold border-b-2 border-slate-900 pb-2 mb-4">Ayaz</h1>
                    <p className="text-sm text-slate-600 mb-6">Software Engineer specialized in iOS/Full-stack • ayaz@example.com</p>
                    
                    <h2 className="text-xl font-bold mt-6 mb-2">Experience</h2>
                    <div className="mb-4">
                      <div className="flex justify-between font-semibold">
                        <span>Senior Full-Stack Engineer</span>
                        <span>2023 - Present</span>
                      </div>
                      <ul className="list-disc pl-5 mt-2 text-sm space-y-1 text-slate-700">
                        <li>Spearheading digital transformation initiatives leveraging React and FastAPI.</li>
                        <li>Architecting scalable patterns for cross-functional enterprise applications.</li>
                      </ul>
                    </div>

                    <h2 className="text-xl font-bold mt-6 mb-2">Projects</h2>
                    <div className="space-y-3">
                      <div>
                        <div className="font-semibold">Muras: Cultural Heritage Digitization</div>
                        <p className="text-sm text-slate-700">Developed an AI-driven OCR platform to digitize ancient manuscripts.</p>
                      </div>
                      <div>
                        <div className="font-semibold">Tourism AI Travel Agent</div>
                        <p className="text-sm text-slate-700">Built a multi-agent system utilizing LLMs for tailored travel itineraries.</p>
                      </div>
                    </div>

                    <h2 className="text-xl font-bold mt-6 mb-2">Skills & Languages</h2>
                    <p className="text-sm text-slate-700">SwiftUI, React, Node.js, Python • English (C1), German (A2), Chinese (HSK 2)</p>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Main Application ---
function App() {
  const [lang, setLang] = useState<Language>('EN');
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const t = translations[lang];

  // Simulated live events
  useEffect(() => {
    const timer1 = setTimeout(() => {
      addToast('Apple recruiter viewed your profile', <Briefcase className="w-5 h-5" />);
    }, 5000);
    
    const timer2 = setTimeout(() => {
      addToast('New job match: Senior iOS Engineer (98%)', <Sparkles className="w-5 h-5 text-yellow-400" />);
    }, 15000);

    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, []);

  const addToast = (message: string, icon?: React.ReactNode) => {
    const id = toastIdCount++;
    setToasts(prev => [...prev, { id, message, icon }]);
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const bentoVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 font-sans selection:bg-blue-500/30">
      
      {/* Top Nav / Command Hint */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="flex justify-between items-center mb-8 max-w-7xl mx-auto"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
            A
          </div>
          <span className="text-xl font-bold tracking-tight text-white/90">Pro-OS</span>
        </div>
        <button 
          onClick={() => setIsCommandOpen(true)}
          className="glass-panel px-4 py-2 flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Search...</span>
          <kbd className="bg-white/10 px-2 py-0.5 rounded text-xs ml-2 font-mono">⌘K</kbd>
        </button>
      </motion.div>

      {/* Main Bento Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6 max-w-7xl mx-auto auto-rows-[minmax(180px,auto)]"
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        initial="hidden"
        animate="visible"
      >
        
        {/* 1. Identity Hub (2x2) */}
        <motion.div variants={bentoVariants} className="glass-panel col-span-1 md:col-span-2 lg:col-span-2 row-span-2 p-8 flex flex-col justify-between group">
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center p-1 shadow-2xl">
                  {/* Placeholder for Profile Image */}
                  <div className="w-full h-full rounded-[1.3rem] bg-gradient-to-tr from-blue-500/20 to-purple-500/20 flex items-center justify-center overflow-hidden">
                    <Code2 className="w-10 h-10 text-blue-400/50" />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 flex items-center gap-1.5 bg-slate-900 border border-white/10 rounded-full px-3 py-1 shadow-lg">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-medium text-slate-300">Live</span>
                </div>
              </div>
              <button 
                onClick={() => setIsResumeOpen(true)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                title="View Resume"
              >
                <FileText className="w-5 h-5 text-slate-300" />
              </button>
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-bold mb-2 tracking-tight">Ayaz</h1>
            <h2 className="text-xl text-slate-300 mb-1">{t.identity.role}</h2>
            <p className="text-slate-400 text-sm">{t.identity.specialty}</p>
            
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="w-4 h-4" /> Global / Remote
            </div>
          </div>
          
          <div className="flex gap-3 mt-8">
            <button className="flex-1 bg-white text-slate-950 font-semibold py-3 rounded-xl hover:bg-slate-200 transition-colors shadow-lg shadow-white/10 flex items-center justify-center gap-2">
              <MessageSquare className="w-4 h-4" /> {t.identity.connect}
            </button>
            <button className="flex-1 bg-blue-600/20 text-blue-400 border border-blue-500/30 font-semibold py-3 rounded-xl hover:bg-blue-600/30 transition-colors flex items-center justify-center gap-2">
              <Briefcase className="w-4 h-4" /> {t.identity.hire}
            </button>
          </div>
        </motion.div>

        {/* 2. Project Showcase (3x2) */}
        <motion.div variants={bentoVariants} className="glass-panel col-span-1 md:col-span-2 lg:col-span-3 row-span-2 p-6 lg:p-8 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold">{t.projects.title}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            
            {/* Project Card 1 */}
            <div className="group relative bg-white/5 rounded-2xl p-5 border border-white/5 hover:bg-white/10 transition-all duration-300 overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
                <ChevronRight className="w-5 h-5 text-white/50" />
              </div>
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 border border-blue-500/30">
                  <Database className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="font-semibold text-white/90 mb-2 leading-tight">{t.projects.muras}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{t.projects.murasDesc}</p>
              </div>
              <div className="flex gap-2 mt-4">
                <span className="text-[10px] px-2 py-1 rounded bg-white/10 text-slate-300">React</span>
                <span className="text-[10px] px-2 py-1 rounded bg-white/10 text-slate-300">Python AI</span>
              </div>
            </div>

            {/* Project Card 2 & 3 Container */}
            <div className="flex flex-col gap-4">
              <div className="group relative bg-white/5 rounded-2xl p-4 border border-white/5 hover:bg-white/10 transition-all flex items-start gap-4 flex-1">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 shrink-0 flex items-center justify-center border border-emerald-500/30">
                  <Globe className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white/90 mb-1">{t.projects.travel}</h4>
                  <p className="text-xs text-slate-400">{t.projects.travelDesc}</p>
                </div>
              </div>
              <div className="group relative bg-white/5 rounded-2xl p-4 border border-white/5 hover:bg-white/10 transition-all flex items-start gap-4 flex-1">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 shrink-0 flex items-center justify-center border border-purple-500/30">
                  <MonitorSmartphone className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white/90 mb-1">{t.projects.payment}</h4>
                  <p className="text-xs text-slate-400">{t.projects.paymentDesc}</p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* 3. AI Job Intelligence Dashboard (2x2) */}
        <motion.div variants={bentoVariants} className="glass-panel col-span-1 md:col-span-2 lg:col-span-2 row-span-2 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <h3 className="text-lg font-semibold">{t.jobs.title}</h3>
            </div>
            <span className="text-xs font-mono bg-green-500/20 text-green-400 px-2 py-1 rounded border border-green-500/30">Live Feed</span>
          </div>
          
          <div className="flex-1 overflow-hidden relative">
            {/* Gradient masks for scroll effect */}
            <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-slate-900/40 z-10 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-slate-900/40 z-10 pointer-events-none" />
            
            <div className="space-y-3 h-full overflow-y-auto pr-2 pb-4 pt-2">
              {[
                { role: "Senior iOS Engineer", comp: "TechCorp Global", match: 98, badge: "Remote" },
                { role: "Full-Stack Developer", comp: "Fintech Startup", match: 92, badge: "Hybrid" },
                { role: "AI Solutions Architect", comp: "Enterprise Inc", match: 85, badge: "On-site" },
              ].map((job, i) => (
                <div key={i} className="group p-4 rounded-xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all cursor-pointer relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-sm">{job.role}</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 border border-white/10 text-slate-300">{job.badge}</span>
                  </div>
                  <div className="text-xs text-slate-400 mb-3">{job.comp}</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-green-400">
                      <Sparkles className="w-3 h-3" /> {job.match}% {t.jobs.match}
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-white text-black px-3 py-1 rounded-md font-semibold">
                      {t.jobs.apply}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 4. Analytics & Impact (2x1) */}
        <motion.div variants={bentoVariants} className="glass-panel col-span-1 md:col-span-2 lg:col-span-2 row-span-1 p-6 flex flex-col justify-between">
          <h3 className="text-sm font-semibold text-slate-400 mb-4">{t.analytics.title}</h3>
          <div className="flex justify-between items-end">
            <div>
              <div className="text-3xl font-bold text-white mb-1">12.4k</div>
              <div className="text-xs text-slate-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-green-400" /> +14% {t.analytics.views}
              </div>
            </div>
            {/* Simple CSS Chart */}
            <div className="flex items-end gap-1.5 h-12">
              {[40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="w-2 rounded-t-sm bg-blue-500/50 hover:bg-blue-400 transition-colors"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* 5. Global Translator (1x1) */}
        <motion.div variants={bentoVariants} className="glass-panel col-span-1 row-span-1 p-6 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
          <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
            <Languages className="w-4 h-4" /> Localization
          </h3>
          <div className="flex flex-col gap-2 relative z-10">
            {(['EN', 'DE', 'ZH'] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-all text-left flex justify-between items-center",
                  lang === l 
                    ? "bg-white/10 text-white border border-white/20 shadow-inner" 
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent"
                )}
              >
                {l === 'EN' && 'English (C1)'}
                {l === 'DE' && 'Deutsch (A2)'}
                {l === 'ZH' && '中文 (HSK 2)'}
                {lang === l && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 6. Tech Stack Radar (1x1) */}
        <motion.div variants={bentoVariants} className="glass-panel col-span-1 md:col-span-2 lg:col-span-1 row-span-1 p-6 flex flex-col items-center justify-center relative">
          <h3 className="absolute top-4 left-4 text-xs font-semibold text-slate-400">{t.tech.title}</h3>
          
          <div className="grid grid-cols-2 gap-3 w-full mt-6">
             {[
               { icon: <MonitorSmartphone className="w-4 h-4 text-blue-400"/>, name: 'iOS/Swift' },
               { icon: <Layout className="w-4 h-4 text-cyan-400"/>, name: 'React' },
               { icon: <Terminal className="w-4 h-4 text-yellow-400"/>, name: 'Python' },
               { icon: <Database className="w-4 h-4 text-emerald-400"/>, name: 'Node.js' }
             ].map((tech, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 hover:scale-105 transition-transform group cursor-default">
                  <div className="mb-2 group-hover:animate-bounce">{tech.icon}</div>
                  <span className="text-[10px] font-medium text-slate-300 text-center">{tech.name}</span>
                </div>
             ))}
          </div>
        </motion.div>

        {/* 7. Testimonial Auto-Slider (2x1) */}
        <motion.div variants={bentoVariants} className="glass-panel col-span-1 md:col-span-2 lg:col-span-3 row-span-1 p-6 flex flex-col justify-center overflow-hidden relative">
          <h3 className="absolute top-4 left-6 text-xs font-semibold text-slate-400">{t.testimonials.title}</h3>
          <div className="mt-4 relative h-20 w-full flex items-center">
            {/* Auto-scrolling testimonials trick using framer-motion could go here. We'll simulate with a simple absolute cross-fade or list. */}
            <div className="absolute inset-0 flex items-center px-4">
               <motion.div 
                 animate={{ x: [0, -500] }} 
                 transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                 className="flex gap-8 whitespace-nowrap items-center"
               >
                 {[t.testimonials.t1, t.testimonials.t2, t.testimonials.t3, t.testimonials.t1].map((text, i) => (
                    <div key={i} className="flex items-center gap-4 bg-slate-900/50 px-6 py-3 rounded-full border border-white/5">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500" />
                      <p className="text-sm text-slate-300 italic">"{text}"</p>
                    </div>
                 ))}
               </motion.div>
            </div>
            {/* Gradient masks for slider */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[rgba(15,23,42,0.8)] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[rgba(15,23,42,0.8)] to-transparent z-10" />
          </div>
        </motion.div>

      </motion.div>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <CommandPalette isOpen={isCommandOpen} setIsOpen={setIsCommandOpen} />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

    </div>
  );
}

export default App;
