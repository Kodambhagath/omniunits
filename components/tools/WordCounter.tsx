
import React, { useState } from 'react';
import { Hash, Type, Clock, Layout } from 'lucide-react';

const WordCounter: React.FC = () => {
  const [text, setText] = useState('');

  const stats = {
    chars: text.length,
    charsNoSpaces: text.replace(/\s/g, '').length,
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    sentences: text.trim() ? text.split(/[.!?]+/).filter(Boolean).length : 0,
    readTime: Math.ceil((text.trim() ? text.trim().split(/\s+/).length : 0) / 200)
  };

  return (
    <div className="space-y-6">
      <textarea
        className="w-full h-64 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none font-sans text-lg"
        placeholder="Start typing or paste your content..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-center">
          <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{stats.words}</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-tighter">Words</div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-center">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{stats.chars}</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-tighter">Characters</div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-center">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{stats.sentences}</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-tighter">Sentences</div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-center">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{stats.charsNoSpaces}</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-tighter">No Spaces</div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-center col-span-2 md:col-span-1">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">~{stats.readTime}m</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-tighter">Read Time</div>
        </div>
      </div>
    </div>
  );
};

export default WordCounter;
