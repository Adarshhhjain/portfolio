'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function QuikSocialProjectCard() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  
  const images = ['/image.jpg', '/image.png'];
  
  const toggleImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <div className="bg-[var(--card-bg)] rounded-lg border border-[var(--border-gray)] overflow-hidden hover:border-[var(--border-gray-hover)] transition-all duration-300 shadow-xl hover:shadow-2xl">
      {/* Preview Image */}
      <div 
        className="w-full h-56 bg-gray-900 relative overflow-hidden cursor-pointer group"
        onClick={toggleImage}
        onMouseEnter={() => setShowHint(true)}
        onMouseLeave={() => setShowHint(false)}
      >
        {/* Image Container with Fade Transition */}
        <div className="relative w-full h-full">
          {/* First Image */}
          <div className={`absolute inset-0 transition-opacity duration-500 ${currentImageIndex === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
            <Image
              src={images[0]}
              alt="QuikSocial – AI-driven Business Development & LinkedIn Automation Platform"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          {/* Second Image */}
          <div className={`absolute inset-0 transition-opacity duration-500 ${currentImageIndex === 1 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
            <Image
              src={images[1]}
              alt="QuikSocial – AI-driven Business Development & LinkedIn Automation Platform"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
        
        {/* Hint Text Overlay */}
        {showHint && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 z-20">
            <p className="text-white text-sm font-medium px-4 py-2 bg-black/60 rounded-lg backdrop-blur-sm">
              Click to preview
            </p>
          </div>
        )}
        
        {/* Indicator Dots */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {images.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentImageIndex === index
                  ? 'bg-white w-6'
                  : 'bg-white/50 w-2'
              }`}
            />
          ))}
        </div>
      </div>
      
      {/* Project Content */}
      <div className="p-6">
        <h4 className="text-xl font-bold text-[var(--foreground)] mb-2 transition-colors duration-300">
          QuikSocial – AI-driven Business Development & LinkedIn Automation Platform
        </h4>
        <p className="text-sm text-[var(--muted-text)] mb-4 transition-colors duration-300">Ongoing / In Development</p>
        
        {/* Description */}
        <p className="text-base text-[var(--muted-text)] leading-relaxed mb-5 transition-colors duration-300">
          QuikSocial is an AI-driven business development platform that leverages LinkedIn data to generate, personalize, and automate high-intent content for organic lead generation.
          The platform analyzes audience behavior, professional signals, and engagement patterns to create content that drives real business outcomes—not just social engagement.
          It uses AI matching algorithms to align content with business goals, ICPs, and product value, enabling founders, sales teams, and agencies to scale LinkedIn-driven growth.
          The system automates content creation, publishing, and performance optimization using an AI feedback loop for continuous improvement.
        </p>
        
        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['Next.js', 'Node.js', 'Python (AI / ML workflows)', 'AI APIs (LLMs)', 'Automation Pipelines', 'LinkedIn Data Processing', 'Scalable Architecture'].map((tech) => (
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
  );
}
