import React, { useState } from 'react';
import Hero from './sections/Hero';
import BentoCard from './components/BentoCard';
import ResumeCard from './components/ResumeCard';
import ProjectModal from './components/ProjectModal';

// --- YOUR PROJECT DATA ---
const projectData = {
  // --- NEW: About Me ---
  aboutMe: {
    title: "About Me",
    description: "Hello! I am Melquisedec Abrica, a passionate professional bridging the gap between education, software development, and hardware diagnostics.\n\nWith a Bachelor of Elementary Education (Cum Laude) and years of hands-on experience in IT troubleshooting, device repair, and Java programming, I thrive in environments that require both technical problem-solving and clear communication. \n\nWhether I'm debugging a custom Minecraft mod, diagnosing a complex hardware issue, or delivering an engaging lesson plan to students, my goal is always to build, fix, and educate effectively.",
    links: [],
    photos: []
  },
  theEducator: {
    title: "Education & Pedagogy",
    description: "Dedicated and adaptable professional with a strong foundation in education, technology, and customer service. Graduated Cum Laude with a Bachelor of Elementary Education (BEED) Generalist degree.\n\nKey Experiences:\n• Teaching Intern (Pardo Elementary School): Designed, prepared, and delivered engaging lesson plans aligned with curriculum standards. Facilitated classroom discussions, interactive exercises, and assessed student performance.\n• Field Study Observer: Assisted teachers in managing classroom activities, observed teaching practices, and monitored student behavior to gain insights into effective pedagogy.\n• Academic Research: Defended and presented a research project titled 'Feminism Awareness and Gender Equality Perceptions Among Grade 10 Students'.\n\nPassionate about continuous learning, fostering student growth, and leveraging technical expertise to solve real-world challenges.",
    links: [],
    photos: []
  },
  javaModding: {
    title: "Java Modding & Software Development",
    description: "Developed custom client-side mechanics and modifications for Minecraft using Java.\n\nKey projects include 'InventoryFullNotifier+Autosell' and a pre-placement block rotation mod. This required a deep understanding of Java logic, manipulating client-server packet synchronization, and writing clean, update-safe code.",
    links: [
      { title: "View on GitHub", url: "https://github.com/dev-jcwd?tab=repositories" },
      { title: "View on Modrinth", url: "https://modrinth.com/user/jcwd" }
    ],
    photos: [] 
  },
  hardwareRepair: {
    title: "Hardware Diagnostics & Repair (2021 - Present)",
    description: "Over 5 years of hands-on experience diagnosing, troubleshooting, and repairing a wide range of consumer electronics, displays, and appliances.\n\nKey Capabilities & Services:\n• Mobile Devices: Replaced LCDs, batteries, and charging ports on various smartphones (including Vivo and Redmi models).\n• Displays & TVs: Repaired monitor black screen issues and successfully replaced TV LCD panels and backlight strips.\n• Computers: Full PC assembly, deep cleaning, and thermal repasting for both desktops and laptops to optimize thermals and performance.\n• Appliances: Component-level troubleshooting and repair for household appliances.\n\nFocused on precision repair, extending the lifecycle of electronics, and delivering cost-effective hardware solutions.",
    links: [],
    photos: []
  },
  networkCabling: {
    title: "TESDA Industrial Network Cabling",
    description: "Secured 2nd Place in the TESDA Industrial Network Cabling Competition.\n\nThe competition required executing complex cabling routes, terminating RJ45 and fiber optics under intense time pressure, and running diagnostic tests to ensure flawless signal integrity across an entire network layout.",
    links: [],
    photos: [
      "/images/tesda-1.jpg", 
      "/images/tesda-2.jpg"
    ]
  }
};

function App() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="bg-gray-100 min-h-screen font-sans flex items-center justify-center p-4 md:p-8 relative">
      
      <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-8">
        
        <div className="flex-1 flex flex-col gap-6">
          <Hero />
          
          <main>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              
              {/* --- NEW: About Me Card (Spans all 3 columns) --- */}
              <BentoCard 
                title="About Me" 
                description="I am a passionate professional bridging the gap between education, software development, and hardware diagnostics. With a Bachelor of Elementary Education (Cum Laude) and 5 years of experience in IT troubleshooting and Java programming, I thrive on solving technical problems and communicating solutions clearly." 
                color="bg-rose-100"
                span="md:col-span-3"
              />

              <BentoCard 
                title="The Educator" 
                description="Bachelor of Elementary Education (BEED) Generalist, Cum Laude." 
                color="bg-blue-100"
                span="md:col-span-2"
                onClick={() => setActiveProject(projectData.theEducator)}
              />
              
              <BentoCard 
                title="Java Modding" 
                description="Creator of custom client-side mechanics and plugins." 
                color="bg-green-100"
                span="md:col-span-1"
                onClick={() => setActiveProject(projectData.javaModding)}
              />
              
              <BentoCard 
                title="Hardware Repair" 
                description="Component-level troubleshooting for phones, monitors, and appliances." 
                color="bg-yellow-100"
                span="md:col-span-1"
                onClick={() => setActiveProject(projectData.hardwareRepair)}
              />
              
              <BentoCard 
                title="Network Cabling" 
                description="2nd Place, TESDA Industrial Competition." 
                color="bg-purple-100"
                span="md:col-span-2"
                onClick={() => setActiveProject(projectData.networkCabling)}
              />
            </div>
          </main>
        </div>

        <aside className="w-full lg:w-[380px] flex-shrink-0 flex pt-4">
          <ResumeCard />
        </aside>

      </div>

      <ProjectModal 
        project={activeProject} 
        onClose={() => setActiveProject(null)} 
      />
      
    </div>
  );
}

export default App;