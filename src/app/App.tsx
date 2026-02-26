import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Loader2, Github, Linkedin } from 'lucide-react';
import profileImage from 'figma:asset/62b169333bf14ac2cfab300d519acf4ef025ebc4.png';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [navDark, setNavDark] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Transform values for parallax and fade effects
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 1.1]);
  const editorialY = useTransform(scrollYProgress, [0.1, 0.3], [100, 0]);
  const editorialOpacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);

  useEffect(() => {
    // Simulate loading experience
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Handle navigation color based on scroll position
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Switch to light nav after first section (hero video)
      if (scrollPosition > windowHeight * 0.5) {
        setNavDark(true);
      } else {
        setNavDark(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#F9F8F6] text-[#1A1A1A]">
      {/* Navigation Bar */}
      <Navigation isDark={navDark} />
      
      {/* Scene 1: The Cinematic Opening */}
      <motion.section 
        className="relative h-screen w-full overflow-hidden"
        style={{ opacity: heroOpacity }}
      >
        {/* Video Placeholder */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-[#2A2A2A] via-[#1A1A1A] to-[#0A0A0A]"
          style={{ scale: heroScale }}
        >
          {/* Subtle texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#fff_10px,#fff_11px)]" />
        </motion.div>

        {/* Centered Title Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.h1 
            className="text-[#F9F8F6] tracking-wide"
            style={{ fontFamily: "'Playfair Display', serif" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isLoaded ? 1 : 0.3, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block text-[10vw] sm:text-[8vw] md:text-[6vw] leading-[0.9] mb-2">
              NAITEEK
            </span>
            <span className="block text-[10vw] sm:text-[8vw] md:text-[6vw] leading-[0.9]">
              PAPRIWAL
            </span>
          </motion.h1>

          {/* Loading Indicator */}
          <motion.div 
            className="mt-12 flex items-center gap-3"
            initial={{ opacity: 1 }}
            animate={{ opacity: isLoaded ? 0 : 1 }}
            transition={{ duration: 0.6 }}
          >
            <Loader2 className="w-4 h-4 text-[#F9F8F6] animate-spin" />
            <span className="text-[#F9F8F6] text-xs tracking-[0.3em] uppercase font-light">
              Loading Experience...
            </span>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <motion.div
            className="w-[1px] h-16 bg-[#F9F8F6]/40"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.section>

      {/* Scene 2: The Editorial Reveal */}
      <motion.section 
        className="min-h-screen bg-[#F9F8F6] relative flex items-center"
        style={{ y: editorialY, opacity: editorialOpacity }}
      >
        <div className="container mx-auto px-8 md:px-16 lg:px-24 py-32">
          {/* Vertical Line Accent */}
          <div className="absolute left-12 top-32 bottom-32 w-[0.5px] bg-[#1A1A1A]/20" />
          
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            {/* Left Side - Text Content */}
            <div className="flex-1">
              {/* About Me Label */}
              <motion.h2 
                className="text-4xl tracking-wide text-[#1A1A1A] mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                About Me
              </motion.h2>

              <motion.div 
                className="text-[4.5vw] sm:text-[3.5vw] md:text-[2.5vw] lg:text-[2vw] leading-[1.1]"
                style={{ fontFamily: "'Playfair Display', serif" }}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-0">Crafting digital</p>
                <p className="mb-0">architecture with</p>
                <p className="mb-0 italic">Engineering systems with an artisan's eye</p>
              </motion.div>

              <motion.div 
                className="mt-16 space-y-6 max-w-md"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 1 }}
              >
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/60 mb-2">
                    Background
                  </p>
                  <p className="text-sm leading-relaxed">
                    Computer Science Engineer with a passion for creating elegant, scalable solutions that merge technical excellence with refined design principles.
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/60 mb-2">
                    Curated Pursuits
                  </p>
                  <p className="text-sm leading-relaxed">
                    Pianist, Photographer
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Side - Profile Image */}
            <motion.div 
              className="flex-shrink-0"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <img 
                src={profileImage} 
                alt="Naiteek Papriwal" 
                className="w-[450px] h-[600px] object-cover rounded-[2rem]"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Scene 3: The Immersive Project Gallery */}
      <section className="bg-[#F9F8F6] py-32 px-8 md:px-16">
        <div className="max-w-[1800px] mx-auto">
          {/* Section Label */}
          <motion.div 
            className="mb-32"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#1A1A1A]/60">
              Selected Works
            </p>
          </motion.div>

          {/* Project Cards - Horizontal Layout */}
          <div className="flex gap-8 overflow-x-auto pb-8 pt-16 scrollbar-hide">
            {/* Project 1 */}
            <ProjectCard
              number="01"
              title="Neural Architecture"
              description="Advanced machine learning frameworks"
              delay={0}
            />

            {/* Project 2 */}
            <ProjectCard
              number="02"
              title="Distributed Systems"
              description="Scalable cloud infrastructure"
              delay={0.1}
            />

            {/* Project 3 */}
            <ProjectCard
              number="03"
              title="Quantum Computing"
              description="Next-generation algorithms"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Scene 4: Contact Section */}
      <section className="min-h-screen bg-[#F9F8F6] flex items-center justify-center px-8">
        <div className="text-center">
          {/* Massive Heading */}
          <motion.h2
            className="text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw] tracking-wide text-[#1A1A1A] mb-12"
            style={{ fontFamily: "'Playfair Display', serif" }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            LET'S CONNECT
          </motion.h2>

          {/* Email */}
          <motion.a
            href="mailto:naiteekpapriwal9361@gmail.com"
            className="block text-sm mb-12 text-[#1A1A1A] hover:opacity-60 transition-opacity duration-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            naiteekpapriwal9361@gmail.com
          </motion.a>

          {/* Social Icons */}
          <motion.div
            className="flex items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <motion.a
              href="https://github.com/naiteekpapriwal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1A1A1A] hover:opacity-60 transition-opacity duration-300"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <Github className="w-6 h-6" strokeWidth={1.5} />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/naiteek-papriwal-2b2972374/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1A1A1A] hover:opacity-60 transition-opacity duration-300"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <Linkedin className="w-6 h-6" strokeWidth={1.5} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <div className="bg-[#F9F8F6] pb-12 text-center">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#1A1A1A]/40">
          © 2026 Naiteek Papriwal
        </p>
      </div>
    </div>
  );
}

interface ProjectCardProps {
  number: string;
  title: string;
  description: string;
  delay: number;
}

function ProjectCard({ number, title, description, delay }: ProjectCardProps) {
  return (
    <motion.div
      className="relative h-[75vh] w-full max-w-6xl"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-150px" }}
      transition={{ 
        duration: 1.4, 
        delay,
        ease: [0.22, 1, 0.36, 1] 
      }}
    >
      {/* Project Number */}
      <motion.div 
        className="absolute -top-12 left-0"
        style={{ fontFamily: "'Playfair Display', serif" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2 }}
      >
        <span className="text-6xl text-[#1A1A1A]/20">
          {number}
        </span>
      </motion.div>

      {/* Main Card */}
      <motion.div
        className="group relative h-full w-full border-[0.5px] border-[#1A1A1A]/20 bg-gradient-to-br from-[#E8E7E5] to-[#F9F8F6] overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Placeholder for project image/content */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2A2A2A]/5 to-transparent" />
        
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/5 transition-colors duration-700" />

        {/* Project Info */}
        <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-[#F9F8F6] via-[#F9F8F6]/98 to-transparent">
          <motion.h3 
            className="text-4xl mb-3 text-[#1A1A1A]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {title}
          </motion.h3>
          <p className="text-xs tracking-[0.2em] uppercase text-[#1A1A1A]/70">
            {description}
          </p>
        </div>

        {/* Decorative corner accent */}
        <div className="absolute top-8 right-8 w-16 h-16 border-t-[0.5px] border-r-[0.5px] border-[#1A1A1A]/20" />
      </motion.div>
    </motion.div>
  );
}

interface NavigationProps {
  isDark: boolean;
}

function Navigation({ isDark }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navLinks = ['Home', 'Projects', 'Certificates', 'Photography', 'Contact'];

  return (
    <>
      {/* Desktop & Mobile Navigation */}
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <div className="px-8 md:px-16 lg:px-24 py-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
            >
              <span 
                className={`text-2xl tracking-wide transition-colors duration-500 ${
                  isDark ? 'text-[#1A1A1A]' : 'text-[#F9F8F6]'
                }`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                N.P.
              </span>
            </motion.div>

            {/* Desktop Navigation Links */}
            <motion.ul 
              className="hidden md:flex items-center gap-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 1 }}
            >
              {navLinks.map((link, index) => (
                <li key={link}>
                  <NavLink 
                    text={link} 
                    isDark={isDark}
                    delay={0.9 + index * 0.1}
                  />
                </li>
              ))}
            </motion.ul>

            {/* Mobile Menu Button */}
            <motion.button
              className={`md:hidden flex flex-col gap-1.5 transition-colors duration-500 ${
                isDark ? 'text-[#1A1A1A]' : 'text-[#F9F8F6]'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 1 }}
            >
              <span className={`w-7 h-[0.5px] transition-colors duration-500 ${
                isDark ? 'bg-[#1A1A1A]' : 'bg-[#F9F8F6]'
              }`} />
              <span className={`w-7 h-[0.5px] transition-colors duration-500 ${
                isDark ? 'bg-[#1A1A1A]' : 'bg-[#F9F8F6]'
              }`} />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        className="fixed inset-0 bg-[#F9F8F6] z-[60] flex items-center justify-center"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ 
          opacity: isMobileMenuOpen ? 1 : 0,
          scale: isMobileMenuOpen ? 1 : 1.1,
          pointerEvents: isMobileMenuOpen ? 'auto' : 'none'
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Close Button */}
        <button
          className="absolute top-12 right-8 md:right-16 text-[#1A1A1A] text-3xl"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          ×
        </button>

        {/* Mobile Menu Links */}
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: isMobileMenuOpen ? 1 : 0,
                y: isMobileMenuOpen ? 0 : 20
              }}
              transition={{ 
                delay: isMobileMenuOpen ? index * 0.1 : 0,
                duration: 0.5 
              }}
            >
              <a
                href={`#${link.toLowerCase()}`}
                className="text-4xl tracking-[0.15em] uppercase text-[#1A1A1A] hover:opacity-60 transition-opacity duration-300"
                style={{ fontFamily: "'Playfair Display', serif" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            </motion.li>
          ))}
          
          {/* Social Media Icons */}
          <motion.li
            className="flex items-center gap-8 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: isMobileMenuOpen ? 1 : 0,
              y: isMobileMenuOpen ? 0 : 20
            }}
            transition={{ 
              delay: isMobileMenuOpen ? navLinks.length * 0.1 : 0,
              duration: 0.5 
            }}
          >
            <a
              href="https://github.com/naiteekpapriwal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1A1A1A] hover:opacity-60 transition-opacity duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Github className="w-8 h-8" strokeWidth={1.5} />
            </a>
            
            <a
              href="https://www.linkedin.com/in/naiteek-papriwal-2b2972374/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1A1A1A] hover:opacity-60 transition-opacity duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Linkedin className="w-8 h-8" strokeWidth={1.5} />
            </a>
          </motion.li>
        </ul>
      </motion.div>
    </>
  );
}

interface NavLinkProps {
  text: string;
  isDark: boolean;
  delay: number;
}

function NavLink({ text, isDark, delay }: NavLinkProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={`#${text.toLowerCase()}`}
      className="relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.8 }}
    >
      <span 
        className={`text-[11px] tracking-[0.25em] uppercase font-light transition-colors duration-500 ${
          isDark ? 'text-[#1A1A1A]' : 'text-[#F9F8F6]'
        }`}
      >
        {text}
      </span>
      
      {/* Hover Underline */}
      <motion.span
        className={`absolute -bottom-1 left-0 right-0 h-[0.5px] transition-colors duration-500 ${
          isDark ? 'bg-[#1A1A1A]' : 'bg-[#F9F8F6]'
        }`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left' }}
      />
    </motion.a>
  );
}