import "./work.css";

export default function Work(){
    return(
        <section id="work">
            <div className="work-body">
                <h1 className="body-title">Work Experience</h1>
                <div className="work-grid">
                    <h2 className='work-title'>VantageERP LLC <p className='work-date'>(Aug 2024 - Dec 2024)</p></h2>
                    <div className='work-card'>
                        <h3 className='work-role'> Full time internship for the position of  Full Stack Web Developer.</h3>
                        <div className='work-description'>
                            <ul>
                                <li>Worked with React hooks (useState, useEffect, useContext) for state management. Implemented routing using React Router DOM.</li>
                                <li>Created secure authentication and authorization using JWT (JSON Web Tokens) and bcrypt.js for password hashing.</li>
                                <li>Implemented CRUD operations and data validation.</li>
                                <li>Got a Solid understanding on Socket.io.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className='leadership-body'>
                <h1 className='leadership-title'>Leadership & Achievements</h1>
                <div className='leadership-card'>
                    <ul>
                        <li>Lead  in Google Developer Student Club in the year 2021-2022.</li>
                        <li>Hosted  a Hackathon  during Udhbhav’22 , A National Level Techno-Cultural Fest in the year 2022</li>
                        <li>Conducted a Seminar about  Smart Dustbins in the year 2023.</li>
                        <li>Fourth place  in 48 Hours National level Hackathon on “Energy Conservation and recent trends” conducted at Vidya Jyothi Institute of Technology in the year 2019.</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}


