
import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Terminal, Layout, Code2, AlertCircle, Info } from 'lucide-react';

type Language = 'javascript' | 'python' | 'html';

const DEFAULT_CODE: Record<Language, string> = {
  javascript: `// JavaScript Playground\nconst greeting = "Hello OmniUtils!";\nconsole.log(greeting);\n\nfunction fib(n) {\n  return n <= 1 ? n : fib(n - 1) + fib(n - 2);\n}\n\nconsole.log("Fibonacci(10):", fib(10));`,
  python: `# Python Playground (Runs via Pyodide)\nname = "World"\nprint(f"Hello, {name} from the browser!")\n\nimport math\nprint(f"PI is approximately {math.pi}")`,
  html: `<!-- HTML/CSS/JS Playground -->\n<div class="card">\n  <h1>Hello World</h1>\n  <p>Edit this code to see live changes!</p>\n</div>\n\n<style>\n  body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #f0f4f8; }\n  .card { background: white; padding: 2rem; border-radius: 1rem; shadow: 0 10px 15px -3px rgba(0,0,0,0.1); text-align: center; }\n  h1 { color: #4f46e5; margin: 0; }\n</style>\n\n<script>\n  console.log("HTML Preview Loaded");\n</script>`
};

const CodeCompiler: React.FC = () => {
  const [lang, setLang] = useState<Language>('javascript');
  const [code, setCode] = useState(DEFAULT_CODE.javascript);
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [pyodide, setPyodide] = useState<any>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Initialize Pyodide for Python support
  useEffect(() => {
    if (lang === 'python' && !pyodide) {
      const script = document.createElement('script');
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js";
      script.onload = async () => {
        // @ts-ignore
        const py = await loadPyodide();
        setPyodide(py);
      };
      document.body.appendChild(script);
    }
  }, [lang, pyodide]);

  const runCode = async () => {
    setIsRunning(true);
    setOutput([]);
    const logs: string[] = [];

    if (lang === 'javascript') {
      const originalLog = console.log;
      console.log = (...args: any[]) => {
        logs.push(args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
      };
      try {
        const runtime = new Function(code);
        runtime();
        setOutput(logs);
      } catch (err: any) {
        setOutput([`Error: ${err.message}`]);
      } finally {
        console.log = originalLog;
      }
    } else if (lang === 'python') {
      if (!pyodide) {
        setOutput(['Loading Python environment... Please wait a moment.']);
        setIsRunning(false);
        return;
      }
      try {
        pyodide.setStdout({ batched: (str: string) => { logs.push(str); setOutput([...logs]); } });
        await pyodide.runPythonAsync(code);
      } catch (err: any) {
        setOutput([`Python Error: ${err.message}`]);
      }
    } else if (lang === 'html') {
      if (iframeRef.current) {
        const doc = iframeRef.current.contentDocument;
        if (doc) {
          doc.open();
          doc.write(code);
          doc.close();
        }
      }
    }
    setIsRunning(false);
  };

  const resetCode = () => {
    if (confirm('Reset editor to default template?')) {
      setCode(DEFAULT_CODE[lang]);
      setOutput([]);
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {(['javascript', 'python', 'html'] as Language[]).map((l) => (
            <button
              key={l}
              onClick={() => {
                setLang(l);
                setCode(DEFAULT_CODE[l]);
                setOutput([]);
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all uppercase tracking-wider ${
                lang === l 
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <button 
            onClick={resetCode}
            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
            title="Reset Code"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button 
            onClick={runCode}
            disabled={isRunning}
            className={`flex items-center px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 dark:shadow-none transition-all hover:bg-indigo-500 active:scale-95 disabled:opacity-50`}
          >
            {isRunning ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
            ) : (
              <Play className="w-4 h-4 mr-2 fill-current" />
            )}
            Run Code
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[600px]">
        {/* Editor Side */}
        <div className="flex flex-col bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-inner">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-800/50 border-b border-slate-800">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center">
              <Code2 className="w-3 h-3 mr-1.5" /> Source Editor
            </span>
            <div className="flex space-x-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20" />
            </div>
          </div>
          <textarea
            className="flex-1 w-full p-6 bg-transparent text-indigo-300 font-mono text-sm resize-none outline-none caret-white"
            spellCheck={false}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </div>

        {/* Output Side */}
        <div className="flex flex-col bg-white dark:bg-slate-950 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div className="flex items-center px-4 py-2 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center">
              {lang === 'html' ? <Layout className="w-3 h-3 mr-1.5" /> : <Terminal className="w-3 h-3 mr-1.5" />}
              {lang === 'html' ? 'Live Preview' : 'Console Output'}
            </span>
          </div>
          
          <div className="flex-1 overflow-auto p-4">
            {lang === 'html' ? (
              <iframe 
                ref={iframeRef} 
                className="w-full h-full bg-white border-none rounded-lg"
                title="Preview"
              />
            ) : (
              <div className="space-y-1 font-mono text-sm">
                {output.length > 0 ? (
                  output.map((line, i) => (
                    <div key={i} className={`flex ${line.startsWith('Error') || line.startsWith('Python Error') ? 'text-red-500' : 'text-slate-600 dark:text-slate-300'}`}>
                      <span className="text-slate-400 mr-3 select-none">{'>'}</span>
                      <span className="whitespace-pre-wrap">{line}</span>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400 mt-20 opacity-40">
                    <Terminal className="w-12 h-12 mb-2" />
                    <p className="text-xs">Click "Run Code" to see output</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {lang === 'python' && !pyodide && (
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800 flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />
          <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
            Python execution requires the Pyodide engine (~10MB) to be loaded into your browser. This happens once per session and runs entirely client-side.
          </p>
        </div>
      )}
    </div>
  );
};

export default CodeCompiler;
