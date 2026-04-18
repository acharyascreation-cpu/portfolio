import "./Home.css";
import { useState } from "react";
import { useEffect } from "react";

function Home() {
    const [studentdata, setstudentdata] = useState({});

    useEffect(() => {
        const data = {
            name: "pratheesh Acharya",
            role: "frontend developer",
            age: 20,
            email: "acharyascreation@gmail.com",
            skills: ["html", "css", "js", "react", "figma", "framer", "canva"],
            projects: [
                {
                    name: "web-design",
                    description: "designed a website using framer",
                },
                {
                    name: "react portfolio",
                    description: "developed a personal portfolio website using React",
                }
            ],
            education: "Bachelor of Computer Application",
        };
        setstudentdata(data);
    }, []);

    return (
        <div className="home-container">
            <h1 className="home-title">{studentdata.name}</h1>
            <h3 className="home-subtitle">{studentdata.role}</h3>
            <p>Age: {studentdata.age}</p>

            <div className="resume-grid">
                <div className="resume-column">
                    <div className="resume-section contact-card">
                        <h2>Contact</h2>
                        <p>Email: {studentdata.email}</p>
                    </div>

                    <div className="resume-section">
                        <h2>Projects</h2>
                        <ul>
                            {
                                studentdata.projects?.map((project, index) => (
                                    <li key={index}>
                                        <strong>{project.name}</strong> - {project.description}
                                    </li>
                                ))}
                        </ul>
                    </div>
                </div>

                <div className="resume-column">
                    <div className="resume-section">
                        <h2>Skills</h2>
                        <ul>
                            {
                                studentdata.skills?.map((skill, index) => (
                                    <li key={index}>{skill}</li>
                                ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="resume-section center-card">
                <h2>Education</h2>
                <p>{studentdata.education}</p>
            </div>
        </div>
    );
}

export default Home;