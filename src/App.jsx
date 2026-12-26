// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App





import styles from './App.module.css';
import profileIMG from './assets/amare.jpg';
import NetflixIMG from './assets/Netflix.png';
import evangadiForumIMG from './assets/evangadiforum.png';
import gptIMG from './assets/gptimage.png';

const skillsData = [
  {
    category: 'Frontend Development',
    items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'CSS Modules', 'Bootstrap'],
  },
  {
    category: 'Backend & Databases',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    category: 'AI & Developer Tools',
    items: ['OpenAI API', 'Gemini API', 'RAG Systems', 'Git & GitHub', 'Postman', 'VS Code'],
  },
  {
    category: 'Banking & Domain Strengths',
    items: ['Financial Operations', 'Risk & Compliance', 'Data Integrity', 'Client Trust', 'Agile'],
  },
];

const projectsData = [
  {
    title: 'AI-Powered Q&A Forum (RAG Integration)',
    image:evangadiForumIMG,
    description:
      'A full-stack community platform with secure user authentication, document uploads, and Retrieval-Augmented Generation (RAG) for document-based AI answers.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'AI APIs'],
    github: 'https://github.com/amvsni-cyber/evangadiForum',
    demo: '#',
  },
  {
    title: 'AI Conversational Chat Interface',
    image: gptIMG,
    description:
      'A real-time full-stack AI chat workspace supporting session history, low-latency responses, and modular CSS architecture.',
    tech: ['React', 'CSS Modules', 'Node.js', 'Express', 'OpenAI / Gemini'],
    github: 'https://github.com/amvsni-cyber/gptclone',
    demo: '#',
  },
  {
    title: 'Netflix Clone',
    image: NetflixIMG,
    description:
      'A media-rich web application consuming live movie APIs to display categorized rows, interactive cards, and dynamic previews.',
    tech: ['React', 'CSS Modules', 'REST APIs', 'JavaScript'],
    github: 'https://github.com/amvsni-cyber/Netflix_Clone',
    demo: '#',
  },
];

export default function App() {
  return (
    <div>
      {/* Navigation */}
      <header className={styles.navbar}>
        <div className={`${styles.container} ${styles.navContent}`}>
          <a href="#top" className={styles.logo}>
            Amare<span className={styles.logoAccent}>.dev</span>
          </a>
          <nav>
            <ul className={styles.navLinks}>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Hire Me</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top" className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <span className={styles.statusBadge}>
            Available for Part-Time & Remote Roles (15–25 hrs/week)
          </span>
          <h1 className={styles.heroTitle}>
            Building Secure, Scalable Web Applications Backed by 13+ Years of Banking Precision.
          </h1>
          <p className={styles.heroSubtitle}>
            Hi, I’m <strong>Amare Simegn</strong>—a Full-Stack Web Developer and seasoned Banking Specialist. I help teams ship reliable web applications with the data accuracy, risk awareness, and discipline of a financial professional.
          </p>
          <div className={styles.ctaGroup}>
            <a href="#contact" className={styles.primaryBtn}>
              Hire Me Part-Time
            </a>
            <a href="#projects" className={styles.secondaryBtn}>
              View Projects
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className={styles.section}>
          <h2 className={styles.sectionTitle}>Why Work With Me?</h2>
          <p className={styles.sectionDesc}>
            Combining over a decade of high-accountability financial operations with modern full-stack software engineering.
          </p>

          <div className={styles.aboutGrid}>
            <div className={styles.aboutImageWrapper}>
              <img
                src={profileIMG}
                alt="Amare Simegn"
                className={styles.profilePhoto}
              />
            </div>
            <div className={styles.aboutText}>
              <p>
                With <strong>13+ years of experience in the banking sector</strong>, I bring operational discipline, analytical problem-solving, and strict attention to data integrity into every line of code I write.
              </p>
              <p>
                As a <strong>Full-Stack Web Developer</strong>, I build clean React interfaces, secure Node.js/Express REST APIs, and AI-integrated tools. Employers hiring me part-time gain a self-directed engineer who communicates clearly, respects deadlines, and requires minimal oversight.
              </p>
            </div>

            <div className={styles.highlightBox}>
              <h3 className={styles.highlightTitle}>Part-Time Readiness</h3>
              <ul className={styles.highlightList}>
                <li>
                  <strong>Availability:</strong> 15–25 hours/week (Flexible hours)
                </li>
                <li>
                  <strong>Ideal Roles:</strong> Part-Time Full-Stack Developer, Backend API Developer, FinTech Engineer
                </li>
                <li>
                  <strong>Core Strength:</strong> Zero-drama reliability & strict data accuracy
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className={styles.section}>
          <h2 className={styles.sectionTitle}>Technical & Domain Skills</h2>
          <p className={styles.sectionDesc}>
            Technologies and business competencies I use to deliver production-ready applications.
          </p>

          <div className={styles.skillsGrid}>
            {skillsData.map((group) => (
              <div key={group.category} className={styles.skillCard}>
                <h3>{group.category}</h3>
                <div className={styles.tagContainer}>
                  {group.items.map((skill) => (
                    <span key={skill} className={styles.tag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className={styles.section}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <p className={styles.sectionDesc}>
            Selected full-stack and AI-powered applications demonstrating end-to-end development.
          </p>

          <div className={styles.projectsGrid}>
            {projectsData.map((project) => (
              <article key={project.title} className={styles.projectCard}>
                <div>
                  {project.image && (
                    <div className={styles.projectImageWrapper}>
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        className={styles.projectImage}
                      />
                    </div>
                  )}

                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>
                  <div className={styles.projectTech}>
                    {project.tech.map((item) => (
                      <span key={item} className={styles.techPill}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.projectLinks}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.projectLink}
                  >
                    GitHub Code →
                  </a>
                  {/* <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.projectLink}
                  >
                    Live Demo →
                  </a> */}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className={styles.section}>
          <div className={styles.contactCard}>
            <h2 className={styles.contactTitle}>Ready to Add a Reliable Developer to Your Team?</h2>
            <p className={styles.contactText}>
              I am currently open to part-time positions, contract builds, and remote engineering collaborations. Reach out directly to discuss how I can support your team.
            </p>
            <div className={styles.contactLinks}>
              <a href="mailto:amvsni@gmail.com" className={styles.primaryBtn}>
                Email Me
              </a>
              <a
                href="https://github.com/amvsni-cyber"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryBtn}
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryBtn}
              >
                LinkedIn
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryBtn}
              >
                twitter
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryBtn}
              >
                facebook
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>© {new Date().getFullYear()} Amare Simegn</p>
        </div>
      </footer>
    </div>
  );
}
