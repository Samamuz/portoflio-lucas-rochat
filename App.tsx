import React, { useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import { 
  Menu, X, ChevronDown, ChevronLeft, ChevronRight, ArrowUpRight, Instagram, Linkedin, Dribbble 
} from 'lucide-react';

// --- Types ---

type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
  width: number;
  height: number;
  size: 'large' | 'medium' | 'small';
};

type Service = {
  id: string;
  title: string;
  description: string;
};

// --- Data ---

const PROJECTS: Project[] = [
  { 
    id: 1, 
    title: "Horlogerie — Temps Suspendu", 
    category: "Photographie produit", 
    image: "https://picsum.photos/seed/watch1/800/1000",
    width: 800, height: 1000,
    size: 'large' // 2x2
  },
  { 
    id: 2, 
    title: "Montreux Jazz", 
    category: "Identité visuelle", 
    image: "https://picsum.photos/seed/jazz1/800/600",
    width: 800, height: 600,
    size: 'medium' // 2x1
  },
  { 
    id: 3, 
    title: "Alpes Silencieuses", 
    category: "Photographie paysage", 
    image: "https://picsum.photos/seed/alps1/600/600",
    width: 600, height: 600,
    size: 'small' // 1x1
  },
  { 
    id: 4, 
    title: "Vaudoise Assurances", 
    category: "Direction artistique", 
    image: "https://picsum.photos/seed/brand1/600/600",
    width: 600, height: 600,
    size: 'small' // 1x1
  },
  { 
    id: 5, 
    title: "Noir sur Blanc", 
    category: "Édition & Print", 
    image: "https://picsum.photos/seed/print1/800/1000",
    width: 800, height: 1000,
    size: 'medium' // 2x1
  },
  { 
    id: 6, 
    title: "Lausanne by Night", 
    category: "Série photographique", 
    image: "https://picsum.photos/seed/night1/800/600",
    width: 800, height: 600,
    size: 'large' // 2x2
  },
  { 
    id: 7, 
    title: "Maison Lavaux", 
    category: "Branding luxe", 
    image: "https://picsum.photos/seed/wine1/600/600",
    width: 600, height: 600,
    size: 'small' // 1x1
  },
  { 
    id: 8, 
    title: "Béton & Lumière", 
    category: "Architecture", 
    image: "https://picsum.photos/seed/archi1/600/600",
    width: 600, height: 600,
    size: 'small' // 1x1
  },
];

const SERVICES: Service[] = [
  { id: "01", title: "Direction Artistique", description: "Conception et pilotage de l'univers visuel de votre marque, de la stratégie créative à l'exécution finale." },
  { id: "02", title: "Photographie", description: "Reportages, portraits corporate, photographie produit et éditoriale. Approche naturelle, lumière maîtrisée." },
  { id: "03", title: "Identité Visuelle", description: "Création de logos, systèmes typographiques, palettes chromatiques et guidelines de marque complètes." },
  { id: "04", title: "Print & Édition", description: "Mise en page de magazines, catalogues, livres et supports imprimés haut de gamme." },
];

// --- Components ---

/**
 * Reveal Component
 * Handles the "fade-in on scroll" animation using IntersectionObserver.
 */
interface RevealProps {
  children?: ReactNode;
  delay?: number;
  className?: string;
}

const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] ease-smooth transform ${className} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

/**
 * Navigation Component
 */
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    { label: 'Work', id: 'work' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
      scrolled ? 'bg-black/85 backdrop-blur-[20px] border-border py-4' : 'bg-transparent border-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-[13px] font-bold tracking-[0.15em] uppercase text-white hover:text-accent transition-colors">
          Lucas Rochat
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10">
          {links.map((link) => (
            <button key={link.id} onClick={() => scrollToSection(link.id)} className="text-[13px] font-medium tracking-[0.15em] uppercase text-white/80 hover:text-accent transition-colors">
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden z-50 relative w-8 h-8 flex flex-col justify-center items-end gap-1.5"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`h-[1.5px] bg-white transition-all duration-300 w-full ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`h-[1.5px] bg-white transition-all duration-300 w-full ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`h-[1.5px] bg-white transition-all duration-300 w-full ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center transition-transform duration-[500ms] ease-spring ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {links.map((link, i) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-3xl font-extralight tracking-[0.1em] text-white hover:text-accent transition-all duration-500 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${i * 80 + 200}ms` }}
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className={`absolute bottom-12 text-white/30 text-sm tracking-widest transition-opacity duration-700 delay-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
          Based in Switzerland 🇨🇭
        </div>
      </div>
    </nav>
  );
};

/**
 * Hero Section
 */
const Hero = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <div className={`transition-all duration-700 delay-200 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <p className="text-[13px] tracking-[0.2em] uppercase text-accent mb-6 font-semibold">
          Graphiste & Photographe — Suisse
        </p>
      </div>
      
      <div className={`transition-all duration-700 delay-300 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <h1 className="text-[clamp(48px,8vw,120px)] font-[200] leading-none tracking-tight text-white mb-6">
          Lucas Rochat
        </h1>
      </div>

      <div className={`transition-all duration-700 delay-400 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <p className="text-[18px] font-light text-white/50 tracking-wide">
          Capturing light. Crafting vision.
        </p>
      </div>

      {/* Animated Line */}
      <div 
        className={`h-[1px] bg-accent mt-12 transition-all duration-[1000ms] delay-700 ease-out`}
        style={{ width: loaded ? '60px' : '0px' }}
      />

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 animate-float opacity-50">
        <ChevronDown className="w-6 h-6 text-white" />
      </div>
    </section>
  );
};

/**
 * Work Section (Bento Grid + Lightbox)
 */
const Work = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Determine grid classes based on size and specific responsive layout from prompt
  const getGridClasses = (project: Project, index: number) => {
    // Desktop Layout Map (Indices based on prompt)
    // 0: Large (2x2), 1: Med (2x1) -> Row 1
    // 2: Small (1x1), 3: Small (1x1) -> Row 2 (next to Large)
    // 4: Med (2x1), 5: Large (2x2) -> Row 3/4
    // 6: Small (1x1), 7: Small (1x1) -> Row 4 (next to Large)
    
    // Default mobile: col-span-1 (full width)
    // Default md: 
    
    // Implementing explicit classes for lg (4 columns) to match the bento layout exactly
    let lgClasses = "";
    
    switch(index) {
      case 0: lgClasses = "lg:col-span-2 lg:row-span-2"; break;
      case 1: lgClasses = "lg:col-span-2 lg:row-span-1"; break;
      case 2: lgClasses = "lg:col-span-1 lg:row-span-1"; break;
      case 3: lgClasses = "lg:col-span-1 lg:row-span-1"; break;
      case 4: lgClasses = "lg:col-span-2 lg:row-span-1"; break;
      case 5: lgClasses = "lg:col-span-2 lg:row-span-2 lg:col-start-3 lg:row-start-3"; break; // Explicit placement might be safer, but flow dense works if ordered correctly
      case 6: lgClasses = "lg:col-span-1 lg:row-span-1"; break;
      case 7: lgClasses = "lg:col-span-1 lg:row-span-1"; break;
      default: lgClasses = "lg:col-span-1";
    }

    // Tablet (md): 2 columns. Alternating logic or simple flow.
    // "Layout Tablette : 2 colonnes, alternance grande/petite"
    // To keep it simple and effective:
    const mdClasses = project.size === 'large' ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1";

    return `${lgClasses} ${mdClasses} col-span-1 row-span-1 h-[250px] md:h-[350px] lg:h-auto min-h-[250px]`;
  };

  return (
    <section id="work" className="py-20 lg:py-32 px-4 md:px-12 bg-black relative z-10">
      <div className="container mx-auto">
        <Reveal className="mb-16 md:mb-24">
          <h2 className="text-[42px] font-[200] text-white leading-tight">Selected Work</h2>
          <div className="w-10 h-[2px] bg-accent mt-6"></div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 auto-rows-[250px] md:auto-rows-[300px]">
          {PROJECTS.map((project, index) => (
            <div 
              key={project.id} 
              className={`group relative overflow-hidden rounded-md border border-border hover:border-border-hover cursor-pointer transition-all duration-500 hover:z-10 ${getGridClasses(project, index)}`}
              onClick={() => setSelectedProject(project)}
            >
              <Reveal delay={index * 100} className="w-full h-full">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-smooth group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white text-xl font-[300]">{project.title}</h3>
                    <p className="text-accent text-sm mt-1">{project.category}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <Lightbox 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
          onNext={() => {
            const idx = PROJECTS.findIndex(p => p.id === selectedProject.id);
            setSelectedProject(PROJECTS[(idx + 1) % PROJECTS.length]);
          }}
          onPrev={() => {
            const idx = PROJECTS.findIndex(p => p.id === selectedProject.id);
            setSelectedProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
          }}
        />
      )}
    </section>
  );
};

/**
 * Lightbox Component
 * Handles fullscreen display, zoom, pan, and navigation.
 */
const Lightbox = ({ 
  project, onClose, onNext, onPrev 
}: { 
  project: Project, onClose: () => void, onNext: () => void, onPrev: () => void 
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  
  // Touch gestures state
  const touchStartRef = useRef<{ dist: number, x: number, y: number } | null>(null);
  const startPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNext, onPrev]);

  // Reset zoom on project change
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [project]);

  // Touch Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      // Pinch
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchStartRef.current = { dist, x: 0, y: 0 };
    } else if (e.touches.length === 1 && scale > 1) {
      // Pan
      setIsDragging(true);
      startPosRef.current = { x: e.touches[0].clientX - position.x, y: e.touches[0].clientY - position.y };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStartRef.current) {
      // Pinch Zoom
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const newScale = Math.min(Math.max(1, scale * (dist / touchStartRef.current.dist)), 3);
      setScale(newScale);
    } else if (e.touches.length === 1 && isDragging) {
      // Pan
      e.preventDefault();
      setPosition({
        x: e.touches[0].clientX - startPosRef.current.x,
        y: e.touches[0].clientY - startPosRef.current.y
      });
    }
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
    setIsDragging(false);
    if (scale < 1.1) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center animate-[fadeIn_0.4s_ease-out]">
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />
      
      {/* Controls */}
      <button onClick={onClose} className="absolute top-6 right-6 text-white hover:text-accent hover:rotate-90 transition-all duration-300 z-50 p-2">
        <X size={32} strokeWidth={1} />
      </button>

      <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-4 z-50 hidden md:block">
        <ChevronLeft size={40} strokeWidth={1} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-4 z-50 hidden md:block">
        <ChevronRight size={40} strokeWidth={1} />
      </button>

      {/* Image Container */}
      <div 
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <img
          ref={imgRef}
          src={project.image}
          alt={project.title}
          className="max-w-[90vw] max-h-[85vh] object-contain transition-transform duration-100 ease-linear origin-center"
          style={{ 
            transform: `scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)`,
            cursor: scale > 1 ? 'grab' : 'default'
          }}
          onDoubleClick={() => {
            setScale(scale > 1 ? 1 : 2);
            setPosition({ x: 0, y: 0 });
          }}
        />
      </div>

      {/* Footer Info */}
      <div className="absolute bottom-8 left-8 z-50 pointer-events-none">
        <h2 className="text-2xl md:text-3xl font-[200] text-white">{project.title}</h2>
        <p className="text-white/50 text-sm mt-1">{project.category}</p>
      </div>
    </div>
  );
};

/**
 * About Section
 */
const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 px-4 md:px-12 bg-black border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <Reveal className="w-full lg:w-5/12">
            <div className="relative group overflow-hidden rounded-md">
              <img 
                src="https://picsum.photos/seed/portrait1/600/800" 
                alt="Lucas Rochat" 
                className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-[800ms] object-cover"
              />
              <div className="absolute inset-0 border border-border rounded-md pointer-events-none"></div>
            </div>
          </Reveal>

          <Reveal delay={200} className="w-full lg:w-7/12">
            <span className="text-[13px] tracking-[0.15em] uppercase text-accent font-semibold mb-6 block">
              À Propos
            </span>
            <h2 className="text-3xl md:text-5xl font-[200] text-white leading-[1.2] mb-8">
              Design avec intention,<br />photographie avec émotion.
            </h2>
            <p className="text-lg font-[300] text-white/70 leading-[1.8] mb-8 max-w-2xl">
              Lucas Rochat est un directeur artistique, graphiste et photographe basé en Suisse romande. Son travail explore la tension entre minimalisme et émotion brute, à travers des compositions épurées qui laissent respirer le sujet. Formé à l'ECAL et forgé par 8 ans d'expérience entre studios de design zurichois et shootings éditoriaux pour des marques internationales, il apporte une sensibilité européenne distinctive à chaque projet.
            </p>
            <div className="text-sm text-white/40 font-light flex flex-wrap gap-x-3 gap-y-2">
              <span>8+ ans d'expérience</span>
              <span>·</span>
              <span>Formation ECAL</span>
              <span>·</span>
              <span>Basé à Lausanne</span>
              <span>·</span>
              <span>Disponible worldwide</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/**
 * Services Section
 */
const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32 px-4 md:px-12 bg-black border-t border-border">
      <div className="container mx-auto">
        <Reveal className="mb-20">
          <h2 className="text-[42px] font-[200] text-white">Services</h2>
          <div className="w-10 h-[2px] bg-accent mt-6"></div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 100}>
              <div className="group p-10 bg-surface border border-border rounded-lg hover:border-accent-soft hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-start">
                <span className="text-accent text-[13px] font-semibold mb-4 block">{service.id}</span>
                <h3 className="text-xl text-white font-[400] mb-4">{service.title}</h3>
                <p className="text-white/50 text-sm leading-[1.7]">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Contact Section
 */
const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-40 px-4 md:px-12 bg-black border-t border-border text-center">
      <div className="container mx-auto max-w-3xl">
        <Reveal>
          <span className="text-[13px] tracking-[0.15em] uppercase text-accent font-semibold mb-6 block">
            Contact
          </span>
          <h2 className="text-4xl md:text-[56px] font-[200] text-white mb-8">
            Travaillons ensemble.
          </h2>
          <p className="text-lg text-white/50 mb-12 font-[300]">
            Disponible pour des projets freelance, des collaborations et des missions de direction artistique. N'hésitez pas à me contacter.
          </p>
          
          <a 
            href="mailto:hello@lucasrochat.ch" 
            className="relative inline-block text-2xl md:text-3xl text-accent font-[300] group mb-16"
          >
            hello@lucasrochat.ch
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full"></span>
          </a>

          <div className="flex justify-center gap-8 md:gap-12">
            {[
              { name: 'Instagram', icon: <Instagram size={20} /> },
              { name: 'Behance', icon: <Dribbble size={20} /> },
              { name: 'LinkedIn', icon: <Linkedin size={20} /> }
            ].map((social) => (
              <a 
                key={social.name} 
                href="#" 
                className="flex items-center gap-2 text-[13px] uppercase tracking-[0.1em] text-white/40 hover:text-white transition-colors"
              >
                {social.icon} {social.name}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/**
 * Footer Component
 */
const Footer = () => (
  <footer className="py-8 border-t border-border bg-black text-center">
    <p className="text-[12px] text-white/25 font-[300]">
      © 2025 Lucas Rochat — Lausanne, Suisse
    </p>
  </footer>
);

/**
 * Main App Component
 */
const App = () => {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-accent selection:text-black">
      <Navigation />
      <Hero />
      <Work />
      <About />
      <Services />
      <Contact />
      <Footer />
      
      {/* Global styles for animation keyframes that Tailwind doesn't support by default utility */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default App;