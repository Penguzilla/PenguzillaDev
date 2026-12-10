
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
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
                        Penguzilla Haircare
                        </h3>

                        <span className="project-status">
                        <span className="status-dot"></span>
                        Completed
                        </span>

                        <p>
                            A stylish and interactive hair customisation
                            system that gives FiveM players the freedom
                            to experiment with temporary hair colours,
                            explore custom hairstyles and save their
                            favourite looks.
                        </p>

                    <ul className="latest-project-features">
                        <li>12 temporary hair dye colours</li>
                    <li>Interactive hair washing to restore original colour</li>
                    <li>Reusable Hair Accessories Bag</li>
                    <li>Six personal favourite hairstyle slots</li>
                    <li>Live hairstyle previews and custom neon-purple interface</li>
                    </ul>

                    <Link
                        to="/projects/haircare"
                        className="neon-button"
                    >
                        Explore This Project →
                    </Link>

                    </div>

                <div className="latest-project-visual">
                    <div className="project-visual-glow"></div>
                        <img
                            src={`${import.meta.env.BASE_URL}images/haircare-showcase.png`}
                            alt="Penguzilla Haircare FiveM hair customisation system showcase"
                        />
                    </div>

            </article>


                <div className="homepage-project-link">
                    <Link to="/projects" className="text-link">
                        Explore All Projects →
                    </Link>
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
                        <Route path="/projects/haircare-system" element={<Navigate to="/projects/haircare" replace />} />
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
