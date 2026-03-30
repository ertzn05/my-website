import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Mail, Instagram, Linkedin, ExternalLink, Trophy, Zap } from 'lucide-react';

/**
 * Efe Ertuzun Personal Portfolio
 * Design: Coastal Ambition - Mediterranean aesthetic with warm off-white background,
 * deep navy text, vivid ocean-blue accents. Typography: Playfair Display (headings),
 * Plus Jakarta Sans (body). Smooth scroll animations, frosted-glass nav, wave dividers.
 */

export default function Home() {
  const [navVisible, setNavVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setNavVisible(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navVisible ? 'nav-glass' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container flex items-center justify-between py-4">
          <motion.div
            className="text-2xl font-bold text-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            EE
          </motion.div>
          <div className="hidden md:flex gap-8 items-center">
            {['About', 'Swimming', 'Projects', 'Contact'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-semibold text-foreground hover:text-primary transition-colors relative group"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663492198249/Kar4QPDDXqNztETziW7GUB/hero-bg-user_53c88c36.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.7)',
          }}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/80 z-10" />

        {/* Content */}
        <motion.div
          className="relative z-20 text-center px-4 max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
              Welcome to my portfolio
            </p>
          </motion.div>

          <motion.h1 className="hero-title text-foreground mb-6" variants={itemVariants}>
            Efe Ertuzun
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-foreground/90 mb-8 font-light"
            variants={itemVariants}
          >
            Sports Management Student • Competitive Swimmer • Entrepreneur
          </motion.p>

          <motion.p
            className="text-lg text-foreground/80 max-w-2xl mx-auto mb-12 leading-relaxed"
            variants={itemVariants}
          >
            Passionate about sports, business innovation, and building ideas that matter. Driven by ambition, discipline, and a love for the water.
          </motion.p>

          <motion.a
            href="#about"
            className="btn-primary inline-block"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore My Work
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-white" />
        </motion.div>
      </section>

      {/* Wave Divider */}
      <div className="wave-divider bg-background">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-24 fill-background"
        >
          <path d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              variants={itemVariants}
            >
              About Me
            </motion.h2>
            <motion.div className="section-divider mb-12 w-20" variants={itemVariants} />

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                className="flex justify-center md:justify-end"
                variants={itemVariants}
              >
                <div className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-xl border-2 border-primary/20 hover:shadow-2xl transition-shadow duration-300">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663492198249/Kar4QPDDXqNztETziW7GUB/efe-profile-new_9e1b346f.jpg"
                    alt="Efe Ertuzun"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                  I'm a sports management student with a competitive swimming background. My journey has been shaped by discipline, dedication, and a relentless pursuit of excellence both in the pool and in business.
                </p>
                <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                  Beyond athletics, I'm an entrepreneur at heart. I believe in innovation, strategic thinking, and creating value in everything I do. My passion lies at the intersection of sports, technology, and business development.
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
                  >
                    <Instagram className="w-5 h-5" />
                    Instagram
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
                  >
                    <Linkedin className="w-5 h-5" />
                    LinkedIn
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="card-elevated"
                variants={itemVariants}
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Trophy className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Competitive Swimmer</h3>
                      <p className="text-sm text-foreground/70">Dedicated athlete with years of competitive experience</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Zap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Entrepreneur</h3>
                      <p className="text-sm text-foreground/70">Building innovative ideas and business solutions</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Swimming Section */}
      <section id="swimming" className="py-20 bg-secondary/20">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              variants={itemVariants}
            >
              Swimming & Achievements
            </motion.h2>
            <motion.div className="section-divider mb-12 w-20" variants={itemVariants} />

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Competitive Experience',
                  description: 'Multiple years of competitive swimming with dedication to excellence and continuous improvement.',
                  icon: Trophy,
                },
                {
                  title: 'Team Athlete',
                  description: 'Strong team player with experience in collaborative training environments and team competitions.',
                  icon: Zap,
                },
                {
                  title: 'Personal Records',
                  description: 'Consistent achievement of personal bests and competitive milestones throughout my swimming career.',
                  icon: ExternalLink,
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    className="card-elevated"
                    variants={itemVariants}
                  >
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                    <p className="text-foreground/70">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              className="mt-12 card-elevated bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20"
              variants={itemVariants}
            >
              <p className="text-foreground/80 mb-4">
                For detailed competition results and swimming achievements, visit my athletic profile:
              </p>
              <a
                href="https://kingtornado.com/sports/mens-swimming-and-diving/roster/efe-ertuzun/7441"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
              >
                View Athletic Profile <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-background">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              variants={itemVariants}
            >
              Projects & Ventures
            </motion.h2>
            <motion.div className="section-divider mb-12 w-20" variants={itemVariants} />

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                className="card-elevated border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent"
                variants={itemVariants}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-foreground">Pinku Pinku AI</h3>
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold">
                    Startup Idea
                  </span>
                </div>
                <p className="text-foreground/70 mb-6">
                  An innovative AI-driven startup concept focused on creating intelligent solutions. Combining cutting-edge technology with practical business applications.
                </p>
                <div className="flex gap-3">
                  <button className="btn-primary text-sm">Learn More</button>
                  <button className="btn-secondary text-sm">View Details</button>
                </div>
              </motion.div>

              <motion.div
                className="card-elevated"
                variants={itemVariants}
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">Sports Management Portfolio</h3>
                <p className="text-foreground/70 mb-6">
                  Academic and practical projects in sports management, including event planning, athlete development strategies, and organizational leadership.
                </p>
                <button className="btn-secondary text-sm">Explore</button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-secondary/20">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              variants={itemVariants}
            >
              Let's Connect
            </motion.h2>
            <motion.div className="section-divider mb-12 w-20 mx-auto" variants={itemVariants} />

            <motion.p
              className="text-lg text-foreground/80 mb-12"
              variants={itemVariants}
            >
              I'm always interested in discussing sports, business, and new opportunities. Feel free to reach out!
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              variants={containerVariants}
            >
              <motion.a
                href="mailto:your@email.com"
                className="btn-primary inline-flex items-center justify-center gap-2"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" />
                Email Me
              </motion.a>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center gap-2"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram className="w-5 h-5" />
                Instagram
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container text-center">
          <p className="text-sm font-medium">
            © 2026 Efe Ertuzun. All rights reserved.
          </p>
          <p className="text-xs mt-2 opacity-70">
            Designed with passion and built with modern web technologies.
          </p>
        </div>
      </footer>
    </div>
  );
}
