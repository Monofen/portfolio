"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import { ArrowDownTrayIcon, ArrowUpIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

export default function Home() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <Header />

      <main className="pt-20 max-w-6xl mx-auto px-6">
        {/* Hero */}
        <section id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-4">
              Hi, I'm Krish Adhikari
            </h2>
            <p className="text-xl mb-8">
              BSc (Hons) Computing Student | Backend-Focused Developer
            </p>

            <div className="flex gap-4 justify-center md:justify-start">
              <a href="/cv/Krish_Adhikari_CV.pdf" download className="btn-primary">
                <ArrowDownTrayIcon className="h-5 w-5 inline mr-2" />
                Download CV
              </a>
              <a href="#contact" className="btn-secondary">Contact Me</a>
            </div>

            <div className="mt-8 flex gap-6 justify-center md:justify-start">
              <a href="https://github.com/Monofen" target="_blank" rel="noopener">
                GitHub
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/images/Krish_adhikari.jpg"
              alt="Krish Adhikari"
              className="rounded-full w-80 h-80 object-cover border-8 border-blue-500 shadow-2xl"
            />
          </motion.div>
        </section>

        {/* About */}
        <section id="about" className="py-20">
          <motion.h2 className="text-4xl font-bold text-center mb-12">
            About Me
          </motion.h2>
          <motion.p className="text-lg max-w-3xl mx-auto text-center">
            Highly motivated and detail-oriented BSc (Hons) Computing student with
            a strong passion for software development. Experienced in building
            web applications using Django and Flask, with a solid foundation in
            Python, Java, and C++. Eager to apply academic knowledge and technical
            skills to real-world software problems.
          </motion.p>
        </section>

        {/* Education */}
        <section id="education" className="py-20 bg-gray-100 dark:bg-gray-800 px-5 -mx-5">
          <h2 className="text-4xl font-bold text-center mb-12">Education</h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow">
              <h3 className="text-xl font-semibold">BSc (Hons) Computing</h3>
              <p className="text-gray-600 dark:text-gray-400">
                The British College, Kathmandu
              </p>
              <p className="mt-2 text-sm">
                Affiliated with Leeds Beckett University<br />
                2023 – Present
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow">
              <h3 className="text-xl font-semibold">+2 Science (Physics)</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Uniglobe College, Kathmandu
              </p>
              <p className="mt-2 text-sm">2022</p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow">
              <h3 className="text-xl font-semibold">SLC</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Rarahil Memorial School, Kirtipur
              </p>
              <p className="mt-2 text-sm">2020</p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-20">
          <h2 className="text-4xl font-bold text-center mb-12">Skills</h2>
          <div className="flex flex-wrap gap-4 justify-center max-w-5xl mx-auto">
            {[
              "Django",
              "Flask",
              "Python (Pandas, NumPy)",
              "Java",
              "C / C++",
              "HTML / CSS",
              "SQL",
              "MongoDB",
              "Git & GitHub",
              "Problem Solving",
              "Teamwork",
            ].map((skill) => (
              <span
                key={skill}
                className="px-5 py-2 bg-blue-100 dark:bg-blue-900 rounded-full text-blue-800 dark:text-blue-200 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-20 bg-gray-100 dark:bg-gray-800 px-5 -mx-5">
          <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-6">
              <h3 className="text-2xl font-semibold text-blue-600">
                E-commerce Store (Django)
              </h3>
              <p className="mt-2">
                Online storefront with product listings, user authentication,
                cart, and backend logic.
              </p>
              <a
                href="https://github.com/Monofen/Ecommerce-test-site-using-django"
                target="_blank"
                className="mt-4 inline-block text-blue-600"
              >
                View on GitHub →
              </a>
            </div>

            {/* Project 2 */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-6">
              <h3 className="text-2xl font-semibold text-blue-600">
                Invoice System (C++)
              </h3>
              <p className="mt-2">
                Console-based invoice generator using file handling.
              </p>
              <a
                href="https://github.com/Monofen/Invoice-using-c-and-file-handeling"
                target="_blank"
                className="mt-4 inline-block text-blue-600"
              >
                View on GitHub →
              </a>
            </div>

            {/* Project 3 */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-6">
              <h3 className="text-2xl font-semibold text-blue-600">
                Academic Projects
              </h3>
              <p className="mt-2">
                Flask file manipulation tool and Java graphics manipulation
                project (private repositories as per academic requirements).
              </p>
            </div>
          </div>
        </section>

        {/* Aspiration */}
        <section id="aspiration" className="py-20">
          <h2 className="text-4xl font-bold text-center mb-12">My Aspiration</h2>
          <p className="text-lg max-w-3xl mx-auto text-center">
            To grow as a professional software developer by applying strong
            backend, database, and system logic skills to real-world problems,
            while continuously learning and adapting to modern technologies.
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 bg-gray-100 dark:bg-gray-800">
          <h2 className="text-4xl font-bold text-center mb-12">Contact</h2>

          <p className="text-center text-lg">
            <a href="mailto:krishadhikari098@gmail.com">📧 krishadhikari098@gmail.com</a><br />
            📞 +977-9762447823<br />
            📍 Kathmandu, Kirtipur-4
          </p>
        </section>
      </main>

      <footer className="py-8 bg-gray-900 text-white text-center">
        <p>&copy; {new Date().getFullYear()} Krish Adhikari</p>
        <p className="mt-2">Backend-focused Computing Student</p>
      </footer>

      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700"
        >
          <ArrowUpIcon className="h-6 w-6" />
        </button>
      )}
    </>
  );
}
