import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, Monitor, Code2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PlaygroundEditor = ({ initialCode = '<h1>Hello World</h1>\n<p>Start coding!</p>', initialLanguage = 'html' }) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'preview'

  const runCode = () => {
    setOutput(code);
    setActiveTab('preview');
  };

  const resetCode = () => {
    setCode(initialCode);
    setOutput('');
  };

  return (
    <div className="flex flex-col h-[600px] bg-white dark:bg-gray-950 rounded-[32px] overflow-hidden border border-gray-100 dark:border-gray-800 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
        <div className="flex items-center gap-4">
          <div className="flex bg-white dark:bg-gray-800 p-1 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <button 
              onClick={() => setActiveTab('editor')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'editor' ? 'bg-brand-orange text-white' : 'text-gray-500 hover:text-brand-black dark:hover:text-white'}`}
            >
              <Code2 size={14} /> Editor
            </button>
            <button 
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'preview' ? 'bg-brand-blue text-white' : 'text-gray-500 hover:text-brand-black dark:hover:text-white'}`}
            >
              <Globe size={14} /> Preview
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={resetCode}
            className="p-2 text-gray-400 hover:text-brand-black dark:hover:text-white transition-colors"
            title="Reset Code"
          >
            <RotateCcw size={18} />
          </button>
          <button 
            onClick={runCode}
            className="flex items-center gap-2 bg-brand-lime hover:scale-105 active:scale-95 text-brand-black px-6 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-brand-lime/20"
          >
            <Play size={14} fill="currentColor" /> Run
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {activeTab === 'editor' ? (
            <motion.div 
              key="editor"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full"
            >
              <Editor
                height="100%"
                defaultLanguage={initialLanguage}
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  padding: { top: 20 },
                  fontFamily: 'JetBrains Mono, Menlo, monospace',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </motion.div>
          ) : (
            <motion.div 
              key="preview"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full bg-white overflow-hidden"
            >
              {output ? (
                <iframe
                  title="preview"
                  sandbox="allow-scripts allow-forms"
                  srcDoc={`
                    <!DOCTYPE html>
                    <html>
                      <head>
                        <meta charset="utf-8">
                        <style>
                          body { 
                            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; 
                            margin: 0; 
                            padding: 24px; 
                            color: #1a1a1a;
                            line-height: 1.5;
                          }
                          * { box-sizing: border-box; }
                        </style>
                      </head>
                      <body>
                        ${output}
                      </body>
                    </html>
                  `}
                  className="w-full h-full border-none"
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-3">
                  <Monitor size={48} className="opacity-20" />
                  <p className="text-sm font-medium">Click "Run" to see the output here</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PlaygroundEditor;
