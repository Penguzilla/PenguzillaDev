
import {
    Gamepad2,
    Code2,
    Globe,
    BriefcaseBusiness,
    Settings,
    Wrench,
    Database,
    Monitor,
    ArrowRight,
    MessageCircle,
    Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

function Services() {
    const services = [
        {
            icon: <Gamepad2 size={30} />,
            title: "FiveM Development",
            description:
                "Custom scripts and server resources designed to enhance gameplay, improve server functionality and create unique player experiences.",
            features: [
                "Custom FiveM scripts and resources",
                "Qbox framework development",
                "Inventory and target system integration",
                "Job and business systems",
                "Server features and gameplay mechanics",
                "Existing resource improvements",
            ],
        },
        {
            icon: <Code2 size={30} />,
            title: "Python & Application Development",
            description:
                "Practical desktop applications and software tools designed to simplify tasks, organise information and solve everyday problems.",
            features: [
                "Custom Python applications",
                "Desktop application development",
                "Application interfaces and UI design",
                "Data management and processing",
                "Application troubleshooting",
                "Feature development and improvements",
            ],
        },
        {
            icon: <Globe size={30} />,
            title: "Website & Web Development",
            description:
                "Modern, responsive websites and web-based solutions that help businesses and individuals establish their digital presence.",
            features: [
                "Responsive website development",
                "React-based websites",
                "Portfolio and showcase websites",
                "Business websites",
                "Website improvements and maintenance",
                "Interactive website features",
            ],
        },
        {
            icon: <BriefcaseBusiness size={30} />,
            title: "Business & Custom Software Solutions",
            description:
                "Technology solutions that consider how people actually work, helping turn business requirements into useful digital tools.",
            features: [
                "Custom business applications",
                "Workflow and process improvements",
                "Data organisation tools",
                "Business-specific software concepts",
                "Requirements analysis",
                "Technical problem solving",
            ],
        },
    ];

    const process = [
        {
            number: "01",
            icon: <MessageCircle size={24} />,
            title: "Discovery",
            description:
                "We discuss your idea, requirements, goals and the problem you want to solve.",
        },
        {
            number: "02",
            icon: <Lightbulb size={24} />,
            title: "Planning",
            description:
                "I explore the requirements and establish a practical approach to the solution.",
        },
        {
            number: "03",
            icon: <Wrench size={24} />,
            title: "Development",
            description:
                "The solution is developed, tested and refined as the project progresses.",
        },
        {
            number: "04",
            icon: <Settings size={24} />,
            title: "Delivery",
            description:
                "The completed work is handed over with an opportunity to discuss future improvements.",
        },
    ];

    return (
        <section className="section container services-page">
            <div className="section-heading">
                <span className="section-label">WHAT I CAN DO FOR YOU</span>
                <h1>
                    Development <span className="gradient-text">Services</span>
                </h1>
                <p>
                    From custom FiveM resources to practical software
                    applications, I create digital solutions built around
                    ideas, requirements and real-world needs.
                </p>
            </div>

            <div className="services-intro glass-card">
                <div className="services-intro-icon">
                    <Monitor size={38} />
                </div>
                <div>
                    <span className="section-label">PENGUZILLA DEVELOPMENT</span>
                    <h2>
                        Turning Ideas Into{" "}
                        <span className="gradient-text">Working Solutions.</span>
                    </h2>
                    <p>
                        Every project starts with understanding what you want
                        to achieve. Whether you need something built from
                        scratch or an existing project improved, the focus
                        is on creating something practical, functional and
                        suited to your requirements.
                    </p>
                </div>
            </div>

            <div className="services-grid">
                {services.map((service) => (
                    <div className="glass-card service-card" key={service.title}>
                        <div className="service-icon">
                            {service.icon}
                        </div>

                        <h2>{service.title}</h2>
                        <p className="service-description">
                            {service.description}
                        </p>

                        <div className="service-divider" />

                        <h3>What this can include</h3>

                        <ul className="service-feature-list">
                            {service.features.map((feature) => (
                                <li key={feature}>
                                    <ArrowRight size={15} />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <Link
                            to="/contact"
                            className="service-enquiry-link"
                        >
                            Discuss a Project
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                ))}
            </div>

            <div className="services-process">
                <div className="section-heading">
                    <span className="section-label">HOW I WORK</span>
                    <h2>
                        From Concept to{" "}
                        <span className="gradient-text">Completion</span>
                    </h2>
                    <p>
                        A straightforward approach that keeps your project
                        focused on its goals.
                    </p>
                </div>

                <div className="services-process-grid">
                    {process.map((step) => (
                        <div className="glass-card service-process-card" key={step.number}>
                            <span className="service-process-number">
                                {step.number}
                            </span>
                            <div className="service-process-icon">
                                {step.icon}
                            </div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="services-custom glass-card">
                <div className="services-custom-icon">
                    <Database size={34} />
                </div>
                <div>
                    <span className="section-label">SOMETHING DIFFERENT IN MIND?</span>
                    <h2>
                        Have a Project That Doesn't Fit a{" "}
                        <span className="gradient-text">Category?</span>
                    </h2>
                    <p>
                        Not every idea fits neatly into a predefined service.
                        If you have a concept, a technical challenge or a
                        problem you'd like to explore, let's have a conversation
                        about what might be possible.
                    </p>
                </div>
            </div>

            <div className="services-bottom glass-card">
                <span className="section-label">LET'S CREATE SOMETHING</span>
                <h2>
                    Your Idea. My <span className="gradient-text">Next Project.</span>
                </h2>
                <p>
                    Tell me what you're looking to build, and let's see
                    how we can bring it to life.
                </p>
                <Link to="/contact" className="neon-button">
                    Start a Conversation
                    <ArrowRight size={18} />
                </Link>
            </div>
        </section>
    );
}

export default Services;
