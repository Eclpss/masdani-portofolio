"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import {  AnimatePresence } from "framer-motion";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(null);
  // Add these for the 5 Pillars:
  const [activePillar, setActivePillar] = useState(null);
  const [isMuted, setIsMuted] = useState(true);
  const techStack = [
    "HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", 
    "Unity", "C#", "Docker", "Ollama", "Neo4j", "n8n"
  ];
  // Definitions for where Cirno can peek from
  const peekPositions = {
    // Basic corners
    TR: "-top-20 -right-1- translate-x-45 -translate-y-14 rotate-20", // Peek from Top-Right
    BL: "-bottom-10 -left-1 -translate-x-10 translate-y-10 rotate-240", // Peek from Bottom-Left
    
    // Dynamic peeks
    CR: "top-[10%] -right-16 translate-x-10 rotate-100", // Peek from Center-Right edge
    TL: "-top-10 -left-10 translate-x-[-40px] -rotate-70", // Peek from Top-Left
    BC: "-bottom-10 left-[20%] translate-y-10", // Peek from Bottom-Center
    LC: "-bottom-1  left-[20%] translate-y-1 rotate-180", // Peek from Bottom-Center
  };

  // Update these filenames to match whatever you named them in the public/certs folder
  const certificates = [
   { title: "Docker & Kubernetes rev.2", img: "/certs/sertif1.png", peekPos: peekPositions.TR, cirnoSize: "w-48", peekImg: "/theme/scirni.png" },
    { title: "System Analyst", img: "/certs/sertif2.png",  peekPos: peekPositions.BL, cirnoSize: "w-48", peekImg: "/theme/rumia.png" },
    { title: "UML: Object-Oriented Design", img: "/certs/sertif3.png", peekPos: peekPositions.CR, cirnoSize: "w-48", peekImg: "/theme/dai.png" },,
    { title: "Basic Figma: UI Mobile", img: "/certs/sertif4.png", peekPos: peekPositions.TL, cirnoSize: "w-48", peekImg: "/theme/scirni.png" },
    { title: "Enterprise Resource Planning", img: "/certs/sertif5.png", peekPos: peekPositions.BL, cirnoSize: "w-48", peekImg: "/theme/scirni.png" },
    { title: "UX Research & Surveys", img: "/certs/sertif6.png", peekPos: peekPositions.TR, cirnoSize: "w-48", peekImg: "/theme/scirni.png" },
    // The Cybersecurity & Data Science Expansion
    { title: "Data Science Day 2025", source: "Perbanas Institute", img: "/certs/sertif7.png",  peekPos: peekPositions.BL, cirnoSize: "w-48", peekImg: "/theme/scirni.png" },
    { title: "From Zero To Hacker", source: "JadiHacker", img: "/certs/sertif8.jpg", peekPos: peekPositions.TR, cirnoSize: "w-48", peekImg: "/theme/rumia.png" },
    { title: "Data Science Roles in Industry", source: "Perbanas Institute", img: "/certs/sertif9.jpg", peekPos: peekPositions.TR, cirnoSize: "w-48", peekImg: "/theme/dai.png"  },
    { title: "Blockchains, Broken Chains", source: "CodeLamp Indonesia", img: "/certs/sertif10.jpg", peekPos: peekPositions.TR, cirnoSize: "w-48", peekImg: "/theme/scirni.png"  },
    { title: "DDOS Attack Exposed", source: "Mata Hacker x Mata Siber", img: "/certs/sertif11.jpg", peekPos: peekPositions.TL, cirnoSize: "w-48", peekImg: "/theme/rumia.png"  },
    { title: "Enhancing Cybersecurity", source: "Perbanas Institute", img: "/certs/sertif12.jpg", peekPos: peekPositions.CR, cirnoSize: "w-48", peekImg: "/theme/dai.png"  },
    { title: "BlockChain Broken Chains", source: "Perbanas Institute", img: "/certs/sertif13.jpg", peekPos: peekPositions.BL, cirnoSize: "w-48", peekImg: "/theme/scirni.png"  },
    { title: "Digital Forensics for Fraud Detection", source: "Perbanas Institute", img: "/certs/sertif14.png", peekPos: peekPositions.LC, cirnoSize: "w-48", peekImg: "/theme/erb.png"  }
  ];
  const pillarsData = [
    { id: 1, title: "The Code", sub: "Building the Forge", img: "/pillars/p1.jpg", vid: "/pillars/v1.mp4" ,
      link: "https://youtu.be/bmZ_c_2zL9E?si=qttdHojTlTezDom8"
     },
    { id: 2, title: "The Melody", sub: "Piano & Guitar", img: "/pillars/p2.jpg", vid: "/pillars/v2.mp4",
      link: "https://youtu.be/hO9MsTvnuv8?si=t7jGXqf46nj2Ud2Q" 
    },
    { id: 3, title: "The Tactics", sub: "FPS & Gacha Grinds", img: "/pillars/p3.jpg", vid: "/pillars/v3.mp4",
      link: "https://youtu.be/0CJeDetA45Q?si=46w787azXng4UAzx"
     },
    { id: 4, title: "The Vision", sub: "Anime & Cinematics", img: "/pillars/p4.jpg", vid: "/pillars/v4.mp4", 
      link: "https://youtu.be/bmZ_c_2zL9E?si=9ItQsCcEz59Z0fNz"
     },
    { id: 5, title: "The Machine", sub: "Hardware & RAG", img: "/pillars/p5.jpg", vid: "/pillars/v5.mp4",
      link: "https://youtu.be/stUc3l9HrJQ?si=mX6FEamMt6ZqYul-"
     },
  ];
  const [activePeekImg, setActivePeekImg] = useState(null);
  return (
    
    <main className="min-h-screen bg-gray-950 text-white overflow-hidden relative">
      
      
      {/* Hero Section with Ambient Anime Video Background */}
      <div className="relative min-h-[80vh] flex flex-col justify-center px-10">
        
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-25" // Opacity 25 keeps the dark theme intact
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
          {/* Dark gradient overlay to blend the video into the background */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 via-gray-950/80 to-gray-950"></div>
        </div>

        {/* Hero Content (Pushed to z-10 so it sits above the video) */}
       <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover="hover"
          className="max-w-4xl mx-auto z-10 w-full relative p-8 md:p-12 rounded-3xl group border border-transparent hover:border-emerald-800/30 transition-all duration-300 hover:bg-gray-900/50 backdrop-blur-sm overflow-hidden"
        >
          {/* 1. The Text (Wrapped in z-10 so it stays above Yuuka) */}
          <div className="relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold text-emerald-400 drop-shadow-lg">
              Hello! My name is Masdani Ilman Putra Karmawan.
            </h1>
            <h2 className="text-2xl mt-4 text-gray-200 font-mono">
               Full-Stack Web Developer & AI Architect & Unity Enjoyer
            </h2>
            <p className="mt-8 text-gray-300 max-w-2xl leading-relaxed text-lg backdrop-blur-sm bg-gray-950/30 p-4 rounded-lg border border-gray-800/50 group-hover:border-transparent transition-colors">
              I build dynamic web applications, interactive 2D environments, and 
              integrate local multi-graph RAG pipelines for intelligent systems. 
              This is my digital forge.
            </p>
          </div>

          {/* 2. The Sliding Yuuka Image (Powered by Tailwind) */}
          <div
            className="absolute right-0 bottom-0 z-0 w-full md:w-[60%] h-full pointer-events-none opacity-0 translate-x-32 group-hover:opacity-40 group-hover:translate-x-0 transition-all duration-700 ease-out"
          >
            <img 
              src="/theme/yuuka.png" 
              alt="Yuuka" 
              className="w-full h-full object-contain object-bottom-right [mask-image:linear-gradient(to_left,black,transparent),linear-gradient(to_top,black,transparent)]"
            />
          </div>
        </motion.div>
      </div>
      {/* Origin Story / Timeline Section */}
      <div className="mt-32 max-w-4xl mx-auto px-10 relative z-10 mb-20">
        <div className="mb-16 border-b border-gray-800/50 pb-6">
          <p className="text-sm tracking-widest text-emerald-500 uppercase mb-2 font-bold">
            Background & Experience
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-md">
            The Origin Story
          </h2>
        </div>

        {/* The Vertical Timeline */}
        <div className="space-y-12 border-l-2 border-gray-800 ml-4 md:ml-8 pl-8 md:pl-12 relative">

          {/* Timeline Node 1: Perbanas (Current) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            {/* The glowing dot on the line */}
            <div className="absolute -left-[42px] md:-left-[58px] top-1 h-5 w-5 rounded-full bg-emerald-500 border-4 border-gray-950 group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(5,150,105,0.8)]"></div>
            <h3 className="text-2xl font-bold text-emerald-400">Perbanas Institute</h3>
            <p className="text-sm text-gray-500 font-mono mb-3">Current • Undergraduate Student</p>
            <p className="text-gray-300 leading-relaxed bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
              As i got older lol i like myself, focusing on full-stack web architecture, local AI RAG pipelines, and enterprise-level software design patterns. its fun to learn new things the hardest part is to being consistent , as long as you are in an enviromental friendly place people will trust and respect!
            </p>
          </motion.div>

          {/* Timeline Node 2: Teaching */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -left-[42px] md:-left-[58px] top-1 h-5 w-5 rounded-full bg-gray-700 border-4 border-gray-950 group-hover:bg-emerald-500 transition-colors duration-500"></div>
            <h3 className="text-2xl font-bold text-emerald-400">IT Instructor & Mentor</h3>
            <p className="text-sm text-gray-500 font-mono mb-3">Teaching Experience</p>
            <p className="text-gray-300 leading-relaxed bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm mb-4">
              I used to teach some courses and turns preety well, and the picture right now is the newest teaching i did is in my campus! because im preety nice at public speaking especially  speaking english its my expertise! and that builds up my public speaking nicely.
            </p>
           {/* Teaching Image Grid - Now Clickable! */}
            <div className="flex gap-4">
              <div 
                className="w-1/2 overflow-hidden rounded-lg border border-gray-800 cursor-pointer group/img"
                onClick={() => setSelectedImage("/theme/teaching1.jpg")}
              >
                <img src="/theme/teaching1.jpg" alt="Teaching IT" className="w-full h-40 object-cover opacity-70 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-500" />
              </div>
              <div 
                className="w-1/2 overflow-hidden rounded-lg border border-gray-800 cursor-pointer group/img"
                onClick={() => setSelectedImage("/theme/teaching2.jpg")}
              >
                <img src="/theme/teaching2.jpg" alt="Mentoring" className="w-full h-40 object-cover opacity-70 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-500" />
              </div>
            </div>
          </motion.div>

          {/* Timeline Node 3: Pusdatin */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -left-[42px] md:-left-[58px] top-1 h-5 w-5 rounded-full bg-gray-700 border-4 border-gray-950 group-hover:bg-emerald-500 transition-colors duration-500"></div>
            <h3 className="text-2xl font-bold text-emerald-400">Pusdatin Kemendikbudristek</h3>
            <p className="text-sm text-gray-500 font-mono mb-3">Software Engineering Intern</p>
            <p className="text-gray-300 leading-relaxed bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
              I was deployed in one Pusdatin as i am at SMK because i was one of the trusted programmer there to can actually handle the project there with my friend to! im just gonna stay humble a bit he did most works but i get to balance and learn more along the way!
            </p>
          </motion.div>

          {/* Timeline Node 4: SMK Tunas Media */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -left-[42px] md:-left-[58px] top-1 h-5 w-5 rounded-full bg-gray-700 border-4 border-gray-950 group-hover:bg-emerald-500 transition-colors duration-500"></div>
            <h3 className="text-2xl font-bold text-emerald-400">SMK Tunas Media</h3>
            <p className="text-sm text-gray-500 font-mono mb-3">The Foundation</p>
            <p className="text-gray-300 leading-relaxed bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
              Where the passion for software engineering, interactive media, and problem-solving was first ignited. The starting point of my journey! the biggest first step i make is in this school 
            </p>
          </motion.div>

        </div>
      </div>
      

      {/* The Infinite Slider Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-10 max-w-5xl mx-auto px-10 relative z-10"
      >
        <p className="text-sm tracking-widest text-gray-500 uppercase mb-8">
          CURRENT ARSENAL
        </p>
        <div className="flex overflow-hidden relative w-full mask-image-fade">
          <motion.div animate={{ x: ["0%", "-100%"] }} transition={{ ease: "linear", duration: 20, repeat: Infinity }} className="flex flex-shrink-0 gap-4 pr-4">
            {techStack.map((tech, index) => (
              <div key={index} className="bg-gray-900/80 backdrop-blur-md px-6 py-3 rounded-md border border-emerald-900/50 text-emerald-400 font-mono text-sm whitespace-nowrap">
                {tech}
              </div>
            ))}
          </motion.div>
          <motion.div animate={{ x: ["0%", "-100%"] }} transition={{ ease: "linear", duration: 20, repeat: Infinity }} className="flex flex-shrink-0 gap-4 pr-4 absolute top-0 left-full">
            {techStack.map((tech, index) => (
              <div key={index} className="bg-gray-900/80 backdrop-blur-md px-6 py-3 rounded-md border border-emerald-900/50 text-emerald-400 font-mono text-sm whitespace-nowrap">
                {tech}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

  {/* Certifications Grid */}
      <div className="mt-40 max-w-6xl mx-auto px-10 relative z-10 mb-32">
        <p className="text-sm tracking-widest text-emerald-500 uppercase mb-8 font-bold">
          Verified Certifications
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div 
              key={index}
              // --- ADD THIS ONCLICK BLOCK RIGHT HERE ---
              onClick={() => {
                setSelectedImage(cert.img); 
                // Save the specific character image to state!
                setActivePeekImg(cert.peekImg);          
                setTimeout(() => setActivePeekImg(null), 3000); // Clear it after 3 seconds so it doesn't get stuck on screen
              }}
              // -----------------------------------------
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 hover:border-emerald-500/50 transition-all group relative hover:z-50 cursor-pointer"
            >
              
              <div className="w-full h-48 bg-black rounded-lg overflow-hidden mb-4 relative z-10">
                <img 
                  src={cert.img} 
                  alt={cert.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-lg font-bold text-gray-200">{cert.title}</h3>
                <p className="text-emerald-500 text-xs font-mono mt-1">{cert.source}</p>
              </div>


              {/* Set to group-hover:opacity-100 for full visibility, -z-10 keeps her behind the card itself */}
              <div className={`absolute -z-10 ${cert.peekPos} ${cert.cirnoSize} opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out pointer-events-none`}>
                <img 
                  src={cert.peekImg}
                  alt="Character Peek" 
                  className="w-full h-auto object-contain drop-shadow-2xl rounded-lg"
                />
              </div>

            </motion.div>
          ))}
        </div>
      </div>
      {/* Featured Gameplay Showcase */}
      <div className="mt-40 max-w-5xl mx-auto px-10 relative z-10">
        <div className="text-center mb-10">
          <p className="text-sm tracking-widest text-emerald-500 uppercase mb-2 font-bold">
            Featured Demo
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Star Hunter: 2D Platformer
          </h2>
        </div>
        
        {/* Responsive 16:9 YouTube Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative w-full aspect-video rounded-2xl overflow-hidden border border-emerald-900/50 shadow-[0_0_40px_rgba(5,150,105,0.15)]"
        >
          {/* We keep the standard YouTube controls here so they can actually watch it properly */}
          <iframe 
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/pIi231FIa_c?autoplay=0&rel=0" 
            title="Star Hunter Demo"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </motion.div>

        {/* Project Context */}
        <div className="mt-8 text-center bg-gray-900/50 border border-gray-800 rounded-xl p-6 backdrop-blur-sm max-w-3xl mx-auto">
          <p className="text-gray-300">
            A custom 2D platformer engineered in Unity featuring rigorous physics mechanics including double-jumping, wall-clinging, dash states, and falling platforms. 
          </p>
          <p className="text-gray-500 text-sm mt-4 font-mono">
            Developed collaboratively at Perbanas Institute and being help with the tutorial on game code library i can understand the basics of Unity!.
          </p>
        </div>
      </div>

      {/* Other Projects Slider */}
      <div className="mt-20 max-w-6xl mx-auto px-10 relative z-10">
        <div className="flex items-end justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">More Engineering & Research</h3>
          <div className="text-emerald-500 text-xs font-mono tracking-widest uppercase animate-pulse">
            Swipe ➔
          </div>
        </div>
        
        {/* Horizontal Scroll Container */}
        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden">
          
          {/* Card 1: RAG NPC Pipeline */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-center bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-emerald-500/50 transition-all cursor-grab active:cursor-grabbing"
          >
            <h4 className="text-xl font-bold text-emerald-400 mb-2">Local LLM RAG NPCs</h4>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Mitigating lore hallucinations in Unity by building a custom API pipeline using a local 32B model, n8n, Neo4j, and Docker.
            </p>
            <div className="flex gap-2">
              <span className="text-xs font-mono bg-black text-gray-300 px-2 py-1 rounded border border-gray-700">Architecture</span>
              <span className="text-xs font-mono bg-black text-gray-300 px-2 py-1 rounded border border-gray-700">AI</span>
            </div>
          </motion.div>

          {/* Card 2: Java Strategy Pattern */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-center bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-emerald-500/50 transition-all cursor-grab active:cursor-grabbing"
          >
            <h4 className="text-xl font-bold text-emerald-400 mb-2">Java Strategy Pattern</h4>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Object-oriented software design simulation built with Java. Architected and mapped utilizing standard UML Mermaid diagrams.
            </p>
            <div className="flex gap-2">
              <span className="text-xs font-mono bg-black text-gray-300 px-2 py-1 rounded border border-gray-700">Backend</span>
              <span className="text-xs font-mono bg-black text-gray-300 px-2 py-1 rounded border border-gray-700">Design Patterns</span>
            </div>
          </motion.div>

          {/* Card 3: Local AI Server Architecture */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-center bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-emerald-500/50 transition-all cursor-grab active:cursor-grabbing"
          >
            <h4 className="text-xl font-bold text-emerald-400 mb-2">Local AI Infrastructure</h4>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Deployed a robust local AI development environment utilizing Docker. Configured a massive 32B Ollama model, Neo4j vector mapping, and n8n orchestration.
            </p>
            <div className="flex gap-2">
              <span className="text-xs font-mono bg-black text-gray-300 px-2 py-1 rounded border border-gray-700">DevOps</span>
              <span className="text-xs font-mono bg-black text-gray-300 px-2 py-1 rounded border border-gray-700">Infrastructure</span>
            </div>
          </motion.div>

        </div>
      </div>
     {/* Websites I've Built Section (Supersized) */}
      <div className="mt-40 max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="mb-20 border-b border-gray-800/50 pb-6">
          <p className="text-sm tracking-widest text-emerald-500 uppercase mb-2 font-bold">
            Full-Stack Engineering
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-md">
            Some Project i would like to share!
          </h2>
        </div>

        <div className="space-y-40">
          
          {/* Website 1 (Massive Video Left, Text Right) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center"
          >
            {/* The Supersized Video Player */}
            <div className="w-full lg:w-[65%] rounded-2xl overflow-hidden border border-gray-800 bg-black shadow-[0_0_40px_rgba(5,150,105,0.15)] group relative aspect-video">
              <video 
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
              >
                <source src="/hero-bg.mp4" type="video/mp4" />
              </video>
            </div>
            
            {/* The Description */}
            <div className="w-full lg:w-[35%]">
              <h3 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-6 leading-tight">
                Slider
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
                So this is one of the slider animation preview that i made using html,css,js and its preety cool considering i like that its very responsive aslong as the image is horizontaly enough haha
              </p>
              
              {/* Tech Stack Pills */}
              <div className="flex gap-3 flex-wrap">
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">HTML</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">CSS</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">JavaScript</span>
              </div>
            </div>
          </motion.div>

          {/* Website 2 (Text Left, Massive Video Right) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-16 items-center"
          >
            {/* The Supersized Video Player */}
            <div className="w-full lg:w-[65%] rounded-2xl overflow-hidden border border-gray-800 bg-black shadow-[0_0_40px_rgba(5,150,105,0.15)] group relative aspect-video">
              <video 
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
              >
                <source src="/cv.mp4" type="video/mp4" />
              </video>
            </div>
            
            {/* The Description */}
            <div className="w-full lg:w-[35%]">
              <h3 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-6 leading-tight">
                Restaurant fullStack Website
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
                i made this mostly by following a tutorial available in the youtube! and its amazing because i get to learn advance fullstack it was a 10 hours ish tutorial! also comes with admin  and database well its fullstack!
              </p>
              
              <div className="flex gap-3 flex-wrap">
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">React</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">Node.js</span>
              </div>
            </div>
          </motion.div>


           {/* Website 3 (Massive Video Left, Text Right) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center"
          >
            {/* The Supersized Video Player */}
            <div className="w-full lg:w-[65%] rounded-2xl overflow-hidden border border-gray-800 bg-black shadow-[0_0_40px_rgba(5,150,105,0.15)] group relative aspect-video">
              <video 
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
              >
                <source src="/full.mp4" type="video/mp4" />
              </video>
            </div>
            
            {/* The Description */}
            <div className="w-full lg:w-[35%]">
              <h3 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-6 leading-tight">
                The Big 3
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
                i create this one as an full website but this one is free site to available in my kofi! as long as someone credit me! and you can also give tips in there haha
              </p>
              
              {/* Tech Stack Pills */}
              <div className="flex gap-3 flex-wrap">
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">HTML</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">CSS</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">JavaScript</span>
              </div>
            </div>
          </motion.div>
          

          {/* Website 4 (Text Left, Massive Video Right) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-16 items-center"
          >
            {/* The Supersized Video Player */}
            <div className="w-full lg:w-[65%] rounded-2xl overflow-hidden border border-gray-800 bg-black shadow-[0_0_40px_rgba(5,150,105,0.15)] group relative aspect-video">
              <video 
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
              >
                <source src="/cv1.mp4" type="video/mp4" />
              </video>
            </div>
            
            {/* The Description */}
            <div className="w-full lg:w-[35%]">
              <h3 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-6 leading-tight">
                Python Flask
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
                i also made this for one of my UAS which using Flask which super simple and understandable for beginner! its counting mining as a python for crypto! just a simulation and also have an admin panel
              </p>
              
              <div className="flex gap-3 flex-wrap">
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">Python</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">Flask</span>
              </div>
            </div>
          </motion.div>

           {/* Website 5 (Massive Video Left, Text Right) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center"
          >
            {/* The Supersized Video Player */}
            <div className="w-full lg:w-[65%] rounded-2xl overflow-hidden border border-gray-800 bg-black shadow-[0_0_40px_rgba(5,150,105,0.15)] group relative aspect-video">
              <video 
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
              >
                <source src="/cv2.mp4" type="video/mp4" />
              </video>
            </div>
            
            {/* The Description */}
            <div className="w-full lg:w-[35%]">
              <h3 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-6 leading-tight">
                N8N Prodigy
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
                i have done a good amount of magang that i did right now i have been in UGM to make some automaton stuff for a company it works well and i get to learn n8n the automaton literally almost down to the bone, ngl this the hardest one to learn because it keeps updating and my puny laptop cant really handle all the ai rag that it can do! its amazing tho that i can still kinda pull it off using tinier models! and yea its nice
              </p>
              
              {/* Tech Stack Pills */}
              <div className="flex gap-3 flex-wrap">
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">n8n</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">docker</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">neo4j</span>
              </div>
            </div>
          </motion.div>
          
           {/* Website 6 (Text Left, Massive Video Right) */}
         {/* Computer Vision & Retail YOLOe Analytics ( pictures with RE popup ) */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center"
      >
        {/* Right: The Supersized Compact Grid (Now 65% width) */}
        {/* aspect-video is removed to let the grid dictate height */}
        <div className="w-full lg:w-[65%] rounded-2xl overflow-hidden border border-gray-800 bg-gray-950 p-3 shadow-[0_0_40px_rgba(5,150,105,0.15)] group relative">
          
          {/* THE COMPACT 2x3 IMAGE GRID - Now Clickable! */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { id: 1, src: "/projects/yolo1.png" },
              { id: 2, src: "/projects/yolo2.png" },
              { id: 3, src: "/projects/yolo3.png" },
              { id: 4, src: "/projects/yolo4.png" },
              { id: 5, src: "/projects/yolo5.png" },
            ].map((pic) => (
              <div 
                key={pic.id} 
                className="overflow-hidden rounded-lg cursor-pointer aspect-[4/3] border border-gray-800/50 hover:border-emerald-800 transition-colors"
                onClick={() => setSelectedImage(pic.src)}
              >
                <img 
                  src={pic.src} 
                  alt={`YOLOe Detection ${pic.id}`} 
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
                />
              </div>
            ))}

            {/* Terminal Style Filler Box for the 6th slot */}
            <div className="hidden md:flex aspect-[4/3] items-center justify-center rounded-lg border border-gray-800/50 bg-gray-900/50 p-4">
              <p className="text-gray-600 font-mono text-center text-xs leading-relaxed">
                DATA_TERMINAL_V1<br/>
                MODEL: YOLOe_M<br/>
                MODE: RETAIL_INFERENCE
              </p>
            </div>
          </div>
        </div>
        
        {/* Left: The Description Column (Updated Text/Tags) */}
        <div className="w-full lg:w-[35%]">
          <h3 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-6 leading-tight">
            YOLOe: Retail Computer Vision
          </h3>
          <p className="text-gray-300 text-lg leading-relaxed mb-8 bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
            So i also learned some good amount of Computer Vision which is one of te coolest and thing an engine can do use to ahaha but yea i learn these it uses google collab and python the tutorial is coming up on my new github probably ill upload it after i clean all my laptop mess hehe but yea this is also some picture some are side ways because we want to tell is the engine can track while its upside down or like sideways and stuff so yea!
          </p>
          
          <div className="flex gap-3 flex-wrap">
            <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">Python</span>
            <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">OpenCV</span>
            <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">YOLOe</span>
            <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">Darknet</span>
            <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">UAS</span>
          </div>
        </div>
      </motion.div>


          {/* Website 7 (Text Left, Massive Video Right) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row-reverse gap-10 lg:gap-16 items-center"
          >
            {/* The Supersized Video Player */}
            <div className="w-full lg:w-[65%] rounded-2xl overflow-hidden border border-gray-800 bg-black shadow-[0_0_40px_rgba(5,150,105,0.15)] group relative aspect-video">
              <video 
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
              >
                <source src="/cv3.mp4" type="video/mp4" />
              </video>
            </div>
            
            {/* The Description */}
            <div className="w-full lg:w-[35%]">
              <h3 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-6 leading-tight">
                Infinite Parallax Unity
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 bg-gray-900/40 p-6 rounded-xl border border-gray-800/50 backdrop-blur-sm">
                So this is my favorite thing about game coding is that its very mesmerizing! so im always a big fan of beauty games A lot of games i played but one of the best one is the space of the unbound toge production that made it! i really want to make a infinite parallax game and i already get the base of it and then i get to working me and my lonesome and some free sprites and the character model made by my twin and this just the base line of it i can make it better because i just started it until i stopped making it because of my campus workload ahaha but you get the idea i love making unity games!
              </p>
              
              <div className="flex gap-3 flex-wrap">
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">Unity</span>
                <span className="text-sm font-mono bg-black text-emerald-500 px-4 py-2 rounded-full border border-emerald-900/50 hover:bg-emerald-900/20 transition-colors">C#</span>
              </div>
            </div>
          </motion.div>


           {/* --- THE 5 PILLARS ACCORDION --- */}
      <div className="mt-32 max-w-6xl mx-auto px-5 relative z-10 mb-32">
        <div className="mb-10 border-b border-gray-800/50 pb-6">
          <p className="text-sm tracking-widest text-emerald-500 uppercase mb-2 font-bold">
            Personal Hub
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-md">
            The Multitude
          </h2>
        </div>

        {/* THE FIX: flex-col on mobile, md:flex-row on desktop */}
        <div className="flex flex-col md:flex-row h-[600px] w-full gap-2 md:gap-4 overflow-hidden">
          {pillarsData.map((pillar) => (
            <motion.div
              key={pillar.id}
              layout 
              onMouseEnter={() => setActivePillar(pillar.id)}
              onMouseLeave={() => { setActivePillar(null); setIsMuted(true); }}
              // THE FIX: Tap to open, tap again to close for mobile
              onClick={() => {
                if (activePillar === pillar.id) {
                  setActivePillar(null);
                  setIsMuted(true);
                } else {
                  setActivePillar(pillar.id);
                }
              }}
              className={`relative cursor-pointer overflow-hidden rounded-2xl border border-gray-800 transition-all duration-500 ease-out bg-black 
                ${activePillar === pillar.id ? 'flex-[5] md:flex-[6]' : 'flex-[1]'}`}
            >
              {/* Layer 1: The Thumbnail Image */}
              <img 
                src={pillar.img} 
                alt={pillar.title}
                className={`absolute inset-0 object-cover w-full h-full transition-opacity duration-700 
                  ${activePillar === pillar.id ? 'opacity-0' : 'opacity-60 grayscale-[50%]'}`} 
              />

              {/* Layer 2: The Looping Video */}
              {activePillar === pillar.id && (
                <video 
                  src={pillar.vid} 
                  autoPlay loop playsInline muted={isMuted} 
                  className="absolute inset-0 object-cover w-full h-full opacity-100 z-10" 
                />
              )}

              {/* Layer 3: Text & Audio Overlay */}
              <div className={`absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-500
                ${activePillar === pillar.id ? 'p-6 md:p-8' : 'p-4 md:items-center'}`}
              >
                {/* THE FIX: Text rotates on desktop but stays normal on mobile rows */}
                <h3 className={`font-bold text-emerald-400 whitespace-nowrap transition-all duration-500 
                  ${activePillar === pillar.id 
                    ? 'text-2xl md:text-4xl origin-bottom-left' 
                    : 'text-xl origin-left md:origin-bottom-left md:-rotate-90 md:mb-4'}`}
                >
                  {pillar.title}
                </h3>

                {activePillar === pillar.id && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: 0.2 }}
                    className="mt-2 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <p className="text-gray-300 font-mono text-xs md:text-sm tracking-wide">{pillar.sub}</p>
                    
                    <div className="flex flex-wrap items-center gap-3 mt-2 md:mt-0">
                      <button 
                        onClick={(e) => { 
                          e.stopPropagation(); // Prevents tap from closing the accordion!
                          setIsMuted(!isMuted); 
                        }}
                        className="px-4 py-2 bg-black/60 border border-emerald-500/50 text-emerald-400 text-[10px] md:text-xs font-mono tracking-widest hover:bg-emerald-900/40 hover:border-emerald-400 transition-colors backdrop-blur-md rounded-md w-fit"
                      >
                        {isMuted ? "[ DECRYPT_AUDIO ]" : "[ ENCRYPT_AUDIO ]"}
                      </button>

                      {pillar.link && (
                        <a 
                          href={pillar.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()} // Prevents tap from closing the accordion!
                          className="px-4 py-2 bg-black/60 border border-gray-600 text-gray-400 text-[10px] md:text-xs font-mono tracking-widest hover:bg-gray-800 hover:border-gray-300 hover:text-white transition-colors backdrop-blur-md rounded-md w-fit flex items-center gap-2"
                        >
                          SOURCE ↗
                        </a>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

        </div>
      </div>
      {/* Contact & Footer Section */}
      <footer className="w-full bg-black/60 border-t border-gray-800/50 pt-20 pb-10 mt-20 relative z-10 backdrop-blur-md">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-10 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Lets Build Something!</h2>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto text-lg">
            Currently seeking internship thats fun and engaging i can maybe presume that i can be apart of a team that willing to make us happy :D. im looging forward to be a game development! maybe thats something i can be apart off!
          </p>
          
          <div className="flex justify-center gap-6 mb-16 flex-wrap">
            {/* Remember to change the email below to your actual email */}
            <a 
              href="mailto:masdani2006@gmail.com" 
              className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-all shadow-[0_0_15px_rgba(5,150,105,0.4)] hover:shadow-[0_0_25px_rgba(5,150,105,0.6)]"
            >
              Say Hello
            </a>
            <a 
              href="https://github.com/Eclpss" 
              target="_blank" 
              className="px-8 py-3 bg-gray-900 hover:bg-gray-800 text-emerald-400 font-bold rounded-lg border border-emerald-900/50 hover:border-emerald-500/50 transition-all"
            >
              GitHub
            </a>
          </div>
          
          <p className="text-gray-600 text-sm font-mono tracking-widest">
            © 2026 MASDANI ILMAN PUTRA KARMAWAN.
          </p>
        </motion.div>
      </footer>
          {/* --- THE RE-STYLE IMAGE INSPECT MODAL --- */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm cursor-pointer"
          onClick={() => setSelectedImage(null)} // Clicking the background closes it
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative max-w-5xl w-full flex flex-col items-center cursor-default"
            onClick={(e) => e.stopPropagation()} // Prevents clicking the image from closing the modal
          >
            {/* Close Button */}
            <button 
              className="absolute -top-10 right-0 text-gray-500 hover:text-emerald-500 font-mono tracking-widest transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              [ CLOSE_TERMINAL ]
            </button>

            {/* The Image */}
            <img 
              src={selectedImage} 
              alt="Inspected File" 
              className="w-full h-auto max-h-[80vh] object-contain rounded-sm border border-gray-800 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            />
            
            {/* The Lore Note */}
            <div className="w-full flex justify-end mt-4 pr-2">
              <p className="text-gray-500 font-mono text-sm tracking-widest opacity-80">
                -eclipse
              </p>
            </div>
          </motion.div>
        </div>
      )}
      {/* ------------------------------------------ */}
    {/* --- THE TACTICAL DOCK FINALE --- */}
      <div className="fixed bottom-8 left-0 right-0 z-[100] flex justify-center pointer-events-none">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 120 }}
          className="pointer-events-auto flex items-center gap-4 px-6 py-4 bg-gray-950/80 border border-emerald-500/30 backdrop-blur-xl rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)]"
        >
          {[
            { id: 1, label: "TRANSMIT", icon: "/theme/wife1.jpg", href: "mailto:masdani2006@gmail.com" },
            { id: 2, label: "FORGE", icon: "/theme/wife2.jpg", href: "https://github.com/Eclpss" },
            { id: 3, label: "NETWORK", icon: "/theme/wife3.jpg", href: "https://www.linkedin.com/in/masdani-ilman-925765276/" },
            { id: 4, label: "INTEL", icon: "/theme/wife4.jpg", href: "https://docs.google.com/document/d/1YUqg1zjjYMfRJqx9Rt1Q1GEMvqeGZccyM-F1jbG4uAY/edit?usp=sharing" },
            { id: 5, label: "ARCHIVE", icon: "/theme/wife5.jpg", href: "https://www.instagram.com/eclip_sestar/" },
          ].map((item) => (
            <motion.a
              key={item.id}
              href={item.href}
              target={item.href.startsWith('http') ? "_blank" : "_self"}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.4, y: -15 }}
              whileTap={{ scale: 0.9 }}
              className="group relative flex flex-col items-center"
            >
              {/* Tactical Label (Shows on Hover) */}
              <span className="absolute -top-12 scale-0 group-hover:scale-100 transition-all duration-300 bg-emerald-500 text-black text-[10px] font-mono font-bold px-2 py-1 rounded border border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)] uppercase whitespace-nowrap z-50">
                {item.label}
              </span>

              {/* Character Avatar Icon */}
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-gray-800 group-hover:border-emerald-500 transition-colors shadow-lg">
                <img 
                  src={item.icon} 
                  alt={item.label} 
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500" 
                />
              </div>

              {/* Bottom Glow Indicator */}
              <div className="w-1 h-1 mt-2 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:shadow-[0_0_8px_#10b981] transition-all" />
            </motion.a>
          ))}
        </motion.div>
      </div>
      {/* --- THE MOBILE PEEK EASTER EGG --- */}
      <AnimatePresence>
        {activePeekImg && ( // <-- Checks the new state
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="fixed bottom-0 right-4 z-[200] w-32 h-40 md:hidden pointer-events-none flex flex-col items-end"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="mb-2 mr-4 bg-emerald-950/90 border border-emerald-400 text-emerald-400 text-[10px] font-mono px-3 py-1 rounded-t-xl rounded-bl-xl shadow-[0_0_10px_rgba(16,185,129,0.5)] backdrop-blur-sm"
            >
              DATA_LOGGED
            </motion.div>

            {/* The Peeking Character */}
            <img 
              src={activePeekImg} // <-- Uses the new state here!
              alt="Character Peek" 
              className="w-full h-auto object-contain drop-shadow-2xl rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
      </main>
  );
}