
import React from 'react';
import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';
import { FEATURES } from '../constants';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 overflow-x-hidden">
      {/* Hero Section */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-3xl font-bold text-indigo-600 flex items-center gap-2">
          <span className="text-4xl">🌟</span> CognitAI Kid
        </div>
        <Link to="/parent" className="text-slate-500 hover:text-indigo-600 font-inter font-medium">
          Parents & Educators
        </Link>
      </nav>

      <section className="max-w-7xl mx-auto px-6 py-12 md:py-24 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
            Learn, Play, and <br />
            <span className="text-indigo-600 underline decoration-yellow-400">Talk with Cogni!</span>
          </h1>
          <p className="text-xl text-slate-600 font-inter max-w-xl">
            A safe, magical AI friend who tells stories, plays games, and helps you learn something new every day.
          </p>
          <div className="pt-4">
            <Link to="/play" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white text-2xl px-12 py-5 rounded-full shadow-lg shadow-indigo-200 transition-transform hover:scale-105 active:scale-95">
              Start Playing Now! 🚀
            </Link>
          </div>
        </div>
        
        <div className="flex-1 flex justify-center items-center">
          <Mascot size="lg" emotion="excited" />
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Magical Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((f, i) => (
            <div key={i} className={`p-8 rounded-3xl ${f.color} shadow-sm hover:shadow-md transition-shadow`}>
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="text-2xl font-bold mb-2 text-slate-800">{f.title}</h3>
              <p className="text-slate-600 font-inter">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-400 font-inter text-sm">
            © 2024 CognitAI Kid. Designed with ❤️ for curious minds.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 hover:text-indigo-600 font-inter text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-indigo-600 font-inter text-sm">Terms of Safety</a>
            <a href="#" className="text-slate-500 hover:text-indigo-600 font-inter text-sm">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
