import './App.css';
import React from 'react';

const Description = () => (
  <div className="description">
    <p>Experienced IT undergraduate with foundational knowledge in programming, web development, and database management. Gained hands-on experience with Django, React, Vite, and SQL through academic projects and coursework. While not yet highly proficient in coding, I am eager to strengthen my skills, learn new technologies, and grow through collaboration and practical experience. Motivated to contribute to real-world projects while continuously improving my technical abilities.</p>
  </div>
);
const NameAndPic = ({ name, title, photo }) => (
  <div className="name-and-pic">
    <img src={photo} alt={name} className="profile-pic" />
    <div className="name-title">
      <h1>{name}</h1>
    </div>
  </div>
);

const Contact = ({ address, phone, email }) => (
  <div className="contact">
    <h2>Contact</h2>
    <div className="contact-content">
      <p>Address: {address}</p>
      <p>Phone: {phone}</p>
      <p>E-mail: {email}</p>
    </div>
  </div>
);

const Skills = ({ skillsList }) => (
  <div className="skills">
    <h2>Skills</h2>
    <div className="skills-content">
      <ul>
        {skillsList.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  </div>
);

const EducationEntry = ({ degree, institution, dates }) => (
  <div className="education-container">
    <div className="education-left-spacer"></div>
    <div className="education-content">
      <h3>{degree}</h3>
      <p>{institution}</p>
      <p>{dates}</p>
    </div>
  </div>
);

const Education = ({ educationHistory }) => (
  <div className="education">
    <h2>Education</h2>
    {educationHistory.map((edu, index) => (
      <EducationEntry
        key={index}
        degree={edu.degree}
        institution={edu.institution}
        dates={edu.dates}
      />
    ))}
  </div>
);

const ExperienceItem = ({ year, title, company, responsibilities }) => (
  <div className="experience-item">
    <div className="experience-year">{year}</div>
    <div className="experience-content-right">
      <h3>{title}</h3>
      <h4>{company}</h4>
      <div className="experience-content">
        <ul>
          {responsibilities.map((resp, index) => (
            <li key={index}>{resp}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const Experience = ({ jobHistory }) => (
  <div className="experience">
    <h2>Experience</h2>
    <div className="experience-container">
      {jobHistory.map((job, index) => (
        <ExperienceItem
          key={index}
          year={job.year}
          title={job.title}
          company={job.company}
          responsibilities={job.responsibilities}
        />
      ))}
    </div>
  </div>
);

function App() {
  const myInfo = {
    name: "Paul Payumo",
    title: "Director of Development Operations",
    photo: "paul.png.jpg", 
  };

  const contactDetails = {
    address: "San Simon",
    phone: "+639459657229",
    email: "jpspayumo.student@ua.edu.ph",
  };

  const coreSkills = [
    "ITS Database Certification holder with foundational knowledge in data systems",
    "Strong in communication and team collaboration",
    "Skilled in problem-solving and critical thinking.",
    "Focused on accuracy, with good documentation and attention to detail",
    
  ];

  const academicBackground = [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "University of the Assumption",
    
    },
    {
      degree: "Humanities and Social Sciences",
      institution: "Dela Paz Libutad High School",
      
    },
  ];

  const workHistory = [
    {
      year: "2025",
      title: "TechKada 2025 Web Developer",
      responsibilities: [
        "Created an educational course website for the TechKada 2025 event.",
        "Used front-end development skills to build a clean and user-friendly design.",
        "Worked with teammates to build and present a fully functional and easy-to-use website."
      ],
    },
    {
      year: "2024",
      title: "Graphic Designer",
      company: "Self-Employed",
      responsibilities: [
        "Used Figma for creating clean and creative design layouts.",
        "Built and managed websites using WordPress, based on client needs."
      ],
    },
    {
      year: "2023 - Current",
      title: "Future IT Professional",
      company: "University of the Assumption",
      responsibilities: [
        "Learning the basics of programming, web development, and databases.",
        "Working on academic projects using Django, React, Vite, and SQL.",
        "Building skills in problem-solving, teamwork, and continuous learning through hands-on practice.",
      ],
    },
  ];

  return (
    <div className="main">
      <div className="left-panel">
        <NameAndPic name={myInfo.name} title={myInfo.title} photo={myInfo.photo} />
        <Contact address={contactDetails.address} phone={contactDetails.phone} email={contactDetails.email} />
        <Skills skillsList={coreSkills} />
      </div>
      <div className="right-panel">
        <Description />
        <Education educationHistory={academicBackground} />
        <Experience jobHistory={workHistory} />
      </div>
    </div>
  );
}

export default App;