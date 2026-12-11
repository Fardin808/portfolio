import Image from "next/image";

// TODO: fill in code (GitHub) and demo (live) URLs; buttons appear only when set.
const webProjects = [
  {
    title: "Project Pulse",
    category: "Full-Stack Development",
    points: [
      "Built a project management application with role-based access for Admins and Staff, covering project creation, task assignment, progress tracking and team collaboration.",
      "Implemented task dependencies that unlock automatically once prerequisites are complete and scheduled release dates arrive.",
      "Designed an automated risk detection system covering five categories: overdue tasks, lack of progress, dependency risks, effort estimation anomalies and team workload bottlenecks.",
      "Built Admin and Staff dashboards, task change requests and notifications, backed by RESTful APIs in Express.js and Node.js with MongoDB storage.",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "Vercel"],
    code: "https://github.com/Fardin808/Project-Pulse",
    demo: "https://fardin-project-pulse.vercel.app/",
  },
  {
    title: "Law Firm Management System",
    category: "Full-Stack Development",
    points: [
      "Built a full-stack application centralizing employees, attendance, leave, clients, appointments and legal cases for a law firm.",
      "Automated employee codes, daily attendance generation, and working-hour and late-arrival calculations, with leave balances and approval workflows.",
      "Linked clients, lawyers and appointments to case creation, with payment tracking and automatic outstanding balance calculation.",
      "Built an admin dashboard with JWT authentication and RESTful APIs in Express.js, Node.js and MongoDB.",
    ],
    tech: ["Next.js", "React.js", "TypeScript", "Express.js", "Node.js", "MongoDB", "Mongoose", "Tailwind CSS", "JWT"],
    code: "https://github.com/Fardin808/law_firm",
    demo: "https://fardin-law-firm-client.vercel.app/login",
  },
  {
    title: "Clinic Management System",
    category: "Full-Stack Development · Team Project",
    points: [
      "Developed a full-stack PHP and MySQL clinic management system for appointment scheduling, patient records, doctor management and billing.",
      "Designed the relational MySQL database linking patients, doctors, appointments, rooms and payments, and implemented CRUD operations.",
      "Integrated appointment scheduling, room allocation, emergency services and payment management.",
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    code: "",
    demo: "",
  },
  {
    title: "Services Connect",
    category: "Full-Stack Development · Team Project",
    points: [
      "Contributed to a full-stack marketplace connecting customers with nearby electricians, plumbers, carpenters and housemaids, with English and Bangla interfaces.",
      "Location-based provider discovery with Leaflet maps, ranked by distance, price and completed jobs, plus dynamic tier-based pricing.",
      "Booking workflows with rolling 14-day availability slots, provider accept/reject and recurring weekly or monthly appointments.",
      "Real-time Socket.IO chat, Stripe Checkout with webhooks, email notifications, ratings, complaints and provider analytics dashboards.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    code: "https://github.com/ak-kamal/Services-Connect",
    demo: "https://services-connect-zeta.vercel.app/",
  },
  {
    title: "Farmer Connect",
    category: "Full-Stack Development",
    points: [
      "Developed the frontend and backend of the wholesaler operations module in a MERN-based agricultural marketplace, including produce discovery, purchasing, transport coordination and order tracking.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    code: "",
    demo: "",
  },
];

const otherProjects = [
  {
    title: "Remotely Controlled Robotic Arm",
    category: "Embedded Systems / Robotics",
    description:
      "ESP32-based glove-side control software for a gesture-controlled robotic arm with wireless communication and multiple sensors.",
    tech: ["ESP32", "Arduino", "NRF24L01", "Sensors"],
  },
  {
    title: "Dual Authorization-Based Dam Control",
    category: "IoT / Embedded Systems",
    description:
      "Smart dam control prototype using dual Arduino Uno boards, I2C communication, environmental sensors, servo motors and water pumps.",
    tech: ["Arduino", "I2C", "Embedded C/C++", "Sensors"],
  },
  {
    title: "The Amazing Psychopath",
    category: "Computer Graphics",
    description:
      "Contributed animated text effects, dynamic sky effects and a blood-trail rendering system to a team-built 3D OpenGL game.",
    tech: ["Python", "OpenGL", "PyOpenGL", "GLUT"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight">
            S. M. Hasnat Fardin
          </h1>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-blue-600 transition">
              Home
            </a>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
            <a href="#experience" className="hover:text-blue-600 transition">
              Experience
            </a>
            <a href="#projects" className="hover:text-blue-600 transition">
              Projects
            </a>
            <a href="#research" className="hover:text-blue-600 transition">
              Research
            </a>
            <a href="#skills" className="hover:text-blue-600 transition">
              Skills
            </a>
            <a href="#education" className="hover:text-blue-600 transition">
              Education
            </a>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="min-h-screen flex items-center pt-16 px-6"
      >
        <div className="max-w-6xl w-full mx-auto grid md:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center">

          {/* Left Side */}
          <div>
            <p className="text-blue-600 font-medium mb-3">
              Hello, I&apos;m
            </p>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-5">
              S. M. Hasnat Fardin
            </h2>

            <h3 className="text-xl md:text-2xl text-gray-600 font-medium mb-6">
              Software Developer
              <span className="text-blue-600"> · </span>
              MERN &amp; Next.js
            </h3>

            <p className="text-gray-600 text-lg leading-relaxed max-w-xl mb-8">
              Software Support Engineer Intern at Progeny Tech and CSE graduate
              from BRAC University. I build full-stack web applications, from
              REST APIs and databases to responsive interfaces, and I have a
              research background in deep learning.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
              >
                Contact Me
              </a>
              <a
                href="/cv/Hasnat_Fardin_CV.pdf"
                download
                className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-gray-50 transition"
              >
                Download CV
              </a>


            </div>

            <div className="flex gap-6 mt-8 text-sm text-gray-600">
              <a
                href="https://github.com/Fardin808"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/s-m-hasnat-fardin-674665286/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition"
              >
                LinkedIn
              </a>

              <a
                href="mailto:hasnat.fardin.sami@gmail.com"
                className="hover:text-blue-600 transition"
              >
                Email
              </a>
            </div>
          </div>

          {/* Right Side - Profile */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">

              {/* Soft outer ring */}
              <div className="absolute -inset-4 rounded-full bg-blue-50"></div>

              {/* Image */}
              <div className="relative w-64 h-64 lg:w-[300px] lg:h-[300px] rounded-full overflow-hidden border-4 border-white shadow-xl">
                <Image
                  src="/images/profile.jpg"
                  alt="S. M. Hasnat Fardin"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>

              {/* Floating label */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white border border-gray-200 shadow-md rounded-full px-5 py-2 whitespace-nowrap">
                <p className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Currently @ Progeny Tech
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>


    {/* About Section */}
    <section id="about" className="py-24 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-600 font-medium mb-2">Get to know me</p>

          <h2 className="text-4xl font-bold text-gray-900">
            About Me
          </h2>

          <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">

          {/* About Text */}
          <div className="md:col-span-2">
            <p className="text-gray-600 text-lg leading-8">
              I&apos;m a software developer from Dhaka. I graduated in Computer Science and Engineering from BRAC
              University in 2026 with a CGPA of 3.82 and a merit-based
              scholarship.
            </p>

            <p className="text-gray-600 text-lg leading-8 mt-5">
              I build full-stack web applications with PHP and MySQL, the MERN
              stack and Next.js. Recent work includes Project Pulse, a project
              management platform with role-based access and automated risk
              detection. As a Software Support Engineer Intern at Progeny Tech, I
              also work on live production systems, fixing bugs and
              investigating data issues.
            </p>

            <p className="text-gray-600 text-lg leading-8 mt-5">
              Alongside development, I&apos;m interested in interpretable and
              brain-inspired AI. My undergraduate thesis combined spiking neural
              networks with Kolmogorov-Arnold Networks to recognise emotions from
              EEG signals while showing which brain channels drive each
              prediction. I&apos;ve also built generative models for music using
              LSTMs, VAEs, Transformers and RLHF.
            </p>
          </div>

          {/* Quick Info */}
          <div className="border-l-2 border-gray-200 pl-7">
            <div className="mb-6">
              <p className="text-sm text-gray-500">University</p>
              <p className="font-semibold text-gray-900">
                BRAC University
              </p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-500">Degree</p>
              <p className="font-semibold text-gray-900">
                B.Sc. in Computer Science & Engineering
              </p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-500">Primary Interests</p>
              <p className="font-semibold text-gray-900">
                Full-Stack Development (research interest: Interpretable AI)
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Based in</p>
              <p className="font-semibold text-gray-900">
                Dhaka, Bangladesh
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

    {/* Experience */}
    <section id="experience" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-600 font-medium mb-2">Where I Work</p>

          <h2 className="text-4xl font-bold text-gray-900">Experience</h2>

          <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        <div className="border border-gray-200 rounded-2xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                Software Support Engineer Intern
              </h3>
              <p className="text-gray-600 mt-1">Progeny Tech</p>
            </div>

            <div className="flex items-center gap-3">
              <p className="text-sm text-gray-500">November 2026 – Present</p>
              <span className="px-3 py-1 text-xs font-medium bg-green-50 text-green-700 border border-green-200 rounded-full">
                Current
              </span>
            </div>
          </div>

          <ul className="list-disc pl-5 space-y-2 text-gray-600 text-lg leading-8">
            <li>Investigate and fix bugs reported in client-facing software.</li>
            <li>Provide technical support to clients and troubleshoot problems.</li>
            <li>Write database queries to retrieve, verify and correct client data.</li>
          </ul>
        </div>
      </div>
    </section>

    {/* Projects */}
    <section id="projects" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-600 font-medium mb-2">
            Selected Work
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Projects
          </h2>

          <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {webProjects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col bg-white border border-gray-200 rounded-2xl p-7 shadow-sm hover:shadow-md transition"
            >
              <p className="text-sm text-blue-600 font-medium mb-2">
                {project.category}
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {project.title}
              </h3>

              <ul className="list-disc pl-5 space-y-2 text-gray-600 leading-7 mb-5">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.code || project.demo) && (
                <div className="flex gap-3 mt-auto">
                  {project.code && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                    >
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <h3 className="text-2xl font-bold text-gray-900 mt-16 mb-6">
          Other Projects
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project) => (
            <div
              key={project.title}
              className="bg-white border border-gray-200 rounded-xl p-5"
            >
              <p className="text-xs text-blue-600 font-medium mb-1">
                {project.category}
              </p>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                {project.title}
              </h4>
              <p className="text-sm text-gray-600 leading-6 mb-3">
                {project.description}
              </p>
              <p className="text-xs text-gray-500">
                {project.tech.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Research Section */}
    <section id="research" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-600 font-medium mb-2">
            Research
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Research & AI Work
          </h2>

          <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <p className="text-sm font-medium text-blue-600 mb-3">
            Undergraduate Thesis · Team Project
          </p>

          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-5">
            An Interpretable KAN-Guided SNN Architecture with
            Channel-Wise Contribution Tracking for EEG-Based
            Emotion Recognition
          </h3>

          <p className="text-gray-600 text-lg leading-8 mb-6">
            Developed an interpretable EEG-based emotion recognition
            framework using a Spiking Neural Network (SNN) backbone
            and a Kolmogorov-Arnold Network (KAN) readout. The model
            classifies four emotional states from the DER-VREEG dataset
            while providing channel-wise contribution analysis for
            improved interpretability.
          </p>

          {/* TODO: add one line on your own contribution to the thesis */}

          <div className="flex flex-wrap gap-2 mb-8">
            {[
              "Python",
              "PyTorch",
              "SNN",
              "KAN",
              "EEG",
              "Deep Learning",
              "Signal Processing",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              ["Dataset", "DER-VREEG"],
              ["Emotion Classes", "Happy · Calm · Scared · Bored"],
              ["Focus", "Interpretable EEG Emotion Recognition"],
            ].map(([label, value]) => (
              <div key={label} className="bg-gray-50 rounded-xl p-5">
                <p className="text-sm text-gray-500 mb-2">{label}</p>
                <p className="font-semibold text-gray-900">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Music Generation */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm mt-8">
          <p className="text-sm font-medium text-blue-600 mb-3">
            Research Project · Generative AI
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Multi-Genre AI Music Generation
          </h3>

          <p className="text-gray-600 text-lg leading-8 mb-6">
            Built a symbolic music generation framework using LSTM
            autoencoders, VAEs, Transformer decoders and reinforcement
            learning from human feedback (RLHF). Human feedback improved the
            quality of the generated music by 19.3%.
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {["Python", "PyTorch", "LSTM", "VAE", "Transformer", "RLHF"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              ["Models", "LSTM · VAE · Transformer"],
              ["Method", "Reinforcement Learning from Human Feedback"],
              ["Result", "+19.3% generated music quality"],
            ].map(([label, value]) => (
              <div key={label} className="bg-gray-50 rounded-xl p-5">
                <p className="text-sm text-gray-500 mb-2">{label}</p>
                <p className="font-semibold text-gray-900">{value}</p>
              </div>
            ))}
          </div>

          <a
            href="https://github.com/Fardin808/music-generation-unsupervised"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            Code
          </a>
        </div>
      </div>
    </section>

    {/* Technical Skills */}
    <section id="skills" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-600 font-medium mb-2">
            What I Work With
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Technical Skills
          </h2>

          <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Programming Languages */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Programming Languages
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                "Python",
                "Java",
                "JavaScript",
                "PHP",
                "C",
                "C++",
                "SQL",
                "8086 Assembly",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Frontend
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                "React.js",
                "Next.js",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Backend
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                "Node.js",
                "Express.js",
                "PHP",
                "REST APIs",
                "JWT Authentication",
                "Role-Based Access Control",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Databases */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Databases
            </h3>

            <div className="flex flex-wrap gap-2">
              {["MongoDB", "MySQL", "Relational Database Design"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* AI / ML */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              AI / Machine Learning
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                "PyTorch",
                "Machine Learning",
                "Deep Learning",
                "SNN",
                "KAN",
                "LSTM",
                "Transformers",
                "VAE",
                "RLHF",
                "EEG Signal Processing",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Tools & Platforms
            </h3>

            <div className="flex flex-wrap gap-2">
              {[
                "Git",
                "GitHub",
                "Prisma",
                "Vercel",
                "XAMPP",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Embedded */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Embedded & Low-Level
            </h3>

            <div className="flex flex-wrap gap-2">
              {["Arduino IDE", "ESP32", "emu8086"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>


    {/* Certifications */}
    <section id="certifications" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-600 font-medium mb-2">
            Learning & Credentials
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Certifications
          </h2>

          <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Coursera Certificate */}
          <div className="bg-white border border-gray-200 rounded-2xl p-7 shadow-sm">
            <p className="text-sm text-blue-600 font-medium mb-2">
              DeepLearning.AI & Stanford University
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Supervised Machine Learning: Regression and Classification
            </h3>

            <p className="text-gray-600 mb-4">
              Coursera · February 2025
            </p>

            <p className="text-gray-600 leading-7 mb-6">
              Completed coursework covering core supervised learning concepts,
              including regression, classification, model training, and evaluation.
            </p>

            <a
              href="https://coursera.org/verify/SS52BXSBUCJV"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-medium hover:underline"
            >
              View Credential →
            </a>
          </div>

          {/* BRAC Web Development */}
          <div className="bg-white border border-gray-200 rounded-2xl p-7 shadow-sm">
            <p className="text-sm text-blue-600 font-medium mb-2">
              BRAC University
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Web Development
            </h3>

            {/* TODO: add the course date */}
            <p className="text-gray-600 mb-4">
              Short Course
            </p>

            <p className="text-gray-600 leading-7">
              Completed hands-on training in web development fundamentals,
              strengthening practical knowledge of building and structuring modern
              web applications.
            </p>
          </div>

        </div>
      </div>
    </section>


    {/* Education */}
    <section id="education" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-blue-600 font-medium mb-2">
            Academic Background
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Education
          </h2>

          <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        <div className="space-y-6">
          <div className="border border-gray-200 rounded-2xl p-7 bg-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Bachelor of Science in Computer Science and Engineering
                </h3>
                <p className="text-gray-600 mt-1">
                  BRAC University
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  CGPA: 3.82/4.00 · Merit-based scholarship
                </p>
              </div>

              <p className="text-sm text-gray-500">
                2022 – 2026
              </p>

            </div>
          </div>

          <div className="border border-gray-200 rounded-2xl p-7 bg-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Higher Secondary Certificate (HSC)
                </h3>
                <p className="text-gray-600 mt-1">
                  Murari Chand College, Sylhet
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  GPA: 5.00
                </p>
              </div>

              <p className="text-sm text-gray-500">
                2021
              </p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-2xl p-7 bg-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Secondary School Certificate (SSC)
                </h3>
                <p className="text-gray-600 mt-1">
                  Cantonment Public School and College, Saidpur
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  GPA: 5.00
                </p>
              </div>

              <p className="text-sm text-gray-500">
                2019
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>


    {/* Contact */}
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-blue-600 font-medium mb-2">
          Let&apos;s Connect
        </p>

        <h2 className="text-4xl font-bold text-gray-900 mb-5">
          Get In Touch
        </h2>

        <p className="text-gray-600 text-lg leading-8 max-w-2xl mx-auto mb-10">
        I&apos;m open to software engineering opportunities. If you&apos;re hiring
        or would like to talk about a project, I&apos;d love to hear from you.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <a
            href="mailto:hasnat.fardin.sami@gmail.com"
            className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition"
          >
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/s-m-hasnat-fardin-674665286/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Fardin808"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            GitHub
          </a>
        </div>

        <div className="text-gray-500 text-sm space-y-2">
          <p>Dhaka, Bangladesh</p>
          <p>hasnat.fardin.sami@gmail.com</p>
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-gray-200 bg-white py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>
          © 2026 S. M. Hasnat Fardin. All rights reserved.
        </p>

        <div className="flex gap-5">
          <a
            href="https://github.com/Fardin808"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/s-m-hasnat-fardin-674665286/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition"
          >
            LinkedIn
          </a>

          <a
            href="#home"
            className="hover:text-blue-600 transition"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>

    </main>
  );
}