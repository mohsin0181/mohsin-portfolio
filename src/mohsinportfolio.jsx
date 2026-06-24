import React, { useState, useEffect, useRef } from "react";

const mohsinPortfolio = () => {
    const [activeSection, setActiveSection] = useState("home");
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isVisible, setIsVisible] = useState({});
    const [typedText, setTypedText] = useState("");
    const [tiltStyle, setTiltStyle] = useState({});
    const projectCardRef = useRef(null);
    const fullText = "Web Developer";

    // Typing Animation Effect
    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index <= fullText.length) {
                setTypedText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(interval);
            }
        }, 120);
        return () => clearInterval(interval);
    }, []);

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible((prev) => ({
                            ...prev,
                            [entry.target.id]: true,
                        }));
                    }
                });
            },
            { threshold: 0.15 }
        );

        const sections = document.querySelectorAll(".section");
        sections.forEach((section) => observer.observe(section));

        return () => {
            sections.forEach((section) => observer.unobserve(section));
        };
    }, []);

    // Navigation scroll handler
    useEffect(() => {
        const handleScroll = () => {
            const sections = ["home", "about", "education", "skills", "projects", "experience", "contact"];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // 3D Tilt Effect on Project Card
    const handleMouseMove = (e) => {
        if (!projectCardRef.current) return;
        const rect = projectCardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        setTiltStyle({
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
            transition: "transform 0.1s ease",
        });
    };

    const handleMouseLeave = () => {
        setTiltStyle({
            transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
            transition: "transform 0.5s ease",
        });
    };

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            setIsMenuOpen(false);
        }
    };

    // Skill data
    const skills = {
        frontend: [
            { name: "React JS", icon: "⚛️", level: 85 },
            { name: "HTML5", icon: "🌐", level: 90 },
            { name: "CSS3", icon: "🎨", level: 85 },
            { name: "JavaScript", icon: "🟡", level: 80 },
        ],
        backend: [
            { name: "ASP.NET Web API", icon: "🔷", level: 75 },
            { name: "REST APIs", icon: "🔗", level: 80 },
            { name: "SQL", icon: "🗄️", level: 70 },
        ],
        tools: [
            { name: "MS Excel", icon: "📊", level: 60 },
            { name: "MS Word", icon: "📝", level: 70 },
            { name: "React Router", icon: "🧭", level: 80 },
        ],
    };

    // Project data
    const projects = [
        {
            title: "Old Exam Repository & Quiz",
            tech: "React JS · ASP.NET Web API · CSS · Local Storage",
            description:
                "Dual-role web application for Students and Teachers to manage past papers and quizzes. Features paper filtering by Board, Class, Subject, Chapter, and Topic with full CRUD operations.",
            highlights: [
                "Role-based functionality with RESTful API communication",
                "React Hooks (useState, useEffect) for state management",
                "Quiz creation and management with complete CRUD",
            ],
            icon: "📚",
            screenshots: [
                { src: "/images/student-home.png", label: "Student Home" },
                { src: "/images/paper-filter.png", label: "Paper Filter" },
                { src: "/images/quiz.png", label: "Quiz Attempt" },
                { src: "/images/teacher-dashboard.png", label: "Teacher Dashboard" },
                { src: "/images/create-quiz.png", label: "Create Quiz" },
            ],
        },
    ];

    // Experience data
    const experiences = [
        {
            title: "BS Computer Science Graduate | Web Developer",
            duration: "2022 - 2026",
            description:
                "Developed full-stack applications with React JS and ASP.NET Web API. Focused on building efficient, user-friendly applications with strong problem-solving abilities.",
        },
    ];

    // Education data
    const education = [
        {
            degree: "Bachelor of Science in Computer Science",
            institution: "Barani Institute of Information and Technology",
            duration: "2022 - 2026",
            cgpa: "CGPA: 3.02",
        },
        {
            degree: "Intermediate in Computer Science",
            institution: "Punjab College, Ayub Park Campus, Rawalpindi",
            duration: "2019 - 2021",
        },
    ];

    return (
        <div className="portfolio-wrapper">
            {/* ===== NAVIGATION ===== */}
            <nav className="navbar">
                <div className="nav-container">
                    <div className="logo" onClick={() => scrollToSection("home")}>
                        <span className="logo-text">MI</span>
                        <span className="logo-full">Mohsin Iqbal</span>
                    </div>

                    <div className={`nav-links ${isMenuOpen ? "active" : ""}`}>
                        {["home", "about", "education", "skills", "projects", "experience", "contact"].map(
                            (item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item)}
                                    className={`nav-link ${activeSection === item ? "active" : ""}`}
                                >
                                    {item.charAt(0).toUpperCase() + item.slice(1)}
                                </button>
                            )
                        )}
                    </div>

                    <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </button>
                </div>
            </nav>

            {/* ===== HOME / HERO ===== */}
            <section id="home" className="section hero-section">
                {/* Particle Background */}
                <div className="particles">
                    {[...Array(25)].map((_, i) => (
                        <div key={i} className="particle" style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDuration: `${10 + Math.random() * 20}s`,
                            animationDelay: `${Math.random() * 10}s`,
                            width: `${2 + Math.random() * 5}px`,
                            height: `${2 + Math.random() * 5}px`,
                            background: `rgba(${100 + Math.random() * 155}, ${100 + Math.random() * 155}, 255, ${0.2 + Math.random() * 0.4})`,
                        }}></div>
                    ))}
                </div>

                <div className="hero-bg">
                    <div className="hero-bg-circle circle1"></div>
                    <div className="hero-bg-circle circle2"></div>
                    <div className="hero-bg-circle circle3"></div>
                    <div className="hero-bg-circle circle4"></div>
                </div>
                <div className="container hero-container">
                    <div className="hero-content">
                        <div className="hero-badge">🚀 Welcome to my portfolio</div>
                        <h1 className="hero-title">
                            I'm <span className="highlight">Mohsin Iqbal</span>
                        </h1>
                        <p className="hero-subtitle">
                            BS Computer Science Graduate | <span className="typing-cursor">{typedText}</span>
                        </p>
                        <p className="hero-description">
                            Passionate about building efficient, user-friendly web applications
                            with modern technologies. Experienced in React, ASP.NET, and database systems.
                        </p>
                        <div className="hero-buttons">
                            <button className="btn-primary btn-neon" onClick={() => scrollToSection("contact")}>
                                ✉️ Get In Touch
                            </button>
                            <button className="btn-secondary btn-glow" onClick={() => scrollToSection("projects")}>
                                🚀 View Projects
                            </button>
                            <a 
                                href="/mohsin-iqbal-resume.pdf" 
                                download 
                                className="btn-primary btn-neon" 
                                style={{ background: '#2d3748', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}
                            >
                                📄 Download CV
                            </a>
                        </div>
                        <div className="hero-contact-info">
                            <span>📧 mohsiniqbal0231938@gmail.com</span>
                            <span>📱 +92-313-5333749</span>
                            <span>📍 Rawalpindi, Pakistan</span>
                        </div>
                    </div>
                    <div className="hero-avatar">
                        <div className="avatar-circle avatar-glow">
                            <img 
                                src="/images/profile-pic.png" 
                                alt="Mohsin Iqbal" 
                                className="profile-img"
                            />
                        </div>
                        {/* ----- ENHANCED FLOATING TAGS (CLOSER TO AVATAR) ----- */}
                        <div className="floating-tag tag1">⚛️ React</div>
                        <div className="floating-tag tag2">🔷 .NET</div>
                        <div className="floating-tag tag3">🗄️ SQL</div>
                    </div>
                </div>
                <div className="scroll-indicator">
                    <span>Scroll</span>
                    <div className="scroll-line"></div>
                </div>
            </section>

            {/* ===== ABOUT ===== */}
            <section id="about" className="section about-section">
                <div className="container">
                    <div className={`section-header ${isVisible["about"] ? "visible" : ""}`}>
                        <span className="section-tag">About Me</span>
                        <h2>Who I Am</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className={`about-content ${isVisible["about"] ? "visible" : ""}`}>
                        <div className="about-text">
                            <p>
                                I'm a <strong>BS Computer Science graduate</strong> with a strong interest in
                                Web Development, IT Support, and Database Systems. I have experience developing
                                a full-stack Final Year Project using <strong>React JS</strong> and{" "}
                                <strong>ASP.NET Web API</strong>, along with HTML, CSS, and JavaScript for
                                frontend development.
                            </p>
                            <p>
                                I'm familiar with SQL databases, REST APIs, and CRUD operations. Skilled in
                                system troubleshooting, software installation, and technical support fundamentals.
                                I bring strong problem-solving abilities with a focus on building and maintaining
                                efficient and user-friendly applications.
                            </p>
                            <div className="about-stats">
                                <div className="stat">
                                    <span className="stat-number">3+</span>
                                    <span className="stat-label">Projects Completed</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number">4</span>
                                    <span className="stat-label">Tech Stack</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number">1</span>
                                    <span className="stat-label">Major Project</span>
                                </div>
                            </div>
                        </div>
                        <div className="about-card">
                            <div className="about-card-inner">
                                <div className="about-card-item">
                                    <span className="card-icon">🎓</span>
                                    <div>
                                        <h4>Education</h4>
                                        <p>BS Computer Science</p>
                                    </div>
                                </div>
                                <div className="about-card-item">
                                    <span className="card-icon">💼</span>
                                    <div>
                                        <h4>Experience</h4>
                                        <p>Web Developer</p>
                                    </div>
                                </div>
                                <div className="about-card-item">
                                    <span className="card-icon">🌍</span>
                                    <div>
                                        <h4>Languages</h4>
                                        <p>Urdu · English</p>
                                    </div>
                                </div>
                                <div className="about-card-item">
                                    <span className="card-icon">🏆</span>
                                    <div>
                                        <h4>CGPA</h4>
                                        <p>3.02 / 4.00</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== EDUCATION ===== */}
            <section id="education" className="section education-section">
                <div className="container">
                    <div className={`section-header ${isVisible["education"] ? "visible" : ""}`}>
                        <span className="section-tag">Education</span>
                        <h2>My Academic Journey</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className={`education-timeline ${isVisible["education"] ? "visible" : ""}`}>
                        {education.map((edu, index) => (
                            <div key={index} className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <div className="timeline-header">
                                        <h3>{edu.degree}</h3>
                                        <span className="timeline-date">{edu.duration}</span>
                                    </div>
                                    <p className="timeline-institution">{edu.institution}</p>
                                    {edu.cgpa && <span className="timeline-cgpa">{edu.cgpa}</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== SKILLS ===== */}
            <section id="skills" className="section skills-section">
                <div className="container">
                    <div className={`section-header ${isVisible["skills"] ? "visible" : ""}`}>
                        <span className="section-tag">Skills</span>
                        <h2>My Expertise</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className={`skills-grid ${isVisible["skills"] ? "visible" : ""}`}>
                        <div className="skills-category glass-card">
                            <h3>
                                <span className="category-icon">🎨</span> Frontend
                            </h3>
                            {skills.frontend.map((skill, idx) => (
                                <div key={idx} className="skill-item">
                                    <div className="skill-info">
                                        <span className="skill-icon">{skill.icon}</span>
                                        <span className="skill-name">{skill.name}</span>
                                        <span className="skill-percent">{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar">
                                        <div
                                            className="skill-bar-fill"
                                            style={{
                                                width: `${skill.level}%`,
                                                background: `linear-gradient(90deg, #6C63FF, #a78bfa)`,
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="skills-category glass-card">
                            <h3>
                                <span className="category-icon">🔧</span> Backend & Database
                            </h3>
                            {skills.backend.map((skill, idx) => (
                                <div key={idx} className="skill-item">
                                    <div className="skill-info">
                                        <span className="skill-icon">{skill.icon}</span>
                                        <span className="skill-name">{skill.name}</span>
                                        <span className="skill-percent">{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar">
                                        <div
                                            className="skill-bar-fill"
                                            style={{
                                                width: `${skill.level}%`,
                                                background: `linear-gradient(90deg, #3b82f6, #60a5fa)`,
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="skills-category glass-card">
                            <h3>
                                <span className="category-icon">🛠️</span> Tools & Others
                            </h3>
                            {skills.tools.map((skill, idx) => (
                                <div key={idx} className="skill-item">
                                    <div className="skill-info">
                                        <span className="skill-icon">{skill.icon}</span>
                                        <span className="skill-name">{skill.name}</span>
                                        <span className="skill-percent">{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar">
                                        <div
                                            className="skill-bar-fill"
                                            style={{
                                                width: `${skill.level}%`,
                                                background: `linear-gradient(90deg, #f59e0b, #fbbf24)`,
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== PROJECTS ===== */}
            <section id="projects" className="section projects-section">
                <div className="container">
                    <div className={`section-header ${isVisible["projects"] ? "visible" : ""}`}>
                        <span className="section-tag">Projects</span>
                        <h2>Featured Work</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className={`projects-grid ${isVisible["projects"] ? "visible" : ""}`}>
                        {projects.map((project, index) => (
                            <div 
                                key={index} 
                                className="project-card glass-card tilt-card"
                                ref={projectCardRef}
                                onMouseMove={handleMouseMove}
                                onMouseLeave={handleMouseLeave}
                                style={tiltStyle}
                            >
                                <div className="project-screenshots">
                                    {project.screenshots.map((img, idx) => (
                                        <div key={idx} className="screenshot-item">
                                            <img src={img.src} alt={img.label} />
                                            <span className="screenshot-label">{img.label}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="project-icon">{project.icon}</div>
                                <h3>{project.title}</h3>
                                <p className="project-tech">{project.tech}</p>
                                <p className="project-desc">{project.description}</p>
                                <ul className="project-highlights">
                                    {project.highlights.map((h, i) => (
                                        <li key={i}>▹ {h}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== EXPERIENCE ===== */}
            <section id="experience" className="section experience-section">
                <div className="container">
                    <div className={`section-header ${isVisible["experience"] ? "visible" : ""}`}>
                        <span className="section-tag">Experience</span>
                        <h2>Work Experience</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className={`experience-list ${isVisible["experience"] ? "visible" : ""}`}>
                        {experiences.map((exp, index) => (
                            <div key={index} className="experience-card glass-card">
                                <div className="exp-header">
                                    <h3>{exp.title}</h3>
                                    <span className="exp-date">{exp.duration}</span>
                                </div>
                                <p className="exp-desc">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CONTACT ===== */}
            <section id="contact" className="section contact-section">
                <div className="container">
                    <div className={`section-header ${isVisible["contact"] ? "visible" : ""}`}>
                        <span className="section-tag">Contact</span>
                        <h2>Let's Connect</h2>
                        <div className="section-divider"></div>
                    </div>
                    <div className={`contact-content ${isVisible["contact"] ? "visible" : ""}`}>
                        <div className="contact-info">
                            <div className="contact-item glass-card">
                                <span className="contact-icon">📧</span>
                                <div>
                                    <h4>Email</h4>
                                    <a href="mailto:mohsiniqbal0231938@gmail.com">
                                        mohsiniqbal0231938@gmail.com
                                    </a>
                                </div>
                            </div>
                            <div className="contact-item glass-card">
                                <span className="contact-icon">📱</span>
                                <div>
                                    <h4>Phone</h4>
                                    <a href="tel:+923133533749">+92-313-5333749</a>
                                </div>
                            </div>
                            <div className="contact-item glass-card">
                                <span className="contact-icon">📍</span>
                                <div>
                                    <h4>Location</h4>
                                    <span>Rawalpindi, Pakistan</span>
                                </div>
                            </div>
                        </div>
                        <div className="contact-message glass-card">
                            <p>
                                I'm always open to new opportunities, collaborations, or just a friendly chat.
                                Feel free to reach out!
                            </p>
                            <div className="contact-social">
                                <a 
                                    href="https://www.linkedin.com/in/mohsin-iqbal-20b86b269/" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="social-link linkedin"
                                >
                                    🔗 LinkedIn
                                </a>
                                <span className="social-placeholder">🌐 GitHub</span>
                                <span className="social-placeholder">🐦 Twitter</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== FOOTER ===== */}
            <footer className="footer">
                <div className="container">
                    <p>
                        &copy; {new Date().getFullYear()} <strong>Mohsin Iqbal</strong>. Built with ❤️ using React
                    </p>
                </div>
            </footer>

            {/* ============================================================ */}
            {/* ===== ZABARDAST CSS (with adjusted floating tags) ===== */}
            {/* ============================================================ */}
            <style jsx>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                .portfolio-wrapper {
                    font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                    background: #0a0a1a;
                    color: #e2e8f0;
                    line-height: 1.6;
                    overflow-x: hidden;
                }

                .container {
                    max-width: 1100px;
                    margin: 0 auto;
                    padding: 0 24px;
                }

                .section {
                    padding: 100px 0 80px;
                    position: relative;
                }

                .glass-card {
                    background: rgba(255, 255, 255, 0.04);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 20px;
                    transition: all 0.3s ease;
                }
                .glass-card:hover {
                    border-color: rgba(167, 139, 250, 0.3);
                    box-shadow: 0 8px 32px rgba(167, 139, 250, 0.08);
                }

                .section-header {
                    text-align: center;
                    margin-bottom: 56px;
                    opacity: 0;
                    transform: translateY(40px);
                    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .section-header.visible {
                    opacity: 1;
                    transform: translateY(0);
                }

                .section-tag {
                    display: inline-block;
                    font-size: 0.75rem;
                    font-weight: 600;
                    letter-spacing: 3px;
                    text-transform: uppercase;
                    color: #a78bfa;
                    background: rgba(167, 139, 250, 0.12);
                    padding: 4px 18px;
                    border-radius: 50px;
                    margin-bottom: 12px;
                    border: 1px solid rgba(167, 139, 250, 0.15);
                }

                .section-header h2 {
                    font-size: 2.6rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #f1f5f9, #a78bfa);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    margin-bottom: 8px;
                }

                .section-divider {
                    width: 70px;
                    height: 4px;
                    background: linear-gradient(90deg, #6C63FF, #a78bfa, #f472b6);
                    border-radius: 4px;
                    margin: 12px auto 0;
                    animation: shimmer 3s ease-in-out infinite;
                    background-size: 200% 100%;
                }

                @keyframes shimmer {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }

                .highlight {
                    background: linear-gradient(135deg, #a78bfa, #6C63FF, #f472b6);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    background-size: 200% 200%;
                    animation: gradientMove 4s ease-in-out infinite;
                }

                @keyframes gradientMove {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }

                .navbar {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    z-index: 1000;
                    background: rgba(10, 10, 26, 0.8);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    padding: 0 24px;
                    height: 72px;
                    display: flex;
                    align-items: center;
                }

                .nav-container {
                    max-width: 1100px;
                    width: 100%;
                    margin: 0 auto;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    cursor: pointer;
                    user-select: none;
                    text-decoration: none;
                    position: relative;
                }

                .logo-text {
                    width: 42px;
                    height: 42px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 800;
                    font-size: 1.1rem;
                    color: #fff;
                    background: linear-gradient(135deg, #6C63FF, #a78bfa);
                    position: relative;
                    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                    box-shadow: 0 0 20px rgba(107, 99, 255, 0.2);
                }
                .logo-text::before {
                    content: '';
                    position: absolute;
                    inset: -3px;
                    border-radius: 14px;
                    background: conic-gradient(from 0deg, #6C63FF, #a78bfa, #f472b6, #6C63FF);
                    background-size: 300% 300%;
                    animation: spinGlow 4s linear infinite;
                    z-index: -1;
                    filter: blur(6px);
                    opacity: 0.4;
                    transition: opacity 0.4s ease;
                }
                .logo:hover .logo-text::before {
                    opacity: 0.8;
                }
                .logo:hover .logo-text {
                    transform: scale(1.08) rotate(-2deg);
                    box-shadow: 0 0 40px rgba(107, 99, 255, 0.4);
                }

                @keyframes spinGlow {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                .logo-full {
                    font-weight: 700;
                    font-size: 1.1rem;
                    color: #f1f5f9;
                    letter-spacing: 0.5px;
                    background: linear-gradient(135deg, #f1f5f9, #a78bfa);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .nav-links {
                    display: flex;
                    gap: 4px;
                    align-items: center;
                }

                .nav-link {
                    background: transparent;
                    border: none;
                    color: #94a3b8;
                    font-size: 0.85rem;
                    font-weight: 500;
                    padding: 8px 18px;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    letter-spacing: 0.3px;
                    position: relative;
                }
                .nav-link:hover {
                    color: #e2e8f0;
                    background: rgba(255, 255, 255, 0.05);
                }
                .nav-link.active {
                    color: #a78bfa;
                    background: rgba(167, 139, 250, 0.12);
                    box-shadow: 0 0 20px rgba(167, 139, 250, 0.05);
                }
                .nav-link.active::after {
                    content: '';
                    position: absolute;
                    bottom: 4px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 20px;
                    height: 2px;
                    background: linear-gradient(90deg, #6C63FF, #a78bfa);
                    border-radius: 4px;
                }

                .menu-toggle {
                    display: none;
                    flex-direction: column;
                    gap: 5px;
                    background: transparent;
                    border: none;
                    cursor: pointer;
                    padding: 6px;
                }
                .menu-toggle .bar {
                    width: 28px;
                    height: 2.5px;
                    background: #e2e8f0;
                    border-radius: 4px;
                    transition: all 0.3s ease;
                }

                .particles {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    pointer-events: none;
                    z-index: 0;
                }
                .particle {
                    position: absolute;
                    border-radius: 50%;
                    animation: floatParticle linear infinite;
                    opacity: 0.4;
                }
                @keyframes floatParticle {
                    0% {
                        transform: translateY(0) translateX(0) scale(1);
                        opacity: 0.2;
                    }
                    50% { opacity: 0.7; }
                    100% {
                        transform: translateY(-110vh) translateX(60px) scale(0);
                        opacity: 0;
                    }
                }

                .hero-section {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    padding: 120px 0 80px;
                    position: relative;
                    overflow: hidden;
                }

                .hero-bg {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    overflow: hidden;
                    z-index: 0;
                }
                .hero-bg-circle {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(80px);
                    opacity: 0.5;
                }
                .circle1 {
                    width: 500px;
                    height: 500px;
                    top: -150px;
                    right: -100px;
                    background: radial-gradient(circle, #6C63FF, transparent 70%);
                }
                .circle2 {
                    width: 400px;
                    height: 400px;
                    bottom: -100px;
                    left: -80px;
                    background: radial-gradient(circle, #f472b6, transparent 70%);
                }
                .circle3 {
                    width: 300px;
                    height: 300px;
                    top: 40%;
                    right: 20%;
                    background: radial-gradient(circle, #a78bfa, transparent 70%);
                }
                .circle4 {
                    width: 200px;
                    height: 200px;
                    top: 10%;
                    left: 10%;
                    background: radial-gradient(circle, #3b82f6, transparent 70%);
                }

                .hero-container {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 60px;
                    align-items: center;
                    position: relative;
                    z-index: 1;
                }

                .hero-content {
                    display: flex;
                    flex-direction: column;
                    gap: 18px;
                }

                .hero-badge {
                    display: inline-block;
                    width: fit-content;
                    font-size: 0.8rem;
                    font-weight: 500;
                    background: rgba(167, 139, 250, 0.1);
                    padding: 6px 20px;
                    border-radius: 50px;
                    color: #a78bfa;
                    border: 1px solid rgba(167, 139, 250, 0.15);
                    backdrop-filter: blur(4px);
                    animation: pulseBadge 3s ease-in-out infinite;
                }
                @keyframes pulseBadge {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.02); box-shadow: 0 0 20px rgba(167, 139, 250, 0.1); }
                }

                .hero-title {
                    font-size: 3.4rem;
                    font-weight: 900;
                    line-height: 1.1;
                    color: #f1f5f9;
                }

                .hero-subtitle {
                    font-size: 1.2rem;
                    font-weight: 500;
                    color: #94a3b8;
                }
                .typing-cursor {
                    color: #a78bfa;
                    border-right: 3px solid #a78bfa;
                    animation: blink 0.8s step-end infinite;
                    padding-right: 4px;
                }
                @keyframes blink {
                    0%, 100% { border-color: #a78bfa; }
                    50% { border-color: transparent; }
                }

                .hero-description {
                    font-size: 1.05rem;
                    color: #cbd5e1;
                    max-width: 480px;
                    line-height: 1.8;
                }

                .hero-buttons {
                    display: flex;
                    gap: 14px;
                    flex-wrap: wrap;
                    margin-top: 4px;
                }

                .btn-primary, .btn-secondary {
                    padding: 14px 34px;
                    border-radius: 50px;
                    font-weight: 600;
                    font-size: 0.9rem;
                    border: none;
                    cursor: pointer;
                    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    position: relative;
                    overflow: hidden;
                }
                .btn-primary {
                    background: linear-gradient(135deg, #6C63FF, #a78bfa);
                    color: #fff;
                    box-shadow: 0 8px 32px rgba(107, 99, 255, 0.25);
                }
                .btn-primary:hover {
                    transform: translateY(-3px) scale(1.02);
                    box-shadow: 0 16px 48px rgba(107, 99, 255, 0.4);
                }
                .btn-secondary {
                    background: rgba(255,255,255,0.05);
                    color: #e2e8f0;
                    border: 1.5px solid rgba(255,255,255,0.1);
                    backdrop-filter: blur(4px);
                }
                .btn-secondary:hover {
                    background: rgba(255,255,255,0.1);
                    border-color: rgba(255,255,255,0.2);
                    transform: translateY(-3px);
                }

                .btn-neon {
                    position: relative;
                }
                .btn-neon::before {
                    content: '';
                    position: absolute;
                    inset: -2px;
                    border-radius: 50px;
                    background: linear-gradient(90deg, #6C63FF, #a78bfa, #f472b6, #6C63FF);
                    background-size: 300% 300%;
                    z-index: -1;
                    animation: neonPulse 3s ease-in-out infinite;
                    filter: blur(8px);
                    opacity: 0.5;
                }
                .btn-neon:hover::before {
                    opacity: 0.9;
                    filter: blur(12px);
                }
                @keyframes neonPulse {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }

                .hero-contact-info {
                    display: flex;
                    gap: 24px;
                    flex-wrap: wrap;
                    font-size: 0.85rem;
                    color: #94a3b8;
                    margin-top: 4px;
                }
                .hero-contact-info span {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }

                .hero-avatar {
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .avatar-circle {
                    width: 250px;
                    height: 250px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.03);
                    border: 2px solid rgba(167, 139, 250, 0.15);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: float 6s ease-in-out infinite;
                    overflow: hidden;
                    position: relative;
                }
                .avatar-glow::before {
                    content: '';
                    position: absolute;
                    inset: -4px;
                    border-radius: 50%;
                    background: conic-gradient(from 0deg, #6C63FF, #a78bfa, #f472b6, #6C63FF);
                    background-size: 300% 300%;
                    animation: spinGlow 5s linear infinite;
                    z-index: -1;
                    filter: blur(10px);
                    opacity: 0.4;
                }
                .avatar-glow:hover::before {
                    opacity: 0.8;
                }

                .profile-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 50%;
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-18px); }
                }

                /* ───── ENHANCED FLOATING TAGS - CLOSER TO AVATAR ───── */
                .floating-tag {
                    position: absolute;
                    padding: 8px 18px;
                    border-radius: 50px;
                    font-size: 0.85rem;
                    font-weight: 700;
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: #fff;
                    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
                    animation: floatTag 5s ease-in-out infinite;
                    letter-spacing: 0.5px;
                    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                    cursor: default;
                    z-index: 2;
                }
                .floating-tag:hover {
                    transform: scale(1.15) !important;
                }

                /* React - top right */
                .tag1 {
                    top: 2%;
                    right: -2%;
                    background: linear-gradient(135deg, rgba(97, 218, 251, 0.3), rgba(0, 150, 255, 0.15));
                    border-color: rgba(97, 218, 251, 0.35);
                    animation-delay: 0s;
                    color: #61dafb;
                    text-shadow: 0 0 30px rgba(97, 218, 251, 0.3);
                    box-shadow: 0 0 40px rgba(97, 218, 251, 0.1);
                }
                .tag1:hover {
                    box-shadow: 0 0 60px rgba(97, 218, 251, 0.3);
                    border-color: rgba(97, 218, 251, 0.6);
                }

                /* .NET - bottom left */
                .tag2 {
                    bottom: 12%;
                    left: -4%;
                    background: linear-gradient(135deg, rgba(107, 99, 255, 0.3), rgba(167, 139, 250, 0.15));
                    border-color: rgba(167, 139, 250, 0.35);
                    animation-delay: 1.6s;
                    color: #a78bfa;
                    text-shadow: 0 0 30px rgba(167, 139, 250, 0.3);
                    box-shadow: 0 0 40px rgba(167, 139, 250, 0.1);
                }
                .tag2:hover {
                    box-shadow: 0 0 60px rgba(167, 139, 250, 0.3);
                    border-color: rgba(167, 139, 250, 0.6);
                }

                /* SQL - middle right */
                .tag3 {
                    top: 50%;
                    right: -6%;
                    background: linear-gradient(135deg, rgba(56, 189, 248, 0.3), rgba(6, 182, 212, 0.15));
                    border-color: rgba(56, 189, 248, 0.35);
                    animation-delay: 3.2s;
                    color: #38bdf8;
                    text-shadow: 0 0 30px rgba(56, 189, 248, 0.3);
                    box-shadow: 0 0 40px rgba(56, 189, 248, 0.1);
                }
                .tag3:hover {
                    box-shadow: 0 0 60px rgba(56, 189, 248, 0.3);
                    border-color: rgba(56, 189, 248, 0.6);
                }

                @keyframes floatTag {
                    0%, 100% {
                        transform: translateY(0px) rotate(0deg);
                    }
                    25% {
                        transform: translateY(-16px) rotate(-2deg);
                    }
                    75% {
                        transform: translateY(-6px) rotate(2deg);
                    }
                }

                .scroll-indicator {
                    position: absolute;
                    bottom: 40px;
                    left: 50%;
                    transform: translateX(-50%);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 6px;
                    color: #64748b;
                    font-size: 0.7rem;
                    letter-spacing: 2px;
                    text-transform: uppercase;
                    z-index: 1;
                }
                .scroll-line {
                    width: 1.5px;
                    height: 40px;
                    background: linear-gradient(180deg, #6C63FF, transparent);
                    animation: scrollPulse 2s ease-in-out infinite;
                }
                @keyframes scrollPulse {
                    0%, 100% { opacity: 1; transform: scaleY(1); }
                    50% { opacity: 0.3; transform: scaleY(0.6); }
                }

                /* ─────────── ABOUT ─────────── */
                .about-section { background: rgba(255,255,255,0.01); }
                .about-content {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 50px;
                    opacity: 0;
                    transform: translateY(40px);
                    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .about-content.visible {
                    opacity: 1;
                    transform: translateY(0);
                }
                .about-text p {
                    color: #cbd5e1;
                    font-size: 1rem;
                    line-height: 1.9;
                    margin-bottom: 16px;
                }
                .about-text strong { color: #a78bfa; }

                .about-stats {
                    display: flex;
                    gap: 40px;
                    margin-top: 24px;
                    padding-top: 24px;
                    border-top: 1px solid rgba(255,255,255,0.05);
                }
                .stat-number {
                    font-size: 2rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #6C63FF, #a78bfa);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                .stat-label { font-size: 0.85rem; color: #94a3b8; }

                .about-card {
                    background: rgba(255,255,255,0.03);
                    backdrop-filter: blur(12px);
                    border-radius: 20px;
                    border: 1px solid rgba(255,255,255,0.05);
                    padding: 28px 24px;
                }
                .about-card-inner {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 16px;
                }
                .about-card-item {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 14px 16px;
                    background: rgba(255,255,255,0.03);
                    border-radius: 14px;
                    transition: all 0.3s ease;
                }
                .about-card-item:hover {
                    background: rgba(255,255,255,0.06);
                    transform: translateY(-2px);
                }
                .card-icon { font-size: 1.6rem; }
                .about-card-item h4 {
                    font-size: 0.75rem;
                    font-weight: 600;
                    color: #94a3b8;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }
                .about-card-item p {
                    font-size: 0.95rem;
                    color: #e2e8f0;
                    font-weight: 500;
                }

                /* ─────────── EDUCATION ─────────── */
                .education-timeline {
                    max-width: 700px;
                    margin: 0 auto;
                    opacity: 0;
                    transform: translateY(40px);
                    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .education-timeline.visible {
                    opacity: 1;
                    transform: translateY(0);
                }
                .timeline-item {
                    display: flex;
                    gap: 24px;
                    padding-bottom: 36px;
                    position: relative;
                    padding-left: 28px;
                    border-left: 2px solid rgba(167, 139, 250, 0.15);
                }
                .timeline-item:last-child { padding-bottom: 0; border-left-color: transparent; }
                .timeline-dot {
                    position: absolute;
                    left: -8px;
                    top: 4px;
                    width: 16px;
                    height: 16px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #6C63FF, #a78bfa);
                    box-shadow: 0 0 20px rgba(107, 99, 255, 0.3);
                }
                .timeline-content {
                    background: rgba(255,255,255,0.03);
                    padding: 20px 24px;
                    border-radius: 16px;
                    border: 1px solid rgba(255,255,255,0.04);
                    width: 100%;
                    backdrop-filter: blur(4px);
                }
                .timeline-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    flex-wrap: wrap;
                    gap: 8px;
                    margin-bottom: 4px;
                }
                .timeline-header h3 {
                    font-size: 1.05rem;
                    font-weight: 600;
                    color: #f1f5f9;
                }
                .timeline-date {
                    font-size: 0.8rem;
                    color: #94a3b8;
                    background: rgba(255,255,255,0.05);
                    padding: 2px 14px;
                    border-radius: 50px;
                }
                .timeline-institution { color: #cbd5e1; font-size: 0.95rem; }
                .timeline-cgpa {
                    display: inline-block;
                    margin-top: 6px;
                    font-size: 0.8rem;
                    font-weight: 600;
                    color: #a78bfa;
                    background: rgba(167, 139, 250, 0.1);
                    padding: 2px 14px;
                    border-radius: 50px;
                }

                /* ─────────── SKILLS ─────────── */
                .skills-section { background: rgba(255,255,255,0.01); }
                .skills-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 32px;
                    opacity: 0;
                    transform: translateY(40px);
                    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .skills-grid.visible { opacity: 1; transform: translateY(0); }
                .skills-category {
                    padding: 28px 24px;
                    border-radius: 20px;
                    background: rgba(255,255,255,0.03);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.04);
                }
                .skills-category h3 {
                    font-size: 1.05rem;
                    font-weight: 600;
                    color: #f1f5f9;
                    margin-bottom: 20px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .category-icon { font-size: 1.2rem; }
                .skill-item { margin-bottom: 16px; }
                .skill-item:last-child { margin-bottom: 0; }
                .skill-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 4px;
                }
                .skill-icon { font-size: 1.1rem; }
                .skill-name {
                    font-size: 0.9rem;
                    font-weight: 500;
                    color: #e2e8f0;
                    flex: 1;
                }
                .skill-percent {
                    font-size: 0.8rem;
                    font-weight: 600;
                    color: #94a3b8;
                }
                .skill-bar {
                    width: 100%;
                    height: 6px;
                    background: rgba(255,255,255,0.06);
                    border-radius: 6px;
                    overflow: hidden;
                }
                .skill-bar-fill {
                    height: 100%;
                    border-radius: 6px;
                    transition: width 1.4s cubic-bezier(0.16, 1, 0.3, 1);
                }

                /* ─────────── PROJECTS ─────────── */
                .projects-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
                    gap: 32px;
                    opacity: 0;
                    transform: translateY(40px);
                    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .projects-grid.visible { opacity: 1; transform: translateY(0); }
                .project-card {
                    padding: 28px 24px;
                    border-radius: 20px;
                    background: rgba(255,255,255,0.03);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.04);
                    transform-style: preserve-3d;
                    will-change: transform;
                    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
                .project-card:hover {
                    border-color: rgba(167, 139, 250, 0.3);
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                }
                .project-screenshots {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 8px;
                    margin-bottom: 20px;
                }
                .screenshot-item {
                    position: relative;
                    border-radius: 10px;
                    overflow: hidden;
                    aspect-ratio: 16/9;
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.05);
                    transition: all 0.3s ease;
                }
                .screenshot-item:hover {
                    transform: scale(1.04);
                    z-index: 2;
                    border-color: rgba(167, 139, 250, 0.3);
                }
                .screenshot-item img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .screenshot-label {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    background: rgba(0,0,0,0.7);
                    backdrop-filter: blur(6px);
                    padding: 4px 8px;
                    font-size: 0.6rem;
                    text-align: center;
                    color: #cbd5e1;
                    font-weight: 500;
                    letter-spacing: 0.3px;
                }
                .project-screenshots .screenshot-item:nth-child(4) { grid-column: 1/2; }
                .project-screenshots .screenshot-item:nth-child(5) { grid-column: 2/3; }

                .project-icon { font-size: 2.4rem; margin-bottom: 8px; display: block; }
                .project-card h3 {
                    font-size: 1.2rem;
                    font-weight: 700;
                    color: #f1f5f9;
                    margin-bottom: 4px;
                }
                .project-tech {
                    font-size: 0.8rem;
                    color: #a78bfa;
                    font-weight: 500;
                    margin-bottom: 12px;
                }
                .project-desc {
                    font-size: 0.95rem;
                    color: #cbd5e1;
                    line-height: 1.8;
                    margin-bottom: 16px;
                }
                .project-highlights {
                    list-style: none;
                    padding: 0;
                }
                .project-highlights li {
                    font-size: 0.9rem;
                    color: #94a3b8;
                    padding: 4px 0;
                    line-height: 1.6;
                }

                /* ─────────── EXPERIENCE ─────────── */
                .experience-list {
                    max-width: 750px;
                    margin: 0 auto;
                    opacity: 0;
                    transform: translateY(40px);
                    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .experience-list.visible { opacity: 1; transform: translateY(0); }
                .experience-card {
                    padding: 28px 32px;
                    border-radius: 20px;
                    background: rgba(255,255,255,0.03);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.04);
                }
                .exp-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin-bottom: 8px;
                }
                .exp-header h3 {
                    font-size: 1.1rem;
                    font-weight: 600;
                    color: #f1f5f9;
                }
                .exp-date {
                    font-size: 0.8rem;
                    color: #94a3b8;
                    background: rgba(255,255,255,0.05);
                    padding: 2px 14px;
                    border-radius: 50px;
                }
                .exp-desc {
                    color: #cbd5e1;
                    font-size: 0.95rem;
                    line-height: 1.8;
                }

                /* ─────────── CONTACT ─────────── */
                .contact-section { background: rgba(255,255,255,0.01); }
                .contact-content {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 50px;
                    opacity: 0;
                    transform: translateY(40px);
                    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .contact-content.visible { opacity: 1; transform: translateY(0); }
                .contact-info {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }
                .contact-item {
                    display: flex;
                    align-items: center;
                    gap: 18px;
                    padding: 18px 24px;
                    border-radius: 16px;
                    background: rgba(255,255,255,0.03);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.04);
                    transition: all 0.3s ease;
                }
                .contact-item:hover {
                    border-color: rgba(167, 139, 250, 0.2);
                    transform: translateX(4px);
                }
                .contact-icon { font-size: 1.6rem; }
                .contact-item h4 {
                    font-size: 0.75rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    color: #94a3b8;
                }
                .contact-item a, .contact-item span {
                    font-size: 0.95rem;
                    color: #e2e8f0;
                    text-decoration: none;
                    font-weight: 500;
                }
                .contact-item a:hover { color: #a78bfa; }
                .contact-message {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 20px;
                    padding: 32px 28px;
                    border-radius: 20px;
                    background: rgba(255,255,255,0.03);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255,255,255,0.04);
                }
                .contact-message p {
                    font-size: 1.05rem;
                    color: #cbd5e1;
                    line-height: 1.8;
                }
                .contact-social {
                    display: flex;
                    gap: 16px;
                    flex-wrap: wrap;
                }
                .social-placeholder {
                    padding: 8px 22px;
                    border-radius: 50px;
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.06);
                    font-size: 0.85rem;
                    color: #94a3b8;
                    cursor: default;
                }
                .social-link {
                    padding: 8px 22px;
                    border-radius: 50px;
                    font-size: 0.85rem;
                    font-weight: 500;
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    transition: all 0.3s ease;
                }
                .social-link.linkedin {
                    background: rgba(0, 119, 181, 0.12);
                    border: 1px solid rgba(0, 119, 181, 0.2);
                    color: #0a66c2;
                }
                .social-link.linkedin:hover {
                    background: rgba(0, 119, 181, 0.2);
                    border-color: #0a66c2;
                    transform: translateY(-2px);
                    box-shadow: 0 8px 30px rgba(0, 119, 181, 0.15);
                }

                /* ─────────── FOOTER ─────────── */
                .footer {
                    padding: 28px 0;
                    border-top: 1px solid rgba(255,255,255,0.04);
                    text-align: center;
                }
                .footer p {
                    font-size: 0.85rem;
                    color: #64748b;
                }
                .footer strong {
                    color: #e2e8f0;
                    font-weight: 600;
                }

                /* ─────────── RESPONSIVE ─────────── */
                @media (max-width: 992px) {
                    .hero-container { grid-template-columns: 1fr; text-align: center; }
                    .hero-description { max-width: 100%; }
                    .hero-buttons { justify-content: center; }
                    .hero-contact-info { justify-content: center; }
                    .hero-avatar { order: -1; }
                    .avatar-circle { width: 190px; height: 190px; }
                    .floating-tag { font-size: 0.7rem; padding: 5px 14px; }
                    .tag1 { top: 0%; right: 0%; }
                    .tag2 { bottom: 5%; left: 0%; }
                    .tag3 { top: 48%; right: -2%; }
                    .about-content { grid-template-columns: 1fr; }
                    .contact-content { grid-template-columns: 1fr; }
                    .projects-grid { grid-template-columns: 1fr; }
                }
                @media (max-width: 768px) {
                    .nav-links {
                        position: fixed;
                        top: 72px;
                        left: 0;
                        right: 0;
                        background: rgba(10,10,26,0.96);
                        backdrop-filter: blur(20px);
                        flex-direction: column;
                        padding: 24px;
                        gap: 4px;
                        transform: translateY(-120%);
                        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                        border-bottom: 1px solid rgba(255,255,255,0.04);
                    }
                    .nav-links.active { transform: translateY(0); }
                    .nav-link { width: 100%; text-align: center; padding: 12px; font-size: 1rem; }
                    .menu-toggle { display: flex; }
                    .hero-title { font-size: 2.4rem; }
                    .section-header h2 { font-size: 1.8rem; }
                    .about-stats { gap: 20px; flex-wrap: wrap; }
                    .about-card-inner { grid-template-columns: 1fr; }
                    .skills-grid { grid-template-columns: 1fr; }
                    .project-screenshots { grid-template-columns: repeat(3,1fr); gap: 6px; }
                    .project-screenshots .screenshot-item:nth-child(4) { grid-column: 1/2; }
                    .project-screenshots .screenshot-item:nth-child(5) { grid-column: 2/3; }
                    .timeline-header { flex-direction: column; }
                    .exp-header { flex-direction: column; }
                    .scroll-indicator { display: none; }
                }
                @media (max-width: 480px) {
                    .hero-title { font-size: 2rem; }
                    .logo-full { display: none; }
                    .contact-item { flex-direction: column; align-items: flex-start; gap: 4px; }
                    .project-screenshots { grid-template-columns: repeat(2,1fr); gap: 4px; }
                    .project-screenshots .screenshot-item:nth-child(4) { grid-column: 1/2; }
                    .project-screenshots .screenshot-item:nth-child(5) { grid-column: 2/3; }
                    .screenshot-label { font-size: 0.5rem; padding: 2px 4px; }
                    .floating-tag { font-size: 0.6rem; padding: 4px 10px; }
                    .tag1 { top: -2%; right: -2%; }
                    .tag2 { bottom: 2%; left: -2%; }
                    .tag3 { top: 46%; right: -6%; }
                }
            `}</style>
        </div>
    );
};

export default mohsinPortfolio;