import { useEffect, useState } from 'react';
import './project.css';

const projects = [
  {
    image: '/project/portfolio.jpg',
    title: "Portfolio Website",
    description: "A personal website to showcase my skills and projects.",
    tech: ["React", "CSS", "JavaScript", "UTA Cloud"],
    demo: "#",
    code: "",
  },
  {
    image: '/project/woodedge.png',
    title: "WoodEdge",
    description: "An Online Store for Buying Furniture for House.",
    tech: ["React","Tailwind CSS", "Node.js", "Express.js", "Socket.io", "MySQL"],
    demo: "#",
    code: "",
  },
  {
    image: '/project/chatbox.jfif',
    title: "Chat Application",
    description: "A Real-time chat application where users can chat with each other.",
    tech: ["React", "CSS3", "Node.js", "Express.js", "Socket.io", "MangoDB"],
    demo: "#",
    code: "",
  },
  {
    image: '/project/bazaar.jpg',
    title: "Bazaar",
    description: "An Online Website for Ordering Daily Fresh Food and Fruits from nearby Markets.",
    tech: ["React", "CSS3", "Node.js", "Express.js", "MangoDB"],
    demo: "#",
    code: "",
  },
  {
    image: "/project/salon.jfif",
    title: "Loon",
    description: "An Online Hair-Salon Website where customers can book and manage appointments.",
    tech: ["React", "CSS3", "Node.js", "Express.js", "PostgreSQL"],
    demo: "#",
    code: "",
  },
  {
    image: "/project/Login.jpg",
    title: "Login Page",
    description: "A simple login page for user Authentication using Third party Authentication.",
    tech: ["React", "CSS3", "Node", "Express", "MySQL", "Passport.js", "Google Auth", "Facebook Auth", "GitHub Auth"],
    demo: "#",
    code: "",
  },
];

function Project() {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [setIsVisible]);

  return (
    <section
      id="projects"
      className={`projects-section ${isVisible.projects ? 'visible' : ''}`}
      data-animate
    >
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card"
              style={{ animationDelay: `${(index * 0.2)}s` }}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {(project.tech || []).map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-buttons">
                  <button className="btn-project">View Demo</button>
                  <button className="btn-project-secondary">Source Code</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
