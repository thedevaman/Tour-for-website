import React, { useRef, useState } from "react";
import "animate.css";
import { Github, Linkedin, Mail, Download, ArrowRight, Target } from "lucide-react";
import { Descriptions, Tour } from "antd";

export default function App() {
const [open,setOpen] = useState(true)
const ref1 = useRef(null)
const ref2 = useRef(null)
const ref3 = useRef(null)
const ref4 = useRef(null)

const steps = [
{
  title: "know about me",
  description: "complete info about my qualification and work i done",
  target:()=>ref1.current
  
},
{
  title: "Work I done",
  description: "I created many scalable project, many admin pannel",
  target:()=>ref2.current
}
,{
  title: "Download my CV",
  description: "Know more about me by downloading My CV",
  target:()=>ref3.current
},
{
  title: "Contact",
  description: "You Can contact be by droping a mail or calling :-1234567890",
  target:()=>ref4.current
},
]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold tracking-wide">Aman Kumar Patel</h1>
        <nav className="hidden md:flex gap-8 text-sm text-slate-300">
          <a href="#about" ref={ref1} className="hover:text-white transition">About</a>
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 mt-16 animate__animated animate__fadeIn">
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Hi, I'm <span className="text-indigo-400">Aman</span>
        </h2>
        <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl">
          A passionate Full Stack Developer crafting modern, responsive and
          user-friendly web applications using React, Node.js and Tailwind CSS.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#projects"
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-2xl font-medium shadow-lg transition"
            ref={ref2}
          >
            View Projects <ArrowRight size={18} />
          </a>
          <a
            href="/resume.pdf"
            className="flex items-center gap-2 border border-slate-600 hover:border-indigo-400 px-6 py-3 rounded-2xl font-medium transition"
            ref={ref3}
          >
            Download CV <Download size={18} />
          </a>
        </div>

        <div className="flex gap-6 mt-10 text-slate-400">
          <a href="#" className="hover:text-white transition">
            <Github />
          </a>
          <a href="#" className="hover:text-white transition">
            <Linkedin />
          </a>
          <a href="#" className="hover:text-white transition">
            <Mail />
          </a>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-5xl mx-auto mt-32 px-6 grid md:grid-cols-2 gap-12 items-center animate__animated animate__fadeInUp"
      >
        <div>
          <h3 className="text-3xl font-bold mb-6">About Me</h3>
          <p className="text-slate-300 leading-relaxed">
            I specialize in building scalable web applications with clean UI and
            optimized performance. I enjoy solving real-world problems and
            continuously learning new technologies to stay ahead in the tech
            world.
          </p>
        </div>
        <div className="bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-700">
          <h4 className="text-xl font-semibold mb-4">Tech Stack</h4>
          <ul className="grid grid-cols-2 gap-3 text-slate-300 text-sm">
            <li>⚡ React</li>
            <li>⚡ Node.js</li>
            <li>⚡ Express</li>
            <li>⚡ MongoDB</li>
            <li>⚡ Tailwind CSS</li>
            <li>⚡ JavaScript (ES6+)</li>
          </ul>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="max-w-6xl mx-auto mt-32 px-6 animate__animated animate__fadeInUp"
      >
        <h3 className="text-3xl font-bold text-center mb-12">Featured Projects</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((project) => (
            <div
              key={project}
              className="bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-lg hover:scale-105 transition"
            >
              <h4 className="text-xl font-semibold mb-3">Project {project}</h4>
              <p className="text-slate-400 text-sm mb-4">
                A modern web application built with React and backend
                technologies, focusing on performance and responsive design.
              </p>
              <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">
                View Details →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="max-w-4xl mx-auto mt-32 mb-20 px-6 text-center animate__animated animate__fadeInUp"
      >
        <h3 className="text-3xl font-bold mb-6">Let's Work Together</h3>
        <p className="text-slate-300 mb-8">
          I'm open to freelance, internships, and full-time opportunities.
          Feel free to reach out and let's build something amazing.
        </p>
        <a
          href="mailto:your-email@example.com"
          className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-8 py-3 rounded-2xl font-medium shadow-lg transition"
          ref={ref4}
        >
          Contact Me <Mail size={18} />
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-slate-700 text-slate-500 text-sm">
        © {new Date().getFullYear()} Aman Kumar Patel. All rights reserved.
      </footer>
      <Tour
      open={open}
      steps={steps}
      onClose={()=>setOpen(false)}
      onFinish={()=>setOpen(false)}
      />
    </div>
  );
}
