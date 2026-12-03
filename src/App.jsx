
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Skills from "./pages/Skills";
import CV from "./pages/CV";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Services from "./pages/Services";
import ScrollToTop from "./components/ScrollToTop";


function Home() {
    return (
        <>
            {/* HERO SECTION */}
            <section className="hero-section container">
                <div className="hero-content">

                    <div className="hero-eyebrow">
                        <span className="status-dot"></span>
                        INDEPENDENT SOFTWARE DEVELOPMENT
                    </div>

                    <img
                        className="hero-logo"
                        src={`${import.meta.env.BASE_URL}images/penguzilla-logo.png`}
                        alt="Penguzilla Development Mascot"
                    />

                    <span className="hero-intro">
                        WELCOME TO
                    </span>

                    <h1 className="gradient-text">
                        Penguzilla Development
                    </h1>

                    <h2>
                        Turning Ideas Into Digital Reality.
                    </h2>

                    <p>
                        From custom FiveM resources and Python
                        applications to interactive games and web
                        experiences, I turn creative ideas into
                        functional digital solutions.
                    </p>

                    <div className="hero-specialties">
                        <span>FiveM Development</span>
                        <span>Python Applications</span>
                        <span>Web Development</span>
                        <span>Custom Software</span>
                    </div>

                    <div className="hero-buttons">
                        <a href="#latest-project" className="neon-button">
                            Explore My Work →
                        </a>

                        <a href="#contact" className="neon-button secondary">
                            Get In Touch
                        </a>
                    </div>

                </div>
            </section>

            {/* LATEST COMPLETED PROJECT */}
            <section id="latest-project" className="section container">

                <div className="section-heading">
                    <span className="section-label">
                        LATEST COMPLETED PROJECT
                    </span>

                    <h2>
                        Built With <span className="gradient-text">
                            Passion.
                        </span>
                    </h2>

                    <p>
                        A closer look at my latest completed development
                        project and the work that goes into bringing
                        an idea to life.
                    </p>
                </div>

                <article className="latest-project glass-card">

                    <div className="latest-project-content">

                        <span className="project-category">
                            FiveM Development
                        </span>

                        <h3>
                            Penguzilla Alcohol Making System
                        </h3>

                        <span className="project-status">
                            <span className="status-dot"></span>
                            Completed
                        </span>

                        <p>
                            A feature-rich brewing and distilling system
                            designed to bring an entirely new production
                            experience to FiveM roleplay servers.
                        </p>

                        <ul className="latest-project-features">
                            <li>Interactive harvesting and ingredient gathering</li>
                            <li>Fermentation, ageing and production systems</li>
                            <li>Custom Brewer's Tablet</li>
                            <li>Interactive production minigames</li>
                            <li>Persistent equipment and production racks</li>
                        </ul>

                        <a
                            href="/projects/alcohol-making"
                            className="neon-button"
                        >
                            Explore This Project →
                        </a>

                    </div>

                    <div className="latest-project-visual">
                        <div className="project-visual-glow"></div>
                        <img
                            src={`${import.meta.env.BASE_URL}images/alcohol-maker-showcase.png`}
                            alt="Penguzilla Alcohol Making System showcase"
                        />
                    </div>

                </article>

                <div className="homepage-project-link">
                    <a href="/projects" className="text-link">
                        Explore All Projects →
                    </a>
                </div>

            </section>

            {/* DEVELOPMENT SERVICES */}
            <section className="section container homepage-services">

                <div className="section-heading">
                    <span className="section-label">
                        WHAT I DO
                    </span>

                    <h2>
                        Turning Concepts Into <span className="gradient-text">
                            Creations.
                        </span>
                    </h2>

                    <p>
                        Different technologies, different challenges,
                        one goal: building useful and engaging
                        digital experiences.
                    </p>
                </div>

                <div className="homepage-services-grid">

                    <article className="glass-card homepage-service-card">
                        <div className="homepage-service-icon">🎮</div>
                        <h3>FiveM Development</h3>
                        <p>
                            Custom scripts, gameplay systems,
                            interactive resources and roleplay
                            experiences.
                        </p>
                        <a href="/services">Explore Services →</a>
                    </article>

                    <article className="glass-card homepage-service-card">
                        <div className="homepage-service-icon">💻</div>
                        <h3>Application Development</h3>
                        <p>
                            Python applications, desktop software
                            and interactive standalone projects.
                        </p>
                        <a href="/projects">Explore Projects →</a>
                    </article>

                    <article className="glass-card homepage-service-card">
                        <div className="homepage-service-icon">🌐</div>
                        <h3>Web Development</h3>
                        <p>
                            Modern websites, responsive interfaces
                            and web-based digital solutions.
                        </p>
                        <a href="/services">Explore Services →</a>
                    </article>

                    <article className="glass-card homepage-service-card">
                        <div className="homepage-service-icon">💡</div>
                        <h3>Custom Solutions</h3>
                        <p>
                            Turning unique ideas and business
                            requirements into practical software.
                        </p>
                        <a href="/contact">Discuss an Idea →</a>
                    </article>

                </div>
            </section>

            {/* ABOUT PREVIEW */}
            <section className="section container">
                <div className="homepage-about glass-card">

                    <div>
                        <span className="section-label">
                            BEHIND THE CODE
                        </span>

                        <h2>
                            Meet the Developer Behind
                            <span className="gradient-text">
                                {" "}Penguzilla.
                            </span>
                        </h2>

                        <p>
                            My journey into development combines
                            creativity, problem-solving and years of
                            experience in business operations and
                            hospitality. I enjoy taking an idea,
                            figuring out how it should work and
                            bringing it to life through code.
                        </p>

                        <a href="/about" className="neon-button secondary">
                            More About Me →
                        </a>
                    </div>

                    <div className="homepage-about-mark">
                        <img
                            src={`${import.meta.env.BASE_URL}images/penguzilla-logo.png`}
                            alt="Penguzilla mascot"
                        />
                    </div>

                </div>
            </section>

            {/* CONTACT PREVIEW */}
            <section id="contact" className="section container">
                <div className="contact-preview glass-card">

                    <span className="section-label">
                        HAVE A PROJECT IN MIND?
                    </span>

                    <h2>
                        Let's Build Something
                        <span className="gradient-text"> Awesome.</span>
                    </h2>

                    <p>
                        Have an idea, a project or a development
                        opportunity? I'd love to hear about it.
                    </p>

                    <a href="mailto:cmerleigh@gmail.com" className="neon-button">
                        Let's Talk →
                    </a>

                </div>
            </section>
        </>
    );
}


function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />

            <div className="app">
                <Navbar />

                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route
                            path="/projects/:projectId"
                            element={<ProjectDetails />}
                        />
                        <Route path="/skills" element={<Skills />} />
                        <Route path="/cv" element={<CV />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
