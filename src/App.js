import React from "react";
import "./index.css";
import profilePic from "./assets/profile.jpg"; // your photo path

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-700 via-green-600 to-blue-700 text-white font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-green-900 bg-opacity-50 backdrop-blur-md">
        <h1 className="text-2xl font-bold tracking-wide">Prajwal Mohankumar</h1>
        <div className="space-x-4">
          <a href="#about" className="hover:text-blue-300">About</a>
          <a href="#skills" className="hover:text-blue-300">Skills</a>
          <a href="#projects" className="hover:text-blue-300">Projects</a>
          <a href="#contact" className="hover:text-blue-300">Contact</a>
          <a
            href="/Prajwal_Mohankumar_Resume.pdf"
            download
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl shadow-md transition"
          >
            Download Resume
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="flex flex-col md:flex-row items-center justify-center text-center md:text-left px-8 py-16">
        <img
          src={profilePic}
          alt="Prajwal Mohankumar"
          className="w-48 h-48 rounded-full shadow-2xl border-4 border-blue-400 mb-6 md:mb-0 md:mr-10"
        />
        <div>
          <h2 className="text-4xl font-semibold mb-3">Hi, I'm Prajwal Mohankumar 👋</h2>
          <h3 className="text-2xl mb-4 text-blue-300">Junior Java & UI/UX Developer</h3>
          <p className="max-w-xl leading-relaxed text-gray-200">
            I’m from Haveri and a proud graduate of KLE Institute of Technology, Hubli (2025, VTU).
            I developed an IoT-based Agri Bot project aimed at assisting farmers — the backbone of
            our nation. The bot performs automated tasks like seed sowing, irrigation, pesticide
            spraying, land leveling, and digging through a custom-built app interface.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-8 py-16 bg-green-950 bg-opacity-40">
        <h2 className="text-3xl font-semibold mb-6 text-center text-blue-300">Technical Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
          {[
            "Core Java", "OOP", "Collections", "Exception Handling", "JDBC",
            "Hibernate", "Spring Boot", "SQL", "PLSQL", "HTML", "CSS", "JavaScript"
          ].map((skill) => (
            <div key={skill} className="bg-green-800 rounded-xl py-3 px-4 shadow-md hover:scale-105 transition">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-8 py-16">
        <h2 className="text-3xl font-semibold mb-6 text-center text-blue-300">Projects</h2>
        <div className="max-w-4xl mx-auto bg-green-900 bg-opacity-50 rounded-xl p-6 shadow-lg">
          <h3 className="text-2xl font-bold mb-3">Smart Device Console System</h3>
          <p className="text-gray-200 mb-4">
            Designed and implemented a console-based system to manage smart devices
            like Lights, Fans, and ACs dynamically using OOP principles.
            It allows users to toggle device states, display real-time status,
            and calculate total power consumption efficiently.
          </p>
          <a
            href="https://github.com/PrajwalM-2002"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            🔗 View on GitHub
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-8 py-16 bg-green-950 bg-opacity-50 text-center">
        <h2 className="text-3xl font-semibold mb-6 text-blue-300">Contact</h2>
        <p className="mb-4">📞 <strong>Phone:</strong> 9148487009</p>
        <p className="mb-8">📧 <strong>Email:</strong> <a href="mailto:prajwalmohankumarsince2002@gmail.com" className="text-blue-300 hover:underline">prajwalmohankumarsince2002@gmail.com</a></p>

        <button
          onClick={() => window.open("mailto:prajwalmohankumarsince2002@gmail.com")}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-xl shadow-lg transition"
        >
          Send Message
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-center py-4 text-gray-300">
        © {new Date().getFullYear()} Prajwal Mohankumar | Built with 💚 and React
      </footer>
    </div>
  );
}

export default App;
