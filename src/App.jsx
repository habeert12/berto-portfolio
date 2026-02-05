import { useEffect, useState } from "react";
import { DNA } from 'react-loader-spinner';
import "./App.css";
import "./service.css";
import "./tools2.css";
import "./skillset.css";
import "./project.css";
import "./contact.css";
import "./footer.css";
import HeroImage from "./assets/Hero.png";
import CodeIcon from "./assets/code.png";
import CodeIcon2 from "./assets/code2.png";
import Marquee from "react-fast-marquee";
import Particles from "./Particles";
import laptop from "./assets/laptop.png";
import engineering from "./assets/engineering.png";
import server from "./assets/server.png";
import ux from "./assets/ux.png";
import prototype from "./assets/prototype.png";
import crm from "./assets/crm.png";
import logo from "./assets/logo2.png";
import html from "./assets/html-5.png";
import js from "./assets/js.png";
import css from "./assets/css-3.png";
import php from "./assets/php.png";
import python from "./assets/python.png";
import Csharp from "./assets/c-sharp.png";
import Cplus from "./assets/c-.png";
import react from "./assets/react.png";
import MySql from "./assets/mysql-database.png";
import tailwind from "./assets/tailwind.png";
import ProfilePicture from "./assets/berto2.png";
import esp from "./assets/ESP.png";
import arduino from "./assets/Arduino.png";
import canva from "./assets/canva.png";
import figma from "./assets/Figma.png";
import ghl from "./assets/gohighlevel.png";
import kajabi from "./assets/kajabi.png";
import mighty from "./assets/mighty.png";
import rpi from "./assets/RaspberryPie.png";
import wix from "./assets/wix.png";
import wordpress from "./assets/wordpress.png";
import zapier from "./assets/zapier.png";
import ShinyText from './motion';
import wipeBinImage from "./assets/WipeBin.jpeg";
import PIMS from "./assets/PIMS.jpeg";
import blynk from "./assets/blynk.png";
import GradingSystem from "./assets/GradingSystem.jpeg";
import mailchimp from "./assets/mailchimp.png";
import activecampaign from "./assets/ActiveCampaign.jpg";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";

function App() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setTimeout(() => setShowContent(true), 100); // smooth fade
    }, 1000); // simulate 2s loading
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const x = ((e.clientX - innerWidth / 2) / innerWidth) * 30;
    const y = ((e.clientY - innerHeight / 2) / innerHeight) * 30;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 200); // wait for content to render

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll(".project-card");
    const headers = document.querySelectorAll(
      ".projects-header, .section-label, .projects-title"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            entry.target.classList.remove("out-view");
          } else {
            entry.target.classList.remove("in-view");
            entry.target.classList.add("out-view");
          }
        });
      },
      { threshold: 0.25 }
    );

    cards.forEach((el) => observer.observe(el));
    headers.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const [open, setOpen] = useState(false);

  const handleAnchorScroll = (e, targetId) => {
    e.preventDefault();

    const target = document.querySelector(targetId);
    if (!target) return;

    const yOffset = -80; // adjust if navbar height changes
    const y =
      target.getBoundingClientRect().top +
      window.pageYOffset +
      yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });

    setOpen(false); // close mobile menu after click
  };

  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-fade-up, .scroll-slide-left, .scroll-slide-right");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active"); // optional for out-of-view effect
          }
        });
      },
      { threshold: 0.2 } // triggers when 20% visible
    );

    elements.forEach(el => observer.observe(el));

    return () => elements.forEach(el => observer.unobserve(el));
  }, []);

  useEffect(() => {
    // Disable browser scroll restoration
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Force scroll to top on reload
    window.scrollTo(0, 0);
  }, []);


  const tools = [
    // Row 1: Core Development
    { title: "HTML5", img: html, category: "Frontend" },
    { title: "CSS", img: css, category: "Styling" },
    { title: "JavaScript", img: js, category: "Language" },
    { title: "PHP", img: php, category: "Backend" },
    { title: "Python", img: python, category: "Data/AI" },
    { title: "React JS", img: react, category: "Framework" },
    { title: "Tailwind", img: tailwind, category: "Framework" },

    // Row 2: Hardware & Systems
    { title: "ESP32", img: esp, category: "IoT" },
    { title: "Arduino", img: arduino, category: "Hardware" },
    { title: "Raspberry Pi", img: rpi, category: "Computing" },
    { title: "MySQL", img: MySql, category: "Database" },
    { title: "C#", img: Csharp, category: "Software" },
    { title: "C++", img: Cplus, category: "System" },
    { title: "Blynk", img: blynk, category: "IoT Platform" },

    // Row 3: Platforms & Automation
    { title: "Figma", img: figma, category: "Design" },
    { title: "Zapier", img: zapier, category: "Automation" },
    { title: "GoHighLevel", img: ghl, category: "CRM" },
    { title: "WordPress", img: wordpress, category: "CMS" },
    { title: "Wix", img: wix, category: "CMS" },
    { title: "Kajabi", img: kajabi, category: "LMS" },
    { title: "Canva", img: canva, category: "Graphics" },
    { title: "Mighty", img: mighty, category: "COMMUNITY" },
    { title: "Mailchimp", img: mailchimp, category: "Email Marketing" },
    { title: "ActiveCampaign", img: activecampaign, category: "Email Marketing" }
  ];


  return (
    <>
      {/* Loader */}
      <div className={`loader-container ${loading ? "visible" : "hidden"}`}>
        <DNA
          visible={true}
          height="100"
          width="100"
          dnaColorOne="#FF9900"
          dnaColorTwo="#FFD101"
          ariaLabel="dna-loading"
          wrapperStyle={{}}
          wrapperClass="dna-wrapper"
        />
      </div>

      {/* Main Content */}
      <section
        className={`main-section relative overflow-hidden ${showContent ? "fade-in" : "fade-out"}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Particles Background */}
        <div className="absolute inset-0 z-0">
          <Particles
            particleColors={["#FF9900", "#fe8616", "#ffffff"]}
            particleCount={1200}
            particleSpread={15}
            speed={0.1}
            particleBaseSize={150}
            alphaParticles={false}
            disableRotation={false}
            pixelRatio={1}
          />
        </div>

        <nav className="navbar relative z-10">
          {/* Logo */}
          <div className="nav-logo">
            <img
              src={logo}
              alt="Logo"
              className="nav-logo-img"
              onClick={() => window.location.reload()}
            />
          </div>

          <div className="menu-btn" onClick={() => setOpen(!open)}>
            ☰
          </div>

          {/* Nav Links */}

            <ul className={`nav-links ${open ? "active" : ""}`}>
              <li><a href="#home" onClick={(e) => handleAnchorScroll(e, "#home")}>HOME</a></li>
              <li><a href="#services" onClick={(e) => handleAnchorScroll(e, "#services")}>SERVICES</a></li>
              <li><a href="#about" onClick={(e) => handleAnchorScroll(e, "#about")}>ABOUT</a></li>
              <li><a href="#tools" onClick={(e) => handleAnchorScroll(e, "#tools")}>TOOLS</a></li>
              <li><a href="#projects" onClick={(e) => handleAnchorScroll(e, "#projects")}>PROJECTS</a></li>
              <li><a href="#contact" onClick={(e) => handleAnchorScroll(e, "#contact")}>CONTACTS</a></li>
            </ul>

            <div className="nav-socials">
              <a href="https://www.facebook.com/trebuhjr.hubertjr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://www.linkedin.com/in/hubert-hernandez-jr-7390a936a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="https://github.com/habeert12" target="_blank" rel="noopener noreferrer" aria-label="Github">
                <FaGithub />
              </a>
            </div>
        </nav>
        {/* Hero Content */}
        <div className="hero relative z-10" id="home">
          <div className="hero-content">
            <h1>
              Hi <span>I'm Berto</span> <br />
              Building <span>Clean & Modern</span> Digital Experiences
            </h1>

            <p className="typing-text">
              I design and develop cool digital solutions.
            </p>

            <br />

            <a
              href="/path-to-your-cv.pdf"
              download
              className="download-cv-btn"
            >
              Download CV
            </a>
          </div>

          {/* Hero Image */}
          <div
            className="hero-image-wrapper"
            style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
          >
            <div className="hero-image">
              <img src={HeroImage} alt="Hero" />
            </div>
          </div>
        </div>

        {/* Marquee 1 */}
        <div className="marquee-section relative z-10">
          <Marquee speed={30} pauseOnHover gradient={false} autoFill>
            <div className="marquee-item">
              <span className="marquee-text">LETS BUILD</span>
              <img src={CodeIcon} alt="separator" className="marquee-separator" />
            </div>
          </Marquee>
        </div>

        {/* Marquee 2 */}
        <div className="marquee-section-2 relative z-10">
          <Marquee
            speed={40}
            pauseOnHover
            gradient={false}
            direction="right"
            autoFill
          >
            <div className="marquee-item-2">
              <span className="marquee-text-2">CREATIVITY</span>
              <img
                src={CodeIcon2}
                alt="separator2"
                className="marquee-separator-2"
              />
            </div>
          </Marquee>
        </div>

        {/* SERVICES */}
        <section className="services-showcase" id="services">
          <div className="services-grid-advanced">

            {/* Left Top */}
            <div className="service-box">
              <div className="service-icon"> <img src={laptop} alt="laptop" /> </div>
              <h3>Web Design & Development</h3>
              <p>
                I specialize in crafting beautiful, user-friendly web designs and
                developing robust websites that meet the unique needs of each client.
              </p>
            </div>

            {/* Left Bottom */}
            <div className="service-box">
              <div className="service-icon"> <img src={crm} alt="crm" /> </div>
              <h3>CRM</h3>
              <p>
                I provide CRM solutions to organize customer data, track interactions,
                manage leads, and streamline support for better client relationships.
              </p>
            </div>

            {/* Center Top*/}
            <div className="service-box">
              <div className="service-icon"> <img src={prototype} alt="prototype" /> </div>
              <h3>Prototyping</h3>
              <p>
                Developing interactive prototypes to validate ideas,
                test functionality, and optimize user-centered designs.
              </p>
            </div>

            {/* Left Bottom */}
            <div className="service-box">
              <div className="service-icon"> <img src={ux} alt="ux" /> </div>
              <h3>UI / UX Design</h3>
              <p>
                I provide UI/UX solutions focused on creating seamless, user-centered interfaces
                that maximize usability and engagement.
              </p>
            </div>

            {/* Center Bottom */}
            <div className="service-box">
              <div className="service-icon"> <img src={engineering} alt="engineering" /> </div>
              <h3>Machine Learning</h3>
              <p>
                I build intelligent systems that learn from data to automate tasks,
                predict trends, and deliver smart solutions.
              </p>
            </div>

            {/* Right Bottom */}
            <div className="service-box">
              <div className="service-icon"> <img src={server} alt="server" /> </div>
              <h3>Database Management</h3>
              <p>
                I create efficient, scalable database systems using SQL or NoSQL to
                ensure data reliability and performance.
              </p>
            </div>
          </div>
          {/* Marquee 3 */}
          <div className="marquee-section-3 relative z-10">
            <Marquee
              speed={40}
              pauseOnHover={false}
              gradient={false}
              direction="right"
              autoFill
            >
              <div className="marquee-item-3">
                <ShinyText
                  text="ABOUT ME"
                  speed={2}
                  delay={0}
                  color="#b5b5b5"
                  shineColor="#ffffff"
                  spread={120}
                  direction="left"
                  yoyo={true}
                  pauseOnHover={false}
                  disabled={false}
                />

                <img
                  src={CodeIcon2}
                  alt="separator3"
                  className="marquee-separator-3"
                />
              </div>
            </Marquee>
          </div>
        </section>
        {/* FULL-WIDTH MODERN ABOUT SECTION */}
        <section id="about" className="modern-about-full reveal relative z-10">
          <div className="about-wrapper-wide">

            {/* 1. Large Profile Visual */}
            <div className="about-col image-col">
              <div className="profile-giant-wrapper">
                <img src={ProfilePicture} alt="Berto" className="profile-giant-img" />
                <div className="experience-tag">
                  <span>TECH VA</span>
                </div>
              </div>
            </div>

            {/* 2. Main Narrative (Large Typography) */}
            <div className="about-col text-col">
              <span className="section-label">// WHO IS BERTO?</span>
              <h2 className="massive-title">
                Bridging the gap between <span>Hardware</span> & <span>Digital</span> ecosystems.
              </h2>
              <p className="large-bio">
                I am Hubert Hernandez Jr., a Bachelor of Science in Computer Science graduate from Kolehiyo ng Lungsod ng Lipa. I have hands-on experience in web development and prototyping using ESP32, Arduino, and Raspberry Pi. Additionally, I have worked as a Technical Virtual Assistant, providing customer support, building and integrating business websites and platforms, automating workflows, and managing CRM systems to enhance client operations. My skills bridge both technical development and business support, allowing me to deliver practical solutions that improve efficiency and user experience.
              </p>

              <div className="signature-area">
                <div className="sig-item">
                  <span className="sig-label">Specialization</span>
                  <span className="sig-value">Full-Stack & IoT</span>
                </div>
                <div className="sig-item">
                  <span className="sig-label">Education</span>
                  <span className="sig-value" id="tools">BS Computer Science</span>
                </div>
              </div>
            </div>

            {/* 3. Infinite Vertical Tech Stack (Optional/Cool Effect) */}
            <div className="about-col stack-col">
              <div className="tech-badge-container">
                {/* We use a subset of your tools here for a minimalist look */}
                <div className="tech-pill">React</div>
                <div className="tech-pill">Python</div>
                <div className="tech-pill">IoT</div>
                <div className="tech-pill">SQL</div>
                <div className="tech-pill">PHP</div>
                <div className="tech-pill">C++</div>
                <div className="tech-pill">Cloud</div>
              </div>
            </div>

          </div>
        </section>
        <section className="tools-container-v2 reveal" >

          <div className="tools-grid-v2 relative z-10">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="tool-square-card"
                style={{ "--delay": `${index * 0.1}s` }}
              >
                <div className="tool-card-content">
                  <div className="tool-tag">{tool.category}</div>
                  <div className="tool-icon-wrapper">
                    <img src={tool.img} alt={tool.title} />
                  </div>
                  <div className="tool-info">
                    <h4>{tool.title}</h4>
                  </div>
                </div>
                {/* Subtle decorative glow */}
                <div className="card-glow"></div>
              </div>
            ))}
          </div>
        </section>
        <section className="projects-section relative z-10" >
          <div className="projects-header">
            <p className="section-label" id="projects">// Selected Projets</p>
            <h2 className="projects-title">What I've <span>Created</span></h2>
          </div>

          <div className="projects-grid relative z-10">
            {[
              {
                title: "WIPE - BIN",
                desc: "The Wipe Bin is a smart waste bin that automatically sorts trash, promotes hygiene, rewards proper disposal, and monitors waste levels in real time.",
                tech: ["Arduino", "Raspberry Pi", "Esp32", "C++", "Python"],
                image: wipeBinImage
              },
              {
                title: "PRODUCT INVENTORY SYSTEM",
                desc: "An inventory system is a tool used to track and manage stock levels, record sales or usage, and ensure products are available when needed while preventing overstock and shortages.",
                tech: ["Visual Studio", "C#", "MYSQL"],
                image: PIMS
              },
              {
                title: "BSCS GRADING SYSTEM",
                desc: "The BSCS grading system evaluates a student’s academic performance based on weighted academic components and computes final grades according to the school’s grading scale.",
                tech: ["Visual Studio Code", "HTML", "CSS", "PHP", "JS", "MySQL"],
                image: GradingSystem
              }
            ].map((project, index) => (
              <div className="project-card" key={index}>
                <div className="project-image-container">
                  <img src={project.image} alt={project.title} />
                  <div className="image-overlay"></div>
                </div>

                <div className="project-body">
                  <span className="project-index">0{index + 1}</span>
                  <h3 className="project-name">{project.title}</h3>
                  <p className="project-text">{project.desc}</p>

                  <div className="project-tags">
                    {project.tech.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="contact-section-minimal">

          <div className="contact-inner scroll-fade-up" id="contact">

            {/* LEFT COLUMN — LOGO + IMAGE */}
            <div className="contact-image scroll-slide-left scroll-delay-2">

              {/* BRAND TOP LEFT */}
              <a href="" className="contact-brand-link brand-top scroll-fade-up scroll-delay-1" onClick={(e) => { e.preventDefault(); window.location.reload(); }}>
                <img src={logo} alt="Berto Logo" />
                <span className="brand-name">BERTO.DEV</span>
              </a>

              {/* HERO IMAGE WITH GLOW */}
              <div className="contact-image-glow" style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}>
                <img src={HeroImage} alt="Hero" style={{ width: "80%" }} />
              </div>
            </div>

            {/* RIGHT COLUMN — TEXT + FORM */}
            <div className="contact-info contact-left scroll-slide-right scroll-delay-3">

              <span className="section-label scroll-fade-up scroll-delay-2">// START THE JOURNEY</span>

              <h2 className="contact-heading scroll-fade-up scroll-delay-3">
                Lets work <span>together</span>
              </h2>

              <p className="contact-text scroll-fade-up scroll-delay-4">
                Whether you have a project in mind, need technical support,
                or want to collaborate — feel free to reach out.
              </p>

              <form className="contact-form-minimal scroll-fade-up scroll-delay-4">
                <div className="field">
                  <input type="text" required />
                  <label>Name</label>
                </div>
                <div className="field">
                  <input type="email" required />
                  <label>Email</label>
                </div>
                <div className="field">
                  <textarea rows="4" required />
                  <label>Message</label>
                </div>

                {/* BUTTON + SOCIALS INLINE */}
                <div className="form-actions">
                  <button className="contact-send-btn">Send Message</button>
                  <div className="contact-socials">
                    <a href="#"><FaFacebookF /></a>
                    <a href="#"><FaLinkedinIn /></a>
                    <a href="#"><FaGithub /></a>
                  </div>
                </div>
              </form>

            </div>

          </div>
        </section>
        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-container">

            {/* Left Column: Logo + Tagline */}
            <div className="footer-col footer-left">
              <img
                src={logo}
                alt="Berto Logo"
                className="footer-logo"
                onClick={() => window.location.reload()}
              />
              <p className="footer-tagline">Building clean & modern digital experiences.</p>
            </div>

            {/* Center Column: Quick Links */}
            <div className="footer-col footer-center">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#home" onClick={(e) => handleAnchorScroll(e, "#home")}>Home</a></li>
                <li><a href="#services" onClick={(e) => handleAnchorScroll(e, "#services")}>Services</a></li>
                <li><a href="#about" onClick={(e) => handleAnchorScroll(e, "#about")}>About</a></li>
                <li><a href="#tools" onClick={(e) => handleAnchorScroll(e, "#tools")}>Tools</a></li>
                <li><a href="#projects" onClick={(e) => handleAnchorScroll(e, "#projects")}>Projects</a></li>
                <li><a href="#contact" onClick={(e) => handleAnchorScroll(e, "#contact")}>Contact</a></li>
              </ul>
            </div>

            {/* Right Column: Socials */}
            <div className="footer-col footer-right">
              <h4>Connect</h4>
              <div className="footer-socials">
                <a href="https://www.facebook.com/trebuhjr.hubertjr" aria-label="Facebook"><FaFacebookF /></a>
                <a href="https://www.linkedin.com/in/hubert-hernandez-jr-7390a936a/" aria-label="LinkedIn"><FaLinkedinIn /></a>
                <a href="https://github.com/habeert12" aria-label="Github"><FaGithub /></a>
              </div>
            </div>

          </div>

          {/* Bottom Line */}
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Berto.Dev. All rights reserved.</p>
          </div>
        </footer>

      </section>
    </>
  );
}

export default App;
