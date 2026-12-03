
import {
    Code2,
    Server,
    Bug,
    Wrench,
    BriefcaseBusiness,
    Lightbulb,
    ExternalLink,
} from "lucide-react";

import { Link } from "react-router-dom";

const skillGroups = [
    {
        id: "development",
        title: "Programming & Software Development",
        subtitle: "Languages, frameworks and application development",
        icon: Code2,
        featured: true,
        skills: [
            "Python",
            "Lua",
            "Java",
            "JavaScript",
            "HTML",
            "CSS",
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Kivy",
            "PyQt",
        ],
    },
    {
        id: "fivem",
        title: "FiveM & Server Development",
        subtitle: "Custom resources, configuration and server operations",
        icon: Server,
        featured: true,
        skills: [
            "FiveM",
            "Scripting",
            "txAdmin",
            "Server Administration",
            "Server Management",
            "Configuration Management",
            "System Monitoring",
            "File Management",
        ],
    },
    {
        id: "testing",
        title: "Testing & Technical Support",
        subtitle: "Finding problems, improving reliability and supporting users",
        icon: Bug,
        skills: [
            "Debugging",
            "Troubleshooting",
            "Software Testing",
            "Quality Assurance",
            "Problem Solving",
            "Technical Support",
            "Attention to Detail",
            "Critical Thinking",
            "Active Listening",
        ],
    },
    {
        id: "tools",
        title: "Tools & Collaboration",
        subtitle: "Tools and practical skills used throughout development",
        icon: Wrench,
        skills: [
            "Git",
            "GitHub",
            "Trello",
            "Team Collaboration",
            "3D Printing",
            "Prop Fabrication",
            "Microsoft Office",
            "Google Sheets",
        ],
    },
    {
        id: "professional",
        title: "Professional & Industry Knowledge",
        subtitle: "Business, hospitality, administration and customer experience",
        icon: BriefcaseBusiness,
        skills: [
            "Business Requirements",
            "Customer Service",
            "Customer Satisfaction",
            "Customer Satisfaction (CSAT)",
            "Hospitality",
            "Hospitality Industry",
            "Hospitality Management",
            "Hotel Management",
            "Hotel Operations",
            "Restaurants",
            "Banquets",
            "Event Management",
            "Event Planning",
            "Management",
            "Time Management",
            "Budgets",
            "Administration",
            "Office Administration",
            "Data Entry",
            "Sales",
            "Direct Sales",
            "Social Media Marketing",
            "Social Media Content Creation",
            "E-Learning",
        ],
    },
];

function Skills() {
    return (
        <section className="section container skills-page">
            <div className="section-heading">
                <span className="section-label">WHAT I BRING TO THE TABLE</span>

                <h1>
                    My <span className="gradient-text">Skills</span>
                </h1>

                <p>
                    A combination of technical development capabilities,
                    practical problem-solving experience and industry knowledge.
                    I enjoy turning ideas and real-world requirements into
                    useful digital solutions.
                </p>
            </div>

            <div className="skills-intro glass-card">
                <div className="skills-intro-icon">
                    <Lightbulb size={30} />
                </div>

                <div>
                    <h2>More Than Just Code</h2>
                    <p>
                        My experience goes beyond programming. Working with
                        server administration, troubleshooting, business
                        operations and hospitality has helped me understand
                        the people and processes behind the projects I build.
                    </p>
                </div>
            </div>

            <div className="skills-grid">
                {skillGroups.map((group) => {
                    const Icon = group.icon;

                    return (
                        <article
                            className={`glass-card skill-card ${
                                group.featured ? "skill-card-featured" : ""
                            }`}
                            key={group.id}
                        >
                            <div className="skill-card-heading">
                                <div className="skill-icon">
                                    <Icon size={25} />
                                </div>

                                <div>
                                    <h2>{group.title}</h2>
                                    <p>{group.subtitle}</p>
                                </div>
                            </div>

                            <div className="skill-tags">
                                {group.skills.map((skill) => (
                                    <span className="skill-tag" key={skill}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </article>
                    );
                })}
            </div>

            <div className="skills-linkedin glass-card">
                <div>
                    <span className="section-label">LET'S CONNECT</span>
                    <h2>
                        Find Me on{" "}
                        <span className="gradient-text">LinkedIn</span>
                    </h2>
                    <p>
                        Visit my LinkedIn profile to explore my professional
                        background, experience and skill endorsements.
                    </p>
                </div>

                <a
                    href="https://www.linkedin.com/in/carin-mandy-botha-23b8311a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neon-button"
                >
                    View LinkedIn Profile
                    <ExternalLink size={17} />
                </a>
            </div>
        </section>
    );
}

export default Skills;
