
import React, { useState, useEffect } from 'react';
import { Copy, Check, Shield } from 'lucide-react';

const HashGenerator: React.FC = () => {
  const [input, setInput] = useState('');
  const [hashes, setHashes] = useState({ sha256: '', sha512: '', md5: 'Unsupported in browser natively' });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const generateHashes = async () => {
    if (!input) {
      setHashes({ sha256: '', sha512: '', md5: '' });
      return;
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(input);

    const hashBuffer256 = await crypto.subtle.digest('SHA-256', data);
    const hashArray256 = Array.from(new Uint8Array(hashBuffer256));
    const sha256 = hashArray256.map(b => b.toString(16).padStart(2, '0')).join('');

    const hashBuffer512 = await crypto.subtle.digest('SHA-512', data);
    const hashArray512 = Array.from(new Uint8Array(hashBuffer512));
    const sha512 = hashArray512.map(b => b.toString(16).padStart(2, '0')).join('');

    setHashes({ sha256, sha512, md5: 'Use SHA algorithms for security' });
  };

  useEffect(() => {
    generateHashes();
  }, [input]);

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-500 uppercase">Input Text</label>
        <textarea
          className="w-full h-32 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none font-sans"
          placeholder="Enter text to hash..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {[
          { label: 'SHA-256', val: hashes.sha256, key: 'sha256' },
          { label: 'SHA-512', val: hashes.sha512, key: 'sha512' }
        ].map(item => (
          <div key={item.key} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400">{item.label}</span>
              <button 
                onClick={() => handleCopy(item.val, item.key)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-500 flex items-center"
              >
                {copiedKey === item.key ? <Check className="w-3 h-3 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                {copiedKey === item.key ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-lg font-mono text-xs break-all text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
              {item.val || 'Algorithm output will appear here...'}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-start space-x-3">
        <Shield className="w-5 h-5 text-amber-600 mt-0.5" />
        <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
          <strong>Security Note:</strong> These hashes are generated using the Web Crypto API. For modern security needs, always prefer SHA-256 or SHA-512 over older algorithms like MD5 or SHA-1.
        </p>
      </div>
    </div>
  );
};

export default HashGenerator;
