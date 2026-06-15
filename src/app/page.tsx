"use client";

import React, { useState, useEffect } from 'react';
import { Calculator } from '@/components/calculator';
import { SecureChat } from '@/components/secure-chat';
import { cn } from '@/lib/utils';

export default function CipherCalc() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  // Rapid Mask Toggle Logic: Instant switch back to calculator
  const lockApplication = () => {
    setIsUnlocked(false);
  };

  const handleUnlock = () => {
    setTransitioning(true);
    setTimeout(() => {
      setIsUnlocked(true);
      setTransitioning(false);
    }, 300);
  };

  // Keyboard rapid mask (Esc)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isUnlocked) {
        lockApplication();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isUnlocked]);

  return (
    <main className={cn(
      "h-screen w-full flex items-center justify-center transition-all duration-300",
      transitioning ? "blur-transition-enter blur-transition-active" : ""
    )}>
      {!isUnlocked ? (
        <Calculator onUnlock={handleUnlock} secretCode="12345" />
      ) : (
        <SecureChat onBack={lockApplication} />
      )}
      
      {/* Rapid Mask Overlay - invisible triggers could be added here for mobile gestures */}
      {isUnlocked && (
        <div 
          className="fixed top-0 left-0 w-full h-1 z-50 cursor-pointer active:bg-red-500/10"
          onClick={lockApplication}
          title="Rapid Mask"
        />
      )}
    </main>
  );
}