import Image from "next/image";
import Footer from "./components/Footer";
import QuikSocialProjectCard from "./components/QuikSocialProjectCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 md:py-32 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]">
              Adarsh Jain
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-[var(--muted-text)] font-light mt-6 transition-colors duration-300">
            MERN Stack Developer · 2+ Years Experience
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-[var(--foreground)] max-w-3xl mx-auto mt-8 leading-tight transition-colors duration-300">
            Building <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]">Scalable</span> & Modern Web Applications with <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]">MERN Stack</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--muted-text)] max-w-2xl mx-auto mt-8 leading-relaxed transition-colors duration-300">
            MERN Stack developer specializing in MongoDB, Express, React, and Node.js.
            Currently working on AI-powered applications, automation workflows, and Python-based intelligent agents — focused on clean architecture, scalability, and real-world production systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <a
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] hover:scale-105 text-white rounded-lg transition-all duration-300 font-medium shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="px-8 py-4 border border-[var(--border-gray)] hover:border-[var(--border-gray-hover)] text-[var(--foreground)] bg-transparent rounded-lg transition-all duration-300 font-medium hover:bg-[var(--card-bg)]/50"
            >
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 px-4 bg-[var(--background)] relative transition-colors duration-300">
        <div className="max-w-[820px] mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5 rounded-3xl -z-10"></div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-[var(--foreground)] relative inline-block w-full transition-colors duration-300">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]">
              Professional Summary
            </span>
          </h2>
          <div className="h-1 w-24 mx-auto mb-12 mt-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
          <div className="text-lg leading-[1.5] text-left">
            <p className="text-[var(--muted-text-light)] mb-5 transition-colors duration-300">
              I am a MERN Stack Developer with hands-on industry experience in building scalable and modern web applications. My primary focus is on designing robust backend systems and clean frontend architectures using MongoDB, Express, React, and Node.js. I have also worked with .NET in the past, which has strengthened my foundation in enterprise application development and backend engineering principles.
            </p>
            <p className="text-[var(--muted-text)] mb-8 transition-colors duration-300">
              Alongside core web development, I have exposure to automation integrations and AI-powered workflows, including working with Python-based agents to improve efficiency and system intelligence.
            </p>
            <ul className="space-y-[8px] list-none">
              <li className="flex items-start leading-[1.4]">
                <span className="text-[var(--muted-text)] mr-3 mt-1.5 shrink-0 transition-colors duration-300">•</span>
                <span className="text-[var(--muted-text)] transition-colors duration-300">Designing and developing full-stack MERN applications with clean, maintainable architecture</span>
              </li>
              <li className="flex items-start leading-[1.4]">
                <span className="text-[var(--muted-text)] mr-3 mt-1.5 shrink-0 transition-colors duration-300">•</span>
                <span className="text-[var(--muted-text)] transition-colors duration-300">Building RESTful APIs, backend services, and scalable database schemas</span>
              </li>
              <li className="flex items-start leading-[1.4]">
                <span className="text-[var(--muted-text)] mr-3 mt-1.5 shrink-0 transition-colors duration-300">•</span>
                <span className="text-[var(--muted-text)] transition-colors duration-300">Working on automation integrations and AI-assisted workflows using Python agents</span>
              </li>
              <li className="flex items-start leading-[1.4]">
                <span className="text-[var(--muted-text)] mr-3 mt-1.5 shrink-0 transition-colors duration-300">•</span>
                <span className="text-[var(--muted-text)] transition-colors duration-300">Writing clean, performance-focused code with scalability and best practices in mind</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 bg-[var(--background)] transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-[var(--foreground)] transition-colors duration-300">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]">
              Skills
            </span>
          </h2>
          <div className="h-1 w-24 mx-auto mb-12 mt-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-8">
            {/* Backend & Databases */}
            <div className="text-left">
              <h3 className="text-lg font-bold mb-3 text-[var(--foreground)] transition-colors duration-300">Backend & Databases</h3>
              <div className="h-0.5 w-12 mb-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
              <p className="text-base text-[var(--muted-text)] leading-relaxed transition-colors duration-300">
                Node.js · REST APIs · Authentication & Authorization · API Security · Background Jobs & Queues · Database Design · MongoDB · SQL Server · SQLite · (.NET backend experience – foundational)
              </p>
            </div>

            {/* Frontend */}
            <div className="text-left">
              <h3 className="text-lg font-bold mb-3 text-[var(--foreground)] transition-colors duration-300">Frontend</h3>
              <div className="h-0.5 w-12 mb-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
              <p className="text-base text-[var(--muted-text)] leading-relaxed transition-colors duration-300">
                React · JavaScript · HTML · CSS · Component Architecture · State Management · Responsive UI · Performance Optimization
              </p>
            </div>

            {/* Automation & AI */}
            <div className="text-left">
              <h3 className="text-lg font-bold mb-3 text-[var(--foreground)] transition-colors duration-300">Automation & AI</h3>
              <div className="h-0.5 w-12 mb-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
              <p className="text-base text-[var(--muted-text)] leading-relaxed transition-colors duration-300">
                Python · AI-powered Workflows · Automation Integrations · Intelligent Agents · Process Optimization
              </p>
            </div>

            {/* Deployment & DevOps */}
            <div className="text-left">
              <h3 className="text-lg font-bold mb-3 text-[var(--foreground)] transition-colors duration-300">Deployment & DevOps</h3>
              <div className="h-0.5 w-12 mb-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
              <p className="text-base text-[var(--muted-text)] leading-relaxed transition-colors duration-300">
                AWS · Azure · Docker · CI/CD Pipelines · Production Deployments
              </p>
            </div>

            {/* Testing & Code Quality */}
            <div className="text-left">
              <h3 className="text-lg font-bold mb-3 text-[var(--foreground)] transition-colors duration-300">Testing & Code Quality</h3>
              <div className="h-0.5 w-12 mb-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
              <p className="text-base text-[var(--muted-text)] leading-relaxed transition-colors duration-300">
                Unit Testing · API Testing · Code Quality Practices
              </p>
            </div>

            {/* Tools & Practices */}
            <div className="text-left">
              <h3 className="text-lg font-bold mb-3 text-[var(--foreground)] transition-colors duration-300">Tools & Practices</h3>
              <div className="h-0.5 w-12 mb-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
              <p className="text-base text-[var(--muted-text)] leading-relaxed transition-colors duration-300">
                GitHub · Postman · VS Code · Jira · Clean Architecture · Scalable Systems
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Projects Section */}
      <section id="projects" className="py-24 px-4 bg-[var(--background)] transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-[var(--foreground)] transition-colors duration-300">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]">
              Experience & Projects
            </span>
          </h2>
          <div className="h-1 w-24 mx-auto mb-12 mt-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
          
          {/* Current Experience */}
          <div className="mb-10">
            <div className="flex gap-6">
              {/* Company Logo */}
             <div className="flex-shrink-0">
  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center p-2 overflow-hidden">
    <Image
      src="/554ff0a370e9f153e5fc2e51a99206ae.jpg"
      alt="MoreYeahs IT Technology Pvt Ltd"
      width={56}
      height={56}
      className="object-contain"
    />
  </div>
</div>

              
              {/* Company Info & Description */}
              <div className="flex-1">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-[var(--foreground)] mb-1 transition-colors duration-300">MERN Stack Developer</h3>
                  <p className="text-lg text-[var(--muted-text-light)] mb-1 transition-colors duration-300">MoreYeahs IT Technology Pvt Ltd</p>
                  <p className="text-sm text-[var(--muted-text)] transition-colors duration-300">Sept 2023 – Present</p>
                </div>
                <p className="text-base text-[var(--muted-text)] leading-relaxed mb-3 transition-colors duration-300">
                  Working as a MERN Stack Developer on enterprise and SaaS-based applications.
                  Involved in designing backend APIs, authentication systems, database schemas,
                  and scalable frontend components. Contributed to building internal systems
                  and automation-ready platforms with a strong focus on clean architecture
                  and production stability.
                </p>
                <p className="text-sm text-[var(--muted-text)] transition-colors duration-300">
                  <span className="text-[var(--muted-text-light)] transition-colors duration-300">Tech Stack:</span> MongoDB, Express, React, Node.js, REST APIs, SQL Server, .NET (legacy), Docker, AWS
                </p>
              </div>
            </div>
          </div>

          {/* Projects Section */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-[var(--foreground)] mb-10 transition-colors duration-300">Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Project 1: Emossy */}
              <div className="bg-[var(--card-bg)] rounded-lg border border-[var(--border-gray)] overflow-hidden hover:border-[var(--border-gray-hover)] transition-all duration-300 shadow-xl hover:shadow-2xl">
                {/* Preview Image */}
                <div className="w-full h-56 bg-gray-900 relative overflow-hidden">
                  <Image
                    src="/Hrms-emossy-44.png"
                    alt="Emossy HRMS Platform"
                    fill
                    className="object-cover"
                  />
                </div>
                
                {/* Project Content */}
                <div className="p-6">
                  <h4 className="text-xl font-bold text-[var(--foreground)] mb-2 transition-colors duration-300">
                    Emossy – Employee Management Secure System (HRMS)
                  </h4>
                  <p className="text-sm text-[var(--muted-text)] mb-4 transition-colors duration-300">Aug 2023 – Dec 2023</p>
                  
                  {/* Description */}
                  <p className="text-base text-[var(--muted-text)] leading-relaxed mb-5 transition-colors duration-300">
                    Emossy is an all-in-one HRMS and business operations platform that integrates HR, Payroll, CRM, Projects, Assets, Performance, and Intranet into a single secure system.
                    The platform automates workforce management for SMEs and enterprise organizations by replacing multiple tools with one unified workspace.
                    I worked on the backend architecture of core modules including Dashboard, Payroll, Support, and FAQ systems, focusing on secure APIs, data integrity, and performance.
                    I also handled image and file management, deployment workflows, and contributed to bug fixing and refactoring to ensure production-ready stability.
                  </p>
                  
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Node.js', 'REST APIs', 'SQL Server', 'Backend Architecture', 'Deployment & Hosting'].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium text-[var(--muted-text)] bg-[var(--background)] border border-[var(--border-gray)] rounded-md transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <a
                    href="https://www.emossy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-2.5 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] hover:opacity-90 text-white rounded-md transition-all duration-300 font-medium text-sm"
                  >
                    Website
                  </a>
                </div>
              </div>

              {/* Project 2: Quikit */}
              <div className="bg-[var(--card-bg)] rounded-lg border border-[var(--border-gray)] overflow-hidden hover:border-[var(--border-gray-hover)] transition-all duration-300 shadow-xl hover:shadow-2xl">
                {/* Preview Image */}
                <div className="w-full h-56 bg-gray-900 relative overflow-hidden">
                  <Image
                    src="/Screenshot 2026-01-11 220936.png"
                    alt="Quikit – AI App Builder"
                    fill
                    className="object-cover"
                  />
                </div>
                
                {/* Project Content */}
                <div className="p-6">
                  <h4 className="text-xl font-bold text-[var(--foreground)] mb-2 transition-colors duration-300">
                    Quikit – AI App Builder
                  </h4>
                  <p className="text-sm text-[var(--muted-text)] mb-4 transition-colors duration-300">Public Beta (Live Production Users)</p>
                  
                  {/* Description */}
                  <p className="text-base text-[var(--muted-text)] leading-relaxed mb-5 transition-colors duration-300">
                    Quikit is an AI-powered app builder that transforms everyday ideas into fully functional business applications such as CRMs, project trackers, inventory systems, and feedback tools within minutes.
                    Users simply describe their requirements, and Quikit automatically generates the application structure, UI, backend logic, and automation—without any manual setup or coding.
                    Built as a multi-tenant, multi-organization SaaS platform, Quikit is designed to scale across teams and businesses.
                    I led the complete development lifecycle of the platform, from system architecture and AI integrations to backend APIs, automation workflows, and production deployment.
                  </p>
                  
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'AI APIs (LLMs / OpenAI)', 'Automation Workflows', 'Multi-Tenant Architecture'].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium text-[var(--muted-text)] bg-[var(--background)] border border-[var(--border-gray)] rounded-md transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <a
                    href="https://www.quikit.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-2.5 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] hover:opacity-90 text-white rounded-md transition-all duration-300 font-medium text-sm"
                  >
                    Website
                  </a>
                </div>
              </div>

              {/* Project 3: Recruitment Management System */}
              <div className="bg-[var(--card-bg)] rounded-lg border border-[var(--border-gray)] overflow-hidden hover:border-[var(--border-gray-hover)] transition-all duration-300 shadow-xl hover:shadow-2xl">
                {/* Preview Image */}
                <div className="w-full h-56 bg-gray-900 relative overflow-hidden">
                  <Image
                    src="/image.png"
                    alt="Recruitment Management System"
                    fill
                    className="object-cover"
                  />
                </div>
                
                {/* Project Content */}
                <div className="p-6">
                  <h4 className="text-xl font-bold text-[var(--foreground)] mb-2 transition-colors duration-300">
                    Recruitment Management System (AI-enabled)
                  </h4>
                  <p className="text-sm text-[var(--muted-text)] mb-4 transition-colors duration-300">SaaS / Internal Template-based Platform</p>
                  
                  {/* Description */}
                  <p className="text-base text-[var(--muted-text)] leading-relaxed mb-5 transition-colors duration-300">
                    This Recruitment Management System is a full-cycle hiring platform designed to manage the complete recruitment workflow—from job creation to final offer rollout.
                    The system is built as a reusable template that can be cloned and deployed for multiple organizations, enabling fast onboarding and customization.
                    It includes automated hiring workflows such as candidate tracking, interview scheduling, offer letter generation, and communication automation.
                    The platform integrates with Gmail, Google Meet, and Zoom to streamline interview coordination and recruiter communication, while supporting OKR-based hiring goals and performance tracking.
                  </p>
                  
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Next.js', 'Node.js', 'Backend APIs', 'Automation Integrations', 'Template-based Architecture', 'Multi-Tenant Design'].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium text-[var(--muted-text)] bg-[var(--background)] border border-[var(--border-gray)] rounded-md transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>   

              {/* Project 4: QuikSocial */}
              <QuikSocialProjectCard />
             
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-24 px-4 bg-[var(--background)] transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-[var(--foreground)] transition-colors duration-300">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899]">
              Education
            </span>
          </h2>
          <div className="h-1 w-24 mx-auto mb-12 mt-4 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] rounded-full"></div>
          
          {/* Education Entry 1 */}
          <div className="mb-8">
            <div className="flex items-center gap-4">
              {/* Institution Logo */}
              <a
                href="https://www.medicaps.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
                className="flex-shrink-0 hover:opacity-80 transition-opacity"
          >
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center p-2 overflow-hidden">
            <Image
                    src="/Medicaps_logo.png"
                    alt="Medi-Caps University"
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
              </a>
              
              {/* Education Details */}
              <div className="flex-1 flex items-center justify-between gap-4">
                <div>
                  <a
                    href="https://www.medicaps.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
                    className="text-lg font-bold text-[var(--foreground)] hover:underline transition-all block transition-colors duration-300"
                  >
                    Medi-Caps University, Indore
                  </a>
                  <p className="text-base text-[var(--muted-text)] mt-0.5 transition-colors duration-300">Bachelor's Degree of Information Technology (B.Tech)</p>
                </div>
                <p className="text-sm text-[var(--muted-text)] flex-shrink-0 transition-colors duration-300">2019 – 2023</p>
              </div>
            </div>
          </div>

          {/* Education Entry 2 */}
          <div className="mb-8">
            <div className="flex items-center gap-4">
              {/* Institution Logo */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center p-2 overflow-hidden">
            <Image
                    src="/sarawatisahimandirkesli.jpg"
                    alt="Saraswati Shishu Mandir"
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
              </div>
              
              {/* Education Details */}
              <div className="flex-1 flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-bold text-[var(--foreground)] transition-colors duration-300">Saraswati Shishu Mandir, Kesli, Sagar</p>
                  <p className="text-base text-[var(--muted-text)] mt-0.5 transition-colors duration-300">Schooling (KG to 12th)</p>
                </div>
                <p className="text-sm text-[var(--muted-text)] flex-shrink-0 transition-colors duration-300">2004 – 2019</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
