
import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw, Check, ShieldCheck, ShieldAlert, Shield } from 'lucide-react';

const PasswordGenerator: React.FC = () => {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let chars = lowercase;
    if (includeUppercase) chars += uppercase;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    let generated = '';
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
      generated += chars.charAt(array[i] % chars.length);
    }
    setPassword(generated);
  };

  useEffect(() => {
    generatePassword();
  }, []);

  const getStrength = () => {
    if (length < 8) return { label: 'Weak', color: 'text-red-500', icon: ShieldAlert };
    if (length < 12) return { label: 'Medium', color: 'text-amber-500', icon: Shield };
    return { label: 'Strong', color: 'text-emerald-500', icon: ShieldCheck };
  };

  const strength = getStrength();

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="relative group">
        <input
          type="text"
          readOnly
          value={password}
          className="w-full p-6 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl text-2xl font-mono text-center text-indigo-600 dark:text-indigo-400 focus:outline-none"
        />
        <div className="absolute top-1/2 -translate-y-1/2 right-4 flex space-x-2">
          <button onClick={generatePassword} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-500">
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Length: {length}</span>
          <input 
            type="range" 
            min="4" max="64" 
            value={length} 
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-2/3 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex items-center space-x-3 cursor-pointer p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition-colors">
            <input type="checkbox" checked={includeUppercase} onChange={e => setIncludeUppercase(e.target.checked)} className="w-4 h-4 text-indigo-600 rounded" />
            <span className="text-sm font-medium">Uppercase</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition-colors">
            <input type="checkbox" checked={includeNumbers} onChange={e => setIncludeNumbers(e.target.checked)} className="w-4 h-4 text-indigo-600 rounded" />
            <span className="text-sm font-medium">Numbers</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition-colors">
            <input type="checkbox" checked={includeSymbols} onChange={e => setIncludeSymbols(e.target.checked)} className="w-4 h-4 text-indigo-600 rounded" />
            <span className="text-sm font-medium">Symbols</span>
          </label>
          <div className={`flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700`}>
             <strength.icon className={`w-4 h-4 ${strength.color}`} />
             <span className={`text-sm font-bold ${strength.color}`}>{strength.label}</span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => {
          navigator.clipboard.writeText(password);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className={`w-full py-4 rounded-xl flex items-center justify-center font-bold text-lg transition-all ${copied ? 'bg-green-600 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-200 dark:shadow-none'}`}
      >
        {copied ? <Check className="w-5 h-5 mr-2" /> : <Copy className="w-5 h-5 mr-2" />}
        {copied ? 'Copied Successfully!' : 'Copy Password'}
      </button>
    </div>
  );
};

export default PasswordGenerator;
