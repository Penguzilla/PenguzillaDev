import { useState } from "react";

import {
    Mail,
    MessageCircle,
    Send,
    Code2,
    BriefcaseBusiness,
    Lightbulb,
} from "lucide-react";

const enquiryTypes = [
    "FiveM Development",
    "Python & Application Development",
    "Website & Web Development",
    "Hospitality & Business Software",
    "Collaboration",
    "General Enquiry",
];

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        enquiry: "General Enquiry",
        message: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const subject = encodeURIComponent(
            `${formData.enquiry} - Website Enquiry`
        );

        const body = encodeURIComponent(
            `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Enquiry Type: ${formData.enquiry}\n\n` +
            `Message:\n${formData.message}`
        );

        window.location.href =
            `mailto:cmerleigh@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <section className="section container contact-page">
            <div className="section-heading">
                <span className="section-label">LET'S START A CONVERSATION</span>

                <h1>
                    Get In <span className="gradient-text">Touch</span>
                </h1>

                <p>
                    Have an idea, a project or a problem that needs a digital
                    solution? I'd love to hear about it. Let's explore what
                    we can create together.
                </p>
            </div>

            <div className="contact-intro glass-card">
                <div className="contact-intro-icon">
                    <MessageCircle size={30} />
                </div>

                <div>
                    <h2>Every Great Project Starts With an Idea.</h2>
                    <p>
                        Whether you need a custom FiveM resource, an application,
                        a website or software to support your business, get in
                        touch and tell me what you have in mind.
                    </p>
                </div>
            </div>

            <div className="contact-layout">
                <div className="contact-main">
                    <div className="contact-form-card glass-card">
                        <div className="contact-form-heading">
                            <span className="section-label">SEND AN ENQUIRY</span>
                            <h2>
                                Tell Me About Your{" "}
                                <span className="gradient-text">Project</span>
                            </h2>
                            <p>
                                Fill in the details below and your email
                                application will open with your message ready.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-name">Your Name</label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-email">Your Email</label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-enquiry">
                                    What can I help you with?
                                </label>

                                <select
                                    id="contact-enquiry"
                                    name="enquiry"
                                    value={formData.enquiry}
                                    onChange={handleChange}
                                >
                                    {enquiryTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-message">
                                    Tell Me About Your Project
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me a little about your idea, requirements or project..."
                                    rows="7"
                                    required
                                />
                            </div>

                            <button type="submit" className="neon-button contact-submit">
                                Prepare Email
                                <Send size={17} />
                            </button>

                            <p className="contact-form-note">
                                This form prepares an email on your device.
                                It does not send or store your information on this website.
                            </p>
                        </form>
                    </div>
                </div>

                <aside className="contact-sidebar">
                    <div className="glass-card contact-details-card">
                        <span className="section-label">CONTACT DETAILS</span>
                        <h2>Let's Connect</h2>

                        <a
                            href="mailto:cmerleigh@gmail.com"
                            className="contact-detail-link"
                        >
                            <div className="contact-detail-icon">
                                <Mail size={21} />
                            </div>

                            <div>
                                <span>Email</span>
                                <strong>cmerleigh@gmail.com</strong>
                            </div>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/carin-mandy-botha-23b8311a"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-detail-link"
                        >
                            <div className="contact-detail-icon">
                                <span className="linkedin-icon-text">in</span>
                            </div>

                            <div>
                                <span>LinkedIn</span>
                                <strong>View my profile</strong>
                            </div>
                        </a>

                        <a
                            href="https://mr-speeb-scripts.tebex.io/category/penguzilla-developme"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-detail-link"
                        >
                            <div className="contact-detail-icon">
                                <span className="linkedin-icon-text">in</span>
                            </div>

                            <div>
                                <span>TeBex</span>
                                <strong>View my profile</strong>
                            </div>
                        </a>

                        
                        <a
                            href="https://github.com/Penguzilla"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-detail-link"
                        >
                            <div className="contact-detail-icon">
                                <span className="github-icon-text">GH</span>
                            </div>

                            <div>
                                <span>GitHub</span>
                                <strong>View my repositories</strong>
                            </div>
                        </a>

                        <a
                            href="https://www.fiverr.com/mandybotha/buying?source=avatar_menu_profile"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-detail-link"
                        >
                            <div className="contact-detail-icon">
                                <span style={{ fontWeight: "800" }}>fi</span>
                            </div>

                            <div>
                                <span>Freelance Services</span>
                                <strong>Hire Me on Fiverr</strong>
                            </div>
                        </a>
                        
                    </div>

                    <div className="glass-card contact-services-card">
                        <span className="section-label">WHAT I WORK ON</span>
                        <h2>Areas of Development</h2>

                        <div className="contact-service-item">
                            <Code2 size={20} />
                            <div>
                                <h3>Software Development</h3>
                                <p>Applications, tools and digital solutions.</p>
                            </div>
                        </div>

                        <div className="contact-service-item">
                            <BriefcaseBusiness size={20} />
                            <div>
                                <h3>FiveM Development</h3>
                                <p>Custom resources and server systems.</p>
                            </div>
                        </div>

                        <div className="contact-service-item">
                            <Lightbulb size={20} />
                            <div>
                                <h3>Business Solutions</h3>
                                <p>Software designed around real-world needs.</p>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            <div className="contact-bottom glass-card">
                <h2>
                    Have an idea? Let's make it{" "}
                    <span className="gradient-text">happen.</span>
                </h2>
                <p>
                    No idea is too small to start a conversation.
                </p>
            </div>
        </section>
    );
}

export default Contact;
