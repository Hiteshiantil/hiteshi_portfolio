import imd1 from "../assets/projects/imd-1.png";
import imd2 from "../assets/projects/imd-2.png";
import imd3 from "../assets/projects/imd-3.png";
import imd4 from "../assets/projects/imd-4.png";
import imd5 from "../assets/projects/imd-5.png";

import ctbr1 from "../assets/projects/ctbr-1.png";
import ctbr2 from "../assets/projects/ctbr-2.png";

import feedback1 from "../assets/projects/feedback-1.png";
import feedback2 from "../assets/projects/feedback-2.png";
import feedback3 from "../assets/projects/feedback-3.png";

const projectsData = [
  {
    id: 1,
    title: "MMDRPS Data Supply Portal",
    organization: "India Meteorological Department",

    description:
      "A modern web portal developed to streamline satellite data requests through secure authentication, request management, and an intuitive dashboard.",

    technologies: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "REST API",
      "Git",
    ],

    images: [imd1, imd2, imd3, imd4, imd5],

    github: "",
    demo: "",

    features: [
      "User Authentication",
      "Satellite Data Request Management",
      "Interactive Dashboard",
      "REST API Integration",
      "Responsive UI",
    ],
  },

  {
    id: 2,
    title: "CTBR Digitalization System",
    organization: "CSIR – National Physical Laboratory",

    description:
      "Developed a digital calibration management system to replace manual workflows with automated forms, secure database storage, and report generation.",

    technologies: [
      "Python",
      "Flask",
      "PostgreSQL",
      "JavaScript",
      "Git",
    ],

    images: [ctbr1, ctbr2],

    github: "",
    demo: "",

    features: [
      "Dynamic Multi-Step Forms",
      "PostgreSQL Integration",
      "PDF Report Generation",
      "Form Validation",
    ],
  },

  {
    id: 3,
    title: "Anonymous College Feedback Portal",
    organization: "Academic Project",

    description:
      "A secure web application that enables students to submit anonymous feedback while providing administrators with analytics and moderation tools.",

    technologies: [
      "React",
      "Flask",
      "SQLite",
      "Chart.js",
    ],

    images: [feedback1, feedback2, feedback3],

    github: "",
    demo: "",

    features: [
      "Anonymous Feedback",
      "Admin Dashboard",
      "Data Visualization",
      "Feedback Analytics",
    ],
  },
];

export default projectsData;