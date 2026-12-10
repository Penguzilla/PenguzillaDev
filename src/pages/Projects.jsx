
import { useState } from "react";
import { Link } from "react-router-dom";

const categories = [
    "All Projects",
    "FiveM Development",
    "Application Development",
    "Web Development",
    "Other Projects",
];

const projects = [
    {
        id: "fishing-diving",
        title: "Fishing & Diving System",
        category: "FiveM Development",
        description:
            "An immersive FiveM fishing and diving resource featuring interactive fishing, multiple fish species, diverse fishing environments, underwater exploration, XP-based progression, player levels, and a custom tablet interface.",
        status: "Developed",
        technologies: ["Lua", "FiveM", "Qbox", "ox_inventory"],
        video: "https://www.youtube-nocookie.com/embed/BhESNpPF9CQ",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865182",
        image: `${import.meta.env.BASE_URL}images/projects/fishing.png`,
    },

    {
        id: "alcohol-making",
        title: "Alcohol Making System",
        category: "FiveM Development",
        description:
            "An advanced FiveM alcohol production system featuring ingredient harvesting, interactive brewing and distilling, fermentation, ageing, bottle preparation, placeable production racks, a brewer's tablet and a player-driven liquor economy.",
        status: "Developed",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_lib",
            "ox_target",
            "NUI",
        ],
        video: "https://www.youtube-nocookie.com/embed/lGweY-MPY-g",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865190",
        image: `${import.meta.env.BASE_URL}images/projects/alcohol-making.png`,
    },


    {
        id: "plakkie",
        title: "Plakkie Script",
        category: "FiveM Development",
        description:
            "A hilarious South African-inspired FiveM script that lets players launch a giant flip-flop at other players, knocking them to the ground for a few seconds.",
        status: "Developed",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "Player Interactions",
        ],
        video: "https://www.youtube-nocookie.com/embed/8Dj9DCAvr6A",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865186",
        image: `${import.meta.env.BASE_URL}images/projects/plakkie.png`,
    },


    {
        id: "iconix-collectables",
        title: "Iconix Collectables",
        category: "FiveM Development",
        description:
            "A custom FiveM trading card system created exclusively for Iconix RP, featuring collectible character, gang and business cards, binders, player trading and a competitive High-Low card game.",
        status: "Developed",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_lib",
            "ox_target",
            "Custom NUI",
        ],
        video: "https://www.youtube-nocookie.com/embed/hSCTFz2wvvo",
        image: `${import.meta.env.BASE_URL}images/projects/cards.png`,
    },


    {
        id: "litter-collection",
        title: "Litter Collection",
        category: "FiveM Development",
        description:
            "A FiveM cleanup job that sends players to beach and highway locations to collect litter, earn useful inventory resources and receive a cash reward for completing the job.",
        status: "Developed",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_target",
        ],
        video: "https://www.youtube-nocookie.com/embed/Agny0g6bRmY",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865174",
        image: `${import.meta.env.BASE_URL}images/projects/trash.png`,
    },


    {
        id: "grave-robbing",
        title: "Grave Robbing System",
        category: "FiveM Development",
        description:
            "An advanced FiveM grave robbing system featuring interactive digging minigames, four unique grave types, police alerts, cursed encounters, valuable discoveries and a black market doctor.",
        status: "Developed",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_lib",
            "ox_target",
            "Custom Minigames",
        ],
        video: "https://www.youtube-nocookie.com/embed/G0g9VvlUgu8",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865100",
        image: `${import.meta.env.BASE_URL}images/projects/grave.png`,
    },

    {
        id: "haircare-system",
        title: "Haircare System",
        category: "FiveM Development",
        description:
            "A FiveM haircare system that allows players to dye and wash out their hair, with a variety of dye colours as well as being able to style their hair on the go.",
        status: "Developed",
        technologies: [
            "Lua",
            "FiveM",
            "Qbox",
            "ox_inventory",
            "ox_lib",
            "ox_target",
            "Custom Minigames",
        ],
        video: "https://youtu.be/zvA0HHhtELo?si=Xo2N4SiFbeDLk5P3",
        tebex: "https://mr-speeb-scripts.tebex.io/package/7865081",
        image: `${import.meta.env.BASE_URL}images/projects/haircare.png`,
    },


    {
        id: "our-adventure",
        title: "Our Adventure",
        category: "Application Development",
        description:
            "A personalised anniversary adventure game created with Python and Kivy in just three days. Featuring relationship-inspired minigames, interactive storytelling, photographs and personal rewards.",
        status: "Developed",
        technologies: [
            "Python",
            "Kivy",
            "Game Development",
            "Interactive Storytelling",
        ],
        video: "https://www.youtube-nocookie.com/embed/H7CdCm-nZjs",
        image: `${import.meta.env.BASE_URL}images/projects/heart.png`,
    },


    {
        id: "pengu-planner",
        title: "Pengu Planner",
        category: "Application Development",
        description:
            "A personal productivity application concept for managing tasks, projects, ideas and notes across devices.",
        status: "In Development",
        technologies: ["Python", "Kivy"],
        image: `${import.meta.env.BASE_URL}images/projects/planner.png`,
    },
];

function Projects() {
    const [activeCategory, setActiveCategory] = useState("All Projects");

    const filteredProjects =
        activeCategory === "All Projects"
            ? projects
            : projects.filter(
                (project) => project.category === activeCategory
            );

    return (
        <section className="section container projects-page">

            <div className="section-heading">
                <span className="section-label">MY PORTFOLIO</span>

                <h1>
                    My <span className="gradient-text">Projects</span>
                </h1>

                <p>
                    Explore my development work, from custom FiveM
                    resources to applications and creative projects.
                </p>
            </div>

            <div className="project-filters">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={
                            activeCategory === category
                                ? "filter-button active"
                                : "filter-button"
                        }
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="project-grid">
                {filteredProjects.map((project) => (
                    <article
                       className="glass-card project-card"
                        key={project.id}
                        style={{
                            "--project-image": project.image
                            ? `url("${project.image}")`
                            : "none",
                        }}
                    >
                        <span className="project-category">
                            {project.category}
                        </span>

                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <div className="project-technologies">
                            {project.technologies.map((technology) => (
                                <span key={technology}>
                                    {technology}
                                </span>
                            ))}
                        </div>

                        <span className="project-status">
                            <span className="status-dot"></span>
                            {project.status}
                        </span>

                        <Link
                            to={`/projects/${project.id}`}
                            className="neon-button project-view-button"
                        >
                            View Project →
                        </Link>

                        {/* Tebex store link - enable when ready */}
                        {project.tebex && (
                            <a
                                href={project.tebex}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="neon-button secondary"
                            >
                                View on Tebex
                            </a>
                        )}
                    </article>
                ))}
            </div>

        </section>
    );
}

export default Projects;
