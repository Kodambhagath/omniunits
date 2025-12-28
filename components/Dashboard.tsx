
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { TOOLS, CATEGORIES } from '../constants';
import { ToolCategory } from '../types';

interface DashboardProps {
  searchQuery: string;
}

const Dashboard: React.FC<DashboardProps> = ({ searchQuery }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredTools = TOOLS.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Every utility you need, <span className="text-indigo-600">in one place.</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Fast, free, and completely private. All calculations happen locally in your browser. No AI tracking, no databases, just pure utility.
        </p>
      </header>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none' 
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tool Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTools.map(tool => {
          const IconComponent = (Icons as any)[tool.icon];
          return (
            <Link 
              key={tool.id} 
              to={`/tool/${tool.id}`}
              className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-slate-50 dark:bg-slate-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors`}>
                  {IconComponent && <IconComponent className="w-6 h-6 text-slate-600 dark:text-slate-400 group-hover:text-indigo-600" />}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                  {tool.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">
                {tool.name}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {tool.description}
              </p>
            </Link>
          );
        })}
      </div>

      {filteredTools.length === 0 && (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
          <Icons.SearchX className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-white">No tools found matching your search</h3>
          <p className="text-slate-500">Try a different keyword or category.</p>
        </div>
      )}

      {/* Featured Section */}
      <section className="bg-indigo-600 rounded-3xl p-8 sm:p-12 overflow-hidden relative">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Why Use OmniUtils?</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <Icons.Zap className="w-5 h-5 text-indigo-300 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white">Blazing Fast</h4>
                  <p className="text-indigo-100 text-sm">No round-trips to the server. Results are instant.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Icons.EyeOff className="w-5 h-5 text-indigo-300 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white">Privacy Focused</h4>
                  <p className="text-indigo-100 text-sm">No database, no sign-up, no logs. Your data stays on your machine.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Icons.Globe className="w-5 h-5 text-indigo-300 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white">Open & Accessible</h4>
                  <p className="text-indigo-100 text-sm">Completely free tools for developers, writers, and students worldwide.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
               <pre className="text-indigo-100 text-xs overflow-hidden">
{`{
  "project": "OmniUtils",
  "mission": "Universal Utility",
  "privacy": "100%",
  "ai_tracking": false,
  "database": null,
  "status": "Ready to use"
}`}
               </pre>
            </div>
          </div>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </section>
    </div>
  );
};

export default Dashboard;
