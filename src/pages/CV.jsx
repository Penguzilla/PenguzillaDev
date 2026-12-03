
import {
    BriefcaseBusiness,
    GraduationCap,
    Code2,
    Users,
    Download,
    ExternalLink,
    MapPin,
} from "lucide-react";

import { Link } from "react-router-dom";

const experience = [
    {
    company: "Penguzilla Development",
    role: "Founder & Independent Software Developer",
    period: "September 2026 – Present",
    description:
        "Independent development brand focused on creating custom software, FiveM resources and digital solutions.",
    responsibilities: [
        "Design and develop custom FiveM scripts and resources",
        "Develop Python applications and software projects",
        "Build web-based applications and portfolio projects",
        "Troubleshoot, test and refine software",
        "Manage development projects from concept through implementation",
        "Research and integrate technologies to create practical solutions",
    ],
    },
    {
        company: "Fairy Fountains",
        role: "Partner",
        period: "March 2015 – Present",
        description:
            "Partner in a 3D printing company specialising in geeky props and memorabilia, including casting and moulding.",
        responsibilities: [
            "Day-to-day business operations",
            "3D prop fabrication",
            "Sales and social media marketing",
            "Administration and basic bookkeeping",
            "Convention management",
        ],
    },
    {
        company: "EWComputing",
        role: "Senior Administrator",
        period: "October 2013 – December 2015",
    },
    {
        company: "E3 SOLUTIONs",
        role: "Administrator",
        period: "February 2013 – September 2013",
        description: "Responsible for logistics and administrative work.",
    },
    {
        company: "RoyalServe Catering & Cleaning",
        role: "Junior Business Coordinator",
        period: "September 2010 – February 2012",
        description:
            "Worked with tenders, client communication and arranging meetings with the sales team.",
    },
    {
        company: "Sunnyside Park Hotel",
        role: "Banqueting Coordinator",
        period: "October 2008 – April 2009",
    },
    {
        company: "The Ritz-Carlton Hotel Company LLC",
        role: "Conference Concierge",
        period: "October 2007 – July 2008",
        description:
            "Worked in events and gained additional experience in guest services, the gift shop and restaurant.",
    },
    {
        company: "Irene Country Lodge",
        role: "Industry Placement – Various Departments",
        period: "August 2006 – November 2006",
        description:
            "Industry training with rotations through the hotel's operational departments.",
    },
    {
        company: "Burgundy's Waterglen",
        role: "Restaurant Manager",
        period: "May 2005 – October 2005",
    },
];

const education = [
    {
        institution: "HyperionDev",
        qualification:
            "Stellenbosch University Full Stack Web & Software Engineer Bootcamp",
        field: "Information Technology",
        period: "June 2025 – November 2026",
    },
    {
        institution: "Wesleyan University",
        qualification: "Welcome to Schizophrenia Certificate",
        field: "Psychology",
        period: "May 2022 – July 2022",
    },
    {
        institution: "University of Toronto",
        qualification: "Introduction to Psychology",
        field: "Psychology",
        period: "March 2022 – May 2022",
    },
    {
        institution: "University of Cape Town",
        qualification: "UCT Events Management Certificate",
        field: "Hospitality Administration / Management",
        period: "November 2012 – March 2013",
    },
    {
        institution: "IIE Varsity College",
        qualification: "3 Year Diploma",
        field: "Hotel Management",
        period: "2005 – 2007",
    },
];

const strengths = [
    "Software and application development",
    "FiveM scripting and server administration",
    "Debugging and troubleshooting",
    "Business administration and operations",
    "Hospitality and event management",
    "Customer service and client relations",
    "Team coordination and communication",
    "3D printing and prop fabrication",
];

function CV() {
    return (
        <section className="section container cv-page">
            <div className="section-heading">
                <span className="section-label">MY PROFESSIONAL JOURNEY</span>
                <h1>
                    Curriculum <span className="gradient-text">Vitae</span>
                </h1>
                <p>
                    A combination of technical development, business
                    experience, hospitality knowledge and creative work.
                </p>
            </div>

            <div className="cv-profile glass-card">
                <div className="cv-portrait-wrapper">
                    <img
                    src={`${import.meta.env.BASE_URL}images/carin-mandy-portrait.png`}
                    alt="Carin Mandy Botha"
                    className="cv-portrait"
                    />
                </div>

                <div className="cv-profile-content">
                    <span className="section-label">PROFESSIONAL PROFILE</span>
                    <h2>Carin Mandy Botha</h2>
                    <h3>Software Development | Business Operations | Hospitality</h3>

                    <p>
                        I bring together a background in hospitality management,
                        business administration and creative entrepreneurship
                        with my more recent training and work in software
                        development. My experience includes managing business
                        operations, coordinating teams, supporting customers,
                        working with technical systems and developing practical
                        solutions.
                    </p>

                    <p>
                        Having worked across different industries, I value
                        understanding the people, processes and requirements
                        behind a project. This allows me to approach development
                        with both technical curiosity and real-world business
                        awareness.
                    </p>

                    <div className="cv-location">
                        <MapPin size={16} />
                        Pretoria, Gauteng, South Africa
                    </div>
                </div>
            </div>

            <div className="cv-section">
                <div className="cv-section-heading">
                    <div className="cv-section-icon">
                        <BriefcaseBusiness size={24} />
                    </div>
                    <div>
                        <span className="section-label">CAREER HISTORY</span>
                        <h2>Work <span className="gradient-text">Experience</span></h2>
                    </div>
                </div>

                <div className="cv-timeline">
                    {experience.map((job, index) => (
                        <article className="cv-timeline-item" key={job.company}>
                            <div className="cv-timeline-marker"></div>

                            <div className="glass-card cv-experience-card">
                                <div className="cv-entry-top">
                                    <div>
                                        <h3>{job.company}</h3>
                                        <h4>{job.role}</h4>
                                    </div>
                                    <span className="cv-period">{job.period}</span>
                                </div>

                                {job.description && <p>{job.description}</p>}

                                {job.responsibilities && (
                                    <ul className="cv-responsibilities">
                                        {job.responsibilities.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <div className="cv-section">
                <div className="cv-section-heading">
                    <div className="cv-section-icon">
                        <GraduationCap size={24} />
                    </div>
                    <div>
                        <span className="section-label">LEARNING & DEVELOPMENT</span>
                        <h2>Education & <span className="gradient-text">Training</span></h2>
                    </div>
                </div>

                <div className="cv-education-grid">
                    {education.map((item) => (
                        <article className="glass-card cv-education-card" key={item.institution}>
                            <span className="cv-period">{item.period}</span>
                            <h3>{item.institution}</h3>
                            <h4>{item.qualification}</h4>
                            <p>{item.field}</p>
                        </article>
                    ))}
                </div>
            </div>

            <div className="cv-section">
                <div className="cv-section-heading">
                    <div className="cv-section-icon">
                        <Users size={24} />
                    </div>
                    <div>
                        <span className="section-label">WHAT I BRING</span>
                        <h2>Key <span className="gradient-text">Strengths</span></h2>
                    </div>
                </div>

                <div className="cv-strengths glass-card">
                    {strengths.map((strength) => (
                        <div className="cv-strength" key={strength}>
                            <span>✦</span>
                            {strength}
                        </div>
                    ))}
                </div>
            </div>

            <div className="cv-footer glass-card">
                <div>
                    <span className="section-label">WANT TO KNOW MORE?</span>
                    <h2>Let's <span className="gradient-text">Connect</span></h2>
                    <p>
                        Get in touch to discuss a project, development
                        opportunity or collaboration.
                    </p>
                </div>

                    <a
                    href="/documents/Profile.pdf"
                    download="Carin-Mandy-Botha-CV.pdf"
                    className="neon-button secondary"
                    >
                    <Download size={17} />
                    Download CV
                    </a>

                <div className="cv-footer-buttons">
                    <Link to="/contact" className="neon-button">
                        Contact Me
                    </Link>

                    <a
                        href="https://www.linkedin.com/in/carin-mandy-botha-23b8311a"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neon-button secondary"
                    >
                        LinkedIn <ExternalLink size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default CV;
