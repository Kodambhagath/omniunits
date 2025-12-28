
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ChevronLeft, Share2, Copy, History } from 'lucide-react';
import { TOOLS } from '../constants';

const ToolContainer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const tool = TOOLS.find(t => t.id === id);

  if (!tool) return <Navigate to="/" />;

  const ToolComponent = tool.component;

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Link to="/" className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 mb-2 group">
            <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Tools
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
            {tool.name}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">{tool.description}</p>
        </div>
        
        <div className="flex space-x-2">
           <button 
             onClick={() => {
               navigator.clipboard.writeText(window.location.href);
               alert('Tool URL copied to clipboard!');
             }}
             className="flex items-center px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
           >
             <Share2 className="w-4 h-4 mr-2" />
             Share
           </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
        <ToolComponent />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
          <h4 className="font-semibold text-blue-900 dark:text-blue-200 text-sm mb-1">Local Processing</h4>
          <p className="text-blue-700 dark:text-blue-300 text-xs">All data is processed in your memory and never sent to a server.</p>
        </div>
        <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
          <h4 className="font-semibold text-emerald-900 dark:text-emerald-200 text-sm mb-1">Zero Latency</h4>
          <p className="text-emerald-700 dark:text-emerald-300 text-xs">Tools respond instantly as they utilize your device's power.</p>
        </div>
        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-900/30">
          <h4 className="font-semibold text-amber-900 dark:text-amber-200 text-sm mb-1">No Cookies</h4>
          <p className="text-amber-700 dark:text-amber-300 text-xs">We don't track you. Close the tab and your data is gone.</p>
        </div>
      </div>
    </div>
  );
};

export default ToolContainer;
