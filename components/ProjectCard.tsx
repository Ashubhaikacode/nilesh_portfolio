
import React from 'react';
import { Project } from '../types';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative rounded-3xl bg-slate-900/50 border border-slate-800 overflow-hidden hover:border-sky-500/50 transition-all duration-500 transform hover:-translate-y-2">
      {/* Image Container */}
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
           <button className="p-3 bg-sky-500 text-slate-950 rounded-full hover:bg-sky-400 transition-colors shadow-lg shadow-sky-500/20">
             <ExternalLink className="w-5 h-5" />
           </button>
           <button className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 transition-colors">
             <Github className="w-5 h-5" />
           </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="px-2 py-1 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-400 uppercase tracking-widest border border-slate-700/50">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-sky-400 transition-colors">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {project.description}
        </p>
        <button className="flex items-center text-xs font-mono font-bold text-sky-500 uppercase tracking-widest hover:text-sky-400 transition-colors">
          View Detailed Specs
          <div className="w-4 h-[1px] bg-sky-500 ml-2 group-hover:w-8 transition-all"></div>
        </button>
      </div>

      {/* Glow Effect */}
      <div className="absolute -inset-[1px] bg-gradient-to-br from-sky-500/0 via-sky-500/0 to-sky-500/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none"></div>
    </div>
  );
};
