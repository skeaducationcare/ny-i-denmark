/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Upload, FileCode, CheckCircle2, ArrowRight, Zap } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-lime-400">
      {/* Header */}
      <header className="border-b-2 border-black p-6 flex justify-between items-center bg-white sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-black p-1">
            <Zap className="text-lime-400 w-6 h-6" />
          </div>
          <span className="font-display text-2xl tracking-tighter uppercase">Site Replicator</span>
        </div>
        <div className="hidden md:flex gap-8 font-mono text-sm uppercase font-bold">
          <a href="#" className="hover:line-through">Process</a>
          <a href="#" className="hover:line-through">Examples</a>
          <a href="#" className="hover:line-through">Docs</a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
          <div className="p-8 md:p-16 border-b-2 lg:border-b-0 lg:border-r-2 border-black flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="font-mono text-sm mb-4 uppercase tracking-widest text-neutral-500 font-bold">
                01 / Universal Replicator
              </div>
              <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.85] uppercase mb-8">
                Build it <br />
                <span className="text-lime-400 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">Exactly</span> <br />
                The Same.
              </h1>
              <p className="text-xl max-w-md mb-10 font-medium leading-tight">
                Upload your website files (HTML, CSS, JS) and watch as we analyze, adapt, and recreate the entire experience here.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-black text-white px-8 py-4 font-display text-xl uppercase flex items-center gap-3 hover:bg-lime-400 hover:text-black transition-colors group">
                  Upload Project <Upload className="w-5 h-5 group-hover:translate-y-[-2px] transition-transform" />
                </button>
                <button className="border-2 border-black px-8 py-4 font-display text-xl uppercase hover:bg-black hover:text-white transition-colors">
                  View Demo
                </button>
              </div>
            </motion.div>
          </div>

          <div className="bg-neutral-50 p-8 md:p-16 flex flex-col justify-center relative overflow-hidden">
            {/* Decorative Grid */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            <div className="relative z-10 space-y-6">
              <motion.div 
                whileHover={{ x: 10 }}
                className="bg-white border-2 border-black p-6 flex gap-4 items-start shadow-[8px_8px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-lime-400 p-2 border-2 border-black shrink-0">
                  <FileCode className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl uppercase mb-1">Upload Code</h3>
                  <p className="text-sm text-neutral-600 font-medium">Send me your HTML, CSS, or JS files. Or just paste the snippets.</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 10 }}
                transition={{ delay: 0.1 }}
                className="bg-white border-2 border-black p-6 flex gap-4 items-start shadow-[8px_8px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-blue-400 p-2 border-2 border-black shrink-0">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl uppercase mb-1">AI Analysis</h3>
                  <p className="text-sm text-neutral-600 font-medium">I'll break down the layout, styles, and logic using Gemini AI.</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 10 }}
                transition={{ delay: 0.2 }}
                className="bg-white border-2 border-black p-6 flex gap-4 items-start shadow-[8px_8px_0px_rgba(0,0,0,1)]"
              >
                <div className="bg-purple-400 p-2 border-2 border-black shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl uppercase mb-1">Auto-Rebuild</h3>
                  <p className="text-sm text-neutral-600 font-medium">Watch your site come to life in this environment, ready to use.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Marquee Section */}
        <div className="bg-black text-lime-400 py-4 overflow-hidden border-y-2 border-black">
          <div className="flex whitespace-nowrap animate-marquee font-display text-4xl uppercase gap-8">
            <span>Analyze / Adapt / Rebuild / Deploy / </span>
            <span>Analyze / Adapt / Rebuild / Deploy / </span>
            <span>Analyze / Adapt / Rebuild / Deploy / </span>
            <span>Analyze / Adapt / Rebuild / Deploy / </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-12 border-t-2 border-black bg-neutral-100 flex flex-col md:flex-row justify-between items-start gap-8">
        <div>
          <div className="font-display text-3xl uppercase mb-4">Site Replicator</div>
          <p className="max-w-xs text-sm font-medium text-neutral-600">
            Expert AI implementation of existing web designs. Just provide the source, I'll do the rest.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-12 font-mono text-sm font-bold">
          <div className="flex flex-col gap-2">
            <span className="text-neutral-400 uppercase">Input</span>
            <a href="#" className="hover:underline italic">HTML/CSS</a>
            <a href="#" className="hover:underline italic">React/Vite</a>
            <a href="#" className="hover:underline italic">Vanilla JS</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-neutral-400 uppercase">Social</span>
            <a href="#" className="hover:underline italic">Twitter</a>
            <a href="#" className="hover:underline italic">Github</a>
            <a href="#" className="hover:underline italic">Discord</a>
          </div>
        </div>
      </footer>

      {/* Marquee Animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
