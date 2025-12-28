
import React, { useState, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Wrench, 
  Search, 
  ShieldCheck, 
  Moon, 
  Sun, 
  ChevronRight,
  Type,
  Lock,
  Code,
  Box,
  Palette,
  Info,
  Github
} from 'lucide-react';
import { TOOLS } from './constants';
import Dashboard from './components/Dashboard';
import ToolContainer from './components/ToolContainer';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <div className="p-2 bg-indigo-600 rounded-lg group-hover:bg-indigo-500 transition-colors">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight">OmniUtils</span>
              </Link>

              <div className="hidden md:flex flex-1 max-w-md mx-8">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search for a tool (e.g., JSON, Password...)"
                    className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-full text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                  Privacy-First
                </div>
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Dashboard searchQuery={searchQuery} />} />
            <Route path="/tool/:id" element={<ToolContainer />} />
          </Routes>
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 py-8 mt-12 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
              © {new Date().getFullYear()} OmniUtils. All tools run 100% in your browser. No data ever leaves your computer.
            </p>
            <div className="flex justify-center space-x-6 text-slate-400 text-sm">
              <span className="flex items-center"><Info className="w-4 h-4 mr-1" /> About</span>
              <span className="flex items-center"><Lock className="w-4 h-4 mr-1" /> Privacy</span>
              <span className="flex items-center"><Github className="w-4 h-4 mr-1" /> Source</span>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
