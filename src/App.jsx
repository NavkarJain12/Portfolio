// "use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Github, Linkedin, Instagram, Mail, 
  Download, GraduationCap, Trophy, Briefcase, 
  Phone, ArrowRight, Code2, Globe, Sparkles, Star
} from 'lucide-react';

export default function ExpandedPortfolio() {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => { setHasMounted(true); }, []);

  if (!hasMounted) return <div className="min-h-screen bg-[#FDFDFD]" />;

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-black font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      
      {/* --- ELITE NAV --- */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center bg-white/80 backdrop-blur-md border-b-4 border-black">
        <div className="text-3xl font-[1000] tracking-tighter uppercase italic">NJ<span className="text-blue-600">.</span></div>
        <div className="hidden md:flex gap-12 font-black uppercase text-xs tracking-[0.3em]">
          <a href="#about" className="hover:text-blue-600 transition-all">About</a>
          <a href="#achievements" className="hover:text-blue-600 transition-all">Achievements</a>
          <a href="#work" className="hover:text-blue-600 transition-all">Work</a>
          <a href="#contact" className="hover:text-blue-600 transition-all">Contact</a>
        </div>
        <button className="bg-black text-white px-8 py-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(37,99,235,1)] text-[10px] font-black uppercase">
          Resume
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="about" className="pt-60 pb-32 px-6 max-w-7xl mx-auto min-h-screen">
        <div className="space-y-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="bg-blue-600 text-white border-2 border-black px-4 py-1 font-black uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              Full-Stack Developer
            </span>
            <h1 className="md:text-8xl text-5xl font-[1000] leading-[0.8] tracking-tighter uppercase italic mt-8 mb-12">
              NAVKAR <br /> <span className="text-blue-600 not-italic pl-[30%]">JAIN.</span>
            </h1>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-20 items-start">
            <p className="text-2xl md:text-4xl font-bold leading-tight text-gray-800 border-l-[12px] border-black pl-8 py-4">
              I build efficient, scalable web applications at <span className="text-blue-600 underline">MANIT Bhopal</span>. 
              Combining logic with creative engineering.
            </p>
            <div className="space-y-6">
              <p className="text-lg font-medium text-gray-500 leading-relaxed">
                Hello, World! I’m Navkar, a developer passionate about building user-friendly digital solutions. 
                I specialize in the modern web stack—React, Next.js, and Node.js—with a strong foundation in DSA.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="bg-white border-4 border-black px-6 py-3 font-black uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all">
                   View Full About →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- ACHIEVEMENTS SECTION (THE NEW BIG DATA) --- */}
      <section id="achievements" className="py-32 px-6 bg-black text-white border-y-[12px] border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <Trophy size={48} className="text-yellow-400" />
            <h2 className="text-5xl md:text-7xl font-[1000] uppercase italic tracking-tighter">KEY <span className="text-blue-500">ACHIEVEMENTS.</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Achievement 1 */}
            <div className="border-4 border-white p-10 bg-[#111] shadow-[10px_10px_0px_0px_rgba(255,255,255,0.1)] hover:border-blue-500 transition-colors">
              <div className="flex justify-between items-start mb-6">
                {/* <span className="bg-blue-600 text-white px-3 py-1 font-black text-[10px] uppercase">2025</span> */}
                <Star className="text-yellow-400 fill-yellow-400" size={20} />
              </div>
              <h3 className="text-3xl font-[1000] uppercase mb-4 text-blue-400">Problem Solving</h3>
              <p className="font-bold text-gray-400 leading-relaxed">
                Engineered and maintained the official website for the IEEE student chapter. 
                Implemented responsive architectures and interactive features to boost user engagement by 40%.
              </p>
            </div>

            {/* Achievement 2 */}
            <div className="border-4 border-white p-10 bg-[#111] shadow-[10px_10px_0px_0px_rgba(255,255,255,0.1)] hover:border-blue-500 transition-colors">
              <div className="flex justify-between items-start mb-6">
                {/* <span className="bg-purple-600 text-white px-3 py-1 font-black text-[10px] uppercase">2025</span> */}
                <Sparkles className="text-blue-400" size={24} />
              </div>
              <h3 className="text-3xl font-[1000] uppercase mb-4 text-purple-400">Competitive Programming</h3>
              <p className="font-bold text-gray-400 leading-relaxed">
                Active competitor in global coding contests. Attained a 3-Star rating on CodeChef and Pupil on Codeforces, architecting robust solutions under intense time constraints.
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t-4 border-white/10 pt-16">
            <div>
              <p className="text-6xl font-[1000] text-blue-500 tracking-tighter">8.89</p>
              <p className="font-black uppercase text-[10px] tracking-widest text-gray-500">Current CGPA</p>
            </div>
            {/* <div>
              <p className="text-6xl font-[1000] text-green-500 tracking-tighter">1778</p>
              <p className="font-black uppercase text-[10px] tracking-widest text-gray-500">Leetcode Rating</p>
            </div>
            <div>
              <p className="text-6xl font-[1000] text-red-500 tracking-tighter">800+</p>
              <p className="font-black uppercase text-[10px] tracking-widest text-gray-500">DSA Solved</p>
            </div> */}
            <div>
              <p className="text-6xl font-[1000] text-yellow-500 tracking-tighter">1Y+</p>
              <p className="font-black uppercase text-[10px] tracking-widest text-gray-500">Dev Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-7xl md:text-9xl font-[1000] uppercase italic tracking-tighter mb-20">PROJECT <br /> <span className="text-blue-600 not-italic">LOGS.</span></h2>
        
        <div className="grid md:grid-cols-2 gap-16">
          <div className="bg-white border-8 border-black p-12 shadow-[16px_16px_0px_0px_rgba(37,99,235,1)]">
            <h3 className="text-4xl font-[1000] uppercase mb-4 italic">MANIT HUB</h3>
            <p className="font-bold text-gray-500 mb-8 leading-relaxed">A comprehensive platform for students to access information and stay updated with campus news.</p>
            <span className="font-black text-[10px] bg-black text-white px-2 py-1">REACT / NEXT.JS</span>
            <button className="ml-10 " onClick={() => window.open("https://manit-hub.vercel.app/home", "_blank")}> View Project</button>
          </div>
          <div className="bg-white border-8 border-black p-12 shadow-[16px_16px_0px_0px_rgba(239,68,68,1)]">
            <h3 className="text-4xl font-[1000] uppercase mb-4 italic">Digi- vista</h3>
            <p className="font-bold text-gray-500 mb-8 leading-relaxed">Digivista is a comprehensive digital agency focused on driving brand growth through web development, content creation, SEO, and social media marketing.</p>
            <span className="font-black text-[10px] bg-black text-white px-2 py-1">NODE.JS / REACT</span>
            <button className="ml-10 " onClick={() => window.open("https://digi-vista-dujm.vercel.app/", "_blank")}> View Project</button>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION (FIXED FONTS & BIG DATA) --- */}
      <footer id="contact" className="py-40 px-6 bg-black text-white border-t-[20px] border-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-7xl md:text-[12vw] font-[1000] tracking-tighter uppercase italic leading-[0.7] mb-24 text-center">
            LET'S <br /><span className="text-blue-600 not-italic">CONNECT.</span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left: Huge Social Links */}
            <div className="space-y-8">
              {[
                { label: 'Linkedin', href: '#', icon: Linkedin, color: 'text-blue-500' },
                { label: 'Github', href: '#', icon: Github, color: 'text-white' },
                { label: 'Instagram', href: '#', icon: Instagram, color: 'text-red-500' }
              ].map((social) => (
                <motion.a 
                  key={social.label}
                  href={social.href}
                  whileHover={{ x: 20 }}
                  className="flex items-center justify-between border-b-8 border-white/10 pb-6 group cursor-pointer"
                >
                  <span className={`text-5xl md:text-7xl font-[1000] uppercase tracking-tighter group-hover:italic transition-all`}>
                    {social.label}
                  </span>
                  <social.icon size={48} className={`${social.color} opacity-20 group-hover:opacity-100 transition-opacity`} />
                </motion.a>
              ))}
            </div>

            {/* Right: Fixed Contact Details */}
            <div className="bg-white text-black p-12 border-8 border-white shadow-[20px_20px_0px_0px_rgba(37,99,235,1)]">
              <h4 className="text-2xl font-[1000] uppercase mb-8 border-b-4 border-black inline-block">Direct Access</h4>
              
              <div className="space-y-10">
                <div className="group cursor-pointer">
                  <p className="font-black uppercase text-[10px] tracking-[0.4em] text-gray-400 mb-2">Primary Email</p>
                  <p className="text-2xl md:text-3xl font-[1000] tracking-tighter break-all hover:text-blue-600 transition-colors">
                    navkarjain826@gmail.com
                  </p>
                </div>

                <div className="group cursor-pointer">
                  <p className="font-black uppercase text-[10px] tracking-[0.4em] text-gray-400 mb-2">Secure Line</p>
                  <p className="text-3xl md:text-4xl font-[1000] tracking-tighter hover:text-blue-600 transition-colors">
                    +91 9302671826
                  </p>
                </div>

                <div className="pt-6 border-t-4 border-black/5">
                  <p className="text-xs font-bold text-gray-500 uppercase leading-relaxed">
                    Based in Bhopal, India. <br /> Currently open for Full-Stack Internships.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-40 text-center space-y-4">
             <p className="font-black uppercase text-[12px] tracking-[0.8em] text-gray-600">Navkar Jain • MANIT BHOPAL • 2026</p>
             <div className="w-24 h-3 bg-blue-600 mx-auto" />
          </div>
        </div>
      </footer>

    </div>
  );
}