"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  MapPin,
  Code,
  Database,
  Zap,
  ArrowRight,
  Palette,
  Monitor,
  Smartphone,
  Github,
  Mail,
  Linkedin,
} from "lucide-react"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex min-h-screen">
        {/* Left Side - Main Content */}
        <div className="flex-1 p-8 lg:p-12 pt-32">
          {/* Navigation */}
          <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 lg:px-12 py-4 bg-black/80 backdrop-blur-md z-50">
            <div className="text-2xl font-bold">Rahul</div>
            <div className="hidden md:flex space-x-8 text-sm">
              <a href="#home" className="text-gray-400 hover:text-white transition-colors">
                Home
              </a>
              <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                Services
              </a>
              <a href="#projects" className="text-gray-400 hover:text-white transition-colors">
                Projects
              </a>
              <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                About
              </a>
            </div>
            <a href="#about">
              <Button className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-700">
                Contact
              </Button>
            </a>

          </nav>

          {/* Hero Section */}
          <div id="home" className="mb-20">
            <div className="flex items-center gap-2 text-gray-400 mb-6">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Greater Noida, India</span>
            </div>

            <h1 className="text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              {"I'm Rahul Raj"}
              <br />
              <span className="text-gray-400">Web Developer</span>
            </h1>

            <p className="text-gray-400 text-lg mb-8 max-w-2xl leading-relaxed">
              I design beautiful and functional websites that give your brand a strong digital presence.
            </p>

            <div className="flex gap-4">
              <Button className="bg-white text-black hover:bg-gray-200 px-8 py-3">Get yours now</Button>
              <Button
                variant="outline"
                className="border-gray-700 text-white hover:bg-gray-800 px-8 py-3 bg-transparent"
              >
                See my works
              </Button>
            </div>
          </div>

          {/* Technologies Section */}
          <div className="mb-20">
            <h3 className="text-gray-400 text-sm mb-8 text-center">Technologies I use</h3>
            <div className="flex flex-wrap justify-center gap-8 text-gray-500">
              <span className="hover:text-white transition-colors cursor-pointer">Java</span>
              <span className="hover:text-white transition-colors cursor-pointer">JavaScript</span>
              <span className="hover:text-white transition-colors cursor-pointer">React</span>
              <span className="hover:text-white transition-colors cursor-pointer">HTML</span>
              <span className="hover:text-white transition-colors cursor-pointer">CSS</span>
              <span className="hover:text-white transition-colors cursor-pointer">Bootstrap</span>
              <span className="hover:text-white transition-colors cursor-pointer">Node</span>
              <span className="hover:text-white transition-colors cursor-pointer">Express</span>
              <span className="hover:text-white transition-colors cursor-pointer">MySQL</span>
              <span className="hover:text-white transition-colors cursor-pointer">MongoDB</span>
              <span className="hover:text-white transition-colors cursor-pointer">GitHub</span>
              <span className="hover:text-white transition-colors cursor-pointer">Vercel</span>
              <span className="hover:text-white transition-colors cursor-pointer">Git</span>
            </div>
          </div>

          {/* Services Section */}
          <div id="services">
            <h2 className="text-4xl font-bold mb-4">My Services</h2>
            <p className="text-gray-400 mb-12 max-w-2xl">
              Explore my range of services designed to go beyond aesthetics. I craft visually appealing and fully
              functional websites tailored to your specific needs and goals.
            </p>

            <Button className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 mb-16">
              Learn More
            </Button>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-gray-900 border-gray-800 p-8 hover:bg-gray-800 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Monitor className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Front-End Dev</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Bringing designs to life with clean, efficient, and optimized code. I build responsive,
                      interactive, and user-friendly web applications using the latest front- end technologies like
                      React.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-900 border-gray-800 p-8 hover:bg-gray-800 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Database className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Back-End Dev</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      I develop robust server-side applications that power dynamic and data-driven websites. From API
                      creation to database management, I ensure your web apps run smoothly and efficiently.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-900 border-gray-800 p-8 hover:bg-gray-800 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Palette className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">UI/UX Design</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      I create intuitive and engaging user interfaces that enhance engagement. My approach focuses on
                      user behavior, accessibility, and aesthetics to deliver a polished digital experience.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-900 border-gray-800 p-8 hover:bg-gray-800 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Performance Optimization</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Slow websites lose visitors! I enhance website speed performance with CSS optimization, caching
                      strategies, and SEO improvements. Ensure your site loads fast and ranks high on search engines.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* About Section */}
          <div id="about" className="mt-32 flex items-center gap-12">
            <div className="w-80 h-96 bg-gray-900 rounded-2xl flex items-center justify-center relative overflow-hidden">
              <div className="w-64 h-80 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-4xl font-bold text-white">RR</span>
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-gray-400 text-sm mb-4">About Me</h3>
              <h2 className="text-4xl font-bold mb-6">{"I'm Rahul, A developer"}</h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                As a budding developer, I love exploring how design and technology come together to create great digital
                experiences.
              </p>
              <Button className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-700">Contact Me</Button>
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-32" id="contact">
            <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
            <p className="text-gray-400 mb-12 max-w-2xl">
              Ready to bring your ideas to life? Let's connect and discuss how we can work together to create something
              amazing.
            </p>

            <div className="flex flex-wrap gap-6">
              <a
                href="https://github.com/ZetstroG2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-lg px-6 py-4 transition-colors group"
              >
                <Github className="w-5 h-5 text-gray-400 group-hover:text-white" />
                <span className="text-gray-300 group-hover:text-white">GitHub</span>
              </a>

              <a
                href="mailto:rahulgu563@gmail.com"
                className="flex items-center gap-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-lg px-6 py-4 transition-colors group"
              >
                <Mail className="w-5 h-5 text-gray-400 group-hover:text-white" />
                <span className="text-gray-300 group-hover:text-white">Email</span>
              </a>

              <a
                href="https://www.linkedin.com/in/rahul-raj-176755258/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-lg px-6 py-4 transition-colors group"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-white" />
                <span className="text-gray-300 group-hover:text-white">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side - Projects Showcase */}
        <div className="w-96 bg-gray-950 p-8 overflow-y-auto">
          {/* Projects Section */}
          <div id="projects" className="mb-12">
            <h3 className="text-xl font-bold mb-8">Projects {"I've"} Created</h3>

            <div className="space-y-6">
              <div className="group cursor-pointer">
                <h4 className="font-bold mb-2 group-hover:text-gray-300 transition-colors">Do-Queue</h4>
                <p className="text-gray-400 text-sm mb-4">
                  A modern task management application built with React and Node.js, featuring real-time updates and
                  intuitive design for better productivity.
                </p>
                <a
                  href="https://precious-cuchufli-c661e5.netlify.app/src/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 text-sm flex items-center gap-2 hover:underline"
                >
                  Link <ArrowRight className="w-4 h-4" />
                </a>

              </div>

              <div className="group cursor-pointer">
                <h4 className="font-bold mb-2 group-hover:text-gray-300 transition-colors">Portfolio Website</h4>
                <p className="text-gray-400 text-sm mb-4">
                  Modern portfolio website showcasing creative design and development skills.
                </p>
                <div className="text-blue-400 text-sm flex items-center gap-2">
                  Link <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* My Skills */}
          <div className="mt-16">
            <h3 className="text-xl font-bold mb-8">My Skills</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Code className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-300">Web Development</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Palette className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-300">UI/UX Design</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Database className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-300">Database Management</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-300">Responsive Design</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-950 border-t border-gray-800 py-6">
        <div className="text-center">
          <p className="text-gray-400 text-sm">© 2025 Copyright reserved by Rahul Raj. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
