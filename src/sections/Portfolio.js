import React from 'react';
import './Portfolio.css';
import ProjectCard from '../components/ProjectCard';

// Import your project images
import dengueGuardImage from '../assets/dengue-guard.jpg'; // Make sure filenames match
import sportCenterImage from '../assets/sport-center.jpeg';
import kaviFoodImage from '../assets/kavi-food.png';
import kolonnaStoretrackImage from '../assets/kolonna-storetrack.jpeg';
import sipandchillImage from '../assets/SipandChill.png';

// Define your project data here
const projectData = [
  {
    title: "Dengue Guard Management System",
    role: "UI/UX Engineer, Frontend & Backend Developer, Scrum Master",
    status: "Capstone Project",
    description: "Web-based system for managing dengue patient records with secure authentication and ward management. Capstone project demonstrating full-stack capabilities.",
    technologies: ["React.js", "Node.js", "MongoDB Atlas", "Tailwind CSS"],
    githubLink: "https://github.com/mayuraabhayasinghe/dengue-patient-management-system-grp4.git",
    liveDemoLink: "https://dengueguard.onrender.com/",
    image: dengueGuardImage // Add the image property
  },
  {
    title: "Sport Center Inventory Management System",
    role: "UI/UX Engineer, Frontend & Backend Developer, Scrum Master",
    status: "Completed",
    description: "Comprehensive system for managing sports equipment inventory efficiently with real-time tracking and reporting features.",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    githubLink: "https://github.com/your-username/sport-center-inventory",
    liveDemoLink: "#",
    image: sportCenterImage // Add the image property
  },
  {
    title: "Kavi FooD",
    role: "Full Stack Developer",
    status: "Individual Project",
    description: "Responsive food ordering platform featuring user account management, shopping cart functionality, and seamless ordering experience.",
    technologies: ["React.js", "Tailwind CSS", "Dotnet", "MongoDB"],
    githubLink: "https://github.com/Narmada2001/Kavi_FooD.git",
    liveDemoLink: "#",
    image: kaviFoodImage // Add the image property
  },
  {
    title: "Kolonna StoreTrack",
    role: "UI/UX Engineer, Frontend & Backend Developer, Scrum Master",
    status: "Group Project",
    description: "Digital system to automate store and inventory operations for improved transparency, efficiency, and comprehensive reporting.",
    technologies: ["React.js", "Node.js", "MySQL"],
    githubLink: "https://github.com/your-username/kolonna-storetrack",
    liveDemoLink: "#",
    image: kolonnaStoretrackImage // Add the image property
  },
  {
    title: "Sip and Chill",
    role: "UI/UX Engineer, Frontend Developer",
    status: "Individual Project",
    description: "Web application for a cafe that allows users to browse the menu, place orders, and manage reservations online.",
    technologies: ["React.js", "Tailwind CSS"],
    githubLink: "https://github.com/Narmada2001/SIP-AND-CHILL.git",
    liveDemoLink: "https://sip-and-chill.vercel.app/",
    image: sipandchillImage // Add the image property
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="portfolio-section">
      <div className="section-header">
        <h2>My Portfolio</h2>
        <p>A showcase of projects demonstrating technical expertise and multi-role capabilities</p>
      </div>

      <div className="portfolio-grid">
        {projectData.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;