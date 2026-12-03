
import {
    Code2,
    Lightbulb,
    Target,
    Rocket,
    BriefcaseBusiness,
    Heart,
} from "lucide-react";

function About() {
    const highlights = [
        {
            icon: <Code2 size={25} />,
            title: "Development",
            description:
                "Building applications, custom FiveM resources and web-based solutions.",
        },
        {
            icon: <Lightbulb size={25} />,
            title: "Problem Solving",
            description:
                "Finding practical ways to turn challenges and ideas into working solutions.",
        },
        {
            icon: <Target size={25} />,
            title: "Purpose Driven",
            description:
                "Creating software with usability, functionality and real-world needs in mind.",
        },
        {
            icon: <Rocket size={25} />,
            title: "Always Learning",
            description:
                "Continuously exploring technologies and improving my development skills.",
        },
    ];

    return (
        <section className="section container about-page">
            <div className="section-heading">
                <span className="section-label">GET TO KNOW THE DEVELOPER</span>
                <h1>
                    Behind the <span className="gradient-text">Code</span>
                </h1>
                <p>
                    A little about who I am, what I do and the journey
                    that brought me into software development.
                </p>
            </div>

            <div className="about-intro glass-card">
                <div className="about-intro-content">
                    <span className="section-label">HELLO, I'M MANDY</span>
                    <h2>
                        Developer, Problem Solver &{" "}
                        <span className="gradient-text">Creative Thinker.</span>
                    </h2>
                    <p>
                        I'm an independent software developer and the founder
                        of Penguzilla Development. I enjoy creating digital
                        solutions that combine technical functionality with
                        practical, real-world applications.
                    </p>
                    <p>
                        My development work includes custom FiveM resources,
                        Python applications and web development. I enjoy
                        exploring an idea, understanding the problem behind it
                        and working towards a solution that actually works.
                    </p>
                    <p>
                        For me, development is about more than writing code.
                        It's about building something useful, learning along
                        the way and continually finding better ways to do things.
                    </p>
                </div>

                <div className="about-intro-decoration">
                    <div className="about-code-icon">
                        <Code2 size={76} strokeWidth={1.2} />
                    </div>
                    <span>CREATIVE THINKING</span>
                    <span>TECHNICAL DEVELOPMENT</span>
                    <span>REAL-WORLD SOLUTIONS</span>
                </div>
            </div>

            <div className="about-section">
                <div className="section-heading">
                    <span className="section-label">MY APPROACH</span>
                    <h2>
                        More Than Just <span className="gradient-text">Code</span>
                    </h2>
                    <p>
                        The way I approach development is shaped by curiosity,
                        creativity and a focus on solving problems.
                    </p>
                </div>

                <div className="about-highlights-grid">
                    {highlights.map((item) => (
                        <div className="glass-card about-highlight-card" key={item.title}>
                            <div className="about-highlight-icon">
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="about-section about-journey">
                <div className="about-journey-icon">
                    <BriefcaseBusiness size={30} />
                </div>
                <div>
                    <span className="section-label">MY JOURNEY</span>
                    <h2>
                        Different Experiences.{" "}
                        <span className="gradient-text">One Direction.</span>
                    </h2>
                    <p>
                        My professional background includes hospitality,
                        administration, business operations and customer
                        service. These experiences gave me an understanding
                        of how businesses operate, how people use systems
                        and why good organisation matters.
                    </p>
                    <p>
                        As I moved into software development, I found a way
                        to bring that practical experience together with my
                        interest in technology. Today, I use both perspectives
                        when designing and developing software.
                    </p>
                    <p>
                        I believe understanding the problem is just as
                        important as knowing how to write the code that
                        solves it.
                    </p>
                </div>
            </div>

            <div className="about-section about-values">
                <div className="section-heading">
                    <span className="section-label">WHAT DRIVES ME</span>
                    <h2>
                        Built With <span className="gradient-text">Purpose</span>
                    </h2>
                </div>

                <div className="glass-card about-values-card">
                    <Heart size={30} />
                    <h3>I care about what I create.</h3>
                    <p>
                        Every project is an opportunity to learn, experiment
                        and build something meaningful. I value thoughtful
                        problem-solving, attention to detail and the satisfaction
                        of turning an idea into something people can use.
                    </p>
                </div>
            </div>

            <div className="about-bottom glass-card">
                <h2>
                    Have an idea? Let's build something{" "}
                    <span className="gradient-text">together.</span>
                </h2>
                <p>
                    I'm always interested in exploring new ideas and
                    development opportunities.
                </p>
                <a href="/contact" className="neon-button">
                    Get In Touch
                </a>
            </div>
        </section>
    );
}

export default About;
