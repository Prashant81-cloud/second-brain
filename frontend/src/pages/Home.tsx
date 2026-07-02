import { 
  Brain, 
  Folder, 
  Bookmark, 
  Search, 
  Share2, 
  ArrowRight,
  History,
  BrainCircuit
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SecondBrainUI = () => {
  return (
    <div className="relative min-h-screen bg-[#F8F9FE] flex items-center justify-center overflow-hidden font-sans">
      
      {/* Injecting Custom CSS for Floating Animations */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(2deg); }
          }
          @keyframes float-medium {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(-2deg); }
          }
          @keyframes float-fast {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(3deg); }
          }
          .animate-float-1 { animation: float-slow 6s ease-in-out infinite; }
          .animate-float-2 { animation: float-medium 7s ease-in-out infinite; }
          .animate-float-3 { animation: float-fast 5s ease-in-out infinite; }
          .animate-float-4 { animation: float-medium 8s ease-in-out infinite; }
        `}
      </style>

      {/* Background Layer: Ambient Glows & Floating Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        
        {/* Ambient Background Glows (The effect from edited-image.png) */}
        <div className="absolute top-[0%] left-[35%] w-[25rem] h-[45rem] bg-indigo-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] bg-indigo-400/10 rounded-full blur-[100px]"></div>

        {/* Top Left - Brain */}
        <div className="absolute top-[10%] left-[15%] animate-float-1">
          <div className="bg-white p-5 rounded-3xl shadow-[0_15px_40px_-10px_rgba(147,112,219,0.3)] flex items-center justify-center rotate-[-5deg]">
            <BrainCircuit className="text-indigo-500 w-10 h-10" strokeWidth={1.5} />
          </div>
        </div>

        {/* Top Right - Folder */}
        <div className="absolute top-[10%] right-[15%] animate-float-2">
          <div className="bg-white p-5 rounded-3xl shadow-[0_15px_40px_-10px_rgba(147,112,219,0.3)] flex items-center justify-center rotate-[10deg]">
            <Folder className="text-indigo-500 w-10 h-10" fill="currentColor" />
          </div>
        </div>

        {/* Middle Left - Bookmark */}
        <div className="absolute top-[45%] left-[10%] animate-float-3">
          <div className="bg-white p-4 rounded-3xl shadow-[0_15px_40px_-10px_rgba(147,112,219,0.3)] flex items-center justify-center rotate-[5deg]">
            <Bookmark className="text-indigo-500 w-8 h-8" fill="currentColor" />
          </div>
        </div>

        {/* Middle Right - Search */}
        <div className="absolute top-[40%] right-[12%] animate-float-4">
          <div className="bg-white p-4 rounded-3xl shadow-[0_15px_40px_-10px_rgba(147,112,219,0.3)] flex items-center justify-center">
            <Search className="text-indigo-600 w-8 h-8" strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl w-full px-6 flex flex-col items-center text-center">
        
        {/* Top Badge */}
        <div className="text-indigo-600 mb-3">
          <Brain className="w-20 h-15" />
        </div>

        {/* Headings */}
        <h2 className="text-slate-800 text-3xl font-medium mb-1">Welcome to</h2>
        <h1 className="text-7xl font-extrabold tracking-tight mb-6 flex items-start justify-center gap-1">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-indigo-500 to-indigo-800">Second</span>
          <span className="ml-2 text-[#0B0F19]">Brain</span>
        </h1>

        <p className="text-slate-500 text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
          Your all-in-one space to capture ideas, organize knowledge,
          <br /> and turn information into meaningful projects.
        </p>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 w-full">
          
          {/* Card 1 */}
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center text-center border border-slate-50">
            <div className="bg-indigo-50 p-4 rounded-2xl mb-6">
              <History className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Store Everything</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Save notes, links, videos, docs, tweets, and ideas from anywhere. Everything important, in one place.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center text-center border border-slate-50">
            <div className="bg-indigo-50 p-4 rounded-2xl mb-6">
              <Bookmark className="w-8 h-8 text-indigo-500" fill="currentColor" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Stay Organized</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Use tags, collections, and powerful search to keep your knowledge structured and easy to find.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center text-center border border-slate-50">
            <div className="bg-indigo-50 p-4 rounded-2xl mb-6">
              <Share2 className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Share Instantly</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Generate shareable links for your notes and collections. Collaborate and showcase your knowledge.
            </p>
          </div>

        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Link to="/signin">
            <button
              className="
              flex items-center gap-2
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              px-8
              py-4
              rounded-xl
              text-lg
              font-semibold
              transition-all
              duration-300
              hover:scale-105
              shadow-lg
              shadow-indigo-600/25
              cursor-pointer
            "
            >
              Get Started
              <ArrowRight size={20} />
            </button>
          </Link>
        </div> 

      </div>
    </div>
  );
};

export default SecondBrainUI;