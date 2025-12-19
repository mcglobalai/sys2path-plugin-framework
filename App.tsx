import React, { useState } from 'react';
import { Workbench } from './components/Workbench';
import OverlayWidget from './components/OverlayWidget';
import { ViewMode, PageStatus } from './types';
import { ChevronRight, ChevronLeft } from 'lucide-react';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [pageStatus, setPageStatus] = useState<PageStatus>('unsaved');

  // Handle Save Action
  const handleSave = () => {
    if (pageStatus === 'unsaved') {
      // Simulate Saving
      setTimeout(() => setPageStatus('saved'), 800);
    } else if (pageStatus === 'saved') {
      // Simulate Content Change (for demo purposes)
      setPageStatus('modified');
    } else if (pageStatus === 'modified') {
      // Simulate Re-saving
      setTimeout(() => setPageStatus('saved'), 800);
    }
  };

  // Simulated Overlay/Page Content Background
  const SimulatedHostPage = () => (
    <div className={`fixed inset-0 bg-white transition-all duration-300 ease-in-out ${isSidebarOpen ? 'mr-[450px]' : ''}`}>
        <div className="max-w-4xl mx-auto p-12 opacity-30 pointer-events-none select-none grayscale">
            <h1 className="text-4xl font-bold mb-4">ChatGPT</h1>
            <div className="space-y-4">
                <div className="h-12 bg-slate-200 rounded w-3/4"></div>
                <div className="h-24 bg-slate-100 rounded w-full"></div>
                <div className="h-12 bg-slate-200 rounded w-1/2"></div>
                <div className="h-32 bg-slate-100 rounded w-full"></div>
            </div>
            <div className="mt-20 text-center text-slate-400 font-mono">
               (Simulated Host Page Context)
            </div>
        </div>
    </div>
  );

  return (
    <div className="w-full h-screen overflow-hidden relative font-sans">
      
      {/* 1. Host Page Simulation */}
      <SimulatedHostPage />

      {/* 2. Save/Capture Widget (FAB) - Always visible */}
      <OverlayWidget status={pageStatus} onSave={handleSave} isSidebarOpen={isSidebarOpen} />

      {/* 3. Sidebar Container */}
      <div 
        className={`fixed top-0 right-0 h-full bg-white shadow-2xl transition-transform duration-300 ease-in-out z-40 flex flex-col ${
            isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ width: '450px' }}
      >
          {/* Render workbench only if needed or keep mounted for state preservation */}
          <Workbench mode="sidebar" />
      </div>

      {/* 4. Sidebar Toggle Handle (External) */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-1/2 -translate-y-1/2 z-50 bg-blue-600 bg-opacity-50 backdrop-blur-sm border border-blue-400/30 shadow-md py-8 pl-1.5 pr-2 rounded-l-xl text-white hover:bg-blue-600/80 hover:pl-2.5 hover:pr-2 transition-all duration-300 flex items-center justify-center"
        style={{ 
          right: isSidebarOpen ? '450px' : '0px',
        }}
        title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
      >
          {isSidebarOpen ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>

    </div>
  );
}

export default App;