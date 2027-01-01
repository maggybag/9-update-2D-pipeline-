import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import App from './App';
import Step1Showcase from './showcase/Step1Showcase';
import TestSlicePlayer from './testSlice/TestSlicePlayer';

export default function Root() {
  const [view, setView] = useState<'testSlice' | 'showcase' | 'player'>('testSlice');

  if (view === 'testSlice') {
    return (
      <TestSlicePlayer
        onOpenShowcase={() => setView('showcase')}
        onOpenLegacyPlayer={() => setView('player')}
      />
    );
  }

  if (view === 'showcase') {
    return (
      <div className="relative">
        <button
          onClick={() => setView('testSlice')}
          className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#2B1B23] text-white shadow-md hover:bg-[#402A35] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Step 4 Test Slice
        </button>
        <Step1Showcase onOpenLegacyPlayer={() => setView('player')} />
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setView('testSlice')}
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white text-[#2B1B23] border border-[#E2DAD0] shadow-md hover:bg-[#FAF8F5] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Step 4 Test Slice
      </button>
      <App />
    </div>
  );
}
