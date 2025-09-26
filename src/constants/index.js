import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `Full-stack / platform-minded engineer focused on building reliable, scalable systems and clean user experiences. I work across Java + Spring Boot backends and modern React/Next.js frontends, with real-world experience shipping APIs, automating infra with Terraform/Packer, and deploying to AWS. I love taking ideas from zero → production with strong engineering practices (CI/CD, testing, IaC).`;

export const ABOUT_TEXT = `I'm a software engineer who enjoys owning the full stack—from product UX to backend APIs to cloud infrastructure. Recently, I designed Spring Boot REST services and automated EC2/RDS environments with Terraform/Packer on AWS; before that I shipped workflows and APIs for an automotive client at Capgemini. Toolbelt includes Java, Spring, React/Next.js, Docker, Terraform, MySQL/Postgres/MongoDB, and AWS. When I'm not coding, you'll find me exploring new food spots or playing badminton.`;

export const EXPERIENCES = [
  {
    year: "Sept 2024 – Dec 2024",
    role: "Software Engineer Intern",
    company: "AP-Networks · Boston / Remote",
    description:
      "Built a Contractor Mobilization System: Spring Boot REST APIs with MVC and OOP best practices, backed by MySQL on Amazon RDS. Automated infra with Terraform + GitHub Actions, created Packer AMIs for reproducible EC2 environments, cutting release-time errors ~60% and manual setup ~40%.",
    technologies: [
      "Java",
      "Spring Boot",
      "REST",
      "MySQL (RDS)",
      "AWS (EC2)",
      "Terraform",
      "Packer",
      "GitHub Actions",
      "Shell"
    ],
  },
  {
    year: "Jun 2022 – Jun 2023",
    role: "Software Engineer",
    company: "Capgemini · Pune, IN",
    description:
      "Migrated a legacy approval system to PTC Windchill for a major automotive client, optimizing data mapping for 31M parts from 18k suppliers (−35% data collection/analysis time). Built secure REST APIs, implemented a faster approval workflow using ThingWorx Navigate + Spring Web Flow, and reduced approval cycles from 14 days to 6 hours.",
    technologies: [
      "Java",
      "Spring",
      "REST",
      "PTC Windchill",
      "ThingWorx Navigate",
      "Spring Web Flow",
      "MVC",
      "Unit Testing"
    ],
  },
  {
    year: "Jan 2022 – Apr 2022",
    role: "Software Engineer Intern",
    company: "Capgemini · Pune, IN",
    description:
      "Developed a scalable Hospital Management System with a reusable React component architecture (hooks + Context API), reducing development time ~30%. Wrote unit tests across environments, practiced Agile with JIRA, and resolved 56 high-priority bugs in 3 days.",
    technologies: [
      "React",
      "JavaScript",
      "Java",
      "Testing",
      "JIRA",
      "Git"
    ],
  },
];

export const PROJECTS = [
  {
    title: "Terraform AWS/GCP Infra Automation",
    image: project1,
    description:
      "Infrastructure-as-Code templates for VPC, security groups, and microservice deployments. Automated EC2 provisioning with custom AMIs; CI/CD pipelines validate and apply Terraform via GitHub Actions.",
    technologies: ["Terraform", "AWS", "GCP", "EC2", "VPC", "GitHub Actions"],
  },
  {
    title: "Cloud-Native Image Automation (Packer + CI/CD)",
    image: project2,
    description:
      "Custom machine images on Ubuntu 24.04 LTS using Packer and Docker; embedded MySQL for seamless app spin-up. CI/CD workflows validate, test, and publish images across clouds. Includes a React/Node PWA used to demo the pipeline.",
    technologies: ["Packer", "Docker", "React", "Node.js", "Express", "MySQL", "GitHub Actions"],
  },
  {
    title: "Grad Job Day Reminder",
    image: project3,
    description:
      "Advanced Next.js app with a modern, snappy UI. Uses Redis caching and optimistic UI patterns to keep interactions instant; deployed for personal workflows.",
    technologies: ["Next.js", "Redis", "Tailwind CSS", "Framer Motion", "Vercel"],
  },
  {
    title: "Contractor Mobilization System",
    image: project4,
    description:
      "Production-ready backend for onboarding contractors: Spring Boot REST APIs, MySQL on Amazon RDS, AWS EC2 deployment. Infra codified with Terraform; golden AMIs built via Packer for reproducible environments.",
    technologies: ["Java", "Spring Boot", "MySQL (RDS)", "AWS EC2", "Terraform", "Packer"],
  },
];

export const CONTACT = {
  address: "Boston, Massachusetts",
  phoneNo: "+1 857-576-9785",
  email: "ashay.saoji24@gmail.com, saoji.a@northeastern.edu",
};
``