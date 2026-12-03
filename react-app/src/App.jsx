import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Menu,
  X,
  Code2,
  Layers3,
  Smartphone,
  GraduationCap,
  MapPin,
  ExternalLink,
  Send,
  Sparkles,
  Globe,
  Database,
  Terminal,
  MonitorSmartphone,
  ChevronDown,
} from 'lucide-react'
import './App.css'

const navigation = [
  ['Accueil', '#accueil'],
  ['À propos', '#apropos'],
  ['Compétences', '#competences'],
  ['Projets', '#projets'],
  ['Contact', '#contact'],
]

const skills = [
  {
    icon: Code2,
    title: 'Développement frontend',
    description: 'Création d’interfaces web modernes, interactives et responsives.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite'],
  },
  {
    icon: Database,
    title: 'Backend & données',
    description: 'Développement de fonctionnalités serveur et gestion des données.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'MariaDB'],
  },
  {
    icon: Layers3,
    title: 'Programmation',
    description: 'Fondamentaux de programmation et conception structurée.',
    technologies: ['C', 'C++', 'POO', 'Structures de données'],
  },
  {
    icon: MonitorSmartphone,
    title: 'UI/UX & responsive',
    description: 'Interfaces accessibles, cohérentes et adaptées aux écrans.',
    technologies: ['UI Design', 'UX', 'Mobile-first', 'PWA'],
  },
  {
    icon: Terminal,
    title: 'Outils & workflow',
    description: 'Organisation, versionnement et publication des projets.',
    technologies: ['Git', 'GitHub', 'VS Code', 'Termux'],
  },
  {
    icon: Globe,
    title: 'Web & publication',
    description: 'Mise en ligne et optimisation des expériences web.',
    technologies: ['GitHub Pages', 'SEO', 'API', 'Déploiement'],
  },
]

const projects = [
  {
    number: '01',
    name: 'DIAW TRANSFER',
    category: 'Application web',
    description:
      "Développement d’une plateforme de transfert d’argent avec espaces client et administration, gestion des transactions, sécurisation des opérations et application de règles métier.",
    stack: ['Laravel', 'PHP', 'MySQL', 'React'],
    status: 'Développement',
    visual: 'transfer',
    icon: 'DT',
  },
  {
    number: '02',
    name: 'DIAW FITNESS',
    category: 'Application mobile',
    description:
      'Application dédiée au fitness, avec suivi des activités, gestion du profil et expérience adaptée aux appareils Android.',
    stack: ['Java', 'Android', 'Capacitor', 'JavaScript'],
    status: 'Projet développé',
    visual: 'fitness',
    icon: 'DF',
    repo: 'https://github.com/khadimdiaw/DIAW-HEALTH',
  },
  {
    number: '03',
    name: 'DIAW CALCULATOR',
    category: 'Application mobile',
    description:
      'Application de calcul avec interface mobile soignée et travail sur la stabilité et le confort d’utilisation.',
    stack: ['JavaScript', 'Capacitor', 'Android'],
    status: 'Projet développé',
    visual: 'calculator',
    icon: 'DC',
    repo: 'https://github.com/khadimdiaw/DIAW-CALCULATOR-',
  },
  {
    number: '04',
    name: 'SANOU-SERVICES',
    category: 'Site web professionnel',
    description:
      'Refonte d’un site web avec React, Vite, interface responsive, expérience mobile et préparation à la publication.',
    stack: ['React', 'Vite', 'CSS', 'PWA'],
    status: 'En ligne',
    visual: 'sanou',
    icon: 'SS',
    link: 'https://khadimdiaw.github.io/SANOU-SERVICES/',
  },
  {
    number: '05',
    name: 'DIAW-MENUISIER BOIS',
    category: 'Site vitrine professionnel',
    description:
      'Conception d’un site vitrine responsive pour présenter des réalisations de menuiserie sur mesure, avec galerie photo interactive, vidéos et contact WhatsApp.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Cloudinary', 'PWA'],
    status: 'Projet développé',
    visual: 'menuisier',
    icon: 'DM',
    link: 'https://khadimdiaw.github.io/DIAW-MENUISIER/',
    repo: 'https://github.com/khadimdiaw/DIAW-MENUISIER',
    linkLabel: 'Visiter le site',
  },
]

const education = [
  {
    date: '2020',
    title: 'Baccalauréat scientifique S2',
    place: 'Lycée Blaise Diagne — Dakar',
    detail: 'Formation scientifique et raisonnement analytique.',
  },
  {
    date: '2021 — 2022',
    title: 'Licence 1 — Mathématiques appliquées aux sciences sociales',
    place: 'Université Gaston Berger — UFR Sciences Appliquées et Technologies',
    detail: 'Première année de formation en mathématiques appliquées aux sciences sociales.',
  },
  {
    date: '2022 — 2023',
    title: 'Licence 2 — Mathématiques appliquées aux sciences sociales',
    place: 'Université Gaston Berger — UFR Sciences Appliquées et Technologies',
    detail: 'Spécialité informatique.',
  },
  {
    date: 'Aujourd’hui',
    title: 'Développement & projets numériques',
    place: 'Apprentissage pratique et réalisation de projets',
    detail: 'Développement web, applications, programmation et conception UI/UX.',
  },
]

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65 }}
    >
      <div className="section-index">
        <span>{number}</span>
        <span className="index-line" />
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav-container">
        <a className="brand" href="#accueil" onClick={() => setOpen(false)}>
          KD<span>.</span>
        </a>

        <nav className={`navigation ${open ? 'navigation-open' : ''}`}>
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-contact"
            href="mailto:diawkhadimdiaw@gmail.com"
            onClick={() => setOpen(false)}
          >
            Parlons ensemble <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero section-shell" id="accueil">
      <div className="hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="availability-dot" />
            PORTFOLIO PROFESSIONNEL
          </div>

          <p className="hero-pretitle">Bonjour, je suis</p>
          <h1>
            KHADIM
            <br />
            <span>DIAW.</span>
          </h1>

          <div className="hero-role">
            Développeur web <span>·</span> React <span>·</span> Laravel
          </div>

          <p className="hero-description">
            Je conçois et développe des solutions numériques modernes,
            des interfaces soignées et des applications pensées pour
            répondre à des besoins concrets.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projets">
              Explorer mes projets <ArrowUpRight size={18} />
            </a>
            <a className="button button-outline" href="#contact">
              Me contacter <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-meta">
            <span><MapPin size={15} /> Dakar, Sénégal</span>
            <span className="meta-separator" />
            <a href="https://github.com/khadimdiaw" target="_blank" rel="noreferrer">
              <Code2 size={15} /> GitHub
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <div className="visual-grid" />
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="portrait-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/khadim-diaw.png`}
              alt="Portrait de Khadim Diaw"
              fetchPriority="high"
            />
          </div>
          <div className="portrait-label">
            <span className="label-mark">KD.</span>
            <div>
              <strong>Khadim Diaw</strong>
              <small>Développement numérique</small>
            </div>
          </div>
          <div className="floating-chip chip-top">
            <Code2 size={16} /> Creative developer
          </div>
          <div className="floating-chip chip-bottom">
            <Sparkles size={16} /> Building digital ideas
          </div>
          <span className="visual-number">01 / 04</span>
        </motion.div>
      </div>

      <a className="scroll-indicator" href="#apropos">
        <span>Défiler pour découvrir</span>
        <ChevronDown size={16} />
      </a>
    </section>
  )
}

function About() {
  return (
    <section className="section-shell about-section" id="apropos">
      <SectionHeading
        number="01"
        eyebrow="À PROPOS"
        title={<>Construire des idées.<br /><span>Créer de l’impact.</span></>}
        description="Un profil technique, une approche orientée solutions et une volonté constante de progresser."
      />

      <div className="about-layout">
        <motion.div
          className="about-main-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="card-overline">MON APPROCHE</span>
          <h3>Le numérique doit être utile, accessible et bien conçu.</h3>
          <p>
            Je m’intéresse à la conception de produits numériques qui
            associent fonctionnalité, clarté et qualité visuelle. Mes
            réalisations me permettent de développer mes compétences
            en programmation, en architecture applicative et en
            expérience utilisateur.
          </p>
          <p>
            J’accorde une attention particulière à la structure du code,
            à l’adaptation mobile et à la simplicité d’utilisation.
          </p>
          <a className="text-link" href="#contact">
            Échanger sur un projet <ArrowUpRight size={17} />
          </a>
          <div className="about-decoration">KD.</div>
        </motion.div>

        <div className="education-card">
          <div className="card-overline"><GraduationCap size={16} /> FORMATION & PARCOURS</div>
          <div className="timeline">
            {education.map((item, index) => (
              <motion.div
                className="timeline-item"
                key={item.date}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <span className="timeline-point" />
                <span className="timeline-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p>{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section-shell skills-section" id="competences">
      <SectionHeading
        number="02"
        eyebrow="SAVOIR-FAIRE"
        title={<>Des compétences au service<br /><span>de vos projets.</span></>}
        description="Un ensemble de technologies et d’outils mobilisés dans mes réalisations."
      />

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = skill.icon
          return (
            <motion.article
              className="skill-card"
              key={skill.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
            >
              <div className="skill-card-top">
                <span className="skill-icon"><Icon size={21} /></span>
                <span className="skill-number">0{index + 1}</span>
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <div className="technology-list">
                {skill.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section-shell projects-section" id="projets">
      <SectionHeading
        number="03"
        eyebrow="PROJETS SÉLECTIONNÉS"
        title={<>Du code aux<br /><span>solutions concrètes.</span></>}
        description="Quelques projets qui illustrent mon travail en développement web et applicatif."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card project-${project.visual}`}
            key={project.number}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <div className="project-visual">
              <span className="project-index">{project.number} / 05</span>
              <div className="project-monogram">{project.icon}</div>
              <span className="project-visual-caption">{project.category}</span>
              <div className="visual-decoration visual-decoration-one" />
              <div className="visual-decoration visual-decoration-two" />
            </div>

            <div className="project-content">
              <div className="project-title-row">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                </div>
                <span className={`project-status ${project.status === 'En ligne' ? 'status-live' : ''}`}>
                  <span /> {project.status}
                </span>
              </div>
              <p>{project.description}</p>
              <div className="project-stack">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="project-actions">
                {project.link && (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkLabel || 'Visiter le site'} <ExternalLink size={16} />
                  </a>
                )}
                {project.repo && (
                  <a
                    className="project-link project-repo-link"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Code2 size={16} /> Voir le code source <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="github-banner">
        <div>
          <span className="card-overline">MON UNIVERS DE DÉVELOPPEMENT</span>
          <h3>Découvrir davantage de code et de réalisations.</h3>
        </div>
        <a
          className="button button-outline"
          href="https://github.com/khadimdiaw"
          target="_blank"
          rel="noreferrer"
        >
          <Code2 size={18} /> Mon GitHub <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section-shell contact-section" id="contact">
      <div className="contact-card">
        <div className="contact-glow" />
        <span className="section-index">
          <span>04</span><span className="index-line" /> CONTACT
        </span>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>
            Une idée en tête ?
            <br />
            <span>Construisons-la ensemble.</span>
          </h2>
          <p>
            Ouvert aux collaborations, aux projets web et aux opportunités
            professionnelles. Échangeons sur vos besoins.
          </p>
          <a
            className="button button-primary contact-button"
            href="mailto:diawkhadimdiaw@gmail.com?subject=Contact%20professionnel"
          >
            Démarrer une conversation <Send size={17} />
          </a>
        </motion.div>

        <div className="contact-details">
          <a href="mailto:diawkhadimdiaw@gmail.com">
            <Mail size={17} />
            <span>diawkhadimdiaw@gmail.com</span>
            <ArrowUpRight size={15} />
          </a>
          <a href="https://wa.me/221784604408" target="_blank" rel="noreferrer">
            <Smartphone size={17} />
            <span>+221 78 460 44 08</span>
            <ArrowUpRight size={15} />
          </a>
          <a href="https://github.com/khadimdiaw" target="_blank" rel="noreferrer">
            <Code2 size={17} />
            <span>github.com/khadimdiaw</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand" href="#accueil">KD<span>.</span></a>
      <p>Conçu et développé par Khadim Diaw.</p>
      <span>© {new Date().getFullYear()} — Tous droits réservés.</span>
      <a className="back-top" href="#accueil">Retour en haut ↑</a>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <a
        className="floating-contact"
        href="https://wa.me/221784604408"
        target="_blank"
        rel="noreferrer"
        aria-label="Contacter Khadim sur WhatsApp"
      >
        <Send size={19} />
      </a>
    </>
  )
}

export default App
