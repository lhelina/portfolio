"use client";

import Image from "next/image";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  GraduationCap,
  Code2,
  Globe,
  Database,
  PenTool,
} from "lucide-react";
import { motion } from "framer-motion";
import { Nav } from "@/components/nav";
import { ProjectCard } from "@/components/project-card";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";

export default function Portfolio() {
  const projects = [
    {
      title: "My Mini-Journal",
      description:
        "A personal web-based journal application. Features a creative scrapbook-style interface for capturing daily thoughts with secure database storage.",
      image: "/images/journal.png",
      tech: ["Node.js", "Express", "PostgreSQL", "Bcrypt", "Nodemailer"],
      github: "https://github.com/lhelina/Mini-Journal",
    },
    {
      title: "MiniGit",
      description:
        "A simplified version control system inspired by Git. Implements core functionalities like branching, committing, and tracking changes using C++.",
      image: "/images/minigitpic.jpg",
      tech: ["C++", "File I/O", "Data Structures", "System Design"],
      github: "https://github.com/lhelina/mini-git.project",
    },
    {
      title: "HomeLink Rentals",
      description:
        "A platform connecting homeowners and renters in Ethiopia directly. Designed to eliminate intermediaries and simplify property search in Addis Ababa.",
      image: "/images/home.jpg",
      tech: ["HTML", "CSS", "JavaScript", "UI/UX Design"],
      github: "https://github.com/lhelina/HomeLink-Rentals",
    },
    {
      title: "Blog API Project",
      description:
        "A full-stack blog application demonstrating robust API creation. Users can seamlessly view, add, edit, and delete posts through a clean interface.",
      image: "/images/blog.jpg",
      tech: ["Node.js", "Express.js", "EJS", "RESTful APIs"],
      github: "https://github.com/lhelina/Blog-API-Project",
    },
    {
      title: "World Travel Tracker",
      description:
        "An interactive travel log that highlights visited countries on a world map. Tracks personal journeys and stores data in a persistent PostgreSQL database.",
      image: "/images/world.jpg",
      tech: ["Node.js", "EJS", "PostgreSQL", "Interactive Maps"],
      github: "https://github.com/lhelina/World-travel-tracker",
    },
  ];

  const skillGroups = [
    {
      title: "Frontend",
      icon: <Globe className="w-5 h-5" />,
      skills: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "jQuery",
      ],
    },
    {
      title: "Backend",
      icon: <Database className="w-5 h-5" />,
      skills: [
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "MongoDB",
        "RESTful APIs",
        "Authentication",
      ],
    },
    {
      title: "Languages & Tools",
      icon: <Code2 className="w-5 h-5" />,
      skills: [
        "Java",
        "C++",
        "Python",
        "Git & GitHub",
        "Visual Studio",
        "Postman",
      ],
    },
    {
      title: "Design",
      icon: <PenTool className="w-5 h-5" />,
      skills: ["Figma", "UI/UX Design", "Responsive Web Design", "Prototyping"],
    },
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      <Nav />

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <main className="max-w-5xl mx-auto px-6 pt-24 pb-20 flex flex-col gap-32">
        {/* Hero Section */}
        <section
          id="hero"
          className="flex flex-col md:flex-row items-center gap-12 pt-12"
        >
          <div className="flex-1 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-2"
            >
              <h2 className="text-muted-foreground font-mono text-sm tracking-widest uppercase">
                Available for new projects
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
                Hilina <br />
                Ashenafi
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground leading-relaxed max-w-xl"
            >
              Full Stack Developer & UI Designer based in Addis Ababa. I
              specialize in building polished web experiences with Node.js and
              React, grounded in solid software engineering principles.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Button asChild size="lg" className="rounded-full">
                <a href="#contact">
                  Let's Talk <ArrowUpRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <div className="flex items-center gap-2">
                {[
                  { icon: <Github />, href: "https://github.com/lhelina" },
                  {
                    icon: <Linkedin />,
                    href: "https://www.linkedin.com/in/hilina-ashenafi-105ab6385",
                  },
                  { icon: <Mail />, href: "mailto:hilinaashenafi38@gmail.com" },
                ].map((social, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="icon"
                    className="rounded-full bg-transparent"
                    asChild
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.icon}
                    </a>
                  </Button>
                ))}
              </div>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative w-64 h-64 md:w-80 md:h-80"
          >
            <div className="absolute inset-0 border-2 border-primary/20 rounded-3xl rotate-6" />
            <div className="absolute inset-0 bg-secondary rounded-3xl overflow-hidden -rotate-3 transition-transform hover:rotate-0 duration-500">
              <Image
                src="/images/image.png"
                alt="Hilina Ashenafi"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-32">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3 flex flex-col gap-4 sticky top-32">
              <h2 className="text-3xl font-bold tracking-tight">About Me</h2>
              <div className="h-1 w-12 bg-primary rounded-full" />
            </div>
            <div className="md:w-2/3 flex flex-col gap-8 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a Software Engineering student at{" "}
                <span className="text-foreground font-medium">
                  Addis Ababa University
                </span>{" "}
                with a high level of curiosity for modern technologies. I bridge
                the gap between complex backend logic and intuitive user
                experiences.
              </p>
              <p>
                Currently, I'm exploring{" "}
                <span className="text-foreground font-medium">
                  Artificial Intelligence and Machine Learning
                </span>{" "}
                to understand how these tools can be integrated into the
                software of tomorrow. I enjoy working on both individual and
                team-based projects that provide insight into real-world
                software design and construction.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="flex flex-col gap-1">
                  <span className="text-foreground font-bold text-3xl">5+</span>
                  <span className="text-sm uppercase tracking-wider font-mono">
                    Core Projects
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-32">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-4">
                <h2 className="text-3xl font-bold tracking-tight">
                  Selected Work
                </h2>
                <p className="text-muted-foreground max-w-lg">
                  Some of my software engineering projects and UI design
                  experiments.
                </p>
              </div>
              <Button variant="ghost" className="rounded-full group" asChild>
                <a
                  href="https://github.com/lhelina"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View all on GitHub{" "}
                  <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Button>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, i) => (
                <ProjectCard key={project.title} {...project} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-32">
          <div className="flex flex-col gap-12">
            <h2 className="text-3xl font-bold tracking-tight text-center">
              Toolkit
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skillGroups.map((group, i) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl border border-border bg-card/50 flex flex-col gap-6"
                >
                  <div className="flex items-center gap-3 text-primary">
                    {group.icon}
                    <h3 className="font-bold">{group.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium border border-border/50"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="scroll-mt-32">
          <div className="flex flex-col gap-12">
            <h2 className="text-3xl font-bold tracking-tight">
              Education & Training
            </h2>
            <div className="flex flex-col gap-6">
              {[
                {
                  title: "Bachelor of Software Engineering",
                  org: "Addis Ababa University",
                  period: "2023 – Present",
                  desc: "Focusing on algorithms, systems design, and software lifecycle.",
                  icon: <GraduationCap />,
                },
                {
                  title: "Web & Embedded Systems Trainee",
                  org: "INFNOVA Technologies",
                  period: "2023",
                  desc: "Gained hands-on experience in full-stack web development and hardware-software integration.",
                  icon: <Code2 />,
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative pl-12 before:absolute before:left-[1.35rem] before:top-2 before:bottom-0 before:w-px before:bg-border last:before:hidden"
                >
                  <div className="absolute left-0 top-0 w-11 h-11 rounded-full bg-secondary border border-border flex items-center justify-center z-10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {item.icon}
                  </div>
                  <div className="flex flex-col gap-1 pb-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <span className="text-sm font-mono text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-primary font-medium">{item.org}</p>
                    <p className="text-muted-foreground mt-2 max-w-2xl">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-32">
          <div className="p-8 md:p-12 rounded-[2rem] bg-secondary/30 border border-border flex flex-col gap-12">
            <div className="flex flex-col gap-4 text-center">
              <h2 className="text-4xl font-bold tracking-tight">
                Get in touch
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Have a project in mind or just want to say hi? I'm always open
                to discussing new opportunities and creative ideas.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <p className="text-xl font-bold tracking-tight">Hilina Ashenafi</p>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} — Built with passion in Addis Ababa
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/lhelina"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hilina-ashenafi-105ab6385"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/_lhelina/"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              LeetCode
            </a>
            <a
              href="mailto:hilinaashenafi38@gmail.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
