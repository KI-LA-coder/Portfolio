import "./skills.css";

const skills1 = [
{
    title: "Programming Languages",
    description: <ul>
                        <li>Java</li>
                        <li>Python</li>
                        <li>C</li>
                </ul>
},
];



const skills2 = [
{
    title: "Languages",
    description: <ul>
                        <li>Java</li>
                        <li>Python</li>
                        <li>JavaScript</li>
                        <li>TypeScript</li>
                </ul>
},

{
    title: "Frontend",
    description: <ul>
                        <li>React.js</li>
                        <li>Redux</li>
                        <li>Next.js</li>
                        <li>BootStrap</li>
                        <li>Tailwind CSS</li>
                        <li>HTML5 & CSS3</li>
                </ul>
},

{
    title: "Backend",
    description:<ul>
                        <li>Node.js</li>
                        <li>Express.js</li>
                        <li>Spring Boot</li>
                        <li>FastAPI</li>
                        <li>Rest API</li>
                        <li>Microservices</li>
                        <li>WebSockets</li>
                        <li>Socket.IO</li>
                </ul>
},

{
    title: "DevOps/Cloud",
    description:<ul>
                        <li>Docker</li>
                        <li>Kubernetes</li>
                        <li>Amazon Web Services</li>
                        <li>Azure Cloud</li>
                        <li>Google Cloud Platform</li>
                </ul>
},



{
    title: "AI",
    description:<ul>
                        <li>OpenAI</li>
                        <li>LangChain</li>
                        <li>Pinecone</li>
                        <li>ChromaDB</li>
                        <li>Hugging Face APIs</li>
                </ul>
},

{
    title: "Database",
    description: <ul>
                        <li>MangoDB</li>
                        <li>PostgreSQL</li>
                        <li>MySQL</li>
                </ul>
},

{
    title: "Tools/Platforms",
    description:<ul>
                        <li>Postman</li>
                        <li>VS Code</li>
                        <li>XAMPP</li>
                        <li>PostgresAdmin</li>
                        <li>Git & GitHub</li>
                        <li>DockerHub</li>
                        <li>Jira</li>
                </ul>
}
];



const skills3 = [
{
    title: "Frameworks",
    description: <ul>
                        <li>Tenserflow</li>
                        <li>PyTorch</li>
                        <li>Keras</li>
                        <li>Scikit-learn</li>
                </ul>
},

{
    title: "Version Control",
    description:<ul>
                        <li>Git</li>
                        <li>GitHub</li>
                </ul>
},
];

const skills4 = [
    {
        title:"Containerization",
        description:<ul>
                        <li>Docker</li>
                        <li>Kubernetes</li>
                </ul>
    },

    {
        title:"Cloud Platforms",
        description:<ul>
                        <li>Amazon Web Services</li>
                        <li>Microsoft Azure</li>
                        <li>Google Cloud Platform</li>
                </ul>
    },

    {
        title:"Networking & Security",
        description:<ul>
                        <li>HTTP/HTTPS</li>
                        <li>SSL/TLS</li>
                </ul>
    },

    {
        title:"Version Control",
        description:<ul>
                        <li>Git</li>
                        <li>GitHub</li>
                </ul>
    },
]


function Skills(){
    return (
    <section id="skills">
        <div className="skill-container">
            <h1 className="skills-title"> SKILLS</h1>
            <div className="skills-grid">
                <h1 className="grid-title">Languages</h1>
                {skills1.map((skills1, index) => (
                <div key={index} className="skills-card">
                    <h2>{skills1.title}</h2>
                    <p>{skills1.description}</p>
                </div>
                ))}
            </div>

            <div className="skills-grid">
                <h1 className="grid-title">Web Development</h1>
                {skills2.map((skills2, index) => (
                <div key={index} className="skills-card">
                    <h2>{skills2.title}</h2>
                    <p>{skills2.description}</p>
                </div>
                ))}
            </div>

            <div className="skills-grid">
                <h1 className="grid-title">Machine Language</h1>
                {skills3.map((skills3, index) => (
                <div key={index} className="skills-card">
                    <h2>{skills3.title}</h2>
                    <p>{skills3.description}</p>
                </div>
                ))}
            </div>

            <div className="skills-grid">
                <h1 className="grid-title">DevOps</h1>
                {skills4.map((skills4,index)=>(
                    <div key={index} className="skills-card">
                        <h2>{skills4.title}</h2>
                        <p>{skills4.description}</p>
                    </div>
                ))}
            </div>

        </div>
    </section>
    );
};

export default Skills;
