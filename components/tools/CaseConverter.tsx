
import React, { useState } from 'react';
import { Copy, Trash2, Check } from 'lucide-react';

const CaseConverter: React.FC = () => {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toUpperCase = () => setText(text.toUpperCase());
  const toLowerCase = () => setText(text.toLowerCase());
  const toTitleCase = () => {
    setText(text.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '));
  };
  const toSentenceCase = () => {
    setText(text.toLowerCase().replace(/(^\w|\.\s+\w)/gm, s => s.toUpperCase()));
  };

  return (
    <div className="space-y-6">
      <textarea
        className="w-full h-64 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none font-mono text-sm"
        placeholder="Paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="flex flex-wrap gap-2">
        <button onClick={toUpperCase} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors">UPPERCASE</button>
        <button onClick={toLowerCase} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors">lowercase</button>
        <button onClick={toTitleCase} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors">Title Case</button>
        <button onClick={toSentenceCase} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors">Sentence case</button>
        
        <div className="flex-1"></div>
        
        <button onClick={() => setText('')} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Clear">
          <Trash2 className="w-5 h-5" />
        </button>
        <button onClick={handleCopy} className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${copied ? 'bg-green-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'}`}>
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? 'Copied!' : 'Copy Results'}
        </button>
      </div>
    </div>
  );
};

export default CaseConverter;
