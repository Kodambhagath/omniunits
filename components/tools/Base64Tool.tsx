
import React, { useState } from 'react';
import { RefreshCcw, Copy, Check } from 'lucide-react';

const Base64Tool: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isEncode, setIsEncode] = useState(true);
  const [copied, setCopied] = useState(false);

  const process = () => {
    try {
      if (isEncode) {
        setOutput(btoa(input));
      } else {
        setOutput(atob(input));
      }
    } catch (e) {
      setOutput('Error: Invalid Input');
    }
  };

  React.useEffect(process, [input, isEncode]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit mx-auto">
        <button 
          onClick={() => setIsEncode(true)} 
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${isEncode ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500'}`}
        >
          Encode
        </button>
        <button 
          onClick={() => setIsEncode(false)} 
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${!isEncode ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500'}`}
        >
          Decode
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <textarea
          className="w-full h-48 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none font-mono text-sm"
          placeholder={isEncode ? "Enter text to encode..." : "Enter Base64 to decode..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="relative">
          <textarea
            readOnly
            className="w-full h-48 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 outline-none transition-all resize-none font-mono text-sm"
            placeholder="Result will appear here..."
            value={output}
          />
          <button 
            onClick={() => {
              navigator.clipboard.writeText(output);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="absolute bottom-4 right-4 p-2 bg-white dark:bg-slate-800 shadow-md rounded-lg text-slate-500 hover:text-indigo-600 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Base64Tool;
